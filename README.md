> **2.5.0-rc.2** · [Revisi 03: akting, kamera, dan cerita](REVISI-03.md)

> **2.5.0-rc.1** · [Panel Studio dan transisi adaptif](STUDIO-25.md)

> **2.4.1-rc.1** · Lihat [Revisi 02](REVISION-02.md) untuk perubahan dan batas pengujian.

# remotion-video

Plugin Claude untuk membuat proyek video pembelajaran dengan Remotion, dalam dua mode:
- **Mode A, Motion grafis**: video grafis penuh dari script + voice over mp3.
- **Mode B, Video host**: grafis, teks, b-roll, dan penanda bab di atas video presenter (mp4); jeda panjang dipotong otomatis.
Claude menanyakan mode di awal (atau menebaknya dari bahan yang dikirim, lalu mengonfirmasi).
Claude membuat proyeknya (zip). Anda yang memasang, memeriksa, dan merender sendiri di GitHub Codespaces.
Khusus pengguna Claude. Untuk Gemini, ChatGPT, Codex, atau Antigravity dipakai paket terpisah (`paket-chat.zip` untuk chat, `paket-agen-remotion.zip` untuk agen CLI/IDE) yang dibangun dari versi ini.

## Baru di 2.5.0-rc.2

- **Pilihan di awal: siapa yang bersuara.** Hanya narator (karakter berakting tanpa bicara), karakter berbicara (mengucapkan kalimatnya sendiri), atau campuran. Diatur `SUARA_KARAKTER`, penanda `[wanita:Nama]` di naskah.
- **Karakter berakting:** menatap benda (mata dulu, kepala menyusul), ketukan aksi dengan antisipasi (mencentang, mengetik, hendak mengetik lalu berhenti, menunjuk), postur sekali yang bermotivasi (lega, condong, mundur), pose kerja dan benda di tangan. Berbalik tidak lagi memudar.
- **Kamera mengikuti perhatian:** fokus ke benda (bukan hanya wajah) dan boleh bertahan, kamera mengikuti benda bergerak, diam saat teks dibaca.
- **Transisi dari benda:** `Jembatan` (benda yang diikuti mata membesar menjadi bingkai adegan berikutnya), efek yang berangkat dari titik benda, lapisan lama ikut bergerak. Pilihan acak seed jadi cadangan.
- **Cerita:** storyboard wajib menulis benda yang diikuti mata dan pemicu → aksi → akibat; dua ide untuk momen kunci (`references/perangkat-visual.md`); uji tanpa suara. Contoh DH baru: satu baris blueprint menjadi bahan video.
- **Pemeriksa:** mengenal `Babak`, `Elemen`, `Jembatan`; waktu baca dihitung setelah transisi selesai; status AKTING dan aturan SUARA.

## Baru di 2.4.0

- **Storyboard terukur sebelum kode:** bedah naskah → storyboard (VO, visual, kamera, latar, teks, durasi) → persetujuan → kode → cek. Batas adegan diukur dari jeda hening mp3 (`jeda_vo.py ukur`); jeda tambahan hanya disisipkan di titik hening tanpa mengubah kata atau tempo (`jeda_vo.py sisip`).
- **Layout Panduan Revisi 01 diperiksa otomatis:** area aman 5%, jarak judul ke objek 80-100 px setelah rotasi/skala/kamera, panah 24-36 px dan tidak tampil saat panjang nol, waktu baca ≥ 45 frame sejak teks lengkap dan kamera diam.
- **Gaya cerita DH:** ruang sungguhan yang tersambung, karakter selalu hadir dan beraksi, latar hidup yang mereda saat teks dibaca, lapisan depan paralaks, satu warna aksen untuk benang merah.
- **165 ekspresi karakter** (katalog di `assets/karakter/ekspresi/`). FPS tetap 30, pengaman logo tetap.

## Standar v2 (sejak 2.0.0, disempurnakan di 2.2.1)

- **Mode A = 1 scene tunggal** (`src/scenes/Scene1.tsx`). Pergantian topik berupa babak di timeline yang sama: elemen babak lama keluar penuh, jeda bersih minimal 0,5 detik, lalu babak baru masuk. Nol bertumpuk.
- **Tiga zona:** judul y 70-210, panggung y 230-860, subtitle y 900-1080 (bersih dari teks, kartu, objek penting, dan wajah). Zona logo x > 1580, y < 165 kosong. Diperiksa otomatis oleh `cek_tata_letak.py` (LOGO, SUBTITLE).
- **Kamera mengikuti perhatian** (sejak 2.5.0-rc.2): diam saat teks dibaca, tidak pernah bergoyang, bergerak hanya saat fokus cerita pindah. `Kamera` dan transisi antar-scene untuk Mode B.
- **Teks layar 2-5 kata** per elemen, judul dan pita tengah `rata="center"`, latar selalu bertekstur (`TeksturLatar`).
- **Karakter opsional** (`ENABLE_KARAKTER`): 10 pose, 165 ekspresi (sejak 2.4.0), lip-sync, nametag Indomaret Group. **Transisi opsional** (`ENABLE_TRANSISI`).
- **Gaya DH Dunia Hidup** (sejak 2.3.0): babak di satu dunia, kamera meluncur antar babak, zoom ke karakter saat bingung/bertanya, latar bergerak. Minta "video seperti animasi, bukan slide".
- **30 fps bawaan** (sejak 2.2.5, `FPS_VIDEO` di `src/flags.ts`; boleh 60 bila ingin gerak lebih halus, render lebih lama).
- **8 peran font**; font yang tidak dipakai dimatikan lewat `PAKAI_FONT` di `src/fonts.ts` supaya Studio lebih cepat.

