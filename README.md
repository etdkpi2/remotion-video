# remotion-video

Plugin Claude untuk membuat proyek video pembelajaran dengan Remotion, dalam dua mode:
- **Mode A, Motion grafis**: video grafis penuh dari script + voice over mp3.
- **Mode B, Video host**: grafis, teks, b-roll, dan penanda bab di atas video presenter (mp4); jeda panjang dipotong otomatis.
Claude menanyakan mode di awal (atau menebaknya dari bahan yang dikirim, lalu mengonfirmasi).
Claude membuat proyeknya (zip). Anda yang memasang, memeriksa, dan merender sendiri di GitHub Codespaces.
Khusus pengguna Claude. Versi untuk Gemini dan GPT menyusul secara terpisah.

## Pasang (sekali saja)

Di aplikasi Claude: Personal plugins > Add marketplace > Add from a repository > isi `etdkpi2/remotion-video`, lalu pasang plugin `remotion-video`.

Di Claude Code (terminal):

    /plugin marketplace add etdkpi2/remotion-video
    /plugin install remotion-video@remotion-video

Repo privat: akun GitHub yang dipakai harus punya akses ke repo ini.
Plugin lama `video-remotion-pld` boleh tetap terpasang; keduanya terpisah. Supaya Claude tidak bingung memilih, sebut "remotion-video" di permintaan, atau lepas plugin lama.

## Pakai

Mode B (video host): lampirkan video host (mp4), script (untuk ejaan), SRT bila ada, dan b-roll/dokumen pendukung (opsional), lalu tulis "Buatkan video host dari bahan ini." Claude memotong jeda panjang (video dan suara di titik yang sama), mengirim `pratinjau.mp4` untuk dicek, mengusulkan pembagian bab dan bingkai host per scene, lalu melanjutkan langkah 4-6 di bawah seperti mode A. Host selalu berwarna asli; punch-in 3-5 kali, halus.

Mode A (motion grafis):

1. Buka chat baru. Lampirkan:
   - script (teks) dan voice over (mp3): wajib. Subtitle (SRT) tidak perlu; Claude membuatnya dari script dan mp3.
   - gambar karakter atau zip berisi karakter (PNG transparan paling baik; JPG boleh; satu karakter pun cukup). Tanpa gambar karakter, Claude langsung memakai karakter bawaan (lengan bergerak, berkedip, mulut bicara): wanita kantor (blazer) dan pria kantor (sweater) selalu ada, di 10 latar perkantoran; pria toko (seragam toko Indomaret) hanya muncul bila script membahas toko. Bila Anda mengirim gambar karakter sendiri, Claude bertanya: pakai karakter bawaan, atau karakter Anda yang diubah menjadi karakter kode.
   - gambar pendukung, SFX sendiri, logo sendiri: opsional
2. Tulis: "Buatkan video motion grafis dari bahan ini." Claude juga bertanya: lanjutan seri atau gaya baru?
3. Claude menyusun subtitle dan tabel waktunya, merangkum scene, membedah script (suasana tiap bagian, pesan inti, usulan teknik penekanan), lalu menunggu persetujuan Anda.
4. Claude menawarkan 3 opsi gaya (atau memakai gaya seri yang terkunci), masing-masing dengan satu gambar contoh. Jawab misalnya: "Opsi 2, SFX ya".
5. Claude membuat proyek, memeriksa beberapa gambar diam, lalu mengirim zip beserta semua langkah pemasangan dan ringkasan gaya (`RINGKASAN_GAYA.md`, untuk mengunci gaya di video seri berikutnya).
6. Unggah zip ke Codespace, lalu tempel satu baris perintah dari Claude (hapus video lama, unzip, `npm install`, cek `public`, selaraskan subtitle dengan suara VO lewat `npm run srt`, buka Studio). Periksa video, lalu render dan push, masing-masing satu baris. Bila Studio sudah pernah dibuka lalu ditutup, cukup panggil kembali `npx remotion studio src/index.ts --force-new` atau `pkill -f remotion; npx remotion studio src/index.ts --force-new`. Bila waktu subtitle ada yang meleset, `npm run srt` (Whisper) menyelaraskannya ulang secara presisi.

## Mengedit sendiri di Studio

Setiap elemen (teks, balon, karakter, objek, foto, panah) punya baris sendiri di timeline Remotion Studio. Klik elemennya, lalu ubah isi teks, posisi, ukuran, warna, atau waktunya di panel kanan; elemen lain tidak ikut bergerak dan perubahan tersimpan ke file scene. Subtitle diedit di `src/data/video.json`.
Bila sudah mengedit lalu ingin revisi dari Claude, push dulu dan kirim folder `src` terbaru, supaya edit Anda tidak tertimpa.

## Isi

- `plugin/skills/remotion-video/SKILL.md`: alur kerja
- `.../references/`: aturan umum, panduan aset gambar, panduan gerak karakter, panduan informatif, panduan pendampingan, peta SFX
- `.../references/mode-video-host.md`: alur dan standar mode B (video host)
- `.../styles/`: daftar singkat 29 gaya (A sampai Z, AA, AB Infografis Cerah Modern, DG Dokumenter Gelap) dan detail tiap gaya; komponen gaya DG di `.../assets/gaya-dokumenter/`
- `.../templat/`: kerangka proyek Remotion (Teks, LayarNilai, Balon dan BalonDialog (satu balon untuk dialog, bentuk mengikuti gaya), Karakter, KarakterVektor dengan seragam dan ekspresi wajah, LatarKantor, Objek, KartuFoto, komponen infografis (Angka, Grafik, LabelPenunjuk, Bandingkan, Ceklis, Linimasa, BarisanIkon, Rumus, KartuMelayang, JalurTitik, BentukBerubah, JudulEditorial, KotakSejajar, MejaMonitor), Kamera (dorong/geser/miring atau titik kunci) dan transisi banjir/tirai/lesat, Host untuk video presenter (mode B), subtitle, logo; semua bisa diedit di Studio; `npm run srt` untuk waktu subtitle presisi)
- `.../scripts/`: pembuat subtitle otomatis (script + mp3), pemotong jeda video host `potong_jeda.py` (butuh ffmpeg), gambar kontak, data gambar, dan pemeriksa waktu baca teks, pemeriksa tata letak, pemeriksa suara VO, dan pemeriksa gabungan `cek_semua.py`
- `.../uji/`: naskah uji 30 detik dan `CARA-UJI.md` (daftar periksa tiap versi). Tulis "uji plugin" di chat baru bersama naskah dan VO uji.
- `CHANGELOG.md`: catatan perubahan semua versi
- `.../assets/`: logo IDM Group untuk pojok kanan atas, aset seragam & nametag karakter Indomaret Group (`logo_indomaret_karakter.png` dan `pin_cinta_karakter.png`), 70 ikon SVG kurasi (`assets/ikon/`), dan 29 SFX terkalibrasi (`assets/sfx/`, WAV ±5,4 MB)

## Aturan tetap

Claude tidak merender video dan tidak push ke GitHub. Gambar diam untuk pemeriksaan boleh.
Logo IDM Group selalu ada di kanan atas (boleh diganti logo sendiri). SFX hanya bila dijawab ya.
Gerak karakter lambat dan halus. Kode outro ada tetapi mati (`ENABLE_OUTRO = false`).

## Lisensi Remotion

Remotion gratis untuk individu dan organisasi sampai 3 orang. Perusahaan 4 orang ke atas perlu Company License.
Tanyakan ke atasan atau bagian legal. Sumber: https://www.remotion.dev/docs/license/pricing
