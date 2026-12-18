#!/usr/bin/env python3
"""Mengukur jeda hening di VO dan menyisipkan jeda tambahan TEPAT di titik hening (v2.4.0).

Dipakai di langkah storyboard (Mode A): batas adegan diukur dari jeda hening mp3, dan bila storyboard butuh waktu
baca lebih panjang, jeda disisipkan di titik hening yang sudah ada. Kata, urutan, dan tempo VO TIDAK berubah:
tidak ada potongan di tengah ucapan dan tidak ada peregangan waktu.

Pemakaian:
  python3 jeda_vo.py ukur <vo.mp3> [--db -38] [--min 0.15] [--json hening.json]
      Daftar jeda hening (mulai, selesai, lama, titik tengah). Titik tengah = kandidat batas adegan.

  python3 jeda_vo.py sisip <vo.mp3> <keluar.mp3> --di 12.4:1.5,31.0:2 [--cari 0.6] [--db -38] [--min 0.15]
                     [--json video.json] [--srt vo.srt] [--isi suasana|hening]
      Menyisipkan jeda: 12.4:1.5 = tambah 1,5 detik di jeda hening terdekat dari detik 12,4 (waktu ASLI).
      --cari   jarak maksimal (detik) dari titik yang diminta ke jeda hening. Bila tidak ada jeda hening di
               rentang itu, skrip BERHENTI (kode 2) dan tidak menulis apa pun: pilih titik lain dari `ukur`.
      --isi    suasana (bawaan) = jeda diisi derau ruang dari jeda itu sendiri (diulang dengan silang-pudar),
               jadi tidak terdengar "lubang"; hening = sunyi digital.
      --json   video.json / vo.json yang cue-nya (from/to dalam detik) dipetakan ke waktu baru -> <nama>_jeda.json
               (voDuration ikut diperbarui).
      --srt    SRT yang dipetakan ke waktu baru -> <nama>_jeda.srt.
  Keluaran tambahan: peta_jeda.json di folder <keluar.mp3> berisi titik sisip (waktu asli dan waktu baru) dan
  rumus pemetaan, untuk menggeser waktu storyboard.

Butuh ffmpeg dan numpy.
"""
import argparse
import json
import math
import os
import re
import subprocess
import sys

import numpy as np

SR = 44100


def durasi(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path],
                         capture_output=True, text=True, check=True).stdout
    return float(out.strip())


def cari_hening(path, db, minimal):
    err = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', f'silencedetect=noise={db}dB:d={minimal}',
                          '-f', 'null', '-'], capture_output=True, text=True).stderr
    hening, mulai = [], None
    for line in err.splitlines():
        m = re.search(r'silence_start: (-?[\d.]+)', line)
        if m:
            mulai = max(0.0, float(m.group(1)))
        m = re.search(r'silence_end: ([\d.]+)', line)
        if m and mulai is not None:
            hening.append((mulai, float(m.group(1))))
            mulai = None
    if mulai is not None:
        hening.append((mulai, durasi(path)))
    return hening


def baca_pcm(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32)


def tulis_mp3(pcm, path):
    data = np.clip(pcm, -32768, 32767).astype(np.int16).tobytes()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ac', '1', '-ar', str(SR), '-i', '-',
                    '-codec:a', 'libmp3lame', '-b:a', '192k', path], input=data, check=True)


def isi_suasana(potongan, n):
    """Derau ruang sepanjang n sampel dari potongan hening, diulang dengan silang-pudar 30 ms."""
    if len(potongan) < SR * 0.08:
        return np.zeros(n, dtype=np.float32)
    x = int(SR * 0.03)
    hasil = np.zeros(0, dtype=np.float32)
    naik = np.linspace(0, 1, x, dtype=np.float32)
    while len(hasil) < n:
        if len(hasil) == 0:
            hasil = potongan.copy()
        else:
            campur = hasil[-x:] * (1 - naik) + potongan[:x] * naik
            hasil = np.concatenate([hasil[:-x], campur, potongan[x:]])
    return hasil[:n]


def peta_waktu(titik):
    """titik = [(waktu_asli, tambah)] urut; mengembalikan fungsi waktu_asli -> waktu_baru."""
    def f(t):
        return t + sum(tb for ta, tb in titik if ta <= t + 1e-9)
    return f


def ke_srt(t):
    ms = int(round(t * 1000))
    return f'{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}'


def dari_srt(s):
    h, m, rest = s.split(':')
    d, ms = rest.split(',')
    return int(h) * 3600 + int(m) * 60 + int(d) + int(ms) / 1000


