# GAYA K: DUNIA PIXEL ART (draf baru)

**Konsep.** Dunia gim petualangan 8-bit: pemandangan berlapis dari kotak-kotak piksel (gunung, awan, toko, jalan), tokoh berjalan dari level ke level. Tiap bagian materi adalah satu "level" dengan papan skor kecil.
**Cocok untuk.** Materi bertahap, tantangan dan target, gamifikasi, pengenalan prosedur untuk karyawan baru.

**Palet.** Langit senja #2B1B4F → #6B2F6E → #E8743B, matahari #FFD15C, gunung jauh #3E2C6B, gunung dekat #1F4E5F, rumput #4CAF50 (gelap #2E7D32), tanah #8D5A3B, putih piksel #FFF6E0, teks gelap #1A1030, aksen koin #FFC20E.

**Font.** Press Start 2P (judul pendek dan skor, maks 4 kata, ukuran ≥ 40 px), Rubik Bold (isi dan kalimat panjang).

**Elemen khas.** Pemandangan piksel dari `<rect>` berukuran kelipatan 12 px (`shape-rendering="crispEdges"`), awan piksel bergeser parallax, koin berputar (skala X), bilah nyawa atau progres, papan dialog bergaya gim (kotak gelap, tepi putih 6 px), tanda "LEVEL 2".

**Gerak dan transisi.** Gerak bertangga (posisi dibulatkan ke 6 px) supaya terasa piksel; masuk dengan "lompat" kecil. Transisi: wipe kotak-kotak piksel (cut + animasi dalam scene), push horizontal seperti pindah layar gim, fade lewat hitam singkat.
**Kamera.** Geser samping (side-scroll) pelan mengikuti tokoh; tidak berputar.

**Gambar pengguna.** Karakter PNG tetap halus (tidak dipikselkan), berdiri di jalan piksel dengan `garis` putih. Kartu foto dalam bingkai papan dialog. Objek PNG di atas balok "?" atau peti.
**Risiko.** Font piksel sulit dibaca bila panjang: pakai hanya untuk judul dan angka. Jaga detail piksel di latar saja supaya tidak ramai.
