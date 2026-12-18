#!/usr/bin/env python3
"""Memeriksa tata letak tiap scene: elemen yang bertumpuk, balon/teks yang menutupi karakter, kotak miring,
kotak sejajar yang ukurannya beda, beberapa balon sekaligus, dialog yang belum memakai BalonDialog, kalimat BalonDialog
yang tidak muat / terlalu cepat / tidak sinkron dengan mulut pembicara, dua karakter bicara bersamaan, monitor melayang, serta elemen yang masuk zona logo (x > 1580, y < 165) atau
zona subtitle (y >= 900; sejak 2.2.1).

v2.4.0 (Panduan Revisi 01, diukur pada 1080p lalu diskalakan dengan tinggi video / 1080):
- AREA AMAN: teks dan objek penting di dalam margin 5% (96 px kiri-kanan, 54 px atas-bawah).
- JARAK JUDUL: jarak bersih dari tepi bawah judul ke tepi atas objek di bawahnya minimal 80 px (sasaran 100 px),
  dihitung SETELAH rotasi (`putar`) dan skala (`skala`) objek.
- ZOOM: saat kamera <Dunia fokus> mendekat, teks yang masih tampil dihitung ulang di koordinat layar; teks yang keluar
  area aman ditandai (akhiri judul sebelum zoom, kecilkan skala, atau geser titik fokus).
- PANAH: <Panah> memakai `celah` 24-36 px (pangkal dan ujung tidak menempel objek), panjang tidak nol, dan ujungnya
  tidak masuk ke kotak teks/objek lain.
- DEPAN: benda <LapisanDepan> hanya di tepi layar (x <= 260 atau x >= 1660) supaya tidak menutupi isi.

Pemakaian:
    python3 cek_tata_letak.py <folder proyek>

Membaca src/scenes/Scene*.tsx (dan src/data/video.json, src/data/gambar.json). Ukuran kotak teks DIPERKIRAKAN dari
jumlah huruf dan ukuran font, jadi hasilnya penanda untuk dicek di gambar diam, bukan ukuran pasti.
Nilai yang berupa hitungan (bukan angka langsung) dilewati dan ditandai MANUAL.
Kode keluar 1 bila ada temuan. Perbaiki semua temuan (geser, kecilkan, ganti waktu, atau pakai KotakSejajar /
MejaMonitor), lalu jalankan lagi sampai bersih.
"""
import json
import math
import os
import re
import sys

ATRIBUT = re.compile(r'(\w+)=(?:"([^"]*)"|\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\})')
TEKS_LIKE = ('Teks', 'TeksGrafis', 'LayarNilai', 'BalonDialog', 'Balon', 'KotakSejajar', 'KartuMelayang', 'Rumus', 'JudulEditorial', 'Angka', 'Ceklis', 'Bandingkan', 'Grafik', 'Linimasa', 'LabelPenunjuk')
KARAKTER = ('KarakterVektor', 'Karakter')


DIKENAL = set(TEKS_LIKE + KARAKTER + ('Objek', 'MejaMonitor', 'KartuFoto', 'LatarKantor', 'Kamera', 'AbsoluteFill', 'Sequence',
               'BarisanIkon', 'BentukBerubah', 'JalurTitik', 'TeksturLatar', 'Klip', 'Host', 'Lapisan', 'Butiran', 'LatarGelap', 'KartuKertas', 'KartuAnggota', 'BilahKerja', 'RiakDampak', 'KertasBerserakan', 'IkonGame', 'PanelGelap', 'Fokus', 'Stabilo', 'TeksDekode', 'KilatCahaya', 'KotakIkon', 'PanahPutus', 'Img', 'Audio', 'Video', 'OffthreadVideo', 'Series', 'Fragment',
               'Dunia', 'Area', 'LatarHidup', 'JalurDunia', 'TandaEmosi',
               'Panah', 'Ruangan', 'Jendela', 'Meja', 'Kipas', 'PapanTempel', 'JamDinding', 'Geser', 'Redup', 'LapisanDepan', 'LogoPenutup',
               'Elemen', 'Babak', 'BabakKeluar', 'Jembatan'))

# Panduan Revisi 01 (1080p); dikalikan SKALA = tinggi video / 1080
MARGIN_X, MARGIN_Y = 96, 54
JARAK_JUDUL_MIN, JARAK_JUDUL_SASARAN = 80, 100
CELAH_PANAH = (24, 36)


def angka(v):
    if v is None:
        return None
    v = v.strip().strip("'\"")
    try:
        return float(v)
    except ValueError:
        return None


def teks_dari(v):
    if v is None:
        return ''
    v = v.strip()
    if v[:1] in "'\"`":
        v = v[1:-1]
    return v.replace('\\n', '\n').replace('*', '')


