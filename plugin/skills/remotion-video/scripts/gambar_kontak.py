#!/usr/bin/env python3
"""Menyusun SATU gambar kontak (lembar kisi) dari semua gambar pengguna, berlabel nama file.

Pemakaian:
    python3 gambar_kontak.py <folder-atau-zip> <keluaran.png> [--kolom 5] [--sel 260]

Tiap sel: gambar kecil di atas latar kotak-kotak (supaya bagian transparan terlihat),
nama file, ukuran asli, dan tanda T (transparan) atau F (foto/berlatar).
Claude cukup melihat lembar ini, tanpa membuka gambar satu per satu.
"""
import argparse
import os
import sys
import tempfile
import zipfile

from PIL import Image, ImageDraw, ImageFont

EKSTENSI = ('.png', '.jpg', '.jpeg', '.webp')


def kumpulkan(sumber):
    if zipfile.is_zipfile(sumber):
        tujuan = tempfile.mkdtemp(prefix='kontak_')
        with zipfile.ZipFile(sumber) as z:
            for n in z.namelist():
                if n.lower().endswith(EKSTENSI) and not n.startswith('__MACOSX') and '..' not in n:
                    z.extract(n, tujuan)
        sumber = tujuan
    hasil = []
    for akar, _, files in os.walk(sumber):
        for f in sorted(files):
            if f.lower().endswith(EKSTENSI) and not f.startswith('._'):
                hasil.append(os.path.join(akar, f))
    return sorted(hasil, key=lambda p: os.path.basename(p).lower())


def transparan(im):
    if im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info):
        a = im.convert('RGBA').getchannel('A')
        lo, _ = a.getextrema()
        return lo < 250
    return False


def papan(w, h, k=16):
    bg = Image.new('RGB', (w, h), (235, 235, 235))
    d = ImageDraw.Draw(bg)
    for y in range(0, h, k):
        for x in range(0, w, k):
            if (x // k + y // k) % 2:
                d.rectangle([x, y, x + k - 1, y + k - 1], fill=(205, 205, 205))
    return bg


def font(ukuran):
    for p in ('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/System/Library/Fonts/Supplemental/Arial.ttf', 'C:/Windows/Fonts/arial.ttf'):
        if os.path.exists(p):
            return ImageFont.truetype(p, ukuran)
    return ImageFont.load_default()


def potong_teks(d, teks, f, maks):
    if d.textlength(teks, font=f) <= maks:
        return teks
    while teks and d.textlength(teks + '…', font=f) > maks:
        teks = teks[:-1]
    return teks + '…'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('sumber')
    ap.add_argument('keluaran')
    ap.add_argument('--kolom', type=int, default=5)
    ap.add_argument('--sel', type=int, default=260)
    a = ap.parse_args()

    files = kumpulkan(a.sumber)
    if not files:
        sys.exit('Tidak ada gambar (png, jpg, jpeg, webp) di ' + a.sumber)

    sel, label = a.sel, 70
    kol = min(a.kolom, len(files))
    baris = (len(files) + kol - 1) // kol
    lembar = Image.new('RGB', (kol * sel, baris * (sel + label)), (255, 255, 255))
    d = ImageDraw.Draw(lembar)
    f1, f2 = font(15), font(13)

    for i, p in enumerate(files):
        x0 = (i % kol) * sel
        y0 = (i // kol) * (sel + label)
        try:
            im = Image.open(p)
            im.load()
        except Exception as e:  # gambar rusak tetap dicatat
            d.text((x0 + 8, y0 + 8), 'RUSAK: ' + str(e)[:30], fill=(200, 0, 0), font=f2)
            continue
        t = transparan(im)
        w, h = im.size
        kotak = papan(sel - 8, sel - 8) if t else Image.new('RGB', (sel - 8, sel - 8), (245, 245, 245))
        th = im.convert('RGBA')
        th.thumbnail((sel - 16, sel - 16))
        kotak.paste(th, ((kotak.width - th.width) // 2, (kotak.height - th.height) // 2), th)
        lembar.paste(kotak, (x0 + 4, y0 + 4))
        nama = os.path.basename(p)
        # nama file sampai dua baris supaya nama panjang tetap terbaca
        b1 = nama
        while b1 and d.textlength(b1, font=f1) > sel - 12:
            b1 = b1[:-1]
        b2 = potong_teks(d, nama[len(b1):], f1, sel - 12)
        d.text((x0 + 6, y0 + sel + 2), b1, fill=(20, 20, 20), font=f1)
        if b2:
            d.text((x0 + 6, y0 + sel + 20), b2, fill=(20, 20, 20), font=f1)
        d.text((x0 + 6, y0 + sel + 40), f'{w}x{h}  {"T" if t else "F"}', fill=(90, 90, 90), font=f2)
        d.rectangle([x0, y0, x0 + sel - 1, y0 + sel + label - 1], outline=(210, 210, 210))

    lembar.save(a.keluaran)
    print(f'{len(files)} gambar -> {a.keluaran} ({lembar.width}x{lembar.height})')


if __name__ == '__main__':
    main()
