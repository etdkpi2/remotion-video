# GAYA B: ISOMETRIK TOKO (draf baru)

Catatan: huruf B dulu dipakai Jurnal Penjelajah (cat air), yang sudah dihapus karena tidak bisa dibuat dengan kode. B sekarang gaya baru.

**Konsep.** Dunia toko dan kantor dalam sudut isometrik 30°: rak, kasir, gudang, meja kerja sebagai balok-balok rapi dengan tiga sisi warna (terang, sedang, gelap). Seperti maket kecil yang dilihat dari atas.
**Cocok untuk.** SOP toko, alur barang, tata letak, prosedur di lokasi kerja, peran antar bagian.

**Latar (GELAP, wajib).** Gradasi biru gelap #0B1F3F (atas) → #123A6B (bawah), ditambah pola grid isometrik tipis (garis #FFFFFF opasitas 0,06) dan cahaya lembut (radial #2E6FD1 opasitas 0,25) di belakang maket. Maket seperti diorama yang menyala di ruang gelap. Pengguna menolak versi berlatar pucat: jangan pakai latar terang.

**Palet.** Lantai maket #1C4A82 dengan tepi #2B66AD, sisi terang #FFFFFF, sisi sedang #CFDCE8, sisi gelap #8FA6C2, biru utama #1F5FAD, merah #E2313B, kuning #FFC20E, hijau #3BAA6B, teks judul #FFFFFF, teks di kartu putih #14213D.

**Font.** Plus Jakarta Sans ExtraBold (judul), Plus Jakarta Sans SemiBold (label).

**Elemen khas.** Balok isometrik digambar SVG (tiga poligon per balok), label melayang dengan garis tipis ke objek, panah alur di lantai (putus-putus bergerak pelan), nomor langkah dalam lingkaran.

**Gerak dan transisi.** Balok "tumbuh" dari lantai (skala Y dari 0), barang meluncur di jalur panah. Transisi: kamera geser diagonal ke area lain dari maket yang sama (cut + gerak dalam scene), selingi fade.
**Kamera.** Geser dan zoom pelan di atas satu maket besar; tidak berputar.

**Gambar pengguna.** Karakter tampil datar (bukan isometrik) di depan maket, sisi kiri atau kanan, menghadap area yang dibahas. Kartu foto mengapung di atas maket dengan bayangan jatuh ke lantai. Objek PNG ditaruh di atas balok seperti barang di rak.
**Risiko.** Label di atas latar gelap: pakai teks putih atau kartu putih kecil. Banyak poligon: jaga jumlah balok ≤ 12 per scene agar ringan dan terbaca.
