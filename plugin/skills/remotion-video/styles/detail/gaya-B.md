# GAYA B: ISOMETRIK TOKO (draf baru)

Catatan: huruf B dulu dipakai Jurnal Penjelajah (cat air), yang sudah dihapus karena tidak bisa dibuat dengan kode. B sekarang gaya baru.

**Konsep.** Dunia toko dan kantor dalam sudut isometrik 30°: rak, kasir, gudang, meja kerja sebagai balok-balok rapi dengan tiga sisi warna (terang, sedang, gelap). Seperti maket kecil yang dilihat dari atas.
**Cocok untuk.** SOP toko, alur barang, tata letak, prosedur di lokasi kerja, peran antar bagian.

**Palet.** Latar #EAF2F8 → #D5E4EF, lantai #F7F3EA, sisi terang #FFFFFF, sisi sedang #CFDCE8, sisi gelap #9FB3C8, biru utama #1F5FAD, merah #E2313B, kuning #FFC20E, hijau #3BAA6B, teks #14213D.

**Font.** Plus Jakarta Sans ExtraBold (judul), Plus Jakarta Sans SemiBold (label).

**Elemen khas.** Balok isometrik digambar SVG (tiga poligon per balok), label melayang dengan garis tipis ke objek, panah alur di lantai (putus-putus bergerak pelan), nomor langkah dalam lingkaran.

**Gerak dan transisi.** Balok "tumbuh" dari lantai (skala Y dari 0), barang meluncur di jalur panah. Transisi: kamera geser diagonal ke area lain dari maket yang sama (cut + gerak dalam scene), selingi fade.
**Kamera.** Geser dan zoom pelan di atas satu maket besar; tidak berputar.

**Gambar pengguna.** Karakter tampil datar (bukan isometrik) di depan maket, sisi kiri atau kanan, menghadap area yang dibahas. Kartu foto mengapung di atas maket dengan bayangan jatuh ke lantai. Objek PNG ditaruh di atas balok seperti barang di rak.
**Risiko.** Banyak poligon: jaga jumlah balok ≤ 12 per scene agar ringan dan terbaca.