def elemen(src):
    nama = '|'.join(TEKS_LIKE + KARAKTER + ('Objek', 'MejaMonitor', 'KartuFoto'))
    for m in re.finditer(r'<(' + nama + r')\b(.*?)/>', src, re.S):
        attr = {}
        polos = re.sub(r'\{\[.*?\]\}', '{}', m.group(2), flags=re.S)
        polos = re.sub(r'=\{\{.*?\}\}', '={}', polos, flags=re.S)
        for a in ATRIBUT.finditer(polos):
            attr[a.group(1)] = a.group(2) if a.group(2) is not None else a.group(3).strip()
        attr['_mentah'] = m.group(2)
        attr['_pos'] = m.start()
        yield m.group(1), attr


def putar_skala(k, a):
    """Kotak setelah rotasi (`putar`, derajat) dan skala (`skala`) di sekitar pusatnya (Panduan Revisi 01)."""
    sudut = math.radians(angka(a.get('putar')) or 0)
    sk = angka(a.get('skala')) or 1
    if sudut == 0 and sk == 1:
        return k
    w, h = k[2] - k[0], k[3] - k[1]
    cx, cy = (k[0] + k[2]) / 2, (k[1] + k[3]) / 2
    w2 = (abs(w * math.cos(sudut)) + abs(h * math.sin(sudut))) * sk
    h2 = (abs(w * math.sin(sudut)) + abs(h * math.cos(sudut))) * sk
    return (cx - w2 / 2, cy - h2 / 2, cx + w2 / 2, cy + h2 / 2)


def area_blok(src):
    """[(mulai, selesai, ax, ay, tanpaKarakter)] untuk tiap <Area> di Dunia."""
    hasil = []
    for m in re.finditer(r'<Area\b([^>]*)>', src):
        akhir = src.find('</Area>', m.end())
        if akhir < 0:
            continue
        kv = dict(re.findall(r'(\w+)=\{(-?[\d.]+)\}', m.group(1)))
        tk = re.search(r'tanpaKarakter=(?:"([^"]*)"|\{[\'"]([^\'"]*)[\'"]\})', m.group(1))
        hasil.append((m.start(), akhir, float(kv.get('x', 0)), float(kv.get('y', 0)), (tk.group(1) or tk.group(2)) if tk else None))
    return hasil


def fokus_dunia(src):
    """[(mulai, selesai, fx, fy, skala)] dari <Dunia fokus> (mulai mendekat sampai selesai kembali); titik fokus dalam koordinat dunia."""
    m = re.search(r'<Dunia\b', src)
    if not m:
        return []
    f = re.search(r'fokus=\{\[(.*?)\]\}', src[m.start():], re.S)
    if not f:
        return []
    hasil = []
    isi = re.sub(r'//[^\n]*', '', f.group(1))
    for obj in re.findall(r'\{((?:[^{}()]|\([^()]*\))*)\}', isi):
        kv = dict(re.findall(r'(\w+)\s*:\s*(-?[\d.]+)', obj))
        w = re.search(r'wajahDunia\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)', obj)
        if w:
            ax, ay, x, y, tg = map(float, w.groups())
            fx, fy = ax + x, ay + y - tg * 0.84
        elif 'x' in kv and 'y' in kv:
            fx, fy = float(kv['x']), float(kv['y'])
        else:
            continue
        if 'at' not in kv:
            continue
        at = float(kv['at'])
        lama = float(kv.get('lama', 0.5))
        tahan = float(kv.get('tahan', 1.8))
        # seluruh gerak zoom (masuk, tahan, keluar) dihitung pada skala penuh: aturan "akhiri judul sebelum zoom"
        hasil.append((at, at + 2 * lama + tahan, fx, fy, float(kv.get('skala', 1.5))))
    return hasil


def jarak_titik_kotak(x, y, k):
    dx = max(k[0] - x, 0, x - k[2])
    dy = max(k[1] - y, 0, y - k[3])
    return math.hypot(dx, dy)


def kotak_teks(teks, ukuran, lebar, pad, lebar_tetap=False, tinggi=None):
    baris_asli = teks.split('\n') or ['']
    lebar_isi = lebar - 2 * pad
    baris = 0
    maks = 0.0
    for b in baris_asli:
        w = len(b) * ukuran * 0.56
        n = max(1, math.ceil(w / max(1, lebar_isi)))
        baris += n
        maks = max(maks, min(w, lebar_isi))
    w = lebar if lebar_tetap else maks + 2 * pad
    h = tinggi if tinggi else baris * ukuran * 1.2 + 1.2 * pad
    return w, h


