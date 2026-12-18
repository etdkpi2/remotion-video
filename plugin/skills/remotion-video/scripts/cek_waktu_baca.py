#!/usr/bin/env python3
"""Memeriksa waktu baca teks di layar (komponen Teks dan Balon) di semua scene.

Pemakaian:
    python3 cek_waktu_baca.py <folder proyek>

Membaca src/data/video.json (waktu scene) dan src/scenes/Scene*.tsx (Teks, Balon, dan komponen lapisan informatif).
Aturan: sejak teks selesai masuk sampai mulai keluar (atau sampai scene berganti), teks harus diam di layar
minimal  jumlah huruf/angka / 15 + 1,5  detik. Judul besar (ukuran >= 72) minimal 4 detik.
Komponen informatif (Angka, Grafik, LabelPenunjuk, Bandingkan, Ceklis, Linimasa, BarisanIkon) minimal 3 detik;
untuk Ceklis dan Linimasa tiap butir atau titik diperiksa sejak `at`-nya.
Hasil: tabel per teks, KURANG untuk yang terlalu cepat. Kode keluar 1 bila ada yang KURANG.
Teks yang tidak bisa dibaca otomatis (isi atau waktu berupa hitungan) ditandai MANUAL: periksa sendiri.
Juga memeriksa aturan fokus: tidak boleh ada <Penunjuk> (lingkaran sorot/panah) dan `sorot` pada Objek maksimal 1,5 detik.

v2.4.0 (Panduan Revisi 01): waktu baca dihitung sejak teks LENGKAP dan KAMERA DIAM. 2.5.0-rc.2: gerak <Babak>,
<BabakKeluar>, <Jembatan>, dan kamera `ikut` juga dihitung sebagai layar bergerak. Bila scene memakai <Dunia>,
jendela gerak kamera (luncuran `henti` dan masuk/keluar `fokus`) dikurangkan dari waktu tampil; yang dihitung adalah
rentang diam terpanjang. Minimal 45 frame pada 30 fps (1,5 detik) untuk teks apa pun. Status KAMERA = waktu baca
cukup bila kamera diam, tetapi terpotong gerak kamera: geser henti/fokus atau tahan teks lebih lama.
"""
import json
import os
import re
import sys

FPS = 30  # ditimpa oleh FPS_VIDEO di src/flags.ts proyek (2.2.5); proyek lama tanpa FPS_VIDEO = 60
TRANS = round(0.5 * FPS)
LEAD = TRANS
TAIL = 0.5
HURUF_PER_DETIK = 15
JEDA = 1.5
MIN_JUDUL = 4.0
MIN_INFO = 3.0
INFO = ('Angka', 'Grafik', 'LabelPenunjuk', 'Bandingkan', 'Ceklis', 'Linimasa', 'BarisanIkon',
        'Rumus', 'KartuMelayang', 'JalurTitik', 'BentukBerubah', 'JudulEditorial', 'LayarNilai')
UKURAN_JUDUL = 72
MIN_STABIL_FRAME = 45  # Panduan Revisi 01: >= 1,5 detik pada 30 fps, sejak teks lengkap dan kamera diam
GERAK = []  # jendela gerak kamera [(mulai, selesai)] scene yang sedang diperiksa


def jendela_babak(src):
    """2.5.0-rc.2: gerak layar dari <Babak>, <BabakKeluar> (mulai, durasi 0,4-1,5, bawaan 0,8) dan <Jembatan> (mulai, durasi
    bawaan 1,0). Waktu baca teks dihitung setelah gerak ini selesai, sama seperti luncuran kamera."""
    hasil = []
    for jenis, attr in re.findall(r'<(Babak|BabakKeluar|Jembatan)\b([^>]*)>', src, re.S):
        mulai = re.search(r'\bmulai=\{\s*(-?[\d.]+)\s*\}', attr)
        if not mulai:
            continue
        dur = re.search(r'\bdurasi=\{\s*([\d.]+)\s*\}', attr)
        d = float(dur.group(1)) if dur else (1.0 if jenis == 'Jembatan' else 0.8)
        if jenis != 'Jembatan':
            d = max(0.4, min(1.5, d))
        hasil.append((float(mulai.group(1)), float(mulai.group(1)) + d))
    return hasil


