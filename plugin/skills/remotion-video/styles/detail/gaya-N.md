# GAYA N: KOMIK HALFTONE (draf baru)

**Konsep.** Halaman komik: panel bertepi hitam tebal, titik halftone, ledakan aksi ("BRAK!", "NAH!"), dan balon kata. Cerita kasus disajikan panel demi panel.
**Cocok untuk.** Studi kasus, kesalahan umum dan akibatnya, dialog pelanggan dan karyawan, materi yang ingin lucu.

**Palet.** Latar biru komik #1E6FD9 dengan titik halftone #155BB5, kuning #FFD400, merah #E8282B, hitam tinta #111111, putih kertas #FFFDF5, kulit panel krem #FFE9C7.

**Font.** Bangers (judul, efek suara, kapital), Comic Neue Bold (isi balon dan keterangan).

**Elemen khas.** Panel berbingkai hitam 8 px dan miring sedikit, pola halftone (SVG pattern lingkaran), ledakan bergerigi berisi kata seru, garis aksi radial, balon kata lewat komponen `Balon`, kotak narator kuning di pojok panel.

**Gerak dan transisi.** Panel muncul satu per satu (pop), kata seru membesar lalu bergetar pelan sekali (bukan glitch). Transisi: geser antar panel (kamera pindah di dalam satu halaman), wipe membalik halaman, iris.
**Kamera.** Pindah dari panel ke panel dengan zoom pelan.

**Gambar pengguna.** Karakter di dalam panel dengan `garis` hitam tebal atau putih. Kartu foto sebagai panel. Objek PNG di dalam ledakan atau lingkaran halftone.
**Risiko.** Terlalu banyak kata seru membuat ramai: maksimal satu per scene. Tidak cocok untuk materi duka atau sanksi berat.
