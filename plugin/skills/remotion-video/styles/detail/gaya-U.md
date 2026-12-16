# GAYA U: PAPAN TULIS SPIDOL (draf baru, acuan: genre *whiteboard explainer*)

**Konsep.** Penjelasan yang "ditulis tangan" langsung di papan tulis putih: huruf kapital spidol tipis yang muncul goresan demi goresan, garis bawah oranye, panah coretan sebagai bagian diagram. Terasa seperti fasilitator yang menjelaskan sambil menulis.
**Bukan gaya ini.** Bukan papan kapur (gaya O, latar gelap dan kapur), bukan catatan visual penuh ikon (gaya V). Isinya sedikit dan besar: satu gagasan per papan.
**Cocok untuk.** Penjelasan konsep, SOP singkat, definisi istilah, rumus sederhana, "kenapa" di balik aturan.

**Latar.** Papan putih hangat #F4F2EC dengan lapisan: sisa hapusan samar (sapuan abu #DAD6CC opasitas 0,25), pantulan cahaya diagonal (gradasi putih opasitas 0,35), bingkai aluminium tipis di tepi (#B9BCC0) dan baki spidol di bawah (di bawah jalur subtitle, boleh terpotong). Latar tidak pernah polos.

**Palet dan logika warna.** Tinta utama hitam #22252A untuk semua tulisan. Satu aksen per papan: oranye #E2703A (garis bawah, lingkaran, kata kunci), biru #2F6DB5 hanya untuk catatan kedua, merah #D8343A hanya untuk "salah" atau larangan, hijau #2E9A5B hanya untuk "benar". Tidak ada blok warna penuh; warna hanya berupa goresan.

**Font.** Kalam Bold (judul, kapital, 80-140 px), Patrick Hand (catatan dan label, ≥ 34 px). Angka besar memakai Kalam.

**Elemen khas.** Huruf yang tergambar (path SVG dengan `strokeDashoffset`, atau `Teks` animasi `ketik` untuk teks panjang), garis bawah yang tertarik dari kiri pada kata kunci (sekali, tidak berdenyut), panah tangan melengkung sebagai bagian diagram (bukan penunjuk ke tokoh), kotak coretan, centang dan silang, sisa hapusan setelah papan "dihapus".

**Gerak.** Goresan muncul dengan kecepatan tangan (0,4-0,9 s per kata judul), ada jeda kecil antar kata. Elemen tidak meluncur; semuanya digambar. Gerak diam: tinta tidak bergerak, hanya pantulan cahaya bergeser sangat pelan.
**Transisi.** Penghapus menyapu papan (wipe miring dengan jejak hapusan), geser ke bagian papan berikutnya (pan horizontal panjang, seolah papannya lebar), atau zoom ke satu kata lalu kata itu menjadi judul papan baru.
**Kamera.** Pan horizontal di satu papan lebar, push pelan ke kata kunci saat diucapkan, kadang miring 1-2° seperti kamera di tangan. Tidak berputar.

**Momen khas (pilih sesuai cerita).**
- *Coret dan tulis ulang*: jawaban salah dicoret merah, jawaban benar ditulis di sebelahnya. Cocok untuk kesalahan umum, mitos dan fakta, perbandingan cara lama dan baru.
- *Hapus setengah*: sebagian papan dihapus dan yang tersisa menjadi kesimpulan. Cocok untuk ringkasan, inti dari daftar panjang, "yang paling penting".
- *Rumus tumbuh*: kata-kata terhubung tanda + dan = membentuk rumus. Cocok untuk proses, sebab-akibat, perhitungan sederhana.

**Gambar pengguna dan karakter.** Karakter bawaan berdiri di sisi papan (bukan di atasnya), mode hadap ke tulisan, sesekali memegang spidol. Foto JPG ditempel dengan magnet bulat berwarna di sudut. Objek PNG diberi lingkaran coretan dan label tulisan tangan.
**Risiko dan jebakan.** Latar terang bisa terasa polos: lapisan hapusan, pantulan, dan bingkai wajib ada. Tulisan tangan panjang sulit dibaca: maksimal 6 kata per baris judul, kalimat panjang pakai Patrick Hand. Goresan yang terlalu cepat terasa seperti efek; jaga ritme tangan.
**Variasi.** Struktur: satu papan panjang yang terus di-pan; beberapa papan yang dihapus bergantian; papan sebelum dan sesudah. Pembuka: satu kata besar tertulis; pertanyaan dengan tanda tanya besar; papan penuh coretan lalu dihapus. Penutup: kesimpulan dilingkari; papan bersih dengan satu kalimat; kembali ke kata pembuka yang kini dicentang.
