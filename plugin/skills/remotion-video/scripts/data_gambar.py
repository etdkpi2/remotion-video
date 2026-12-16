#!/usr/bin/env python3
"""Membuat src/data/gambar.json dari gambar di public/gambar/.

Pemakaian:
    python3 data_gambar.py <folder public/gambar> <src/data/gambar.json>

Per file: ukuran asli (w, h), transparan, kotak isi (bagian tidak transparan),
titik tengah kaki (kakiX), tebakan peran (karakter, objek, foto), dan tebakan arah hadap.
Bila file json sudah ada, nilai `peran` dan `hadap` yang sudah dibetulkan tangan dipertahankan
(tandai dengan "tetap": true). Periksa hasil tebakan sebelum membangun scene.
"""
import json
import os
import re
import sys

from PIL import Image

EKSTENSI = ('.png', '.jpg', '.jpeg', '.webp')
KATA_KARAKTER = ('pria', 'wanita', 'orang', 'karakter', 'tokoh', 'kasir', 'staf', 'staff', 'pegawai',
                 'karyawan', 'man', 'woman', 'person', 'people', 'char', 'maskot', 'mascot', 'anak', 'ibu', 'bapak')


def analisis(path):
    im = Image.open(path)
    im.load()
    w, h = im.size
    rgba = im.convert('RGBA')
    a = rgba.getchannel('A')
    lo, _ = a.getextrema()
    transparan = lo < 250
    if not transparan:
        return {'w': w, 'h': h, 'transparan': False, 'isi': {'x': 0, 'y': 0, 'w': w, 'h': h},
                'kakiX': w // 2, 'hadap': 'depan'}

    m = a.point(lambda v: 255 if v > 16 else 0)
    bbox = m.getbbox() or (0, 0, w, h)
    x0, y0, x1, y1 = bbox
    iw, ih = x1 - x0, y1 - y0

    # titik tengah kaki: rata-rata kolom berisi di 6% baris paling bawah bagian isi
    kecil = m.crop(bbox)
    sk = min(1.0, 400 / max(iw, ih))
    kecil = kecil.resize((max(1, int(iw * sk)), max(1, int(ih * sk))))
    kw, kh = kecil.size
    px = kecil.load()
    pita = max(1, int(kh * 0.06))
    xs = [x for y in range(kh - pita, kh) for x in range(kw) if px[x, y] > 0]
    kaki = (sum(xs) / len(xs)) if xs else kw / 2
    kakiX = round(x0 + kaki / sk)

    # tebakan arah hadap: sisi tempat lengan atau badan menjulur paling jauh dari kaki (bagian atas 70%)
    kiri_max = kanan_max = 0.0
    for y in range(0, int(kh * 0.7)):
        for x in range(kw):
            if px[x, y] > 0:
                if x < kaki:
                    kiri_max = max(kiri_max, kaki - x)
                else:
                    kanan_max = max(kanan_max, x - kaki)
    if max(kiri_max, kanan_max) < 1 or max(kiri_max, kanan_max) / max(1.0, min(kiri_max, kanan_max)) < 1.25:
        hadap = 'depan'
    else:
        hadap = 'kanan' if kanan_max > kiri_max else 'kiri'

    return {'w': w, 'h': h, 'transparan': True, 'isi': {'x': x0, 'y': y0, 'w': iw, 'h': ih},
            'kakiX': kakiX, 'hadap': hadap}


def tebak_peran(nama, d):
    if not d['transparan']:
        return 'foto'
    kata = set(re.split(r'[^a-z]+', os.path.splitext(nama.lower())[0]))
    if kata & set(KATA_KARAKTER):
        return 'karakter'
    return 'objek'


def perlu_cek(nama, d):
    """Tebakan yang sering meleset: bentuk tinggi tanpa kata kunci (bisa orang, bisa botol),
    dan karakter yang arah hadapnya tertebak kiri/kanan (pose menyapa sering salah)."""
    if d['peran'] == 'objek' and d['isi']['h'] > 1.6 * d['isi']['w']:
        return 'bentuk tinggi tanpa kata kunci karakter: orang atau benda?'
    if d['peran'] == 'karakter' and d['hadap'] != 'depan':
        return 'arah hadap hanya tebakan, cocokkan dengan gambar kontak'
    return ''


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    folder, keluar = sys.argv[1], sys.argv[2]
    lama = {}
    if os.path.exists(keluar):
        try:
            lama = json.load(open(keluar, encoding='utf-8'))
        except Exception:
            lama = {}
    hasil = {}
    for f in sorted(os.listdir(folder)):
        if not f.lower().endswith(EKSTENSI) or f.startswith('.'):
            continue
        d = analisis(os.path.join(folder, f))
        d['peran'] = tebak_peran(f, d)
        if d['peran'] == 'objek' and d['hadap'] != 'depan':
            d['hadap'] = 'depan'
        l = lama.get(f)
        if isinstance(l, dict) and l.get('tetap'):
            for k in ('peran', 'hadap', 'kakiX'):
                if k in l:
                    d[k] = l[k]
            d['tetap'] = True
        hasil[f] = {k: d[k] for k in ('w', 'h', 'peran', 'transparan', 'isi', 'kakiX', 'hadap')}
        if d.get('tetap'):
            hasil[f]['tetap'] = True
    os.makedirs(os.path.dirname(keluar) or '.', exist_ok=True)
    with open(keluar, 'w', encoding='utf-8') as fp:
        json.dump(hasil, fp, indent=1, ensure_ascii=False)
    for f, d in hasil.items():
        cek = '' if d.get('tetap') else perlu_cek(f, d)
        print(f"{f}: {d['peran']}, hadap {d['hadap']}, {d['w']}x{d['h']}, isi {d['isi']['w']}x{d['isi']['h']}" + (f"  [CEK: {cek}]" if cek else ''))
    print(f'{len(hasil)} gambar -> {keluar}')


if __name__ == '__main__':
    main()