def jendela_kamera(src):
    """Jendela gerak kamera dari <Dunia henti fokus ikut>, ditambah gerak <Babak>/<Jembatan> (2.5.0-rc.2)."""
    hasil = jendela_babak(src)
    m = re.search(r'<Dunia\b(.*?)>', src, re.S)
    if not m:
        return sorted(hasil)
    blok = src[m.start():]
    h = re.search(r'henti=\{\[(.*?)\]\}', blok, re.S)
    if h:
        for i, obj in enumerate(re.findall(r'\{([^{}]*)\}', h.group(1))):
            kv = dict(re.findall(r'(\w+)\s*:\s*(-?[\d.]+)', obj))
            if i == 0 or 'at' not in kv:
                continue
            at = float(kv['at'])
            hasil.append((at, at + float(kv.get('lama', 1.0))))
    f = re.search(r'fokus=\{\[(.*?)\]\}', blok, re.S)
    if f:
        isi = re.sub(r'//[^\n]*', '', f.group(1))
        for obj in re.findall(r'\{([^{}]*)\}', isi):
            kv = dict(re.findall(r'(\w+)\s*:\s*(-?[\d.]+)', obj))
            if 'at' not in kv:
                continue
            at = float(kv['at'])
            lama = float(kv.get('lama', 0.5))
            tahan = float(kv.get('tahan', 1.8))
            hasil.append((at, at + lama))
            if re.search(r'kembali\s*:\s*false', obj):
                continue  # 2.5.0-rc.2: fokus bertahan sampai henti berikutnya (luncuran henti sudah dihitung)
            hasil.append((at + lama + tahan, at + 2 * lama + tahan))
    ik = re.search(r'ikut=\{\[(.*)\]\}', blok, re.S)
    if ik:
        # 2.5.0-rc.2: kamera mengikuti benda = layar bergerak selama [dari, sampai] (+0,4 detik masuk/lepas)
        for dari, sampai in re.findall(r'dari\s*:\s*(-?[\d.]+)\s*,\s*sampai\s*:\s*(-?[\d.]+)', ik.group(1)):
            hasil.append((float(dari), float(sampai) + 0.4))
    return sorted(hasil)


def diam_terpanjang(a, b):
    """Rentang terpanjang di [a, b] tanpa gerak kamera."""
    if b <= a:
        return b - a
    potong = [(max(a, p), min(b, q)) for p, q in GERAK if q > a and p < b]
    if not potong:
        return b - a
    terbaik, kursor = 0.0, a
    for p, q in potong:
        terbaik = max(terbaik, p - kursor)
        kursor = max(kursor, q)
    return max(terbaik, b - kursor)


def atur_fps(root):
    """Meniru src/timing.ts: FPS dari FPS_VIDEO di src/flags.ts, TRANS = 0,5 detik."""
    global FPS, TRANS, LEAD
    fps = 60
    p = os.path.join(root, 'src/flags.ts')
    if os.path.exists(p):
        m = re.search(r'FPS_VIDEO\b[^=]*=\s*(\d+)', open(p, encoding='utf-8').read())
        if m:
            fps = int(m.group(1))
    FPS = fps
    TRANS = round(0.5 * FPS)
    LEAD = TRANS


def slot_scene(video):
    """Meniru src/timing.ts: jendela tampil tiap scene dalam detik t (0 = narasi scene mulai)."""
    cues = video['cues']
    scenes = video['scenes']
    base = []
    for i, s in enumerate(scenes):
        cs = [c for c in cues if c['scene'] == s['id']]
        if not cs:
            raise SystemExit(f'Scene {s["id"]} tidak punya cue di video.json')
        start = 0 if i == 0 else round(cs[0]['from'] * FPS)
        akhir = video['voDuration'] + TAIL if i == len(scenes) - 1 else cs[-1]['to']
        base.append((s, start, round(akhir * FPS)))
    leads = []
    for i, (s, start, _) in enumerate(base):
        if i == 0:
            leads.append(0)
        elif s['kind'] != 'cut':
            leads.append(LEAD)
        else:
            leads.append(min(LEAD, max(0, start - base[i - 1][2])))
    hasil = []
    for i, (s, start, end) in enumerate(base):
        pos = start - leads[i]
        if i + 1 < len(base):
            nxt = base[i + 1]
            overlap = TRANS if nxt[0]['kind'] != 'cut' else 0
            length = nxt[1] - leads[i + 1] + overlap - pos
        else:
            overlap = 0
            length = end - pos
        # teks dihitung sampai transisi keluar dimulai
        hasil.append({'id': s['id'], 'akhir_t': (length - leads[i] - overlap) / FPS})
    return hasil


ATRIBUT = re.compile(r'(\w+)=(?:"([^"]*)"|\{([^{}]*)\})')


def angka(v):
    try:
        return float(v)
    except (TypeError, ValueError):
        return None


def elemen(src):
    for m in re.finditer(r'<(Teks|TeksGrafis|Balon|' + '|'.join(INFO) + r')\b(.*?)/>', src, re.S):
        attr = {}
        # hanya atribut tingkat atas (di luar kurung kurawal bersarang)
        polos = re.sub(r'\{\[.*?\]\}', '{}', m.group(2), flags=re.S)
        polos = re.sub(r'=\{\{.*?\}\}', '={}', polos, flags=re.S)
        for a in ATRIBUT.finditer(polos):
            attr[a.group(1)] = a.group(2) if a.group(2) is not None else a.group(3).strip()
        attr['_mentah'] = m.group(2)
        yield m.group(1), attr