def kotak(jenis, a, gambar):
    """(kiri, atas, kanan, bawah) perkiraan, atau None bila tidak terbaca."""
    x, y = angka(a.get('x')), angka(a.get('y'))
    if jenis == 'Teks':
        u = angka(a.get('ukuran')) or 48
        lebar = angka(a.get('lebar')) or 800
        pad = round(u * 0.45) if 'latar' in a else 0
        if x is None or y is None:
            return None
        tetap = bool(re.search(r'\blebarTetap\b(?!=\{false\})', a['_mentah']))
        rata = (a.get('rata') or 'left').strip("'\"")
        w, h = kotak_teks(teks_dari(a.get('teks')), u, lebar, pad, tetap, angka(a.get('tinggi')))
        if not tetap and rata == 'center':
            return (x + (lebar - w) / 2, y, x + (lebar + w) / 2, y + h)
        if not tetap and rata == 'right':
            return (x + lebar - w, y, x + lebar, y + h)
        return (x, y, x + w, y + h)
    if jenis == 'TeksGrafis':
        u = angka(a.get('ukuran')) or 68
        lebar = angka(a.get('lebar')) or 1100
        if x is None or y is None:
            return None
        rata = (a.get('rata') or 'left').strip("'\"")
        gabung = teks_dari(a.get('teks'))
        sub = teks_dari(a.get('subteks'))
        if sub:
            gabung = gabung + '\n' + sub
        w, h = kotak_teks(gabung, u, lebar, 0)
        if rata == 'center':
            return (x + (lebar - w) / 2, y, x + (lebar + w) / 2, y + h)
        if rata == 'right':
            return (x + lebar - w, y, x + lebar, y + h)
        return (x, y, x + w, y + h)
    if jenis == 'Balon':
        u = angka(a.get('ukuran')) or 32
        lebar = angka(a.get('lebar')) or 420
        if x is None or y is None:
            return None
        _, h = kotak_teks(teks_dari(a.get('teks')), u, lebar, round(u * 0.75))
        sisi = (a.get('sisi') or 'kanan').strip("'\"")
        gx = -lebar * 0.22 if sisi == 'kanan' else -lebar * 0.78 if sisi == 'kiri' else -lebar / 2
        # badan balon saja (ekor boleh menyentuh puncak kepala tokohnya)
        return (x + gx, y - 46 - h, x + gx + lebar, y - 46)
    if jenis == 'LayarNilai':
        lb, tg = angka(a.get('lebar')), angka(a.get('tinggi'))
        if None in (x, y, lb, tg):
            return None
        return (x, y, x + lb, y + tg)
    if jenis == 'BalonDialog':
        if x is None or y is None:
            return None
        return (x, y, x + (angka(a.get('lebar')) or 900), y + (angka(a.get('tinggi')) or 130))
    if jenis in ('KarakterVektor', 'Karakter'):
        t = angka(a.get('tinggi'))
        if x is None or y is None or t is None:
            return None
        return (x - 0.25 * t, y - t, x + 0.25 * t, y)
    if jenis == 'Objek':
        lebar = angka(a.get('lebar'))
        if x is None or y is None or lebar is None:
            return None
        g = gambar.get(teks_dari(a.get('file')), {})
        isi = g.get('isi', {'w': 1, 'h': 1})
        h = lebar * isi['h'] / max(1, isi['w'])
        return (x - lebar / 2, y - h / 2, x + lebar / 2, y + h / 2)
    if jenis == 'KotakSejajar':
        n = len(re.findall(r'\bteks:', a['_mentah']))
        w = angka(a.get('lebar')) or 420
        h = angka(a.get('tinggiKotak')) or 140
        g = angka(a.get('jarak')) or 28
        sus = (a.get('susunan') or 'baris').strip("'\"")
        kol = 1 if sus == 'kolom' else int(angka(a.get('kolom')) or 2) if sus == 'grid' else n
        bar = math.ceil(n / max(1, kol))
        if x is None or y is None:
            return None
        return (x, y, x + kol * w + (kol - 1) * g, y + bar * h + (bar - 1) * g)
    if jenis == 'MejaMonitor':
        lm = angka(a.get('lebarMeja')) or 520
        ll = angka(a.get('lebarLayar')) or 260
        if x is None or y is None:
            return None
        return (x - lm / 2, y - ll * 0.62 - 50, x + lm / 2, y + 230)
    if jenis == 'JudulEditorial':
        u = angka(a.get('ukuran')) or 72
        lebar = angka(a.get('lebar')) or 1400
        if x is None or y is None:
            return None
        n = len(teks_dari(a.get('tegas'))) + len(teks_dari(a.get('miring')))
        w = min(lebar, n * u * 0.55)
        h = u * (2.5 if re.search(r'\bbaruBaris\b(?!=\{false\})', a['_mentah']) else 1.3)
        kiri = x - w / 2 if (a.get('rata') or "'center'").strip("'\"") == 'center' else x
        return (kiri, y, kiri + w, y + h)
    if jenis == 'Angka':
        u = angka(a.get('ukuran')) or 140
        if x is None or y is None:
            return None
        return (x, y, x + u * 3, y + u * 1.6)
    return None


