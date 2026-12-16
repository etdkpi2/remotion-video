# GAYA R: LEDAKAN PROMO (draf baru)

**Konsep.** Poster promo modern yang "meledak": pita panjang berkelok keluar dari pusat, konfeti, starburst label harga, dan sinar. Meriah dan penuh energi.
**Cocok untuk.** Program promo, peluncuran produk, pengumuman, perayaan pencapaian, ajakan ikut kampanye.

**Palet.** Latar merah tua #8E0F1A → merah #D7192A dengan sinar radial #E8343F, kuning #FFD000, biru #1C4FD6, putih #FFFFFF, emas #F2B705, hitam teks #1A0A0A.

**Font.** Archivo Black (judul besar, kapital), Montserrat Bold (isi).

**Elemen khas.** Pita bergradasi berkelok (path tebal dengan lipatan gelap) yang memanjang dari pusat, starburst bergerigi berisi angka atau label, konfeti (persegi dan lingkaran kecil, posisi dari `random("seed")`), sinar memancar berputar sangat pelan, label harga miring.

**Gerak dan transisi.** Pita "tumbuh" lewat `strokeDashoffset`, konfeti melayang turun pelan, starburst pop. Transisi: ledakan sinar putih singkat (fade terang), push, zoom-through ke starburst.
**Kamera.** Zoom maju pelan ke pusat ledakan.

**Gambar pengguna.** Karakter di tengah ledakan dengan `garis` putih tebal. Kartu foto miring berbingkai putih seperti stiker. Objek PNG (produk) di atas starburst kuning dengan sinar di belakang.
**Risiko.** Merah penuh melelahkan: selingi scene berlatar biru. Kurangi konfeti di dekat subtitle dan teks.
