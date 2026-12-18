#!/usr/bin/env python3
"""Membuat timing subtitle (SRT) dari SCRIPT + MP3, tanpa model pengenal suara.

Teks sudah ada di script, jadi yang dicari hanya waktunya:
1. Jeda hening di mp3 dideteksi dengan ffmpeg silencedetect.
2. Kalimat dibagikan ke jeda-jeda itu secara proporsional menurut jumlah huruf
   (pemrograman dinamis, jeda panjang lebih disukai sebagai batas kalimat).
3. Kalimat panjang (> 70 karakter atau > 6 detik) dipecah di batas frasa.
4. Aturan tampil: muncul 0,05 s sebelum frasa, hilang 0,2 s sesudahnya, minimal 1,8 s.

Pemakaian:
    python3 buat_srt.py <narasi.txt> <vo.mp3> <keluaran_prefix> [--noise -35] [--jeda 0.25] [--paksa]

VO adalah patokan. Sebelum membagi waktu, laju rata-rata (huruf per detik bicara) diperiksa. Bila script jauh
lebih panjang atau lebih pendek dari isi VO, skrip berhenti dengan kode 2 dan melaporkan perkiraan kalimat
terakhir yang ada di VO. Hapus (atau beri `//`) kalimat yang tidak diucapkan, lalu jalankan ulang.
`--paksa` melewati pemeriksaan ini (hanya bila pengguna memastikan script dan VO sama).

narasi.txt: narasi yang DIUCAPKAN, satu kalimat per baris, urut. Baris `#scene N` menandai awal scene.
DIALOG: awali kalimat dengan penanda suara `[pria]` atau `[wanita]` (penanda tidak masuk subtitle).
2.5.0-rc.2: `[pria:Rina]` / `[wanita:Budi]` menambah nama tokoh yang berbicara di layar (field `pembicara` di cue,
dipakai KarakterVektor pembicara="Rina" pada SUARA_KARAKTER 'berbicara' / 'campuran'); `[narator]` atau
`[narator:pria]` menandai kalimat narator. Bila dua kalimat
berurutan beda suara, batas kalimatnya dicari di titik pergantian nada pria/wanita (bukan hanya di jeda hening), dan jeda
pendek dideteksi lebih peka (-30 dB, 0,12 s). Kalimat yang suaranya tidak cocok dengan penandanya diberi tanda CEK.
Sejak 1.7.1 batas nada pria/wanita diambil dari VO itu sendiri (cek_suara.ambang_dialog), bukan angka tetap 160-165 Hz,
sehingga suara pria bernada agak tinggi tidak lagi memecah kalimatnya sendiri.
Istilah asing ditandai `*kata*` (dicetak miring di SRT; dikumpulkan ke istilahAsing).
Baris kosong dan baris yang diawali `//` diabaikan.

Keluaran:
    <prefix>.srt          subtitle siap pakai
    <prefix>.json         {voDuration, istilahAsing, cues:[{scene, from, to, text}]} untuk src/data/video.json
    <prefix>_tabel.txt    tabel waktu per kalimat + tanda CEK untuk diperiksa pengguna
"""
import json
import re
import subprocess
import sys

LAJU_WAJAR = 16.0  # huruf per detik bicara, narasi bahasa Indonesia
LAJU_MIN, LAJU_MAX = 11.0, 21.0
MAX_CHARS = 70
MAX_DUR = 6.0
MIN_TAMPIL = 1.8
LEAD = 0.15  # subtitle muncul sedikit sebelum suara, tidak pernah terlambat
TAIL = 0.2
GAP_MIN = 0.07
SAMBUNG = ['yang', 'dan', 'karena', 'padahal', 'tetapi', 'tapi', 'untuk', 'dengan', 'atau', 'saat', 'jika', 'ketika',
           'agar', 'sehingga', 'bahwa', 'sampai', 'supaya', 'lalu', 'kemudian']


def durasi(mp3):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3],
                         capture_output=True, text=True, check=True).stdout
    return float(out.strip())


def deteksi_hening(mp3, noise, jeda):
    err = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', mp3, '-af', f'silencedetect=noise={noise}dB:d={jeda}',
                          '-f', 'null', '-'], capture_output=True, text=True).stderr
    hening, mulai = [], None
    for line in err.splitlines():
        m = re.search(r'silence_start: ([\d.]+)', line)
        if m:
            mulai = float(m.group(1))
        m = re.search(r'silence_end: ([\d.]+)', line)
        if m and mulai is not None:
            hening.append((mulai, float(m.group(1))))
            mulai = None
    if mulai is not None:
        hening.append((mulai, durasi(mp3)))
    return hening