def waktu(a, akhir):
    m = angka(a.get('masuk', '0'))
    k = a.get('keluar')
    k = akhir if k in (None, 'null') else angka(k)
    if m is None or k is None:
        return None
    return (m, min(k, akhir))


def iris(p, q):
    w = min(p[2], q[2]) - max(p[0], q[0])
    h = min(p[3], q[3]) - max(p[1], q[1])
    return max(0, w) * max(0, h)


def luas(p):
    return max(1, (p[2] - p[0]) * (p[3] - p[1]))


def sama_waktu(s, t):
    return s and t and min(s[1], t[1]) - max(s[0], t[0]) > 0.15


def bicara_rentang(a, akhir):
    v = a.get('bicara')
    m = re.search(r'bicara=\{(\[\s*\[.*?\]\s*\])\}', a['_mentah'], re.S)
    if m:
        return [(float(p), float(q)) for p, q in re.findall(r'\[\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\]', m.group(1))]
    if 'bicara' not in a:
        return [(-99, akhir)] if re.search(r'\bbicara\b(?!=)', a['_mentah']) else []
    if v in (None, '', 'true'):
        return [(-99, akhir)]
    if v == 'false':
        return []
    return [(float(p), float(q)) for p, q in re.findall(r'\[\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\]', a['_mentah'].split('bicara=', 1)[1].split('}', 1)[0] + '}')]


def kalimat_dialog(a):
    """[(teks, at, ke_x)] dari prop kalimat BalonDialog."""
    hasil = []
    for m in re.finditer(r"\{\s*teks:\s*(['\"`])(.*?)\1\s*,\s*at:\s*([\d.]+)\s*,\s*ke:\s*\{\s*x:\s*([-\d.]+)", a['_mentah'], re.S):
        hasil.append((m.group(2), float(m.group(3)), float(m.group(4))))
    return hasil


