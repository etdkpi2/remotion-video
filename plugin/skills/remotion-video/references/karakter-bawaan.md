# Karakter bawaan (dipakai bila `ENABLE_KARAKTER = true` dan pengguna tidak mengirim gambar karakter)

Gambar contoh: `assets/karakter/contoh-karakter-bawaan.png`. Tampilkan gambar ini sekali di langkah 2 supaya pengguna tahu tokoh yang dipakai.

| No | Nama | Props `KarakterVektor` | Kapan muncul |
|---|---|---|---|
| 1 | Wanita kantor | `seragam="blazer" rambut="cepol"` | Dipakai saat `ENABLE_KARAKTER = true` |
| 2 | Pria kantor | `seragam="sweater" rambut="pendek"` | Dipakai saat `ENABLE_KARAKTER = true` |
| 3 | Pria toko | `seragam="toko" rambut="pendek"` | HANYA bila script memang membahas toko |
| 4 | Satpam | `seragam="satpam" topi="satpam"` | HANYA bila script menyebut satpam/penjaga (termasuk sebagai perumpamaan) |

Suara: tanyakan di langkah 0 apakah VO pria, wanita, atau dialog, dan periksa dengan `scripts/cek_suara.py`. Mulut yang bergerak (`bicara`) hanya milik tokoh yang jenis kelaminnya sama dengan suara pada kalimat itu; tokoh lain diam. Bila VO pria dan tokoh utama scene wanita kantor, wanita kantor tidak bicara (pria kantor yang bicara, atau tidak ada mulut bergerak).

## Aturan
- Saklar `ENABLE_KARAKTER` (v2.0.0): pengguna boleh memilih memakai karakter (`ENABLE_KARAKTER = true`) atau tanpa karakter (`ENABLE_KARAKTER = false`, fokus infografis/motion grafis murni). Bila pengguna memilih memakai karakter tanpa mengirim gambar karakter sendiri, langsung pakai karakter bawaan di atas.
- Bila karakter dipakai, karakter kantor (1 dan 2) menjadi tokoh utama. Tidak harus tampil di setiap babak: taruh di babak yang memang butuh tokoh (pembuka, contoh kasus, penjelasan, penutup). Babak murni data atau diagram boleh tanpa tokoh. Tokoh dan teks tetap bergiliran sesuai zona (tidak saling menutupi).
- Karakter kantor berdiri di latar perkantoran (`LatarKantor`) saat adegannya di kantor, varian berganti sesuai isi narasi. Bila cerita terjadi di toko (mis. penyelia atau atasan berkunjung, dialog dengan pegawai toko), karakter kantor BOLEH tampil di latar toko dengan pakaian kantornya; perannya disebut di langkah 1 (mis. "Bu Rina, penyelia dari kantor"). Begitu juga adegan perjalanan atau luar ruang yang ada di script (berangkat kerja, halte, jalan, parkir): tokoh kantor tampil dengan pakaian kantornya di latar tempat itu yang digambar dengan kode (sejak 1.7.1). Wajib-ada artinya tokoh kantor muncul minimal di satu scene, bukan memaksa semua adegan pindah ke kantor.
- Ekspresi wajah (`ekspresi={[{at, ekspresi}]}`): `senang` (bawaan), `netral`, `khawatir`, `kaget`, `serius`, `bingung`. Pilih per kalimat sesuai isi: kabar baik = senang, masalah atau angka di luar batas = khawatir, kejutan = kaget, instruksi atau aturan = serius, pertanyaan atau ragu = bingung. Ganti ekspresi di awal kalimatnya (`at` = detik kalimat), jangan lebih sering dari sekali per kalimat.
- Pria toko (3) hanya muncul bila isi script berkaitan dengan toko: gerai, kasir, rak, pelanggan atau konsumen di toko, stok barang, pelayanan toko. Bila tidak ada kaitannya, JANGAN dimunculkan. Jangan memaksakan.
  - Saat muncul, latarnya mengikuti adegan. Toko belum punya latar bawaan, jadi gambar suasana toko sederhana dengan kode (rak, kasir), atau pakai latar kantor bila adegannya di kantor.
  - Bila ragu apakah script terkait toko, sebutkan di langkah 1 sebagai hal ambigu dan tanya pengguna.