def baca_narasi(path):
    kalimat, scene, istilah = [], 1, []
    for raw in open(path, encoding='utf-8'):
        s = raw.strip()
        if not s or s.startswith('//'):
            continue
        m = re.match(r'#\s*scene\s+(\d+)', s, re.I)
        if m:
            scene = int(m.group(1))
            continue
        for t in re.findall(r'\*([^*]+)\*', s):
            if t.lower() not in istilah:
                istilah.append(t.lower())
        suara = None
        pembicara = None
        # 2.5.0-rc.2: [pria:Nama] / [wanita:Nama] = tokoh di layar yang berbicara; [narator] / [narator:pria] = narator.
        m = re.match(r'\[(pria|wanita|p|w|l|laki-laki|perempuan|narator)(?::\s*([^\]]+))?\]\s*', s, re.I)
        if m:
            jenis = m.group(1).lower()
            nama = (m.group(2) or '').strip()
            if jenis == 'narator':
                pembicara = 'narator'
                if nama.lower() in ('pria', 'p', 'l', 'laki-laki'):
                    suara = 'P'
                elif nama.lower() in ('wanita', 'w', 'perempuan'):
                    suara = 'W'
            else:
                suara = 'P' if jenis in ('pria', 'p', 'l', 'laki-laki') else 'W'
                pembicara = nama or None
            s = s[m.end():]
        kalimat.append({'scene': scene, 'mark': s, 'text': s.replace('*', ''), 'suara': suara, 'pembicara': pembicara})
    return kalimat, istilah


def bobot(teks):
    # huruf + jeda kecil untuk koma (pembaca berhenti sejenak)
    return max(1, len(re.sub(r'[^0-9A-Za-zÀ-ÿ]', '', teks)) + 3 * teks.count(','))


BATAS_NADA = [162.0]  # batas pria/wanita (Hz); diganti batas dari VO itu sendiri bila dialognya jelas


def jejak_nada(mp3):
    """(waktu, Hz) bingkai bersuara, memakai cek_suara.py. None bila numpy tidak ada.
    Sejak 1.7.1 batas pria/wanita diambil dari VO (cek_suara.ambang_dialog) bila ada dua kelompok nada yang jelas."""
    try:
        import os
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        import cek_suara
        nada = cek_suara.nada_bingkai(cek_suara.baca(mp3))
        amb = cek_suara.ambang_dialog(nada[1], nada[0])
        if amb:
            BATAS_NADA[0] = amb[0]
            print(f'Batas nada pria/wanita dari VO: {amb[0]:.0f} Hz (kelompok {amb[1]:.0f} dan {amb[2]:.0f} Hz).')
        return nada
    except Exception as e:  # noqa: BLE001
        print(f'Jejak nada tidak bisa dibuat ({e}); batas dialog hanya dari jeda.')
        return None


def kelas_nada(nada, a, b):
    """'P', 'W', atau None untuk rentang waktu a..b."""
    if nada is None:
        return None
    w, f = nada
    m = (w >= a) & (w <= b)
    if m.sum() < 4:
        return None
    import numpy as np
    hz = float(np.median(f[m]))
    return 'P' if hz < BATAS_NADA[0] / 1.03 else 'W' if hz > BATAS_NADA[0] * 1.03 else None


def titik_ganti(nada, t0, t1):
    """Titik pergantian suara pria/wanita (tanpa harus ada jeda): [(t, dari, ke)]."""
    if nada is None or len(nada[0]) < 10:
        return []
    import numpy as np
    w, f = nada
    m = (w >= t0) & (w <= t1)
    w, f = w[m], f[m]
    kls = (f > BATAS_NADA[0]).astype(float)  # 1 = wanita
    r = 7  # haluskan ±7 bingkai bersuara (sekitar 0,3 detik)
    halus = np.array([np.median(kls[max(0, i - r):i + r + 1]) for i in range(len(kls))])
    hasil = []
    for i in range(1, len(halus)):
        if halus[i] != halus[i - 1] and halus[i] in (0, 1) and halus[i - 1] in (0, 1):
            dekat = np.where(np.abs(w - w[i]) < 0.45)[0]
            if len(dekat) > 1:
                g = int(np.argmax(np.diff(w[dekat])))
                t = float((w[dekat][g] + w[dekat][g + 1]) / 2)
            else:
                t = float(w[i])
            a, b = ('W', 'P') if halus[i - 1] == 1 else ('P', 'W')
            if not hasil or t - hasil[-1][0] > 0.8:
                hasil.append((t, a, b))
    return hasil


