# PANDUAN ASET GAMBAR PENGGUNA

Karakter, vektor, ilustrasi, dan foto dari pengguna adalah SATU jenis: aset gambar pengguna. Perannya dibedakan dari isi gambar, bukan dari jenis filenya.

## 1. Peran
| Isi gambar | Peran | Ditampilkan sebagai |
|---|---|---|
| Orang atau maskot, PNG transparan | karakter | komponen `Karakter` (bergerak lambat, lihat `panduan-gerak.md`) |
| Benda, ikon, ilustrasi, PNG transparan | objek | komponen `Objek` (masuk, melayang pelan, keluar) |
| Foto atau gambar berlatar (JPG, atau PNG tidak transparan) | foto | komponen `KartuFoto` (kartu berbingkai dengan keterangan di bawah) |

- PNG transparan paling disarankan untuk karakter dan objek. JPG selalu tampil sebagai kartu foto, tidak dipotong latarnya.
- Gambar yang perannya tidak jelas (misalnya foto orang berlatar): tanyakan di langkah 1, jangan menebak.

## 2. Membaca gambar dengan hemat
1. Bila gambar dikirim dalam zip, buka ke folder kerja.
2. Jalankan `python3 scripts/gambar_kontak.py <folder> <keluaran.png>`: satu lembar kisi berisi gambar kecil berlabel nama file, ukuran asli, dan tanda transparan.
3. Lihat lembar kontak itu SAJA. Buka gambar satu per satu hanya bila perlu melihat detail (misalnya arah hadap karakter tidak jelas).
4. Nama file deskriptif (misalnya `pria_kasir_menunjuk.png`) dipakai sebagai petunjuk peran dan pose. Bila nama file tidak jelas dan isi gambar juga meragukan, tanyakan.

## 3. Mencocokkan gambar dengan script
- Cocokkan tiap gambar dengan scene yang narasinya paling sesuai. Satu gambar boleh dipakai di beberapa scene.
- Karakter: pilih pose yang paling sesuai kalimat (menyapa, menjelaskan, menunjuk, berpikir, setuju, menolak, dan seterusnya) bila ada beberapa pose. Satu tokoh dipakai konsisten untuk satu peran sepanjang video.
- Hanya satu gambar karakter: pakai di semua scene yang butuh orang. Variasi datang dari mode gerak (diam, goyang pelan, menghadap objek), posisi kiri atau kanan, dan ukuran, bukan dari mengubah gambar.
- Gambar yang tidak cocok dengan scene mana pun: jangan dipaksakan; sebutkan di ringkasan sebagai tidak terpakai.
- Bagian tanpa gambar pengguna: digambar dengan kode sesuai gaya. Sebutkan di ringkasan.
- Pengguna tidak mengirim gambar karakter sama sekali: tawarkan karakter vektor (`KarakterVektor`, lihat `panduan-gerak.md`). Boleh juga dipakai berdampingan dengan karakter PNG bila pengguna memintanya, tetapi satu peran tetap satu tokoh.

## 4. Data gambar
- Salin HANYA gambar yang dipakai ke `public/gambar/` dengan nama asli (huruf kecil, spasi diganti `_`, catat bila nama diubah).
- Jalankan `python3 scripts/data_gambar.py public/gambar src/data/gambar.json`. Skrip mengisi per file: ukuran asli, transparan atau tidak, kotak isi (bagian tidak transparan), posisi kaki (untuk karakter), dan arah hadap bawaan bila bisa ditebak. Periksa `peran` dan `hadap` hasil skrip dengan melihat gambar kontak (arah hadap hanya tebakan dari sisi lengan yang menjulur; pose menyapa sering salah tebak). Baris bertanda `[CEK: ...]` di keluaran skrip wajib diperiksa. Bila dibetulkan tangan, tambahkan `"tetap": true` supaya tidak tertimpa saat skrip dijalankan ulang.
- Jangan memperbesar gambar melebihi 1,2 kali ukuran aslinya (komponen membatasi otomatis) supaya tidak buram.

## 5. Kartu foto (JPG)
- Tiga ukuran: `kecil` (lebar ±480 px), `sedang` (±760 px), `besar` (±1100 px). Pilih sesuai peran gambar di scene: besar untuk contoh kasus utama, kecil untuk pendamping.
- Bingkai putih dengan sudut membulat dan bayangan lembut. Keterangan di bawah gambar, singkat (maksimal 8 kata), diambil dari narasi atau teks di layar, tidak dikarang.
- Masuk dengan memudar dan naik sedikit, lalu melayang pelan (siklus ≥ 4 detik). Bila narasi membahas bagian tertentu, pakai `LabelPenunjuk` (label menempel ke bagian itu), bukan lingkaran sorot atau panah.
- Kartu foto tidak boleh masuk zona logo atau jalur subtitle (y 960-1010); keterangan di atas y 940.

## 6. Ukuran dan zona aman
- Karakter: tinggi tampil 560 sampai 820 px (satu karakter dominan hingga 900 px), ujung kaki y ≤ 930, wajah tidak tertutup elemen lain dan tidak berada di jalur subtitle (y 960-1010).
- Objek: proporsional dengan karakter; jangan lebih tinggi dari karakter kecuali objek itu pokok bahasan scene.
- Karakter di satu sisi (kiri atau kanan), isi informasi (kartu, objek, label) di sisi lain.
