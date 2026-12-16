#!/usr/bin/env python3
"""Potong jeda panjang di video host (mode video host).

Video host buatan AI biasanya terdiri dari klip 8-10 detik yang ekornya berisi jeda kosong 2-4 detik.
Skrip ini membuang jeda itu, memotong VIDEO DAN SUARA DI TITIK YANG SAMA (bibir tetap sinkron),
dan menaruh titik potong tepat di pergantian klip bila ada, supaya tidak terlihat lompatan gambar.

Pemakaian:
  python3 potong_jeda.py <video.mp4> <folder_keluar> [--audio vo.mp3] [--srt asli.srt]
         [--jeda 0.6] [--min-jeda 0.85] [--refleksi 58,94,101] [--jeda-refleksi 1.5]
         [--buang 105.1-109.6] [--db -38] [--awal 0.25] [--ekor 0.5]
         [--bab 52.9,98.2] [--jeda-bab 2.5]

  --audio       mp3 VO terpisah yang panjangnya sama dengan video (bawaan: suara video).
  --srt         SRT pengguna (waktu video asli); ikut dipetakan ke waktu baru -> srt_potong.srt.
  --jeda        panjang jeda antarkalimat setelah dipotong (detik).
  --min-jeda    hanya jeda yang lebih panjang dari ini yang dipotong.
  --refleksi    detik (waktu ASLI) akhir kalimat yang jedanya dibiarkan lebih panjang (jeda refleksi).
  --buang       rentang waktu ASLI yang dibuang utuh (mis. kalimat yang terulang), boleh beberapa: 1-2,5-6.
  --bab         detik (waktu ASLI, di dalam jeda antarkalimat) tempat disisipkan jeda bab: video hitam + hening
                selama --jeda-bab detik, untuk penanda bab/babak. Waktu barunya ditulis di bab.json.

Keluaran: host.mp4 (tanpa suara, H.264), vo.mp3, pratinjau.mp4 (host + suara untuk dicek pengguna),
potong.json (daftar bagian yang dipakai), lompatan.json (detik BARU lompatan gambar di dalam klip yang
sama; isi ke prop `tutup` komponen Host atau tutup dengan scene grafis penuh), bab.json (detik baru awal
tiap jeda bab), dan srt_potong.srt.
"""
import argparse
import json
import os
import re
import subprocess
import sys


def jalan(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


def durasi(path):
    r = jalan(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path])
    return float(r.stdout.strip())