def isi_teks(attr):
    v = attr.get('teks')
    if v is None:
        return None
    if attr.get('teks', '').startswith(("'", '"', '`')):
        v = v[1:-1]
    if '${' in v:
        return None
    sub = attr.get('subteks')
    if sub:
        if sub.startswith(("'", '"', '`')):
            sub = sub[1:-1]
        if '${' not in sub:
            v = v + ' ' + sub
    return v.replace('\\n', ' ').replace('*', '')


def huruf(teks):
    # sesuai dokumen: hanya huruf dan angka yang dihitung (tanda baca, spasi, simbol seperti ° dan – tidak)
    return len(re.sub(r'[\W_]', '', teks.replace('*', '')))


def cek_info(jenis, attr, slot):
    """Baris hasil untuk satu komponen informatif."""
    label = attr.get('name', jenis)
    akhir = slot['akhir_t']
    keluar_raw = attr.get('keluar')
    keluar = None if keluar_raw in (None, 'null') else angka(keluar_raw)
    masuk = angka(attr.get('masuk', '0'))
    if masuk is None or (keluar_raw not in (None, 'null') and keluar is None):
        return [(slot['id'], label, '-', '-', 'MANUAL')]
    selesai = min(keluar, akhir) if keluar is not None else akhir

    def baris(nama, tuntas, perlu):
        perlu = max(perlu, MIN_STABIL_FRAME / FPS)
        tahan = diam_terpanjang(tuntas, selesai)
        status = 'ok' if tahan >= perlu - 0.02 else ('KAMERA' if selesai - tuntas >= perlu - 0.02 else 'KURANG')
        return (slot['id'], nama, f'{tahan:.1f}', f'{perlu:.1f}', status)

    mentah = attr['_mentah']
    if jenis == 'JudulEditorial':
        teks = (attr.get('tegas', '') + ' ' + attr.get('miring', '')).replace("'", '').replace('"', '')
        return [baris(label, masuk + 0.95, max(MIN_JUDUL if (angka(attr.get('ukuran', '72')) or 72) >= UKURAN_JUDUL else 0, huruf(teks) / HURUF_PER_DETIK + JEDA))]
    if jenis == 'Rumus':
        ha = angka(attr.get('hasilAt')) if attr.get('hasilAt') else None
        if ha is None:
            return [(slot['id'], label, '-', '-', 'MANUAL')]
        return [baris(label + ' (hasil)', ha + 1.2, MIN_INFO)]
    if jenis in ('KartuMelayang', 'JalurTitik'):
        kunci = 'teks' if jenis == 'KartuMelayang' else 'label'
        hasil = []
        for i, b in enumerate(re.finditer(r'\{([^{}]*?\bat:\s*([\d.]+)[^{}]*)\}', mentah)):
            isi = ' '.join(re.findall(r"(?:%s|sub):\s*['\"]([^'\"]*)['\"]" % kunci, b.group(1)))
            if not isi:
                continue
            hasil.append(baris(f'{label} #{i + 1}', float(b.group(2)) + 0.4, max(1.5, huruf(isi) / HURUF_PER_DETIK + JEDA)))
        return hasil or [baris(label, masuk + 1.0, MIN_INFO)]
    if jenis in ('Ceklis', 'Linimasa'):
        kunci = 'teks' if jenis == 'Ceklis' else 'label'
        hasil = []
        for i, b in enumerate(re.finditer(r'\{([^{}]*?\bat:\s*([\d.]+)[^{}]*)\}', mentah)):
            isi = ' '.join(re.findall(r"(?:%s|sub):\s*['\"]([^'\"]*)['\"]" % kunci, b.group(1)))
            at = float(b.group(2))
            hasil.append(baris(f'{label} #{i + 1}', at + 0.4, max(MIN_INFO, huruf(isi) / HURUF_PER_DETIK + JEDA)))
        return hasil or [(slot['id'], label, '-', '-', 'MANUAL')]
    if jenis == 'Angka':
        ket = attr.get('keterangan', '')
        lama = angka(attr.get('lamaHitung', '1.2')) or 1.2
        return [baris(label, masuk + lama, max(MIN_INFO, huruf(ket) / HURUF_PER_DETIK + JEDA))]
    if jenis == 'LabelPenunjuk':
        teks = (attr.get('teks', '') + ' ' + attr.get('subteks', '')).strip()
        return [baris(label, masuk + 0.9, max(1.5, huruf(teks) / HURUF_PER_DETIK + JEDA))]
    if jenis == 'Bandingkan':
        mk = angka(attr.get('masukKanan')) if attr.get('masukKanan') else masuk + 1.2
        poin = re.findall(r"['\"]([^'\"]+)['\"]", re.search(r'kanan=\{\{(.*?)\}\}', mentah, re.S).group(1)) if re.search(r'kanan=\{\{(.*?)\}\}', mentah, re.S) else []
        return [baris(label + ' (kanan)', (mk or masuk) + 1.0, max(MIN_INFO, huruf(' '.join(poin)) / HURUF_PER_DETIK + JEDA))]
    # Grafik, BarisanIkon
    return [baris(label, masuk + 1.0, MIN_INFO)]