def pilih_batas(n_kalimat, bobot_kal, hening, t0, t1, suara=None, nada=None, ganti=()):
    """Pilih n-1 jeda (urut) sebagai batas kalimat. Kembalikan daftar (awal, akhir) waktu bicara per kalimat."""
    # waktu bicara kumulatif
    total_bicara = (t1 - t0) - sum(max(0, min(e, t1) - max(s, t0)) for s, e in hening)

    def bicara_sampai(t):
        hen = sum(max(0, min(e, t) - max(s, t0)) for s, e in hening if s < t)
        return max(0.0, (t - t0) - hen)

    W = sum(bobot_kal)
    target = []
    acc = 0
    for w in bobot_kal[:-1]:
        acc += w
        target.append(acc / W)
    # kandidat: jeda nyata di antara bicara (+ titik buatan bila jeda kurang)
    kand = [(s, e, (e - s)) for s, e in hening if s > t0 + 0.05 and e < t1 - 0.05]
    # dialog: titik pergantian suara juga kandidat batas
    for tg, _, _ in ganti:
        if not any(s - 0.15 <= tg <= e + 0.15 for s, e, _ in kand):
            kand.append((tg, tg, 0.0))
    kand.sort()
    arah = [(kelas_nada(nada, s - 0.8, s), kelas_nada(nada, e, e + 0.8)) for s, e, _ in kand] if nada is not None else [(None, None)] * len(kand)
    q = [bicara_sampai(s) / max(total_bicara, 1e-6) for s, _, _ in kand]
    K, N = len(kand), n_kalimat - 1
    if N == 0:
        return [(t0, t1)], []
    INF = float('inf')
    # biaya: selisih proporsi (dalam detik bicara) kuadrat, dikurangi bonus jeda panjang
    def biaya(i, k):
        dev = (q[k] - target[i]) * total_bicara
        c = dev * dev - 0.8 * min(kand[k][2], 1.2)
        if suara and nada is not None:
            mau = (suara[i], suara[i + 1])
            ada = arah[k]
            if mau[0] and mau[1] and mau[0] != mau[1]:
                # batas antar pembicara: harus di pergantian nada yang arahnya sama
                c += -8.0 if ada == mau else 40.0
            elif ada[0] and ada[1] and ada[0] != ada[1]:
                c += 25.0  # pergantian nada di tengah kalimat satu pembicara: hindari
        return c
    if K >= N:
        dp = [[INF] * K for _ in range(N)]
        bk = [[-1] * K for _ in range(N)]
        for k in range(K):
            dp[0][k] = biaya(0, k)
        for i in range(1, N):
            best, arg = INF, -1
            for k in range(K):
                if k - 1 >= 0 and dp[i - 1][k - 1] < best:
                    best, arg = dp[i - 1][k - 1], k - 1
                if best < INF:
                    dp[i][k] = best + biaya(i, k)
                    bk[i][k] = arg
        k = min(range(K), key=lambda kk: dp[N - 1][kk])
        pilih = [0] * N
        for i in range(N - 1, -1, -1):
            pilih[i] = k
            k = bk[i][k]
        batas = [(kand[k][0], kand[k][1]) for k in pilih]
    else:
        # jeda terlalu sedikit: potong proporsional waktu bicara
        batas = []
        for tg in target:
            lo, hi = t0, t1
            for _ in range(40):
                mid = (lo + hi) / 2
                if bicara_sampai(mid) / total_bicara < tg:
                    lo = mid
                else:
                    hi = mid
            batas.append((lo, lo))
    waktu = []
    awal = t0
    for s, e in batas:
        waktu.append((awal, s))
        awal = e
    waktu.append((awal, t1))
    # deviasi untuk laporan (detik)
    dev = []
    for i, (s, _) in enumerate(batas):
        dev.append(abs(bicara_sampai(s) - target[i] * total_bicara))
    return waktu, dev


def pecah_frasa(teks):
    """Pecah kalimat panjang di koma atau sebelum kata sambung, paling dekat ke tengah."""
    if len(teks) <= MAX_CHARS:
        return [teks]
    kata = teks.split(' ')
    tengah = len(teks) / 2
    best, bd, pos = -1, 1e9, 0
    for i, w in enumerate(kata):
        if i > 0:
            prev = kata[i - 1]
            ok = prev.endswith(',') or re.sub(r'[^a-z]', '', w.lower()) in SAMBUNG
            if ok and abs(pos - tengah) < bd:
                best, bd = i, abs(pos - tengah)
        pos += len(w) + 1
    if best < 0:
        pos = 0
        for i, w in enumerate(kata):
            if i > 0 and abs(pos - tengah) < bd:
                best, bd = i, abs(pos - tengah)
            pos += len(w) + 1
    a, b = ' '.join(kata[:best]), ' '.join(kata[best:])
    return pecah_frasa(a) + pecah_frasa(b)


