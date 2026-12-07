#!/usr/bin/env python3
"""Memperkirakan jenis suara VO (pria atau wanita) dari tinggi nada, untuk memilih karakter yang berbicara.

Pemakaian:
    python3 cek_suara.py <vo.mp3> [vo.json]

Tanpa vo.json: satu perkiraan untuk seluruh VO.
Dengan vo.json (hasil buat_srt.py atau src/data/video.json): perkiraan per kalimat (cue), sehingga dialog
pria-wanita bisa dipetakan ke `bicara={[[dari, sampai], ...]}` tiap karakter.
Nada dasar median: < 150 Hz = PRIA, > 175 Hz = WANITA, di antaranya = RAGU (tanyakan pengguna).
Sejak 1.7.1: bila VO berisi dua kelompok nada yang jelas terpisah (dialog), batas pria/wanita diambil dari VO itu
sendiri (titik tengah kedua kelompok), sehingga suara pria bernada agak tinggi (150-175 Hz) tidak lagi RAGU.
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


def ambang_dialog(f, w=None):
    """Batas nada pria/wanita dari VO itu sendiri bila ada dua kelompok nada yang jelas (dialog).

    Bingkai bersuara dikelompokkan per potongan ucapan (terpisah jeda > 0,2 s, butuh waktu `w`), lalu median tiap
    potongan dibagi dua kelompok (2-means pada log nada, berbobot jumlah bingkai). Dipakai hanya bila kedua pusat
    berjarak >= 1,3x, kelompok kecil >= 5% bingkai, pusat rendah < 185 Hz dan pusat tinggi > 170 Hz.
    Kembalikan (batas, pusat_rendah, pusat_tinggi) atau None (satu jenis suara).
    """
    if f is None or len(f) < 50:
        return None
    f = np.asarray(f, dtype=float)
    if w is not None and len(w) == len(f):
        w = np.asarray(w, dtype=float)
        putus = np.where(np.diff(w) > 0.2)[0] + 1
        potong = [p for p in np.split(np.arange(len(f)), putus) if len(p) >= 5]
        nilai = np.log(np.array([np.median(f[p]) for p in potong]))
        bobot = np.array([len(p) for p in potong], dtype=float)
    else:
        nilai, bobot = np.log(f), np.ones(len(f))
    if len(nilai) < 2:
        return None
    a, b = nilai.min(), nilai.max()
    for _ in range(50):
        bawah = np.abs(nilai - a) <= np.abs(nilai - b)
        if bawah.all() or (~bawah).all():
            return None
        a2 = np.average(nilai[bawah], weights=bobot[bawah])
        b2 = np.average(nilai[~bawah], weights=bobot[~bawah])
        if abs(a2 - a) < 1e-5 and abs(b2 - b) < 1e-5:
            break
        a, b = a2, b2
    lo, hi = float(np.exp(a)), float(np.exp(b))
    porsi = min(bobot[bawah].sum(), bobot[~bawah].sum()) / bobot.sum()
    if hi / lo < 1.3 or porsi < 0.05 or lo >= 185 or hi <= 170:
        return None
    return float(np.sqrt(lo * hi)), lo, hi


def label(f0, batas=None):
    if f0 is None or np.isnan(f0):
        return 'TIDAK TERBACA'
    if batas:
        if f0 < batas / 1.06:
            return 'PRIA'
        if f0 > batas * 1.06:
            return 'WANITA'
        return 'RAGU'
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
        amb = ambang_dialog(f, w)
        batas = amb[0] if amb else None
        if amb:
            print(f'Dua kelompok nada: sekitar {amb[1]:.0f} Hz dan {amb[2]:.0f} Hz. Batas pria/wanita untuk VO ini: {amb[0]:.0f} Hz.')
        print(f'\n{"Cue":<5}{"Scene":<7}{"Detik":<14}{"Hz":>6}  Suara   Teks')
        hitung = {}
        for i, c in enumerate(cues, 1):
            m = (w >= c['from']) & (w <= c['to'])
            hz = float(np.median(f[m])) if m.sum() >= 5 else float('nan')
            lb = label(hz, batas)
            hitung[lb] = hitung.get(lb, 0) + 1
            print(f'{i:<5}{c["scene"]:<7}{c["from"]:>5.1f}-{c["to"]:<7.1f}{hz:>6.0f}  {lb:<7} {c["text"][:50]}')
        print('\nRingkasan: ' + ', '.join(f'{k} {v}' for k, v in hitung.items()))
        if hitung.get('PRIA') and hitung.get('WANITA'):
            print('Ada suara pria dan wanita: kemungkinan dialog. Beri `bicara` per kalimat pada karakter yang sesuai.')


if __name__ == '__main__':
    main()