def main():
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    root = sys.argv[1]
    try:
        gambar = json.load(open(os.path.join(root, 'src/data/gambar.json'), encoding='utf-8'))
    except OSError:
        gambar = {}
    try:
        flags = open(os.path.join(root, 'src/flags.ts'), encoding='utf-8').read()
    except OSError:
        flags = ''
    try:
        tinggi_video = int(re.search(r'HEIGHT\s*=\s*(\d+)', open(os.path.join(root, 'src/timing.ts'), encoding='utf-8').read()).group(1))
    except (OSError, AttributeError):
        tinggi_video = 1080
    sk = tinggi_video / 1080
    lebar_video = round(1920 * sk)
    temuan = []
    folder = os.path.join(root, 'src/scenes')
    for nama in sorted(os.listdir(folder), key=lambda n: [int(x) if x.isdigit() else x for x in re.split(r'(\d+)', n)]):
        if not nama.endswith('.tsx'):
            continue
        src = open(os.path.join(folder, nama), encoding='utf-8').read()
        akhir = 999.0
        el = []
        for jenis, a in elemen(src):
            label = teks_dari(a.get('name')) or jenis
            k = kotak(jenis, a, gambar)
            w = waktu(a, akhir)
            if k is None or w is None:
                temuan.append((nama, label, 'MANUAL', 'posisi atau waktu berupa hitungan; cek di gambar diam'))
                continue
            el.append((jenis, label, putar_skala(k, a), w, a))
            if jenis == 'Teks' and 'latar' in a and (angka(a.get('putar')) or 0) != 0:
                temuan.append((nama, label, 'MIRING', 'kotak berlatar dimiringkan; buat lurus (putar 0)'))
            if jenis == 'Objek' and re.search(r'monitor|komputer|laptop|layar', (a.get('file') or '') + label, re.I):
                temuan.append((nama, label, 'MONITOR', 'monitor sebagai objek lepas bisa melayang; pakai MejaMonitor'))
        # komponen buatan sendiri (tidak dikenal pemeriksa): tandai MANUAL supaya dicek di gambar diam
        for m in re.finditer(r'<([A-Z]\w+)\b([^<>]*?\bx=\{[^<>]*?)/?>', src, re.S):
            if m.group(1) not in DIKENAL:
                nm = re.search(r'name="([^"]*)"', m.group(2))
                temuan.append((nama, nm.group(1) if nm else m.group(1), 'MANUAL', f'komponen buatan sendiri <{m.group(1)}>: cek tumpukan, area aman, dan jarak judul 80-100 px di gambar diam'))
        # Kamera titik kunci (1.7.1): teks di dalam Kamera tidak boleh terpotong tepi layar di titik kunci mana pun
        km = re.search(r'<Kamera\b(.*?)>(.*)</Kamera>', src, re.S)
        if km and 'kunci=' in km.group(1):
            isi = km.group(2)
            lapisan = ''.join(re.findall(r'<Lapisan\b.*?</Lapisan>', isi, re.S))
            titik = []
            for obj in re.findall(r'\{([^{}]*)\}', km.group(1).split('kunci=', 1)[1]):
                kv = dict(re.findall(r'(\w+)\s*:\s*([-\d.]+)', obj))
                if 'at' in kv:
                    titik.append((float(kv['at']), float(kv.get('x', 960)), float(kv.get('y', 540)), float(kv.get('skala', 1)) or 1))
            for jenis, label, k, w, a in el:
                if jenis not in TEKS_LIKE or a['_mentah'] not in isi or (lapisan and a['_mentah'] in lapisan):
                    continue
                for at, x, y, sk in titik:
                    if not (w[0] <= at <= w[1]):
                        continue
                    lihat = (x - 960 / sk, y - 540 / sk, x + 960 / sk, y + 540 / sk)
                    porsi = iris(k, lihat) / luas(k)
                    if 0.02 < porsi < 0.97:
                        temuan.append((nama, label, 'KAMERA', f'terpotong tepi layar di titik kunci detik {at:g} (x {x:g}, skala {sk:g}); geser x titik kunci ke arah 960 atau kecilkan skala'))
                        break
        # zona logo dan zona subtitle (2.2.1): logo x > 1580 dan y < 165; subtitle y >= 900 (latar dan kaki karakter boleh)
        subtitle_aktif = not re.search(r'ENABLE_SUBTITLE:\s*boolean\s*=\s*false', flags)
        for jenis, label, k, w, a in el:
            if jenis in TEKS_LIKE or jenis in ('Objek', 'KartuFoto', 'MejaMonitor'):
                if k[2] > 1580 and k[1] < 165:
                    temuan.append((nama, label, 'LOGO', f'masuk zona logo (kotak x {k[0]:.0f}-{k[2]:.0f}, y {k[1]:.0f}-{k[3]:.0f}); jaga x + lebar <= 1580 atau y >= 165'))
                if subtitle_aktif and jenis != 'MejaMonitor' and k[3] > 905:
                    temuan.append((nama, label, 'SUBTITLE', f'masuk zona subtitle (bawah kotak y {k[3]:.0f}); jaga di atas y 900'))
            elif jenis in KARAKTER:
                tinggi = k[3] - k[1]
                if subtitle_aktif and k[1] + tinggi * 0.24 > 900:
                    temuan.append((nama, label, 'SUBTITLE', 'wajah karakter di zona subtitle (y >= 900); naikkan atau kecilkan karakter'))
                if k[3] > 935:
                    temuan.append((nama, label, 'SUBTITLE', f'ujung kaki y {k[3]:.0f}; maksimal y 930'))
        # ===== v2.4.0: Panduan Revisi 01 =====
        aman = (MARGIN_X * sk, MARGIN_Y * sk, lebar_video - MARGIN_X * sk, tinggi_video - MARGIN_Y * sk)
        for jenis, label, k, w, a in el:
            if jenis in TEKS_LIKE or jenis in ('Objek', 'KartuFoto'):
                if k[0] < aman[0] - 1 or k[1] < aman[1] - 1 or k[2] > aman[2] + 1 or k[3] > aman[3] + 1:
                    temuan.append((nama, label, 'AREA AMAN', f'kotak x {k[0]:.0f}-{k[2]:.0f}, y {k[1]:.0f}-{k[3]:.0f} keluar margin 5% (x {aman[0]:.0f}-{aman[2]:.0f}, y {aman[1]:.0f}-{aman[3]:.0f})'))
        judul = [e for e in el if e[0] in ('Teks', 'TeksGrafis', 'JudulEditorial') and e[2][1] < 230 * sk and e[2][3] <= 330 * sk]
        for jj, lj, kj, wj, aj in judul:
            for je, le, ke, we, ae in el:
                if ae is aj or (je, le, ke) in [(x[0], x[1], x[2]) for x in judul] or not sama_waktu(wj, we):
                    continue
                if min(kj[2], ke[2]) - max(kj[0], ke[0]) <= 0:
                    continue
                if (ke[1] + ke[3]) / 2 <= kj[3]:
                    continue
                jarak = ke[1] - kj[3]
                if jarak < JARAK_JUDUL_MIN * sk - 0.5:
                    temuan.append((nama, f'{lj} + {le}', 'JARAK JUDUL', f'jarak bersih {jarak:.0f} px (setelah putar/skala); minimal {JARAK_JUDUL_MIN * sk:.0f}, sasaran {JARAK_JUDUL_SASARAN * sk:.0f}. Turunkan/kecilkan objek atau naikkan judul'))
        # zoom kamera Dunia: teks yang tampil saat zoom dihitung ulang di layar
        areas = area_blok(src)
        for t0, t1, fx, fy, skz in fokus_dunia(src):
            if skz <= 1:
                continue
            for jenis, label, k, w, a in el:
                if jenis not in TEKS_LIKE or not (min(w[1], t1) - max(w[0], t0) > 0.05):
                    continue
                ar = next((b for b in areas if b[0] < a['_pos'] < b[1]), None)
                if ar is None:
                    continue
                ax, ay = ar[2], ar[3]
                lay = ((ax + k[0] - fx) * skz + 960 * sk, (ay + k[1] - fy) * skz + 540 * sk, (ax + k[2] - fx) * skz + 960 * sk, (ay + k[3] - fy) * skz + 540 * sk)
                if lay[0] < aman[0] or lay[1] < aman[1] or lay[2] > aman[2] or lay[3] > aman[3]:
                    temuan.append((nama, label, 'ZOOM', f'saat zoom x{skz:g} (detik {t0:.1f}-{t1:.1f}) teks di layar x {lay[0]:.0f}-{lay[2]:.0f}, y {lay[1]:.0f}-{lay[3]:.0f}, keluar area aman; akhiri teks sebelum zoom, kecilkan skala, atau geser titik fokus'))
        # panah: celah 24-36 px, panjang tidak nol, ujung tidak masuk objek lain
        for m in re.finditer(r'<Panah\b(.*?)/>', src, re.S):
            pa = {x: angka(v) for x, v in re.findall(r'(\w+)=\{(-?[\d.]+)\}', m.group(1))}
            nm = re.search(r'name="([^"]*)"', m.group(1))
            label = nm.group(1) if nm else 'Panah'
            if None in (pa.get('x1'), pa.get('y1'), pa.get('x2'), pa.get('y2')):
                temuan.append((nama, label, 'MANUAL', 'koordinat panah berupa hitungan; cek jarak 24-36 px ke objek di gambar diam'))
                continue
            x1, y1, x2, y2 = pa['x1'], pa['y1'], pa['x2'], pa['y2']
            panjang = math.hypot(x2 - x1, y2 - y1)
            celah = pa.get('celah')
            celah_pakai = 30 * sk if celah is None else celah
            if panjang - 2 * celah_pakai <= 0:
                temuan.append((nama, label, 'PANAH', f'panjang {panjang:.0f} px habis oleh celah; panah tidak akan tampil. Jauhkan objek atau perkecil celah'))
                continue
            if celah is not None and not (CELAH_PANAH[0] * sk - 0.5 <= celah <= CELAH_PANAH[1] * sk + 0.5):
                temuan.append((nama, label, 'PANAH', f'celah {celah:g} px; pakai {CELAH_PANAH[0] * sk:.0f}-{CELAH_PANAH[1] * sk:.0f} px'))
            masuk = pa.get('masuk', pa.get('mulai')) or 0
            keluar = pa.get('keluar')
            wp = (masuk, keluar if keluar is not None else 999.0)
            ux, uy = (x2 - x1) / panjang, (y2 - y1) / panjang
            if celah is None and 'celah' not in m.group(1) and not re.search(r'import\s*\{[^}]*\bPanah\b[^}]*\}\s*from\s*[\'"]\.\./components/Panah[\'"]', src):
                celah_pakai = 0  # panah buatan sendiri tanpa celah: ujung = titik yang ditulis
            for ex, ey, ujung in ((x1 + ux * celah_pakai, y1 + uy * celah_pakai, 'pangkal'), (x2 - ux * celah_pakai, y2 - uy * celah_pakai, 'ujung')):
                for je, le, ke, we, ae in el:
                    if not sama_waktu(wp, we) or je in KARAKTER:
                        continue
                    d = jarak_titik_kotak(ex, ey, ke)
                    if d < CELAH_PANAH[0] * sk - 0.5:
                        temuan.append((nama, f'{label} + {le}', 'PANAH', f'{ujung} panah berjarak {d:.0f} px dari {le}; minimal {CELAH_PANAH[0] * sk:.0f} px'))
        # lapisan depan hanya di tepi layar
        for m in re.finditer(r'<LapisanDepan\b(.*?)/>', src, re.S):
            for obj in re.findall(r'\{([^{}]*jenis[^{}]*)\}', m.group(1)):
                kv = dict(re.findall(r'(\w+)\s*:\s*(-?[\d.]+)', obj))
                jn = re.search(r"jenis\s*:\s*['\"](\w+)['\"]", obj)
                if not jn or 'x' not in kv or jn.group(1) == 'mejaDepan':
                    continue
                x = float(kv['x'])
                if 260 * sk < x < 1660 * sk:
                    temuan.append((nama, f'LapisanDepan {jn.group(1)} x {x:g}', 'DEPAN', 'benda depan di tengah layar menutupi isi; taruh di tepi (x <= 260 atau x >= 1660)'))
        # nilai pendek (angka + satuan) di kotak/layar harus tepat di tengah
        for jenis, label, k, w, a in el:
            if jenis != 'Teks':
                continue
            isi = teks_dari(a.get('teks'))
            rata = (a.get('rata') or 'left').strip("'\"")
            nilai = len(isi) <= 14 and re.search(r'\d', isi) and re.search(r'°|%|\bRp\b|\bkg\b|\bcm\b|\bm\b|\bpcs\b|^\s*[\d.,:\s-]+\s*$', isi)
            berkotak = 'tinggi' in a or re.search(r'\blebarTetap\b(?!=\{false\})', a['_mentah'])
            if rata != 'center' and (nilai or (berkotak and len(isi) <= 20)):
                temuan.append((nama, label, 'TENGAH', 'nilai/teks di kotak atau layar tidak rata tengah; pakai LayarNilai, atau rata="center" + lebarTetap + tinggi seukuran kotaknya'))
        # tumpang tindih teks-teks dan teks menutupi karakter
        for i in range(len(el)):
            for j in range(i + 1, len(el)):
                ji, li, ki, wi, _ = el[i]
                jj, lj, kj, wj, _ = el[j]
                if not sama_waktu(wi, wj):
                    continue
                kecil = min(luas(ki), luas(kj))
                ov = iris(ki, kj) / kecil
                teks_i, teks_j = ji in TEKS_LIKE, jj in TEKS_LIKE
                kar_i, kar_j = ji in KARAKTER, jj in KARAKTER
                if teks_i and teks_j and ov > 0.04:
                    temuan.append((nama, f'{li} + {lj}', 'BERTUMPUK', f'{ov * 100:.0f}% saling menimpa pada detik {max(wi[0], wj[0]):.1f}'))
                elif (teks_i and kar_j) or (teks_j and kar_i):
                    tk, kk, lt, lk = (ki, kj, li, lj) if teks_i else (kj, ki, lj, li)
                    tinggi = kk[3] - kk[1]
                    kepala = (kk[0] + (kk[2] - kk[0]) * 0.22, kk[1] - 10, kk[2] - (kk[2] - kk[0]) * 0.22, kk[1] + tinggi * 0.24)
                    badan = (kk[0], kk[1] + tinggi * 0.24, kk[2], kk[3])
                    if iris(tk, kepala) > 0:
                        temuan.append((nama, f'{lt} + {lk}', 'MENUTUPI', 'menutupi kepala/wajah karakter'))
                    elif iris(tk, badan) / luas(badan) > 0.12:
                        temuan.append((nama, f'{lt} + {lk}', 'MENUTUPI', 'menutupi badan karakter'))
                elif (ji == 'MejaMonitor' and kar_j) or (jj == 'MejaMonitor' and kar_i):
                    mk, kk = (ki, kj) if ji == 'MejaMonitor' else (kj, ki)
                    if iris(mk, kk) / luas(kk) > 0.15:
                        temuan.append((nama, f'{li} + {lj}', 'BERTUMPUK', 'meja/monitor menutupi karakter; geser ke samping'))
        # beberapa balon sekaligus
        balon = [e for e in el if e[0] in ('Balon', 'BalonDialog')]
        for i in range(len(balon)):
            for j in range(i + 1, len(balon)):
                if sama_waktu(balon[i][3], balon[j][3]):
                    temuan.append((nama, f'{balon[i][1]} + {balon[j][1]}', 'BALON', 'dua balon tampil bersamaan; maksimal satu balon per waktu'))
        # dialog: lebih dari satu Balon biasa untuk dua tokoh atau lebih -> pakai satu BalonDialog
        biasa = [e for e in el if e[0] == 'Balon']
        if len(biasa) >= 2 and len({round(angka(e[4].get('x')) or 0, -1) for e in biasa}) >= 2:
            temuan.append((nama, f'{len(biasa)} Balon', 'DIALOG', 'percakapan dua tokoh: pakai satu BalonDialog (teks berganti, ekor pindah) bukan beberapa Balon'))
        # BalonDialog: isi muat, dan setiap kalimat sinkron dengan bicara karakter yang ditunjuk ekornya
        tokoh = [e for e in el if e[0] == 'KarakterVektor']
        for e in el:
            if e[0] != 'BalonDialog':
                continue
            a = e[4]
            kal = kalimat_dialog(a)
            if not kal:
                temuan.append((nama, e[1], 'MANUAL', 'isi kalimat tidak terbaca; cek di gambar diam'))
                continue
            u = angka(a.get('ukuran')) or 42
            lebar = angka(a.get('lebar')) or 900
            tinggi = angka(a.get('tinggi')) or 130
            for teks, at, kx in kal:
                _, h = kotak_teks(teks.replace('*', ''), u, lebar - 60, 0)
                if h > tinggi - 10:
                    temuan.append((nama, f'{e[1]}: {teks[:30]}', 'TERPOTONG', f'teks tidak muat di tinggi {tinggi:.0f}; persingkat atau tambah tinggi'))
                if len(teks.split()) > 10:
                    temuan.append((nama, f'{e[1]}: {teks[:30]}', 'PANJANG', 'lebih dari 10 kata; persingkat (balon maks 8-10 kata)'))
                if tokoh:
                    dekat = min(tokoh, key=lambda t: abs((angka(t[4].get('x')) or 0) - kx))
                    rentang = bicara_rentang(dekat[4], akhir)
                    if not any(p - 0.3 <= at <= q for p, q in rentang):
                        temuan.append((nama, f'{e[1]} @{at:g}s', 'SINKRON', f'ekor ke {dekat[1]} tetapi mulutnya tidak bicara pada detik itu; samakan bicara={{[[{at:g}, ...]]}}'))
            urut = sorted(kal, key=lambda k: k[1])
            for k, nxt in zip(urut, urut[1:]):
                perlu = max(0.6, len(re.sub(r'[^0-9A-Za-z]', '', k[0])) / 20)
                if nxt[1] - k[1] < perlu:
                    temuan.append((nama, f'{e[1]}: {k[0][:30]}', 'CEPAT', f'tampil {nxt[1] - k[1]:.2f} detik, perlu {perlu:.1f}; persingkat kalimatnya'))
        # kotak berlatar sejajar dengan ukuran berbeda
        kotak_latar = [e for e in el if e[0] == 'Teks' and 'latar' in e[4] and sama_waktu(e[3], e[3])]
        for i in range(len(kotak_latar)):
            for j in range(i + 1, len(kotak_latar)):
                a, b = kotak_latar[i], kotak_latar[j]
                if not sama_waktu(a[3], b[3]):
                    continue
                # hanya kotak yang setara: ukuran huruf sama (±10%) dan warna latar sama. Judul berpita dengan pill
                # di bawahnya, atau label bab berdampingan dengan warna berbeda, bukan deretan kotak setara (1.7.1).
                ua, ub = angka(a[4].get('ukuran')) or 48, angka(b[4].get('ukuran')) or 48
                if abs(ua - ub) / max(ua, ub) > 0.1 or teks_dari(a[4].get('latar')) != teks_dari(b[4].get('latar')):
                    continue
                sejajar = abs(a[2][1] - b[2][1]) < 12 or abs(a[2][0] - b[2][0]) < 12
                wa, ha = a[2][2] - a[2][0], a[2][3] - a[2][1]
                wb, hb = b[2][2] - b[2][0], b[2][3] - b[2][1]
                if sejajar and (abs(wa - wb) / max(wa, wb) > 0.08 or abs(ha - hb) / max(ha, hb) > 0.08):
                    temuan.append((nama, f'{a[1]} + {b[1]}', 'UKURAN BEDA', 'kotak sejajar beda ukuran; pakai KotakSejajar atau lebarTetap + tinggi'))
        # dua karakter bicara bersamaan
        pembicara = [(e[1], bicara_rentang(e[4], akhir)) for e in el if e[0] == 'KarakterVektor']
        for i in range(len(pembicara)):
            for j in range(i + 1, len(pembicara)):
                if any(min(p[1], q[1]) - max(p[0], q[0]) > 0 for p in pembicara[i][1] for q in pembicara[j][1]):
                    temuan.append((nama, f'{pembicara[i][0]} + {pembicara[j][0]}', 'BICARA', 'dua karakter bicara pada detik yang sama'))
    if not temuan:
        print('Tata letak bersih: tidak ada temuan.')
        sys.exit(0)
    print(f'{"Scene":<14}{"Elemen":<44}{"Jenis":<13}Keterangan')
    for t in temuan:
        print(f'{t[0][:13]:<14}{t[1][:43]:<44}{t[2]:<13}{t[3]}')
    nyata = [t for t in temuan if t[2] != 'MANUAL']
    print(f'\n{len(nyata)} temuan, {len(temuan) - len(nyata)} MANUAL.')
    sys.exit(1 if nyata else 0)


if __name__ == '__main__':
    main()