def potong_waktu(frasa, awal, akhir, hening):
    """Bagi rentang kalimat ke frasa: proporsional huruf, ditarik ke jeda hening terdekat (<= 0,6 s)."""
    if len(frasa) == 1:
        return [(awal, akhir)]
    W = sum(bobot(f) for f in frasa)
    hasil, mulai, acc = [], awal, 0
    for f in frasa[:-1]:
        acc += bobot(f)
        t = awal + (akhir - awal) * acc / W
        dekat = [(s, e) for s, e in hening if awal < s < akhir and abs((s + e) / 2 - t) <= 0.6]
        if dekat:
            s, e = min(dekat, key=lambda se: abs((se[0] + se[1]) / 2 - t))
            hasil.append((mulai, s))
            mulai = e
        else:
            hasil.append((mulai, t))
            mulai = t
    hasil.append((mulai, akhir))
    return hasil


def rapikan_teks(frasa_list):
    """Potongan lanjutan kalimat diawali huruf kecil (kecuali nama), titik hanya di akhir kalimat."""
    out = []
    for i, f in enumerate(frasa_list):
        t = f.strip()
        if i < len(frasa_list) - 1:
            t = t.rstrip(',')
        out.append(t)
    return out


def ke_srt_waktu(t):
    ms = int(round(t * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f'{h:02d}:{m:02d}:{s:02d},{ms:03d}'


def main():
    args = sys.argv[1:]
    if len(args) < 3:
        sys.exit(__doc__)
    narasi, mp3, prefix = args[:3]
    noise = float(args[args.index('--noise') + 1]) if '--noise' in args else -35
    jeda = float(args[args.index('--jeda') + 1]) if '--jeda' in args else 0.25

    D = durasi(mp3)
    hening = deteksi_hening(mp3, noise, jeda)
    t0 = hening[0][1] if hening and hening[0][0] <= 0.3 else 0.0
    t1 = hening[-1][0] if hening and hening[-1][1] >= D - 0.3 else D
    kalimat, istilah = baca_narasi(narasi)
    if not kalimat:
        sys.exit('narasi.txt kosong')
    bobot_kal = [bobot(k['text']) for k in kalimat]
    bicara = (t1 - t0) - sum(max(0, min(e, t1) - max(s, t0)) for s, e in hening)
    laju = sum(bobot_kal) / max(bicara, 0.01)
    print(f'Laju rata-rata: {laju:.1f} huruf per detik bicara (wajar {LAJU_MIN:.0f}-{LAJU_MAX:.0f}); bicara {bicara:.1f} s dari mp3 {D:.1f} s.')
    if not (LAJU_MIN <= laju <= LAJU_MAX) and '--paksa' not in args:
        if laju > LAJU_MAX:
            muat = LAJU_WAJAR * bicara
            acc, akhir = 0, len(kalimat) - 1
            for i, w in enumerate(bobot_kal):
                acc += w
                if acc > muat:
                    akhir = max(0, i - 1)
                    break
            k = kalimat[akhir]
            print(f'SCRIPT LEBIH PANJANG DARI VO: VO kira-kira hanya memuat {min(100, round(100 * muat / sum(bobot_kal)))}% script.')
            print(f'Perkiraan kalimat terakhir yang ada di VO: kalimat {akhir + 1} (scene {k["scene"]}): "{k["text"][:70]}"')
            print(f'{len(kalimat) - akhir - 1} kalimat sesudahnya mungkin tidak diucapkan. Ini perkiraan dari laju bicara, bukan pengenal suara.')
        else:
            print(f'VO LEBIH PANJANG DARI SCRIPT: VO kira-kira memuat {round(100 * LAJU_WAJAR * bicara / sum(bobot_kal))}% isi script; ada ucapan yang tidak tertulis di script.')
        print('Berhenti tanpa menulis keluaran. Tanyakan ke pengguna, sesuaikan narasi.txt dengan VO, lalu jalankan ulang (atau --paksa bila pengguna memastikan sama).')
        sys.exit(2)
    suara = [k['suara'] for k in kalimat]
    dialog = any(a and b and a != b for a, b in zip(suara, suara[1:]))
    nada, ganti = None, []
    if dialog:
        peka = deteksi_hening(mp3, max(noise, -30), min(jeda, 0.12))
        gabung = sorted(hening + [h for h in peka if not any(min(h[1], g[1]) > max(h[0], g[0]) for g in hening)])
        hening = gabung
        nada = jejak_nada(mp3)
        ganti = titik_ganti(nada, t0, t1)
        print(f'Dialog: {sum(1 for a, b in zip(suara, suara[1:]) if a and b and a != b)} pergantian pembicara di narasi, '
              f'{len(ganti)} pergantian nada pria/wanita terdeteksi di VO.')
    waktu, dev = pilih_batas(len(kalimat), bobot_kal, hening, t0, t1, suara if dialog else None, nada, ganti)

    potongan = []  # (scene, mulai, selesai, teks, teks_bertanda)
    tabel = []
    for i, k in enumerate(kalimat):
        a, b = waktu[i]
        cek = []
        if b - a < 1.5:
            cek.append('kalimat < 1,5 s')
        if i < len(dev) and dev[i] > 2:
            cek.append(f'batas bergeser {dev[i]:.1f} s dari perkiraan')
        if dialog and k['suara']:
            terdengar = kelas_nada(nada, a, b)
            if terdengar and terdengar != k['suara']:
                cek.append(f"suara terdengar {'pria' if terdengar == 'P' else 'wanita'}, penanda {'pria' if k['suara'] == 'P' else 'wanita'}")
        laju = len(k['text']) / max(b - a, 0.01)
        if laju > 22 or laju < 7:
            cek.append(f'kecepatan bicara tidak wajar ({laju:.0f} huruf/s)')
        tabel.append(f"{i + 1:3d} | scene {k['scene']:2d} | {a:7.2f} - {b:7.2f} | {k['text']}" + (f"   [CEK: {'; '.join(cek)}]" if cek else ''))
        frasa_m = pecah_frasa(k['mark'])
        if b - a > MAX_DUR and len(frasa_m) == 1 and ',' in k['mark']:
            frasa_m = [p.strip() + (',' if j < k['mark'].count(',') else '') for j, p in enumerate(k['mark'].split(','))]
        frasa_m = rapikan_teks(frasa_m)
        for (fa, fb), fm in zip(potong_waktu([f.replace('*', '') for f in frasa_m], a, b, hening), frasa_m):
            potongan.append([k['scene'], fa, fb, fm.replace('*', ''), fm, k['pembicara']])

    # aturan tampil subtitle
    for j, p in enumerate(potongan):
        nxt = potongan[j + 1][1] - LEAD if j + 1 < len(potongan) else D
        p[1] = max(0.0, p[1] - LEAD)
        p[2] = min(p[2] + TAIL, nxt - GAP_MIN)
        if p[2] - p[1] < MIN_TAMPIL:
            p[2] = max(p[2], min(p[1] + MIN_TAMPIL, nxt - GAP_MIN))
    # sambung jeda < 0,4 s antar potongan
    for j in range(len(potongan) - 1):
        nxt = potongan[j + 1][1]
        if 0 < nxt - potongan[j][2] < 0.4:
            potongan[j][2] = nxt - 0.01

    with open(prefix + '.srt', 'w', encoding='utf-8') as f:
        for j, (_, a, b, _, m, _p) in enumerate(potongan, 1):
            teks = re.sub(r'\*([^*]+)\*', r'<i>\1</i>', m)
            f.write(f'{j}\n{ke_srt_waktu(a)} --> {ke_srt_waktu(b)}\n{teks}\n\n')
    with open(prefix + '.json', 'w', encoding='utf-8') as f:
        json.dump({'voDuration': round(D, 3), 'istilahAsing': istilah,
                   'cues': [dict({'scene': s, 'from': round(a, 3), 'to': round(b, 3), 'text': t}, **({'pembicara': pb} if pb else {}))
                            for s, a, b, t, _, pb in potongan]},
                  f, ensure_ascii=False, indent=1)
    with open(prefix + '_tabel.txt', 'w', encoding='utf-8') as f:
        f.write(f'Durasi mp3 {D:.2f} s, bicara {t0:.2f} - {t1:.2f} s, {len(hening)} jeda terdeteksi (noise {noise} dB, min {jeda} s)\n')
        f.write('\n'.join(tabel) + '\n')
    print(open(prefix + '_tabel.txt', encoding='utf-8').read())
    print(f'{len(potongan)} potongan subtitle -> {prefix}.srt, {prefix}.json')


if __name__ == '__main__':
    main()
