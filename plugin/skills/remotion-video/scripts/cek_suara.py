#!/usr/bin/env python3
"""Memperkirakan jenis suara VO (pria atau wanita) dari tinggi nada, untuk memilih karakter yang berbicara.

Pemakaian:
    python3 cek_suara.py <vo.mp3> [vo.json]

Tanpa vo.json: satu perkiraan untuk seluruh VO.
Dengan vo.json (hasil buat_srt.py atau src/data/video.json): perkiraan per kalimat (cue), sehingga dialog
pria-wanita bisa dipetakan ke `bicara={[[dari, sampai], ...]}` tiap karakter.
Nada dasar median: < 150 Hz = PRIA, > 175 Hz = WANITA, di antaranya = RAGU (tanyakan pengguna).
Ini perkiraan; bila pengguna sudah menyebut suara VO, jawaban pengguna yang dipakai.
"""
import json
import subprocess
import sys

import numpy as np

SR = 16000


def baca(mp3):
    out = subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', mp3, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(out, dtype=np.int16).astype(np.float32) / 32768.0


def nada_bingkai(x):
    """Nada dasar (Hz) per bingkai 40 ms bersuara, lewat autokorelasi; bingkai sunyi dilewati."""
    n = int(0.04 * SR)
    hop = int(0.02 * SR)
    lo, hi = int(SR / 350), int(SR / 70)
    hasil = []
    if len(x) < n:
        return np.array([]), np.array([])
    energi = np.array([np.sqrt(np.mean(x[i:i + n] ** 2)) for i in range(0, len(x) - n, hop)])
    ambang = max(0.01, np.percentile(energi, 60) * 0.5)
    waktu = []
    for k, i in enumerate(range(0, len(x) - n, hop)):
        if energi[k] < ambang:
            continue
        f = x[i:i + n] * np.hanning(n)
        f = f - f.mean()
        ac = np.correlate(f, f, mode='full')[n - 1:]
        if ac[0] <= 0:
            continue
        seg = ac[lo:hi]
        j = int(np.argmax(seg))
        if seg[j] / ac[0] < 0.45:  # kurang periodik: bukan bunyi vokal
            continue
        hasil.append(SR / (lo + j))
        waktu.append(i / SR)
    return np.array(waktu), np.array(hasil)


def label(f0):
    if f0 is None or np.isnan(f0):
        return 'TIDAK TERBACA'
    if f0 < 150:
        return 'PRIA'
    if f0 > 175:
        return 'WANITA'
    return 'RAGU'


def main():
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    x = baca(sys.argv[1])
    w, f = nada_bingkai(x)
    semua = float(np.median(f)) if len(f) else float('nan')
    print(f'Seluruh VO: nada median {semua:.0f} Hz -> {label(semua)}')
    if len(sys.argv) > 2:
        cues = json.load(open(sys.argv[2], encoding='utf-8'))['cues']
        print(f'\n{"Cue":<5}{"Scene":<7}{"Detik":<14}{"Hz":>6}  Suara   Teks')
        hitung = {}
        for i, c in enumerate(cues, 1):
            m = (w >= c['from']) & (w <= c['to'])
            hz = float(np.median(f[m])) if m.sum() >= 5 else float('nan')
            lb = label(hz)
            hitung[lb] = hitung.get(lb, 0) + 1
            print(f'{i:<5}{c["scene"]:<7}{c["from"]:>5.1f}-{c["to"]:<7.1f}{hz:>6.0f}  {lb:<7} {c["text"][:50]}')
        print('\nRingkasan: ' + ', '.join(f'{k} {v}' for k, v in hitung.items()))
        if hitung.get('PRIA') and hitung.get('WANITA'):
            print('Ada suara pria dan wanita: kemungkinan dialog. Beri `bicara` per kalimat pada karakter yang sesuai.')


if __name__ == '__main__':
    main()
