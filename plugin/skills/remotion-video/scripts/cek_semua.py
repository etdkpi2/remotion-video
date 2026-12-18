#!/usr/bin/env python3
"""Pemeriksaan gabungan sebelum zip dikirim. Satu perintah, satu daftar temuan.

Pemakaian:
    python3 cek_semua.py <folder proyek>

Menjalankan:
  1. cek_waktu_baca.py  (waktu baca teks)
  2. cek_tata_letak.py  (bertumpuk, menutupi karakter, balon, dialog, bicara, monitor)
  3. pemeriksaan bahan dan kesalahan yang pernah terjadi:
     - jumlah scene di video.json = jumlah komponen di src/scenes/index.ts
     - cue: dari < sampai, urut, tidak melewati voDuration, scene ada
     - file VO, logo, aset seragam karakter, dan file gambar yang dipakai ada di public/
     - durasi vo.mp3 sama dengan voDuration (bila ffprobe ada)
     - `selaras` tidak diisi Claude (diisi `npm run srt` di Codespace)
     - komponen yang sudah dihapus (Penunjuk / lingkaran sorot) tidak dipakai
     - kotak atau karakter tidak dimiringkan (putar / rotate selain 0)
     - lebih dari satu KarakterVektor dalam scene: bicara harus berupa rentang per kalimat, bukan true
     - outro dalam keadaan mati
     - src/data/gambar.json tidak berisi entri contoh yang filenya tidak ada
     - (2.2.1) FONT_* yang dipakai tidak dimatikan di PAKAI_FONT (src/fonts.ts)
     - aksesori (topi, helm, kacamata, masker) tidak dipasang sebagai Objek terpisah; harus prop karakter
     - logo karakter (logoBaju, logoTopi) memakai file dari pengguna yang ada di public/, bukan tiruan gambar kode
     - topi tidak dipasang bersama rambut kerudung (tidak akan tampil)
     - (1.7.1, berlaku untuk proyek multi-scene; Mode A 2.0.0 = 1 scene dilewati) tiap scene punya <Kamera> atau <Host>; transisi tidak sama berturut-turut, minimal 3 jenis, transisi besar
       (banjir/tirai) maks satu per 3 scene; bila SFX ya: tiap pergantian scene punya SFX, file SFX ada, dan .gitignore
       tidak membuang public/sfx/*.wav
     - mode B (ada <Host>): public/host.mp4 ada, < 100 MB, durasinya sama dengan vo.mp3, tidak ada punch-in
       dengan `potong: true`, host tidak diberi filter gelap, dan video asli tidak ikut di public/
     - (2.4.0) FPS_VIDEO = 30 (60 hanya bila pengguna meminta dan dicatat di RINGKASAN_GAYA.md)
     - (2.4.0) pengaman logo: ENABLE_LOGO = false hanya boleh bila scene memakai <LogoPenutup> (logo di akhir)
     - (2.4.0) gaya DH (<Dunia>): ada <LatarHidup> dengan `tenang` (latar mereda saat teks dibaca), `depan`
       (lapisan depan paralaks), tiap <Area> berisi ruang sungguhan (<Ruangan> atau benda ruang buatan sendiri) dan
       karakter (atau `tanpaKarakter="alasan"`), serta warna benang merah (C.benang) tidak dipakai untuk teks
Kode keluar 1 bila ada temuan. Perbaiki semuanya, lalu jalankan lagi sampai bersih.
"""
import json
import os
import re
import shutil
import subprocess
import sys

DIR = os.path.dirname(os.path.abspath(__file__))


def jalan(skrip, root):
    p = subprocess.run([sys.executable, os.path.join(DIR, skrip), root], capture_output=True, text=True)
    return p.returncode, (p.stdout + p.stderr).strip()


