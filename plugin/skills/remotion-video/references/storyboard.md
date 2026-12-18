# STORYBOARD TERUKUR (v2.4.0, WAJIB untuk Mode A sebelum menulis kode)

Alur kerja tetap: **bedah naskah → storyboard → persetujuan → kode → cek**. Tidak ada kode sebelum storyboard disetujui.
Storyboard ditulis sebagai satu file `storyboard-<judul>.md` (kirim sebagai lampiran, bukan ditempel panjang di chat).

Ikuti `references/pendekatan-cerita.md`. Cantumkan pendekatan, bukti dari naskah dan tujuan. Dalam kartu tiap adegan tambahkan kondisi awal → pemicu → perubahan terlihat → hasil. Untuk Hybrid catat waktu alih, objek bersama, posisi akhir/awal, dan kapan kembali ke cerita. Untuk Motion Graphics murni, benang merah boleh berupa konsep atau hubungan data tanpa objek kuning atau tokoh. Gunakan durasi baca terpanjang yang berlaku.

## 1. Bedah naskah (isi langkah 1b)
- **Tujuan video:** pembuka pelatihan, microlearning, penjelasan konsep, atau ajakan bertindak. Satu kalimat.
- **Penonton:** siapa, apa yang sudah mereka tahu, apa yang harus mereka lakukan setelah menonton.
- **Benang merah:** satu objek atau gagasan yang diikuti penonton dari awal sampai akhir (mis. "satu baris blueprint
  yang berpindah dari ruang ke ruang"). Objek ini satu-satunya yang memakai warna aksen (`C.benang`).
- **Pesan inti** satu kalimat, dan adegan tempat pesan itu paling kuat.
- **Gaya dan alasannya** (2-3 kalimat): mis. flat 2D bercerita (dunia tersambung, karakter mewakili peserta) untuk
  pembuka pelatihan; kinetic typography untuk ajakan singkat; explainer berbasis karakter untuk konsep abstrak.

## 2. Ukur waktu dari VO (bukan perkiraan)
1. `python3 scripts/jeda_vo.py ukur <vo.mp3>` → daftar jeda hening (mulai, selesai, lama, titik tengah).
2. Batas adegan = titik tengah jeda hening di akhir kalimat terakhir adegan itu. Tulis detik VO asli tiap adegan.
3. Hitung kebutuhan tiap adegan: semua teks layar harus bisa dibaca minimal **45 frame (1,5 detik pada 30 fps) sejak
   teks lengkap DAN kamera diam**, ditambah (huruf ÷ 15) untuk teks panjang, ditambah lama luncuran kamera.
   Bila VO lebih cepat dari kebutuhan itu, usulkan **jeda tambahan** di titik hening (biasanya 1-2 detik di pergantian
   ruang atau sebelum poin penting). Tulis sebagai opsi (mis. Opsi A tanpa jeda, Opsi B +12 detik) dengan durasi total.
4. Setelah disetujui: `python3 scripts/jeda_vo.py sisip <vo.mp3> public/vo.mp3 --di 32.2:2,48.9:1 --json /tmp/srt/vo.json --srt /tmp/srt/vo.srt`.
   Jeda hanya masuk di titik hening (skrip menolak titik yang tidak hening). Kata, urutan, dan tempo VO tidak berubah;
   jeda diisi derau ruang VO itu sendiri. `peta_jeda.json` dipakai untuk menggeser waktu storyboard ke waktu video.
5. Logo di akhir (bila dipakai `LogoPenutup`) ditambahkan ±2-2,5 detik setelah adegan terakhir, di luar waktu VO.

## 3. Tabel waktu
| Adegan | VO asli (detik) | Jeda tambahan | Waktu video (detik) | Frame (30 fps) | Durasi |
|---|---|---|---|---|---|
| 1 · Nama adegan | 0–10,72 | 0 | 0–10,84 | 0–325 | 10,84 |

## 4. Kartu per adegan
Untuk setiap adegan tulis enam baris ini. Setiap adegan punya tujuan dan tersambung ke adegan berikutnya.

```
### Adegan N · Judul adegan (mulai–selesai detik video)
**VO:** "kalimat VO persis"
- **Mata penonton (2.5.0-rc.2):** satu benda atau wajah yang diikuti mata penonton di adegan ini, dan di mana posisinya saat adegan berakhir.
- **Sebab-akibat (2.5.0-rc.2):** pemicu → aksi karakter atau perubahan benda → akibat yang terlihat. Tulis yang terlihat, bukan yang diucapkan VO. Contoh: "baris terakhir dicentang → bahu turun lega → mata beralih ke monitor kosong".
- **Visual:** apa yang dilihat penonton, urut mengikuti kata VO (objek apa masuk saat kata apa).
- **Akting karakter:** detik dan nama persis: `tatap` (ke benda apa), `aksi` (mis. mencentang, mengetikRagu), `postur` (mis. lega), pose, ekspresi (preset persis, mis. raguHalus → mulaiPaham → mantap), `benda` di tangan. Pada `SUARA_KARAKTER` berbicara/campuran: kalimat milik tokoh siapa.
- **Kamera:** luncur ke ruang mana (henti), fokus ke wajah atau benda apa (`fokus`, `kembali: false` bila fokus berpindah), ikut benda apa (`ikut`), kapan diam, dan ALASAN tiap gerak (perhatian pindah ke mana). Kamera diam selama teks dibaca.
- **Latar:** ruang sungguhan apa, kegiatan latar yang hidup (kipas, tirai, printer, layar), dan kapan latar mereda.
- **Teks layar:** judul dan label persis (2-5 kata), kapan lengkap, berapa lama tampil diam.
- **Transisi ke adegan berikut:** benda penghubung dan caranya: `Jembatan` (benda membesar menjadi bingkai berikutnya), `Babak` dengan `asal` di benda itu, luncuran `henti` yang mengikuti pandangan atau langkah karakter, atau `ikut` benda yang berpindah. Pilihan otomatis seed hanya bila tidak ada benda penghubung (tulis alasannya).
```

## 5. Aturan yang diperiksa di storyboard (sebelum kode)
- **Karakter selalu hadir dan beraksi** di setiap ruang (bukan berdiri diam). Pengecualian dicatat dengan alasan
  (mis. peta denah dari atas) dan ditulis di kode sebagai `<Area tanpaKarakter="alasan">`.
- **Latar = ruang sungguhan yang tersambung** (bukan bidang warna polos). Tiap ruang punya kegiatan yang hidup dan
  mereda saat teks dibaca. Lapisan depan (tanaman, tiang, tepi meja) bergeser lebih cepat saat kamera meluncur.
- **Satu warna aksen** hanya untuk objek benang merah. Jalur, panah, dan teks memakai warna netral.
- **Layout (Panduan Revisi 01):** area aman 5%; jarak judul ke objek 80-100 px (1080p) diukur setelah rotasi, skala,
  dan gerak kamera; panah 24-36 px dari objek dan tidak tampil saat panjangnya nol; judul keluar sebelum zoom.
- **Gerak:** kamera bergeser 1,2-1,8 detik, mulai setelah gestur karakter, berhenti sebelum waktu baca dihitung.
  Ekspresi berganti 0,3-0,5 detik (mata lebih dulu). Teks masuk 0,3-0,5 detik.
- **Lapisan latar:** depan (paling cepat, tidak menutup objek utama), tengah (karakter dan objek, acuan kamera),
  belakang (dinding, rak, jendela: lebih lambat), jauh (hampir diam).

## 6. Daftar periksa sebelum minta persetujuan
- [ ] Setiap kalimat VO punya visual; tidak ada adegan tanpa tujuan.
- [ ] Tiap adegan bertokoh punya pemicu → aksi → akibat yang terlihat tanpa suara (uji tanpa suara).
- [ ] Untuk 1-2 momen kunci sudah dibandingkan DUA ide visual (`references/perangkat-visual.md`), dengan alasan pilihan.
- [ ] Tiap gerak kamera punya alasan (perhatian pindah ke mana); tiap batas adegan punya benda penghubung atau alasan tanpa benda.
- [ ] Judul tidak sekadar menamai adegan ("RAPAT LANCAR"); teks layar membawa informasi yang tidak terlihat dari gambar.
- [ ] Benang merah terlihat di setiap adegan dan berubah makna di akhir.
- [ ] Tiap teks layar punya waktu baca ≥ 45 frame sejak lengkap dan kamera diam.
- [ ] Jeda tambahan (bila ada) hanya di titik hening, dengan durasi total yang jelas.
- [ ] Ruang, kegiatan latar, karakter, dan kamera tertulis untuk tiap adegan.
- [ ] Pengecualian aturan dicatat (adegan, detik, alasan visual).

BERHENTI dan minta persetujuan storyboard (dan opsi jeda) sebelum langkah 4 (bangun).