def fps_video(path):
    r = jalan(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=r_frame_rate', '-of', 'csv=p=0', path])
    a, b = r.stdout.strip().split('/')
    return float(a) / float(b)


def cari_hening(path, minimal, db=-38.0, selisih_derau=20.0):
    """Hening dari silencedetect ffmpeg, lalu bunyi pendek (< 2 detik) yang jauh lebih pelan dari suara
    bicara (derau, napas, klik) di antara dua hening ikut dianggap hening."""
    import numpy as np
    r = jalan(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', f'silencedetect=n={db}dB:d={minimal}', '-f', 'null', '-'])
    awal = [float(x) for x in re.findall(r'silence_start: (-?[0-9.]+)', r.stderr)]
    akhir = [float(x) for x in re.findall(r'silence_end: ([0-9.]+)', r.stderr)]
    total = durasi(path)
    while len(akhir) < len(awal):
        akhir.append(total)
    hening = [(max(0.0, s), e) for s, e in zip(awal, akhir)]
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
    x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768

    def rms_db(s, e):
        seg = x[int(s * 16000): int(e * 16000)]
        return 20 * np.log10(np.sqrt((seg ** 2).mean() + 1e-12)) if len(seg) else -99

    bicara_db = np.median([rms_db(e0, s1) for (_, e0), (s1, _) in zip(hening, hening[1:]) if s1 - e0 > 0.5] or [-20])
    gabung = []
    for s, e in hening:
        if gabung:
            ps, pe = gabung[-1]
            celah = s - pe
            if celah < 0.3 or (celah < 2.0 and rms_db(pe, s) < bicara_db - selisih_derau):
                gabung[-1] = (ps, e)
                continue
        gabung.append((s, e))
    return gabung, total


def cari_potongan_klip(path, ambang=0.25):
    r = jalan(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-vf', f"select='gt(scene,{ambang})',showinfo", '-an', '-f', 'null', '-'])
    return [float(x) for x in re.findall(r'pts_time:([0-9.]+)', r.stderr)]


def rentang(teks):
    hasil = []
    if not teks:
        return hasil
    for bag in teks.split(','):
        a, b = bag.split('-')
        hasil.append((float(a), float(b)))
    return hasil


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('video')
    ap.add_argument('keluar')
    ap.add_argument('--audio')
    ap.add_argument('--srt')
    ap.add_argument('--jeda', type=float, default=0.6)
    ap.add_argument('--min-jeda', type=float, default=0.85)
    ap.add_argument('--refleksi', default='')
    ap.add_argument('--jeda-refleksi', type=float, default=1.5)
    ap.add_argument('--buang', default='')
    ap.add_argument('--db', type=float, default=-38)
    ap.add_argument('--awal', type=float, default=0.25)
    ap.add_argument('--ekor', type=float, default=0.5)
    ap.add_argument('--bab', default='')
    ap.add_argument('--jeda-bab', type=float, default=2.5)
    a = ap.parse_args()

    os.makedirs(a.keluar, exist_ok=True)
    sumber_suara = a.audio or a.video
    fps = fps_video(a.video)
    R = lambda t: round(t * fps) / fps  # noqa: E731
    hening, total = cari_hening(sumber_suara, 0.35, a.db)
    klip = cari_potongan_klip(a.video)
    refleksi = [float(x) for x in a.refleksi.split(',') if x.strip()]
    buang = rentang(a.buang)
    # bagian yang dibuang utuh diperlakukan sebagai hening, lalu digabung dengan hening di sekitarnya
    semua = sorted(hening + buang)
    hening = []
    for s0, e0 in semua:
        if hening and s0 <= hening[-1][1] + 0.3:
            hening[-1] = (hening[-1][0], max(hening[-1][1], e0))
        else:
            hening.append((s0, e0))

    # rentang yang dibuang: [mulai, selesai]
    dibuang = []
    mulai_video, akhir_video = 0.0, total
    for s, e in hening:
        if s <= 0.05:
            mulai_video = max(0.0, e - a.awal)
            continue
        if e >= total - 0.05:
            akhir_video = min(total, s + a.ekor)
            continue
        if e - s <= a.min_jeda:
            continue
        target = a.jeda_refleksi if any(s - 0.6 <= r <= e for r in refleksi) else a.jeda
        if target >= e - s:
            continue
        pre = target * 0.55 if target > a.jeda else target / 2
        post = target - pre
        a1, b1 = s + pre, e - post
        # titik potong ditaruh di pergantian klip bila ada di dalam hening
        batas = [k for k in klip if s < k < e]
        if batas:
            k = batas[-1]
            if k < a1:
                a1 = max(s + 0.1, k - 0.04)
                b1 = a1 + (e - s) - target
            elif k > b1:
                b1 = min(e - 0.1, k + 0.04)
                a1 = b1 - ((e - s) - target)
        dibuang.append((a1, b1))
    dibuang.sort()
    # gabungkan rentang yang tumpang tindih
    rapi = []
    for s, e in dibuang:
        if rapi and s <= rapi[-1][1]:
            rapi[-1] = (rapi[-1][0], max(rapi[-1][1], e))
        else:
            rapi.append((s, e))

    pakai, cur = [], mulai_video
    for s, e in rapi:
        if s > cur:
            pakai.append((R(cur), R(s)))
        cur = max(cur, e)
    pakai.append((R(cur), R(akhir_video)))
    pakai = [(s, e) for s, e in pakai if e - s > 0.05]

    # sisipkan jeda bab: potong bagian di titik bab, lalu tambahkan potongan "jeda"
    titik_bab = sorted(float(x) for x in a.bab.split(',') if x.strip())
    urut = [('seg', s0, e0) for s0, e0 in pakai]
    for tb in titik_bab:
        baru = []
        sudah = False
        for item in urut:
            if not sudah and item[0] == 'seg' and item[1] < tb < item[2]:
                baru += [('seg', item[1], R(tb)), ('jeda', a.jeda_bab), ('seg', R(tb), item[2])]
                sudah = True
            elif not sudah and item[0] == 'seg' and tb <= item[1]:
                baru += [('jeda', a.jeda_bab), item]
                sudah = True
            else:
                baru.append(item)
        if not sudah:
            baru.append(('jeda', a.jeda_bab))
        urut = baru

    def peta(t):
        acc = 0.0
        for item in urut:
            if item[0] == 'jeda':
                acc += item[1]
                continue
            _, s0, e0 = item
            if t < s0:
                return acc
            if t <= e0:
                return acc + t - s0
            acc += e0 - s0
        return acc

    # lompatan gambar di dalam klip yang sama (titik sambung yang bukan pergantian klip) dan awal bab
    lompatan, bab_baru, acc = [], [], 0.0
    for i, item in enumerate(urut):
        if item[0] == 'jeda':
            bab_baru.append(round(acc, 2))
            acc += item[1]
            continue
        _, s0, e0 = item
        acc += e0 - s0
        if i + 1 < len(urut) and urut[i + 1][0] == 'seg':
            s1 = urut[i + 1][1]
            if abs(s1 - e0) > 0.05 and not any(e0 - 0.1 <= k <= s1 + 0.1 for k in klip):
                lompatan.append(round(acc, 2))

    json.dump(pakai, open(os.path.join(a.keluar, 'potong.json'), 'w'))
    json.dump(lompatan, open(os.path.join(a.keluar, 'lompatan.json'), 'w'))
    json.dump(bab_baru, open(os.path.join(a.keluar, 'bab.json'), 'w'))

    r0 = jalan(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', a.video])
    lebar, tinggi = [int(v) for v in r0.stdout.strip().split(',')[:2]]
    fv = fa = cv = ca = ''
    for i, item in enumerate(urut):
        if item[0] == 'jeda':
            d = item[1]
            fv += f'color=c=black:s={lebar}x{tinggi}:r={fps:.3f}:d={d},format=yuv420p,setsar=1[v{i}];'
            fa += f'anullsrc=r=44100:cl=stereo,atrim=0:{d},asetpts=PTS-STARTPTS[a{i}];'
        else:
            _, s0, e0 = item
            fv += f'[0:v]trim={s0}:{e0},setpts=PTS-STARTPTS,format=yuv420p,setsar=1[v{i}];'
            fa += f'[1:a]atrim={s0}:{e0},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=stereo,afade=t=in:d=0.01,afade=t=out:st={max(0, e0 - s0 - 0.01)}:d=0.01[a{i}];'
        cv += f'[v{i}]'
        ca += f'[a{i}]'
    n = len(urut)
    fc = fv + fa + cv + f'concat=n={n}:v=1:a=0[v];' + ca + f'concat=n={n}:v=0:a=1[a]'
    host = os.path.join(a.keluar, 'host.mp4')
    vo = os.path.join(a.keluar, 'vo.mp3')
    r = jalan(['ffmpeg', '-v', 'error', '-y', '-i', a.video, '-i', sumber_suara, '-filter_complex', fc,
               '-map', '[v]', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', host,
               '-map', '[a]', '-c:a', 'libmp3lame', '-b:a', '192k', '-ar', '44100', vo])
    if r.returncode != 0:
        print(r.stderr)
        sys.exit(1)
    jalan(['ffmpeg', '-v', 'error', '-y', '-i', host, '-i', vo, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest',
           os.path.join(a.keluar, 'pratinjau.mp4')])

    if a.srt:
        blok = open(a.srt, encoding='utf-8-sig').read().strip().split('\n\n')
        ts = lambda x: int(x[:2]) * 3600 + int(x[3:5]) * 60 + float(x[6:].replace(',', '.'))  # noqa: E731

        def fmt(x):
            ms = int(round(x * 1000))
            return f'{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}'

        keluar, no = [], 0
        for b in blok:
            baris = b.split('\n')
            if len(baris) < 3 or '-->' not in baris[1]:
                continue
            s, e = [ts(x.strip()) for x in baris[1].split('-->')]
            if any(bs <= s and e <= be for bs, be in buang):
                continue
            ns, ne = peta(s), peta(e)
            if ne - ns < 0.05:
                continue
            no += 1
            keluar.append(f'{no}\n{fmt(ns)} --> {fmt(ne)}\n' + '\n'.join(baris[2:]) + '\n')
        open(os.path.join(a.keluar, 'srt_potong.srt'), 'w', encoding='utf-8').write('\n'.join(keluar))

    lama = sum((it[2] - it[1]) if it[0] == 'seg' else it[1] for it in urut)
    print(f'Durasi asli {total:.2f} s -> {lama:.2f} s ({len(pakai)} bagian).')
    print(f'Pergantian klip terdeteksi: {len(klip)}. Lompatan gambar di dalam klip (detik baru): {lompatan or "tidak ada"}')
    if bab_baru:
        print(f'Jeda bab disisipkan pada detik baru: {bab_baru} (masing-masing {a.jeda_bab} s)')
    print(f'host.mp4 {os.path.getsize(host) / 1e6:.1f} MB, vo.mp3, pratinjau.mp4' + (', srt_potong.srt' if a.srt else ''))


if __name__ == '__main__':
    main()