- Bila pengguna MENGIRIM gambar karakter sendiri: TANYAKAN dulu (di langkah 1, bersama hal ambigu), jangan memutuskan sendiri:
  "Karakter mana yang dipakai? (1) karakter bawaan: wanita kantor dan pria kantor yang wajib, atau (2) karakter Anda yang saya ubah menjadi karakter kode (vektor)."
  - Jawaban (1): pakai karakter bawaan sesuai aturan di atas. Gambar karakter pengguna tidak dipakai sebagai tokoh.
  - Jawaban (2): gambar ulang tiap karakter pengguna sebagai `KarakterVektor` (bukan PNG), supaya lengan, kedip, dan mulut bisa bergerak:
    - Tiru dari gambarnya: warna kulit, gaya dan warna rambut (`pendek`, `panjang`, `cepol`, `kerudung` bila memang ada di gambar), pakaian dan warnanya, celana, sepatu, serta atribut (lanyard, pin, logo).
    - Bila pakaiannya mirip seragam yang ada (`toko`, `blazer`, `sweater`), pakai seragam itu dan sesuaikan `warna`. Bila berbeda, tambahkan varian `seragam` baru di `KarakterVektor.tsx` dengan pola yang sama (badan, kerah, atribut; posisi atribut terkunci di layar).
    - **Konsep sama seperti satpam** (standar untuk setiap karakter baru):
      - Baju PAS di badan: pakai bentuk badan `biasa` (lebar sekitar ±104 di pinggang) atau `BADAN_TOKO` sebagai dasar, ubah warna dan detail saja. Jangan membuat badan kotak lebar, baju kedodoran, atau proporsi baru; kepala, lengan, kaki, dan sepatu tetap versi bawaan.
      - Aksesori (topi, helm, kacamata, masker, rompi) adalah BAGIAN karakter: pakai prop (`topi`, `warnaTopi`, `kacamata`) atau tambahkan varian di `KarakterVektor.tsx` di grup kepala/badan, supaya menempel dan ikut bergerak. Tidak boleh sebagai objek terpisah.
      - Warna, potongan baju, dan atribut mengikuti gambar referensi. Bila ada bagian yang tidak jelas di gambar, tanyakan, jangan menebak.
      - Logo: bila referensi memakai logo, MINTA file logonya (PNG transparan) sebelum membangun; pasang lewat `logoBaju` / `logoTopi`. Jangan menggambar tiruan logo atau menulis nama merek dengan `<text>`. Bila pengguna tidak punya file logo, bagian logo dikosongkan dan disebut di pesan pengiriman.
      - Tanpa pipi merah muda (blush).
    - Kirim gambar diam perbandingan (gambar pengguna di kiri, versi kode di kanan) di langkah 2 dan tunggu persetujuan sebelum membangun. Periksa di gambar itu: baju pas, aksesori menempel (tidak ada celah atau bayangan di antara kepala dan topi), logo dari file pengguna dan tidak terbalik.
  - Pengguna boleh menjawab keduanya (misalnya karakter kantor bawaan ditambah satu karakter pengguna).
- Pengguna boleh meminta ganti: tambah tokoh, ganti rambut (misalnya `kerudung` HANYA bila diminta), atau tidak memakai tokoh tertentu.
- Tampilan terkunci sejak 2.0.0: proporsi 1.6.4 dengan shading 2.5D lembut, tangan bertelapak, sorot mata, nametag biru INDOMARET GROUP, TANPA pipi merah muda (blush), tanpa goyang badan, dan tanpa alis marah. Jangan menambah blush atau mengubah proporsi.
- Dialog antartokoh: satu `BalonDialog` (isi berganti, ekor pindah ke pembicara), `bicara` per kalimat sesuai suara (lihat `panduan-gerak.md` bagian Balon dan dialog).
- Satu tokoh, satu tampilan sepanjang video. Posisi logo, pin, dan pita terkunci (lihat `panduan-gerak.md`).
- Standar Karakter 2.5D v2.0.0: karakter memiliki shading 2.5D lembut, 10 pose (`turun`, `menunjuk`, `melambai`, `menjelaskan`, `berpikir`, `setuju`, `presentasi`, `terbuka`, `jempol`, `catat`), tanpa goyang badan (`bob = 0`, `putar = 0`), ekspresi `serius` lembut (tanpa alis menukik marah), serta lanyard biru `"INDOMARET GROUP"` dengan kartu ID berlogo Indomaret.
- Aset wajib saat karakter berseragam aktif: salin `assets/karakter/pin_cinta_karakter.png` DAN `assets/karakter/logo_indomaret_karakter.png` ke `public/` untuk `blazer`, `sweater`, maupun `toko`.
