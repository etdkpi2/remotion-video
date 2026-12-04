# PANDUAN INFORMATIF (lapisan informasi, berlaku untuk semua gaya)

Dibaca di langkah 1b (pemetaan) dan langkah 4 (membangun). Komponennya ada di `templat/src/components/` (rincian prop di `templat/README.md`).

## 1. Petakan narasi ke bentuk informasi (langkah 1b)
Untuk setiap kalimat narasi, tanyakan: apakah kalimat ini membawa angka, urutan, perbandingan, bagian benda, waktu, atau jumlah? Bila ya, pilih SATU bentuk dari tabel. Tulis hasilnya sebagai kolom "Info" di ringkasan per scene. Kalimat tanpa muatan seperti itu tidak perlu komponen informatif.

| Narasi membawa | Pakai | Catatan |
|---|---|---|
| satu angka penting (target, persen, rupiah, menit) | `Angka` | satu angka besar per momen; keterangan singkat di bawahnya |
| nilai yang tampil di layar atau kotak benda (suhu chiller, timbangan, papan harga) | `LayarNilai` | teks selalu tepat di tengah kotaknya |
| beberapa angka yang dibandingkan atau tren | `Grafik` batang (bandingkan), garis (tren waktu) | maks 6 data; sorot satu data yang dibahas |
| bagian dari keseluruhan | `Grafik` donat | maks 4 bagian; jumlahnya harus 100% |
| jumlah orang, toko, atau barang | `BarisanIkon` | tulis skala ("1 ikon = 10 orang") |
| bagian benda, alat, atau layar | `LabelPenunjuk` | label menempel ke bagiannya, bukan melayang |
| benar dan salah, cara lama dan baru | `Bandingkan` | maks 3 poin per kolom; kolom kanan masuk pada kata kuncinya |
| langkah atau syarat berurutan | `Ceklis` | maks 5 butir; tiap butir tercentang saat diucapkan |
| tahapan waktu, jadwal, perjalanan program | `Linimasa` | maks 6 titik |
| perhitungan (a × b × c = total) | `Rumus` | maks 5 suku; tiap kotak masuk saat angkanya disebut, hasil berhitung naik |
| proses atau alur barang/dokumen dari A ke B | `JalurTitik` | maks 6 perhentian; titik tiba pada kata kuncinya |
| hal-hal yang terkait satu topik (tugas, dokumen, alat) | `KartuMelayang` di sekitar `JudulEditorial` atau `Teks` | maks 6 kartu, teks pendek |
| konsep yang berubah wujud atau tahap abstrak | `BentukBerubah` | maks 4 bentuk; label opsional |
| kalimat kunci dengan satu kata penting | `JudulEditorial` dengan `stabilo` | stabilo sekali, pada kata yang diucapkan |
| 2-6 poin atau istilah yang setara (mis. tiga reaksi, dua konsep) | `KotakSejajar` | kotak sama besar, lurus, teks di tengah; jangan pakai beberapa `Teks` berlatar terpisah |

## 2. Prinsip
- **Label menempel pada bendanya.** Keterangan bagian benda selalu lewat `LabelPenunjuk` dari titik di benda itu. Bila benda bergerak atau kamera pindah, titiknya ikut dipindah.
- **Satu aksen, satu makna.** Warna aksen (`warnaSorot`, `warna`) hanya untuk hal yang sedang dibahas atau jawaban yang benar, dan maknanya sama sepanjang video. Data lain memakai warna netral.
- **Jujur pada data.** Batang selalu mulai dari nol, skala tidak dipotong, nilai selalu tertulis, dan selisih kecil tidak dibesar-besarkan. Angka harus persis seperti di script; jangan mengarang data. Bila script tidak memberi angka, jangan membuat grafik.
- **Informasi muncul saat diucapkan.** `masuk` dan `at` jatuh 0 sampai 0,3 detik sebelum katanya di SRT. Angka mulai berhitung saat angkanya diucapkan.
- **Satu bentuk informasi utama per layar.** Dua boleh bila saling melengkapi (mis. `Angka` dan `Grafik` yang sama datanya). Jangan menumpuk tiga.
- **Cukup waktu untuk membaca.** Komponen informatif tampil minimal 3 detik, ditambah aturan waktu baca di `aturan-umum.md` bagian 1 untuk teksnya. `scripts/cek_waktu_baca.py` ikut memeriksanya.
- **Kontras.** Grafik, ceklis, dan perbandingan berada di kartu putih (bawaan). Di latar gelap, `Linimasa` dan `BarisanIkon` memakai warna terang (bawaan putih).

## 3. Menyesuaikan dengan gaya
- Ganti warna lewat prop (`warna`, `warnaSorot`, `latar`, `warnaTeks`) sesuai palet gaya; jangan mengubah file komponen.
- Gaya bertema tangan (U, V, F, O): boleh menambah coretan atau stabilo di belakang komponen sebagai dekorasi latar, komponennya tetap.
- Gaya gelap (A, B, G, K, M, Q): kartu putih tetap dipakai untuk grafik; atau `latar` gelap dengan `warnaTeks` putih bila kontras cukup.

## 4. Pemeriksaan
Di gambar diam: angka akhir benar, label nilai grafik tidak bertumpuk, label penunjuk tidak menimpa wajah atau label lain, garis penunjuk mengenai bagiannya, kartu tidak masuk zona logo atau jalur subtitle.