def perintah_ukur(a):
    hening = cari_hening(a.mp3, a.db, a.min)
    total = durasi(a.mp3)
    print(f'VO {total:.2f} detik, {len(hening)} jeda hening (>= {a.min} detik, ambang {a.db} dB)\n')
    print(f'{"No":>3}  {"Mulai":>7}  {"Selesai":>7}  {"Lama":>5}  {"Tengah":>7}')
    for i, (m, s) in enumerate(hening, 1):
        print(f'{i:>3}  {m:7.2f}  {s:7.2f}  {s - m:5.2f}  {(m + s) / 2:7.2f}')
    if a.json:
        json.dump({'durasi': total, 'hening': [{'mulai': round(m, 3), 'selesai': round(s, 3), 'tengah': round((m + s) / 2, 3)} for m, s in hening]},
                  open(a.json, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print(f'\nDitulis: {a.json}')


def perintah_sisip(a):
    minta = []
    for bagian in a.di.split(','):
        bagian = bagian.strip()
        if not bagian:
            continue
        t, tb = bagian.split(':')
        minta.append((float(t), float(tb)))
    if not minta:
        raise SystemExit('--di kosong')
    hening = cari_hening(a.mp3, a.db, a.min)
    pcm = baca_pcm(a.mp3)
    titik = []
    gagal = []
    for t, tb in sorted(minta):
        calon = [(m, s) for m, s in hening if m - a.cari <= t <= s + a.cari]
        if not calon:
            gagal.append(t)
            continue
        m, s = min(calon, key=lambda h: 0 if h[0] <= t <= h[1] else min(abs(t - h[0]), abs(t - h[1])))
        tengah = (m + s) / 2
        if not math.isfinite(tb) or tb <= 0 or round(tb*SR) < 1:
            raise SystemExit('Durasi jeda harus positif dan minimal satu sampel.')
        if any(round(item[0]*SR)==round(tengah*SR) for item in titik):
            raise SystemExit(f'Dua permintaan memilih jeda yang sama di {tengah:.3f}. Gabungkan setelah dikonfirmasi.')
        titik.append((tengah, tb, m, s, t))
    if gagal:
        print('BERHENTI: tidak ada jeda hening di dekat detik ' + ', '.join(f'{g:g}' for g in gagal) +
              f' (rentang cari ±{a.cari} detik). Jalankan `ukur` lalu pilih titik tengah jeda yang ada.')
        sys.exit(2)
    potong = []
    awal = 0
    for tengah, tb, m, s, _ in titik:
        i = int(round(tengah * SR))
        potong.append(pcm[awal:i])
        n = int(round(tb * SR))
        if a.isi == 'hening':
            potong.append(np.zeros(n, dtype=np.float32))
        else:
            # derau ruang dari bagian tengah jeda itu sendiri (hindari tepi yang masih berisi ekor suara)
            pinggir = min(0.08, (s - m) / 4)
            sumber = pcm[int((m + pinggir) * SR):int((s - pinggir) * SR)]
            potong.append(isi_suasana(sumber, n))
        awal = i
    potong.append(pcm[awal:])
    hasil = np.concatenate(potong)
    tulis_mp3(hasil, a.keluar)
    titik_peta = [(tg, tb) for tg, tb, *_ in titik]
    f = peta_waktu(titik_peta)
    folder = os.path.dirname(os.path.abspath(a.keluar))
    lama_asli = len(pcm) / SR
    lama_baru = len(hasil) / SR
    json.dump({
        'durasiAsli': round(lama_asli, 3),
        'durasiBaru': round(lama_baru, 3),
        'sisip': [{'diminta': d, 'waktuAsli': round(tg, 3), 'tambah': tb, 'waktuBaru': round(f(tg) - tb, 3), 'hening': [round(m, 3), round(s, 3)]}
                  for tg, tb, m, s, d in titik],
        'rumus': 'waktu_baru = waktu_asli + jumlah tambah dari semua titik sisip yang waktuAsli <= waktu_asli',
    }, open(os.path.join(folder, 'peta_jeda.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f'VO {lama_asli:.2f} -> {lama_baru:.2f} detik (+{lama_baru - lama_asli:.2f}). Kata dan tempo tidak berubah.\n')
    print(f'{"Diminta":>8}  {"Jeda asli":>15}  {"Sisip di":>8}  {"Tambah":>6}  {"Waktu baru":>10}')
    for tg, tb, m, s, d in titik:
        print(f'{d:8.2f}  {m:7.2f}-{s:7.2f}  {tg:8.2f}  {tb:6.2f}  {f(tg) - tb:10.2f}')
    if a.json:
        v = json.load(open(a.json, encoding='utf-8'))
        for c in v.get('cues', []):
            c['from'] = round(f(c['from']), 3)
            c['to'] = round(f(c['to']), 3)
        if 'voDuration' in v:
            v['voDuration'] = round(lama_baru, 2)
        v.pop('selaras', None)
        keluar = re.sub(r'\.json$', '', a.json) + '_jeda.json'
        json.dump(v, open(keluar, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print(f'Cue dipetakan: {keluar}')
    if a.srt:
        teks = open(a.srt, encoding='utf-8-sig').read()
        teks = re.sub(r'(\d\d:\d\d:\d\d,\d{3}) --> (\d\d:\d\d:\d\d,\d{3})',
                      lambda m: f'{ke_srt(f(dari_srt(m.group(1))))} --> {ke_srt(f(dari_srt(m.group(2))))}', teks)
        keluar = re.sub(r'\.srt$', '', a.srt) + '_jeda.srt'
        open(keluar, 'w', encoding='utf-8').write(teks)
        print(f'SRT dipetakan: {keluar}')
    print(f'Peta: {os.path.join(folder, "peta_jeda.json")}')


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest='perintah', required=True)
    u = sub.add_parser('ukur')
    u.add_argument('mp3')
    u.add_argument('--db', type=float, default=-38.0)
    u.add_argument('--min', type=float, default=0.15)
    u.add_argument('--json')
    s = sub.add_parser('sisip')
    s.add_argument('mp3')
    s.add_argument('keluar')
    s.add_argument('--di', required=True)
    s.add_argument('--cari', type=float, default=0.6)
    s.add_argument('--db', type=float, default=-38.0)
    s.add_argument('--min', type=float, default=0.15)
    s.add_argument('--isi', choices=['suasana', 'hening'], default='suasana')
    s.add_argument('--json')
    s.add_argument('--srt')
    a = p.parse_args()
    if a.perintah == 'ukur':
        perintah_ukur(a)
    else:
        perintah_sisip(a)


if __name__ == '__main__':
    main()