def main():
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    root = sys.argv[1]
    atur_fps(root)
    with open(os.path.join(root, 'src/data/video.json'), encoding='utf-8') as f:
        slots = slot_scene(json.load(f))
    folder = os.path.join(root, 'src/scenes')
    baris, kurang, manual = [], 0, 0
    fokus = []
    for nama in sorted(os.listdir(folder), key=lambda n: [int(x) if x.isdigit() else x for x in re.split(r'(\d+)', n)]):
        if not nama.endswith('.tsx'):
            continue
        src = open(os.path.join(folder, nama), encoding='utf-8').read()
        m = re.search(r'defineScene\(\s*(\d+)', src)
        if not m or int(m.group(1)) >= len(slots):
            continue
        slot = slots[int(m.group(1))]
        GERAK[:] = jendela_kamera(src)
        if re.search(r'<Penunjuk\b|components/Penunjuk', src):
            fokus.append(f'{nama}: masih memakai Penunjuk (lingkaran sorot/panah). Hapus; fokus cukup lewat gerak.')
        for a, b in re.findall(r'sorot=\{\[\s*([\d.]+)\s*,\s*([\d.]+)\s*\]\}', src):
            if float(b) - float(a) > 1.5 + 1e-6:
                fokus.append(f'{nama}: sorot=[{a}, {b}] lebih dari 1,5 detik. Persingkat.')
        for jenis, attr in elemen(src):
            if jenis in INFO:
                for b in cek_info(jenis, attr, slot):
                    baris.append(b)
                    kurang += b[4] in ('KURANG', 'KAMERA')
                    manual += b[4] == 'MANUAL'
                continue
            teks = isi_teks(attr)
            masuk = angka(attr.get('masuk', '0'))
            keluar_raw = attr.get('keluar')
            keluar = None if keluar_raw in (None, 'null') else angka(keluar_raw)
            label = attr.get('name', jenis)
            if teks is None or masuk is None or (keluar_raw not in (None, 'null') and keluar is None):
                baris.append((slot['id'], label, '-', '-', 'MANUAL'))
                manual += 1
                continue
            animasi = attr.get('animasi', 'geser' if jenis == 'Teks' else 'pop')
            if animasi == 'ketik':
                tuntas = masuk + len(teks) / 28
            elif animasi == 'pop':
                tuntas = masuk + 0.3
            else:
                tuntas = masuk + 0.6
            selesai = min(keluar, slot['akhir_t']) if keluar is not None else slot['akhir_t']
            tahan = diam_terpanjang(tuntas, selesai)
            huruf = len(re.sub(r'[\W_]', '', teks.replace('*', '')))
            perlu = max(huruf / HURUF_PER_DETIK + JEDA, MIN_STABIL_FRAME / FPS)
            if angka(attr.get('ukuran')) and angka(attr.get('ukuran')) >= UKURAN_JUDUL:
                perlu = max(perlu, MIN_JUDUL)
            if tahan >= perlu - 0.02:
                status = 'ok'
            elif selesai - tuntas >= perlu - 0.02:
                status = 'KAMERA'
            else:
                status = 'KURANG'
            kurang += status in ('KURANG', 'KAMERA')
            baris.append((slot['id'], label, f'{tahan:.1f}', f'{perlu:.1f}', status))
    print(f'{"Scene":<6}{"Elemen":<34}{"Tahan (s)":>10}{"Perlu (s)":>10}  Status')
    for b in baris:
        print(f'{b[0]:<6}{b[1][:33]:<34}{b[2]:>10}{b[3]:>10}  {b[4]}')
    print(f'\n{len(baris)} teks, {kurang} KURANG/KAMERA, {manual} MANUAL.')
    if any(b[4] == 'KAMERA' for b in baris):
        print('KAMERA = waktu baca terpotong luncuran/zoom kamera <Dunia>; geser henti/fokus atau tahan teks lebih lama.')
    for f in fokus:
        print('FOKUS ' + f)
    sys.exit(1 if kurang or fokus else 0)


if __name__ == '__main__':
    main()
