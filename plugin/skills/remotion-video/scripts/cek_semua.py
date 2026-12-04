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
     - aksesori (topi, helm, kacamata, masker) tidak dipasang sebagai Objek terpisah; harus prop karakter
     - logo karakter (logoBaju, logoTopi) memakai file dari pengguna yang ada di public/, bukan tiruan gambar kode
     - topi tidak dipasang bersama rambut kerudung (tidak akan tampil)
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
    if re.search(r'ENABLE_LOGO:\s*boolean\s*=\s*false', flags):
        tambah('logo', 'ENABLE_LOGO false; logo wajib ada')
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
            butuh = {'toko': ['logo_indomaret_karakter.png', 'pin_cinta_karakter.png'], 'blazer': ['pin_cinta_karakter.png'],
                     'sweater': ['pin_cinta_karakter.png']}.get(sr.group(1) if sr else '', [])
            for f in butuh:
                if not os.path.exists(os.path.join(pub, f)):
                    tambah(nama, f'seragam {sr.group(1)} butuh public/{f} (salin dari assets/karakter/)')
        for m in re.finditer(r"""(?:file=|staticFile\()\s*["'`]([^"'`]+\.(?:png|jpe?g|webp|svg|mp3|wav|mp4))["'`]""", s, re.I):
            if not os.path.exists(os.path.join(pub, m.group(1))) and not os.path.exists(os.path.join(pub, 'gambar', m.group(1))):
                tambah(nama, f'file {m.group(1)} tidak ada di public/ maupun public/gambar/')

    kvf = os.path.join(src, 'components/KarakterVektor.tsx')
    if os.path.exists(kvf):
        kvs = open(kvf, encoding='utf-8').read()
        if re.search(r'<text\b', kvs):
            tambah('KarakterVektor.tsx', 'ada <text> di karakter (tiruan logo atau tulisan?); logo memakai file pengguna lewat logoBaju/logoTopi')
        if re.search(r'blush|pipi', kvs, re.I) and re.search(r'#F[0-9A-F]{2}9[0-9A-F]{2}|pink', kvs, re.I):
            tambah('KarakterVektor.tsx', 'pipi merah muda (blush) kembali muncul; sudah dihapus sejak 1.6.4')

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
    print('HASIL: bersih. Lanjut ke gambar diam 3-4 frame paling berisiko.')


if __name__ == '__main__':
    main()