## Pasang (sekali saja)

Di aplikasi Claude: Personal plugins > Add marketplace > Add from a repository > isi `etdkpi2/remotion-video`, lalu pasang plugin `remotion-video`.

Di Claude Code (terminal):

    /plugin marketplace add etdkpi2/remotion-video
    /plugin install remotion-video@remotion-video

Plugin lama `video-remotion-pld` boleh tetap terpasang; keduanya terpisah. Supaya Claude tidak bingung memilih, sebut "remotion-video" di permintaan, atau lepas plugin lama.

## Pakai

Mode B (video host): lampirkan video host (mp4), script (untuk ejaan), SRT bila ada, dan b-roll/dokumen pendukung (opsional), lalu tulis "Buatkan video host dari bahan ini." Claude memotong jeda panjang (video dan suara di titik yang sama), mengirim `pratinjau.mp4` untuk dicek, mengusulkan pembagian bab dan bingkai host per scene, lalu melanjutkan langkah 4-6 di bawah seperti mode A. Host selalu berwarna asli; punch-in 3-5 kali, halus.

Mode A (motion grafis):

1. Buka chat baru. Lampirkan:
   - script (teks) dan voice over (mp3): wajib. Subtitle (SRT) tidak perlu; Claude membuatnya dari script dan mp3.
   - gambar karakter atau zip berisi karakter (PNG transparan paling baik; JPG boleh; satu karakter pun cukup). Tanpa gambar karakter, Claude langsung memakai karakter bawaan (lengan bergerak, berkedip, mulut bicara): wanita kantor (blazer) dan pria kantor (sweater) selalu ada, di 10 latar perkantoran; pria toko (seragam toko Indomaret) hanya muncul bila script membahas toko. Bila Anda mengirim gambar karakter sendiri, Claude bertanya: pakai karakter bawaan, atau karakter Anda yang diubah menjadi karakter kode.
   - gambar pendukung, SFX sendiri, logo sendiri: opsional
2. Tulis: "Buatkan video motion grafis dari bahan ini." Claude juga bertanya: lanjutan seri atau gaya baru?
3. Claude menyusun subtitle dan tabel waktunya, merangkum babak (Mode A = 1 scene dengan beberapa babak), membedah script (suasana tiap bagian, pesan inti, usulan teknik penekanan), lalu menunggu persetujuan Anda.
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
- `.../styles/`: daftar singkat 30 gaya (A sampai Z, AA, AB Infografis Cerah Modern, DG Dokumenter Gelap, DH Dunia Hidup) dan detail tiap gaya; komponen gaya DG di `.../assets/gaya-dokumenter/`, contoh gaya DH di `.../assets/gaya-dunia-hidup/`
- `.../templat/`: kerangka proyek Remotion (Teks, LayarNilai, Balon dan BalonDialog (satu balon untuk dialog, bentuk mengikuti gaya), Karakter, KarakterVektor dengan seragam dan ekspresi wajah, LatarKantor, Objek, KartuFoto, komponen infografis (Angka, Grafik, LabelPenunjuk, Bandingkan, Ceklis, Linimasa, BarisanIkon, Rumus, KartuMelayang, JalurTitik, BentukBerubah, JudulEditorial, KotakSejajar, MejaMonitor), TeksGrafis, TeksturLatar, Kamera (Mode B atau bila diminta) dan transisi banjir/tirai/lesat, Host untuk video presenter (mode B), subtitle, logo; semua bisa diedit di Studio; `npm run srt` untuk waktu subtitle presisi)
- `.../scripts/`: pembuat subtitle otomatis (script + mp3), pemotong jeda video host `potong_jeda.py` (butuh ffmpeg), gambar kontak, data gambar, dan pemeriksa waktu baca teks, pemeriksa tata letak, pemeriksa suara VO, dan pemeriksa gabungan `cek_semua.py`
- `.../uji/`: naskah uji 30 detik dan `CARA-UJI.md` (daftar periksa tiap versi). Tulis "uji plugin" di chat baru bersama naskah dan VO uji.
- `.../scripts/requirements.txt`: paket Python untuk skrip (`pip install -r requirements.txt`; ffmpeg dipasang terpisah)
- `.github/workflows/cek-templat.yml`: pemeriksaan otomatis tiap push (typecheck, `cek_semua.py`, satu gambar diam). Hasilnya di tab Actions repo.
- `CHANGELOG.md`: catatan perubahan semua versi
- `.../assets/`: logo IDM Group untuk pojok kanan atas, aset seragam & nametag karakter Indomaret Group (`logo_indomaret_karakter.png` dan `pin_cinta_karakter.png`), 70 ikon SVG kurasi (`assets/ikon/`), dan 29 SFX terkalibrasi (`assets/sfx/`, WAV ±5,4 MB)

## Aturan tetap

Claude tidak merender video dan tidak push ke GitHub. Gambar diam untuk pemeriksaan boleh.
Logo IDM Group selalu ada di kanan atas (boleh diganti logo sendiri). SFX hanya bila dijawab ya.
Gerak karakter lambat dan halus. Kode outro ada tetapi mati (`ENABLE_OUTRO = false`).

## Lisensi Remotion

Remotion gratis untuk individu dan organisasi sampai 3 orang. Perusahaan 4 orang ke atas perlu Company License.
Tanyakan ke atasan atau bagian legal. Sumber: https://www.remotion.dev/docs/license/pricing
