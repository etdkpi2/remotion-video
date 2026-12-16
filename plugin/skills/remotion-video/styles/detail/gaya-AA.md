# GAYA AA: EDITORIAL STUDIO (draf baru, acuan: video referensi pengguna 1.6.2, genre *editorial motion design*)

**Konsep.** Halaman krem yang tenang seperti layar studio desain: tanda sudut kecil dan label mini di tepi bingkai, judul tegas dipadukan serif miring, satu warna aksen yang muncul sebagai stabilo, pil, atau layar penuh. Gerak kamera halus (dorong, miring 3D ringan, tembus titik) membuat semuanya terasa sinematik tanpa ramai.
**Bukan gaya ini.** Bukan infografis korporat (gaya E) yang biru dan berkotak-kotak; bukan kinetik minimalis gelap (ditolak: "terlalu polos"). Di sini latar krem bertekstur halus dengan elemen kecil yang hidup (kartu melayang, tanda sudut, titik bergerak) dan sesekali layar warna penuh untuk angka besar.
**Cocok untuk.** Kebijakan dan perhitungan (biaya, target, insentif), proses kerja, peluncuran program, pengantar modul yang ingin terasa modern dan premium.

**Latar.** Krem #F1EEE6 dengan vinyet sangat halus di tepi (lebih gelap 4%) dan butiran tipis. Bingkai HUD: tanda sudut L 28 px tipis #11111140 di keempat sudut (60 px dari tepi, menghindari logo di kanan atas), label mini 18 px #11111166 di tepi bawah kiri (mis. "MODUL 03 · OPERASIONAL") dan garis progres tipis di bawah tengah yang memanjang mengikuti waktu video. Layar warna penuh (aksen atau ink #111111) hanya untuk momen angka besar atau pembuka bagian, maksimal 1 dari 4 scene.

**Palet dan logika warna.** Ink #111111 (teks dan kartu gelap), krem #F1EEE6, putih #FFFFFF (kartu), abu #8A877F (keterangan). SATU aksen per video, pilih: lime #C8D92B, oranye #FF5A36, atau biru #2B3BFF. Aksen = hal yang dibahas: stabilo kata kunci, garis bawah kotak rumus, titik berjalan, layar angka. Teks di atas lime selalu ink; di atas oranye atau biru selalu putih.

**Font.** Judul tegas Montserrat ExtraBold 800 (bawaan `FONT_JUDUL`; alternatif Archivo 800), serif miring Instrument Serif Italic (bawaan `FONT_SERIF`), keterangan Poppins SemiBold (bawaan). Paduan judul lewat `JudulEditorial` ("Harga dihitung, *bukan ditebak.*").

**Elemen khas.** `JudulEditorial` dengan stabilo blok; `KartuMelayang` di sekitar kata kunci (kartu putih kecil, kotak aksen, bayangan lembut); `Rumus` kotak angka dengan pil hasil gelap yang berhitung; `Angka` besar di tengah layar warna penuh; `JalurTitik` untuk proses; `BentukBerubah` dengan cincin titik untuk konsep abstrak; pil hitungan mundur (Teks latar ink, huruf tabular).

**Gerak.** Masuk: naik 16-20 px + memudar 0,4-0,6 s; kartu dengan pegas ringan. Stabilo tergambar sekali dari kiri (0,45 s). Gerak diam: kartu melayang 5 px siklus 6 s. Satu kejadian baru tiap 1,5-2 detik. Tanpa denyut, tanpa lingkaran sorot, tanpa panah penunjuk.
**Transisi.** `banjir` (lingkaran aksen memenuhi layar, untuk pembuka bagian), `tirai` (blok bertangga ink, untuk pindah topik), `lesat` (geser cepat, untuk daftar yang beruntun), fade untuk sisanya. Tembus titik: `<Kamera tembus>` di akhir scene + scene berikut `kind: "cut"` dengan `<Kamera datang>`. Maksimal satu transisi "besar" (banjir, tirai, tembus) tiap 3 scene.
**Kamera.** Selalu lewat `Kamera`: dorong 0,03-0,06 sepanjang scene; miring 5-8° yang perlahan lurus untuk tumpukan kartu; `fokus="masuk"` untuk pembuka; `Lapisan` paralaks (judul 0,6, kartu 1,2). Satu gerak utama per scene.

**Momen khas.**
- *Titik menjadi dunia*: titik aksen kecil muncul, cincin titik mengelilinginya, lalu `banjir` memenuhi layar dan judul bagian muncul. Cocok untuk pembuka video atau bab.
- *Rumus yang berhitung*: kotak angka masuk satu per satu saat disebut, operator menyala, pil hasil berhitung naik. Cocok untuk biaya, target, insentif.
- *Angka beruntun*: dua atau tiga `Angka` besar bergantian di layar warna berbeda (krem, ink, aksen) dengan `lesat`. Cocok untuk rekap pencapaian. Tiap angka tetap minimal 3 detik.

**Gambar pengguna dan karakter.** Karakter bawaan dan `LatarKantor` tetap boleh, ditaruh di kartu krem besar berbingkai tipis (seperti jendela) atau berdiri di samping judul; jangan di layar warna penuh. Foto JPG di `KartuFoto` berbingkai putih tipis. Objek PNG dengan bayangan lembut.
**Risiko dan jebakan.** Terlalu kosong bila hanya teks: setiap scene minimal satu elemen hidup (kartu, rumus, titik, bentuk). Tanda sudut dan label mini jangan menabrak logo atau jalur subtitle. Gerak kamera bertumpuk (dorong + miring + geser sekaligus) terasa berlebihan: pilih satu. Layar lime dengan teks putih tidak terbaca.
**Variasi.** Struktur: bab dengan banjir aksen di tiap pembuka; satu rumus yang tumbuh sepanjang video; proses dengan `JalurTitik` yang berlanjut antar scene. Pembuka: titik menjadi dunia; judul editorial dengan kartu melayang; tirai membuka judul. Penutup: semua kartu berkumpul ke tengah lalu judul penutup; angka kunci di layar aksen; kamera mundur pelan memperlihatkan seluruh "meja kerja" kartu.