def main():
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    root = os.path.abspath(sys.argv[1])
    temuan = []

    def tambah(bagian, ket):
        temuan.append((bagian, ket))

    hasil = {}
    for s in ('cek_waktu_baca.py', 'cek_tata_letak.py'):
        kode, out = jalan(s, root)
        hasil[s] = out
        if kode != 0:
            tambah(s, 'ada temuan (lihat rincian di atas)')

    pub = os.path.join(root, 'public')
    src = os.path.join(root, 'src')
    try:
        video = json.load(open(os.path.join(src, 'data/video.json'), encoding='utf-8'))
    except (OSError, ValueError) as e:
        video = None
        tambah('video.json', f'tidak terbaca: {e}')

    scene_files = []
    try:
        idx = open(os.path.join(src, 'scenes/index.ts'), encoding='utf-8').read()
        daftar = re.search(r'SCENE_COMPONENTS[^=]*=\s*\[(.*?)\]', idx, re.S)
        scene_files = [n.strip() for n in daftar.group(1).split(',') if n.strip()] if daftar else []
    except OSError:
        tambah('scenes/index.ts', 'tidak ada')

    if video:
        scenes = video.get('scenes', [])
        if scene_files and len(scenes) != len(scene_files):
            tambah('scene', f'video.json punya {len(scenes)} scene, scenes/index.ts punya {len(scene_files)}')
        ids = {s.get('id') for s in scenes}
        dur = float(video.get('voDuration') or 0)
        prev = -1.0
        for i, c in enumerate(video.get('cues', [])):
            a, b = float(c.get('from', 0)), float(c.get('to', 0))
            if b <= a:
                tambah('cue', f'cue {i + 1} "{c.get("text", "")[:30]}": sampai ({b}) tidak lebih besar dari dari ({a})')
            if a < prev - 0.01:
                tambah('cue', f'cue {i + 1} mulai sebelum cue sebelumnya')
            if dur and b > dur + 0.05:
                tambah('cue', f'cue {i + 1} berakhir {b}s, melewati voDuration {dur}s')
            if c.get('scene') not in ids:
                tambah('cue', f'cue {i + 1} menunjuk scene {c.get("scene")} yang tidak ada')
            prev = a
        if video.get('selaras'):
            tambah('video.json', '`selaras` sudah terisi; Claude tidak mengisinya (diisi npm run srt). Hapus sebelum zip, kecuali ini proyek pengguna yang sudah diselaraskan')
        vo = video.get('voFile', 'vo.mp3')
        vp = os.path.join(pub, vo)
        if not os.path.exists(vp):
            tambah('VO', f'public/{vo} tidak ada')
        elif shutil.which('ffprobe') and dur:
            try:
                d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', vp],
                                         capture_output=True, text=True).stdout.strip())
                if abs(d - dur) > 0.5:
                    tambah('VO', f'durasi {vo} {d:.2f}s, voDuration {dur:.2f}s; VO adalah patokan, samakan')
            except ValueError:
                pass

    flags = ''
    try:
        flags = open(os.path.join(src, 'flags.ts'), encoding='utf-8').read()
    except OSError:
        tambah('flags.ts', 'tidak ada')
    logo = re.search(r"LOGO_FILE\s*=\s*'([^']+)'", flags)
    semua_scene = ''
    if os.path.isdir(os.path.join(src, 'scenes')):
        for nama in os.listdir(os.path.join(src, 'scenes')):
            if nama.endswith('.tsx'):
                semua_scene += open(os.path.join(src, 'scenes', nama), encoding='utf-8').read()
    if re.search(r'ENABLE_LOGO:\s*boolean\s*=\s*false', flags) and not re.search(r'<LogoPenutup\b', semua_scene):
        tambah('logo', 'ENABLE_LOGO false tanpa <LogoPenutup>; logo wajib ada (pojok kanan atas, atau di akhir lewat LogoPenutup bila pengguna meminta)')
    fps = re.search(r'FPS_VIDEO\b[^=]*=\s*(\d+)', flags)
    if fps and fps.group(1) != '30':
        ringkas = ''
        if os.path.exists(os.path.join(root, 'RINGKASAN_GAYA.md')):
            ringkas = open(os.path.join(root, 'RINGKASAN_GAYA.md'), encoding='utf-8').read()
        if not re.search(fps.group(1) + r'\s*fps', ringkas, re.I):
            tambah('fps', f'FPS_VIDEO = {fps.group(1)}; standar 30. Pakai {fps.group(1)} hanya bila pengguna meminta, lalu catat "{fps.group(1)} fps" di RINGKASAN_GAYA.md')
    if logo and not os.path.exists(os.path.join(pub, logo.group(1))):
        tambah('logo', f'public/{logo.group(1)} tidak ada')
    if re.search(r'ENABLE_OUTRO:\s*boolean\s*=\s*true', flags) and not os.path.exists(os.path.join(pub, 'outro.mp4')):
        tambah('outro', 'ENABLE_OUTRO true tetapi public/outro.mp4 tidak ada')

    try:
        gj = json.load(open(os.path.join(src, 'data/gambar.json'), encoding='utf-8'))
    except (OSError, ValueError):
        gj = {}
    for nm in gj:
        if not os.path.exists(os.path.join(pub, 'gambar', nm)) and not os.path.exists(os.path.join(pub, nm)):
            tambah('gambar.json', f'entri "{nm}" tanpa file di public/gambar/ (sisa contoh templat?); hapus entrinya atau salin filenya')

    # font (2.2.1): FONT_* yang dipakai di scene/komponen buatan sendiri harus dimuat (PAKAI_FONT bukan false)
    try:
        fonts = open(os.path.join(src, 'fonts.ts'), encoding='utf-8').read()
    except OSError:
        fonts = ''
    mati = re.findall(r'(\w+)\s*:\s*false', (re.search(r'PAKAI_FONT\s*=\s*\{([^}]*)\}', fonts) or [None, ''])[1])
    if mati:
        pakai = ''
        for dasar, _, files in os.walk(src):
            for f in files:
                if f.endswith(('.ts', '.tsx')) and f not in ('fonts.ts', 'theme.ts'):
                    pakai += open(os.path.join(dasar, f), encoding='utf-8').read()
        for nm in mati:
            if re.search(r'\bFONT_' + nm + r'\b', pakai):
                tambah('fonts.ts', f'FONT_{nm} dipakai tetapi PAKAI_FONT.{nm} = false; ubah ke true atau ganti fontnya')

    folder = os.path.join(src, 'scenes')
    for nama in sorted(os.listdir(folder)) if os.path.isdir(folder) else []:
        if not nama.endswith('.tsx'):
            continue
        s = open(os.path.join(folder, nama), encoding='utf-8').read()
        if re.search(r'<(Penunjuk|LingkaranSorot|Sorot)\b', s):
            tambah(nama, 'memakai penunjuk/lingkaran sorot yang sudah dihapus; fokus lewat gerak halus saja')
        for m in re.finditer(r'\b(putar|rotate)=\{\s*(-?[\d.]+)\s*\}', s):
            if float(m.group(2)) != 0:
                tambah(nama, f'{m.group(1)}={{{m.group(2)}}}: kotak/karakter tidak boleh dimiringkan')
        kv = re.findall(r'<KarakterVektor\b(.*?)/>', s, re.S)
        if len(kv) >= 2:
            for k in kv:
                if re.search(r'\bbicara(=\{true\})?(\s|$)', k):
                    tambah(nama, 'beberapa karakter dalam scene tetapi ada yang bicara={true}; pakai rentang per kalimat [[dari, sampai]]')
        for m in re.finditer(r'<(Objek|KartuFoto)\b(.*?)/>', s, re.S):
            if re.search(r'topi|helm|kacamata|masker|\bhat\b|\bcap\b|helmet|glasses', m.group(2), re.I):
                nm = re.search(r'name="([^"]*)"', m.group(2))
                tambah(nama, f'aksesori "{nm.group(1) if nm else m.group(1)}" sebagai {m.group(1)} terpisah akan mengambang; jadikan bagian karakter (topi=, kacamata=, atau varian baru di KarakterVektor.tsx)')
        for k in kv:
            for lg in re.findall(r'logo(?:Baju|Topi)="([^"]+)"', k):
                if not os.path.exists(os.path.join(pub, lg)):
                    tambah(nama, f'logo karakter public/{lg} tidak ada; minta file logonya ke pengguna')
            if re.search(r'rambut="kerudung"', k) and re.search(r'topi="(satpam|pet)"', k):
                tambah(nama, 'topi satpam/pet tidak tampil bersama kerudung; pilih salah satu')
        for k in kv:
            sr = re.search(r'seragam="(\w+)"', k)
            butuh = {'toko': ['logo_indomaret_karakter.png', 'pin_cinta_karakter.png'],
                     'blazer': ['logo_indomaret_karakter.png', 'pin_cinta_karakter.png'],
                     'sweater': ['logo_indomaret_karakter.png', 'pin_cinta_karakter.png']}.get(sr.group(1) if sr else '', [])
            for f in butuh:
                if not os.path.exists(os.path.join(pub, f)):
                    tambah(nama, f'seragam {sr.group(1)} butuh public/{f} (salin dari assets/karakter/)')
        for m in re.finditer(r"""(?:file=|staticFile\()\s*["'`]([^"'`]+\.(?:png|jpe?g|webp|svg|mp3|wav|mp4))["'`]""", s, re.I):
            if not os.path.exists(os.path.join(pub, m.group(1))) and not os.path.exists(os.path.join(pub, 'gambar', m.group(1))):
                tambah(nama, f'file {m.group(1)} tidak ada di public/ maupun public/gambar/')

    # gaya DH Dunia Hidup (2.4.0): ruang sungguhan, karakter hadir, latar mereda, lapisan depan, satu warna benang merah
    for nama in sorted(os.listdir(folder)) if os.path.isdir(folder) else []:
        if not nama.endswith('.tsx'):
            continue
        s = open(os.path.join(folder, nama), encoding='utf-8').read()
        if not re.search(r'<Dunia\b', s):
            continue
        lh = re.search(r'<LatarHidup\b(.*?)/>', s, re.S)
        if not lh:
            tambah(nama, 'gaya DH tanpa <LatarHidup>; latar tidak boleh polos')
        elif re.search(r'tenang\s*=\s*\{\s*\[\s*\]\s*\}', lh.group(1)):
            tambah(nama, 'Rentang tenang kosong. Cocokkan dengan waktu baca.')
        elif 'tenang=' not in lh.group(1):
            tambah(nama, 'LatarHidup tanpa `tenang`: latar harus mereda saat teks dibaca (rentang sejak teks lengkap sampai keluar)')
        if not re.search(r'<Dunia\b[^>]*?\bdepan=', s, re.S) and not re.search(r'\bdepan=\{', s):
            tambah(nama, 'Dunia tanpa `depan` (lapisan depan paralaks); tambahkan <LapisanDepan> di tepi layar')
        dikenal_ruang = ('Teks', 'TeksGrafis', 'KotakSejajar', 'KarakterVektor', 'Karakter', 'Klip', 'TandaEmosi', 'Panah',
                         'LayarNilai', 'Balon', 'BalonDialog', 'Area', 'Geser', 'Redup', 'JalurDunia', 'Fragment')
        for m in re.finditer(r'<Area\b([^>]*)>', s):
            akhir = s.find('</Area>', m.end())
            isi = s[m.end():akhir if akhir > 0 else len(s)]
            kv = dict(re.findall(r'(\w+)=\{(-?[\d.]+)\}', m.group(1)))
            label = f'Area ({kv.get("x", "?")}, {kv.get("y", "?")})'
            alasan = re.search(r"""tanpaKarakter\s*=\s*["']([^"']+)["']""", m.group(1))
            aktif = not re.search(r'ENABLE_KARAKTER\s*(?::\s*boolean)?\s*=\s*false', flags)
            if not (alasan and alasan.group(1).strip()) and (not aktif or not re.search(r'<(KarakterVektor|Karakter)\b', isi)):
                tambah(nama, f'{label} tanpa karakter; karakter selalu hadir dan beraksi, atau beri tanpaKarakter="alasan"')
            benda = [t for t in re.findall(r'<([A-Z]\w*)\b', isi) if t not in dikenal_ruang]
            if not benda:
                tambah(nama, f'{label} hanya berisi teks/karakter di atas latar warna; beri ruang sungguhan (<Ruangan> + benda kegiatan ruang)')
        for m in re.finditer(r'<(Teks|TeksGrafis|KotakSejajar|LayarNilai)\b(.*?)/>', s, re.S):
            if re.search(r'(warna|latar|warnaTeks)=\{C\.benang\}', m.group(2)):
                nm = re.search(r'name="([^"]*)"', m.group(2))
                tambah(nama, f'"{nm.group(1) if nm else m.group(1)}" memakai C.benang; warna benang merah hanya untuk objek yang diikuti, bukan teks')

    # mode B: video host
    pakai_host = False
    for nama in sorted(os.listdir(folder)) if os.path.isdir(folder) else []:
        if not nama.endswith('.tsx'):
            continue
        s = open(os.path.join(folder, nama), encoding='utf-8').read()
        for m in re.finditer(r'<Host\b(.*?)/>', s, re.S):
            pakai_host = True
            isi = m.group(1)
            for b in re.finditer(r'\{([^{}]*)\}', isi):
                if re.search(r'potong\s*:\s*true', b.group(1)) and re.search(r'skala\s*:\s*1\.[1-9]', b.group(1)):
                    tambah(nama, 'punch-in host dengan potong: true (lompat seketika); pakai lama 0,35-0,45 tanpa potong')
            if re.search(r'brightness|filter', isi):
                tambah(nama, 'Host diberi filter; host wajib warna asli (hitam putih hanya lewat abu: true sesaat)')
    if pakai_host:
        hp = os.path.join(pub, 'host.mp4')
        if not os.path.exists(hp):
            tambah('host', 'scene memakai <Host> tetapi public/host.mp4 tidak ada (hasil potong_jeda.py)')
        else:
            if os.path.getsize(hp) > 100 * 1024 * 1024:
                tambah('host', 'public/host.mp4 lebih dari 100 MB (ditolak GitHub); kodekan ulang lewat potong_jeda.py')
            vp = os.path.join(pub, (video or {}).get('voFile', 'vo.mp3'))
            if shutil.which('ffprobe') and os.path.exists(vp):
                def durasi(f):
                    try:
                        return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f],
                                                    capture_output=True, text=True).stdout.strip())
                    except ValueError:
                        return None
                dh, dv = durasi(hp), durasi(vp)
                if dh and dv and abs(dh - dv) > 0.3:
                    tambah('host', f'durasi host.mp4 {dh:.2f}s dan vo.mp3 {dv:.2f}s berbeda; keduanya harus hasil potong_jeda.py yang sama')
        for f in os.listdir(pub) if os.path.isdir(pub) else []:
            fp = os.path.join(pub, f)
            if f.lower().endswith(('.mp4', '.mov')) and f not in ('host.mp4', 'outro.mp4') and os.path.getsize(fp) > 50 * 1024 * 1024:
                tambah('host', f'public/{f} besar ({os.path.getsize(fp) // (1024 * 1024)} MB); video asli jangan ikut zip')

    kvf = os.path.join(src, 'components/KarakterVektor.tsx')
    if os.path.exists(kvf):
        kvs = open(kvf, encoding='utf-8').read()
        kvs_cek = re.sub(r'<text\b[^>]*>\s*INDOMARET GROUP\s*</text>', '', kvs)
        if re.search(r'<text\b', kvs_cek):
            tambah('KarakterVektor.tsx', 'ada <text> di karakter (tiruan logo atau tulisan?); logo memakai file pengguna lewat logoBaju/logoTopi')
        if re.search(r'blush|pipi', kvs, re.I) and re.search(r'#F[0-9A-F]{2}9[0-9A-F]{2}|pink', kvs, re.I):
            tambah('KarakterVektor.tsx', 'pipi merah muda (blush) kembali muncul; sudah dihapus sejak 1.6.4')

    # standar visual umum 2c (1.7.1): kamera tiap scene, transisi beragam dan bersuara, transisi besar jarang
    if video and scene_files:
        try:
            idx_src = open(os.path.join(src, 'scenes/index.ts'), encoding='utf-8').read()
        except OSError:
            idx_src = ''
        scenes = video.get('scenes', [])
        if len(scenes) > 1:
            for komp in scene_files:
                m = re.search(r'import\s*\{\s*' + re.escape(komp) + r'\s*\}\s*from\s*[\'"]\./([^\'"]+)[\'"]', idx_src)
                fp = os.path.join(src, 'scenes', (m.group(1) if m else komp) + '.tsx')
                if os.path.exists(fp):
                    isi_scene = open(fp, encoding='utf-8').read()
                    if not re.search(r'<(Kamera|Host)\b', isi_scene):
                        tambah('kamera', f'{os.path.basename(fp)} tanpa <Kamera> (atau <Host> di mode B); proyek multi-scene wajib memakai Kamera/Host')
        jenis = [sc.get('kind', 'cut') for sc in scenes]
        besar = ['banjir', 'tirai']
        for i in range(1, len(jenis)):
            if jenis[i] == jenis[i - 1] and jenis[i] != 'cut':
                tambah('transisi', f'scene {i} dan {i + 1} memakai transisi {jenis[i]} berturut-turut; ganti salah satu')
        for i in range(len(jenis) - 2):
            if sum(1 for k in jenis[i:i + 3] if k in besar) > 1:
                tambah('transisi', f'scene {i + 1}-{i + 3}: lebih dari satu transisi besar (banjir/tirai) dalam 3 scene')
        if len(jenis) >= 4 and len({k for k in jenis[1:]}) < 3:
            tambah('transisi', 'kurang dari 3 jenis transisi; variasikan (fade, push, iris, banjir, tirai, lesat, atau animasi di scene cut)')
        if re.search(r'ENABLE_SFX:\s*boolean\s*=\s*true', flags):
            try:
                sfx = json.load(open(os.path.join(src, 'data/sfx.json'), encoding='utf-8'))
            except (OSError, ValueError):
                sfx = []
            if not sfx:
                tambah('sfx', 'ENABLE_SFX true tetapi src/data/sfx.json kosong; isi efek natural pada momen penting atau matikan ENABLE_SFX')
            for e in sfx:
                if not os.path.exists(os.path.join(pub, 'sfx', e.get('file', ''))):
                    tambah('sfx', f'public/sfx/{e.get("file")} tidak ada')
            gi = os.path.join(root, '.gitignore')
            if os.path.exists(gi) and re.search(r'^\*\.wav\s*$', open(gi, encoding='utf-8').read(), re.M):
                tambah('.gitignore', '`*.wav` membuat public/sfx/*.wav tidak ikut ter-push; ganti dengan `/*.wav`')

    # 2.5.0-rc.2: siapa yang bersuara (SUARA_KARAKTER) dan akting karakter
    tinjau = []
    m_suara = re.search(r"SUARA_KARAKTER[^=]*=\s*'(\w+)'", flags)
    mode_suara = m_suara.group(1) if m_suara else 'narator'
    isi_scene_semua = ''
    folder_sc = os.path.join(src, 'scenes')
    for nm in sorted(os.listdir(folder_sc)) if os.path.isdir(folder_sc) else []:
        if nm.endswith('.tsx'):
            isi_scene_semua += open(os.path.join(folder_sc, nm), encoding='utf-8').read()
    kv_semua = re.findall(r'<KarakterVektor\b(.*?)/>', isi_scene_semua, re.S)
    nama_kv = lambda k: (re.search(r'name="([^"]*)"', k) or [None, 'KarakterVektor'])[1]
    pembicara_kode = set(re.findall(r'pembicara="([^"]+)"', ' '.join(kv_semua)))
    cues = video.get('cues', []) if video else []
    pembicara_cue = {c.get('pembicara') for c in cues if c.get('pembicara') and c.get('pembicara') != 'narator'}
    if mode_suara == 'narator':
        for k in kv_semua:
            if re.search(r'\b(bicara|pembicara)=', k):
                tambah('suara', f"SUARA_KARAKTER 'narator': {nama_kv(k)} memakai bicara/pembicara; pada mode narator mulut karakter tetap diam (hapus, atau ganti mode bila pengguna memilih karakter berbicara)")
    elif mode_suara in ('berbicara', 'campuran'):
        if not pembicara_cue:
            tambah('suara', f"SUARA_KARAKTER '{mode_suara}' tetapi tidak ada cue dengan pembicara di video.json; beri penanda [pria:Nama]/[wanita:Nama] di narasi.txt lalu jalankan buat_srt.py lagi")
        for n in sorted(pembicara_cue - pembicara_kode):
            tambah('suara', f'kalimat tokoh "{n}" ada di video.json tetapi tidak ada KarakterVektor pembicara="{n}"')
        for n in sorted(pembicara_kode - pembicara_cue):
            tambah('suara', f'KarakterVektor pembicara="{n}" tidak punya kalimat di video.json')
        if mode_suara == 'berbicara':
            tanpa = [c for c in cues if not c.get('pembicara')]
            if tanpa:
                tinjau.append(f"SUARA: {len(tanpa)} kalimat tanpa penanda pembicara pada mode 'berbicara' (mis. \"{tanpa[0].get('text', '')[:40]}\"); pastikan memang narator atau beri nama tokoh")
        if mode_suara == 'campuran' and not any(c.get('pembicara') == 'narator' or not c.get('pembicara') for c in cues):
            tinjau.append("SUARA: mode 'campuran' tetapi semua kalimat milik tokoh; mungkin yang dimaksud 'berbicara'")
    else:
        tambah('flags.ts', f"SUARA_KARAKTER '{mode_suara}' tidak dikenal (narator, berbicara, campuran)")
    # Akting (P4): karakter yang tampil tanpa perubahan apa pun terasa seperti tempelan di samping teks
    for k in kv_semua:
        n_pose = len(re.findall(r"pose:\s*'", k))
        n_eks = len(re.findall(r"ekspresi:\s*'", k))
        if n_pose <= 1 and n_eks <= 1 and not re.search(r'\b(aksi|postur|tatap)=', k):
            tinjau.append(f'AKTING: {nama_kv(k)} hanya punya satu pose dan satu ekspresi tanpa aksi/postur/tatap; pastikan ia bereaksi pada pemicu cerita (pemicu -> aksi -> akibat)')
    if tinjau:
        hasil['akting dan suara (2.5.0-rc.2)'] = '\n'.join(tinjau) + f'\n\n{len(tinjau)} MANUAL.'

    for s, out in hasil.items():
        print(f'== {s} ==\n{out}\n')
    print('== bahan dan kesalahan umum ==')
    lain = [t for t in temuan if not t[0].startswith('cek_')]
    if not lain:
        print('bersih')
    for b, k in lain:
        print(f'- [{b}] {k}')
    print()
    if temuan:
        print(f'HASIL: {len(temuan)} temuan. Perbaiki semua lalu jalankan lagi.')
        sys.exit(1)
    if any(re.search(r"\b[1-9]\d* MANUAL\b", v) for v in hasil.values()):
        print("HASIL: PERLU TINJAUAN. Periksa semua MANUAL pada frame terkait sebelum menyerahkan hasil.")
        return
    print('HASIL: bersih. Lanjut ke gambar diam 3-4 frame paling berisiko.')


if __name__ == '__main__':
    main()
