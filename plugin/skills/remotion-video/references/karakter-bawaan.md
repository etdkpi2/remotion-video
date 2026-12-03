# Karakter bawaan (dipakai otomatis bila pengguna tidak mengirim gambar karakter)

Gambar contoh: `assets/karakter/contoh-karakter-bawaan.png`. Tampilkan gambar ini sekali di langkah 2 supaya pengguna tahu tokoh yang dipakai.

| No | Nama | Props `KarakterVektor` | Kapan muncul |
|---|---|---|---|
| 1 | Wanita kantor | `seragam="blazer" rambut="cepol"` | WAJIB di setiap video |
| 2 | Pria kantor | `seragam="sweater" rambut="pendek"` | WAJIB di setiap video |
| 3 | Pria toko | `seragam="toko" rambut="pendek"` | HANYA bila script memang membahas toko |

## Aturan
- Tanpa gambar karakter dari pengguna: JANGAN bertanya "pakai karakter vektor atau tidak". Langsung pakai karakter bawaan.
- Karakter kantor (1 dan 2) wajib ada di video. Tidak harus di setiap scene: taruh di scene yang memang butuh tokoh (pembuka, contoh kasus, penjelasan, penutup). Scene murni data atau diagram boleh tanpa tokoh.
- Karakter kantor selalu berdiri di latar perkantoran (`LatarKantor`), varian berganti sesuai isi narasi.
- Pria toko (3) hanya muncul bila isi script berkaitan dengan toko: gerai, kasir, rak, pelanggan atau konsumen di toko, stok barang, pelayanan toko. Bila tidak ada kaitannya, JANGAN dimunculkan. Jangan memaksakan.
  - Saat muncul, latarnya mengikuti adegan. Toko belum punya latar bawaan, jadi gambar suasana toko sederhana dengan kode (rak, kasir), atau pakai latar kantor bila adegannya di kantor.
  - Bila ragu apakah script terkait toko, sebutkan di langkah 1 sebagai hal ambigu dan tanya pengguna.
- Bila pengguna MENGIRIM gambar karakter sendiri: TANYAKAN dulu (di langkah 1, bersama hal ambigu), jangan memutuskan sendiri:
  "Karakter mana yang dipakai? (1) karakter bawaan: wanita kantor dan pria kantor yang wajib, atau (2) karakter Anda yang saya ubah menjadi karakter kode (vektor)."
  - Jawaban (1): pakai karakter bawaan sesuai aturan di atas. Gambar karakter pengguna tidak dipakai sebagai tokoh.
  - Jawaban (2): gambar ulang tiap karakter pengguna sebagai `KarakterVektor` (bukan PNG), supaya lengan, kedip, dan mulut bisa bergerak:
    - Tiru dari gambarnya: warna kulit, gaya dan warna rambut (`pendek`, `panjang`, `cepol`, `kerudung` bila memang ada di gambar), pakaian dan warnanya, celana, sepatu, serta atribut (lanyard, pin, logo).
    - Bila pakaiannya mirip seragam yang ada (`toko`, `blazer`, `sweater`), pakai seragam itu dan sesuaikan `warna`. Bila berbeda, tambahkan varian `seragam` baru di `KarakterVektor.tsx` dengan pola yang sama (badan, kerah, atribut; posisi atribut terkunci di layar).
    - Kirim gambar diam perbandingan (gambar pengguna di kiri, versi kode di kanan) di langkah 2 dan tunggu persetujuan sebelum membangun.
  - Pengguna boleh menjawab keduanya (misalnya karakter kantor bawaan ditambah satu karakter pengguna).
- Pengguna boleh meminta ganti: tambah tokoh, ganti rambut (misalnya `kerudung` HANYA bila diminta), atau tidak memakai tokoh tertentu.
- Satu tokoh, satu tampilan sepanjang video. Posisi logo, pin, dan pita terkunci (lihat `panduan-gerak.md`).
- Aset: salin `assets/karakter/pin_cinta_karakter.png` ke `public/` (selalu, untuk karakter kantor), dan `assets/karakter/logo_indomaret_karakter.png` bila pria toko muncul.
