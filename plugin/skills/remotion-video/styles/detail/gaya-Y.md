# GAYA Y: PETA JALUR KERETA (draf baru, acuan: genre *transit map*)

**Konsep.** Alur kerja digambar seperti peta jalur kereta: garis berwarna lurus dengan belokan 45°, stasiun bulat putih, stasiun transit, papan nama stasiun, dan panel angka seperti papan informasi. Tiap jalur adalah satu alur (barang, data, pelanggan); tiap stasiun satu langkah.
**Bukan gaya ini.** Bukan peta geografis (tidak ada jalan atau wilayah nyata), bukan diagram alur biasa (bentuk kotak). Garis dan stasiun adalah satu-satunya bahasa.
**Cocok untuk.** Alur barang dari gudang ke toko, alur proses lintas bagian, perjalanan karier atau program pelatihan, tahapan dengan cabang.

**Latar.** Kertas peta putih hangat #F4F2ED dengan lapisan: sungai atau jalur air abu-biru muda #C9DCE8 yang membelah layar (sebagai dekorasi, bukan peta nyata), grid tipis, garis-garis jalur lain yang pudar (opasitas 0,25) di belakang jalur aktif. Bisa dimiringkan sedikit dengan perspektif seperti peta di meja.

**Palet dan logika warna.** Satu warna per jalur, jenuh dan berbeda jelas: merah #E2313B, biru #0B4EA2, kuning #F2B705, hijau #2E9A5B, ungu #7A3FA0, oranye #EF7D22 (maksimal 4 jalur per scene). Stasiun putih dengan tepi hitam. Teks hitam #1E1E1E. Jalur yang tidak sedang dibahas memudar menjadi abu #C8C6C0.

**Font.** Barlow SemiBold (nama stasiun dan label, 30-44 px), Archivo Black (judul dan nama jalur, 80-130 px), JetBrains Mono (angka di panel papan informasi).

**Elemen khas.** Garis jalur tebal 14-18 px dengan belokan 45°, stasiun bulat, stasiun transit (dua lingkaran bersambung), papan nama stasiun (kotak putih dengan garis warna jalur di kiri dan nomor bulat), panel gelap berisi angka yang berputar seperti papan pengumuman (*split-flap*), titik kereta yang melaju di jalur.

**Gerak.** Jalur tergambar dari ujung ke ujung (`strokeDashoffset`), stasiun muncul saat garis melewatinya (pop kecil). Titik kereta bergerak dengan kecepatan tetap lalu melambat di stasiun. Angka panel berputar digit per digit. Gerak diam: kereta kecil melintas pelan di jalur latar.
**Transisi.** Kamera mengikuti kereta ke stasiun berikutnya (pan panjang), zoom ke stasiun transit lalu masuk ke jalur lain, atau seluruh peta mundur memperlihatkan jaringan lengkap.
**Kamera.** Mengikuti jalur aktif; peta boleh dimiringkan (perspektif 10-20°) dengan fokus kabur di tepi seperti foto peta di meja.

**Momen khas.**
- *Stasiun transit*: dua jalur bertemu, kereta pindah jalur. Cocok untuk serah terima antar bagian, titik koordinasi, perubahan status barang.
- *Jaringan lengkap*: kamera mundur, semua jalur terlihat. Cocok untuk gambaran besar organisasi, rekap alur, penutup.
- *Papan informasi berputar*: angka berganti digit demi digit. Cocok untuk target, waktu tempuh, jumlah barang.

**Gambar pengguna dan karakter.** Karakter bawaan berdiri di samping papan nama stasiun seperti penumpang, mode hadap ke jalur. Foto JPG di papan nama stasiun yang membesar. Objek PNG menjadi "muatan" yang ikut kereta.
**Risiko dan jebakan.** Terlalu banyak jalur menjadi kusut: maksimal 4 per scene, jalur lain dipudarkan. Peta yang mirip kota nyata bisa menimbulkan salah paham: nama stasiun selalu nama langkah, bukan nama tempat. Teks kecil di peta miring: jangan miringkan teks yang harus dibaca, cukup petanya.
**Variasi.** Struktur: satu jalur dari ujung ke ujung; dua jalur yang bertemu; jaringan yang tumbuh. Pembuka: titik kereta di stasiun pertama; panel angka; peta jaringan kabur yang menjadi tajam. Penutup: kereta tiba di stasiun akhir; jaringan lengkap; papan informasi menunjukkan hasil.
