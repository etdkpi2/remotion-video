# Karakter bawaan (dipakai bila `ENABLE_KARAKTER = true` dan pengguna tidak mengirim gambar karakter)

Gambar contoh: `assets/karakter/contoh-karakter-bawaan.png`. Tampilkan gambar ini sekali di langkah 2 supaya pengguna tahu tokoh yang dipakai.

| No | Nama | Props `KarakterVektor` | Kapan muncul |
|---|---|---|---|
| 1 | Wanita kantor | `seragam="blazer" rambut="cepol"` | Dipakai saat `ENABLE_KARAKTER = true` |
| 2 | Pria kantor | `seragam="sweater" rambut="pendek"` | Dipakai saat `ENABLE_KARAKTER = true` |
| 3 | Pria toko | `seragam="toko" rambut="pendek"` | HANYA bila script memang membahas toko |
| 4 | Satpam | `seragam="satpam" topi="satpam"` | HANYA bila script menyebut satpam/penjaga (termasuk sebagai perumpamaan) |

**Gaya DH bercerita (v2.4.0):** satu karakter bawaan mewakili peserta dan **selalu hadir serta beraksi** di setiap ruang (berjalan, menunjuk, membawa objek benang merah, bereaksi dengan ekspresi), tetapi tetap bukan narator: mulut tidak membacakan VO. Ruang yang sengaja tanpa karakter ditulis `<Area tanpaKarakter="alasan">`. Di gaya lain aturan "bukan host utama" di bawah tetap berlaku.

**Peran karakter & suara (v2.2.2 — BUKAN host utama):**
- Karakter **bukan host/narator utama** dan **tidak harus muncul di semua scene/babak**. Tampilkan karakter hanya pada babak yang memang butuh tokoh (mis. pembuka/penutup singkat, ilustrasi situasi, contoh kasus, atau adegan). Babak penjelasan konsep, alur, atau data biarkan tampil penuh tanpa tokoh agar visual lebih lega dan variatif.
- **Karakter TIDAK menyebutkan narasi VO:** pada video narasi/penjelasan biasa, prop `bicara` dibiarkan **MATI** (`false`); karakter cukup menemani visual lewat pose dan ekspresi wajah.
- **Prop `bicara` HANYA untuk video adegan / dialog / roleplay:** nyalakan `bicara={[[dari, sampai]]}` hanya saat karakter benar-benar sedang berdialog langsung (percakapan antartokoh / simulasi layanan), dan tetap hanya pada tokoh yang jenis kelaminnya sama dengan suara VO pada kalimat itu (`scripts/cek_suara.py`); tokoh lain diam.

## Aturan
- Saklar `ENABLE_KARAKTER` (v2.0.0): pengguna boleh memilih memakai karakter (`ENABLE_KARAKTER = true`) atau tanpa karakter (`ENABLE_KARAKTER = false`, fokus infografis/motion grafis murni). Bila pengguna memilih memakai karakter tanpa mengirim gambar karakter sendiri, langsung pakai karakter bawaan di atas.
- Bila karakter dipakai (`ENABLE_KARAKTER = true`), karakter kantor (1 dan 2) berperan sebagai **pendukung visual**, bukan host yang berdiri sepanjang video. Tidak perlu tampil di setiap babak: munculkan hanya di babak yang memang butuh ilustrasi tokoh (mis. pembuka, contoh kasus, atau adegan). Babak konsep/infografis tampil penuh tanpa tokoh. Tokoh dan teks tidak saling menutupi.
- Karakter kantor berdiri di latar perkantoran (`LatarKantor`) saat adegannya di kantor, varian berganti sesuai isi narasi. Bila cerita terjadi di toko (mis. penyelia atau atasan berkunjung, dialog dengan pegawai toko), karakter kantor BOLEH tampil di latar toko dengan pakaian kantornya; perannya disebut di langkah 1 (mis. "Bu Rina, penyelia dari kantor"). Begitu juga adegan perjalanan atau luar ruang yang ada di script (berangkat kerja, halte, jalan, parkir): tokoh kantor tampil dengan pakaian kantornya di latar tempat itu yang digambar dengan kode (sejak 1.7.1). Wajib-ada artinya tokoh kantor muncul minimal di satu scene, bukan memaksa semua adegan pindah ke kantor.
- **165 Ekspresi wajah (`ekspresi={[{at, ekspresi}]}` — v2.4.0):** katalog bergambar di `assets/karakter/ekspresi/Katalog/` (satu lembar per kelompok, keempat tokoh), daftar nama di `assets/karakter/ekspresi/kelompok.json` dan `preset.json`. Tulis nama PERSIS (kapitalisasi penting).
  - *21 bawaan (v2.2.0):* `netral`, `kedip`, `senyum`, `bicara`, `bicara2`, `berpikir`, `cemas`, `malu`, `kaget`, `menyimak`, `antusias`, `bangga`, `fokus`, `ragu`, `lega`, `empati`, `penasaran`, `yakin`, `lelah`, `tertawa`, `marah` (khusus adegan konflik/komplain).
  - *16 pilihan (reaksi belajar):* `tenang`, `senyumTipis`, `menyambut`, `membaca`, `mengecek`, `mengingat`, `menimbang`, `belumPaham`, `waspada`, `kecewaRingan`, `menahanKesal`, `sungkan`, `mulaiPaham`, `mantap`, `puas`, `menenangkan`.
  - *16 kelompok × 8 variasi = 128:* kelompok `tenang`, `ramah`, `gembira`, `percayaDiri`, `tertarik`, `konsentrasi`, `merenung`, `ragu`, `heran`, `khawatir`, `sedih`, `jengkel`, `tegas`, `canggung`, `peduli`, `letih`; akhiran `Halus` (lebih ringan), `Dalam` (lebih kuat), `KeKiri`, `KeKanan`, `Menunduk`, `Mendongak` (arah tatapan, bukan putar kepala), `BacaKiri`, `BacaKanan` (membaca ke arah itu). Contoh: `raguHalus`, `konsentrasiBacaKanan`, `percayaDiriDalam`. Kiri/kanan mengikuti gambar tanpa cermin; saat `hadap` dibalik, arahnya ikut terbalik.
  - Preset baru menggeser tatapan lebih dulu (0,18 detik), lalu alis dan mulut menyusul (0,35 detik). Kedipan otomatis tetap.
  - Ganti ekspresi saat pemahaman atau perhatian tokoh berubah, maksimal sekali per kalimat; tambahkan satu-dua perubahan tatapan di antara reaksi utama. Pola siap pakai: membaca lalu paham `konsentrasiBacaKiri → konsentrasiBacaKanan → raguHalus → mulaiPaham → percayaDiriHalus`; membandingkan `mengecek → menimbang → mantap`; mendampingi `menyambut → tenang → menenangkan`; kendala `waspada → menahanKesal → tenang`; refleksi `kecewaRingan → mengingat → puas`. Mulai sebelum 0 (`at: -0.4`) bila ekspresi pertama harus langsung terlihat.
  - Nama lama (`senang`, `khawatir`, `serius`, `bingung`) tetap didukung sebagai alias. Saat `bicara` aktif, mulut otomatis bergantian `bicara` (A/E) dan `bicara2` (O/U).
- Pria toko (3) hanya muncul bila isi script berkaitan dengan toko: gerai, kasir, rak, pelanggan atau konsumen di toko, stok barang, pelayanan toko. Bila tidak ada kaitannya, JANGAN dimunculkan. Jangan memaksakan.
  - Saat muncul, latarnya mengikuti adegan. Toko belum punya latar bawaan, jadi gambar suasana toko sederhana dengan kode (rak, kasir), atau pakai latar kantor bila adegannya di kantor.
  - Bila ragu apakah script terkait toko, sebutkan di langkah 1 sebagai hal ambigu dan tanya pengguna.
- Bila pengguna MENGIRIM gambar karakter sendiri: TANYAKAN dulu (di langkah 1, bersama hal ambigu), jangan memutuskan sendiri:
  "Karakter mana yang dipakai? (1) karakter bawaan (wanita kantor dan pria kantor), atau (2) karakter Anda yang saya ubah menjadi karakter kode (vektor)."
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
- Tampilan terkunci sejak 2.2.0: proporsi 1.6.4 dengan shading 2.5D lembut, tangan bertelapak, 14 pose (sejak 2.5.0-rc.2), 165 ekspresi wajah sejak 2.4.0 (ekspresi `menyimak`/`serius` tetap lembut, `marah` terpisah khusus adegan konflik/komplain), nametag biru INDOMARET GROUP, TANPA pipi merah muda (blush), dan tanpa goyang badan terus-menerus (postur sekali yang bermotivasi boleh sejak 2.5.0-rc.2, lihat `panduan-gerak.md`). Jangan menambah blush atau mengubah proporsi.
- Dialog antartokoh: satu `BalonDialog` (isi berganti, ekor pindah ke pembicara), `bicara` per kalimat sesuai suara (lihat `panduan-gerak.md` bagian Balon dan dialog).
- Satu tokoh, satu tampilan sepanjang video. Posisi logo, pin, dan pita terkunci (lihat `panduan-gerak.md`).
- Standar Karakter 2.5D v2.2.0: karakter memiliki shading 2.5D lembut, 10 pose (`turun`, `menunjuk`, `melambai`, `menjelaskan`, `berpikir`, `setuju`, `presentasi`, `terbuka`, `jempol`, `catat`, dan sejak 2.5.0-rc.2 `mengetik`, `pegangDokumen`, `pinggang`, `bersedekap`), 165 ekspresi wajah sejak 2.4.0 (termasuk `marah` terpisah untuk simulasi konflik/komplain; `menyimak`/`serius` tetap lembut), tanpa goyang badan (`bob = 0`, `putar = 0`), serta lanyard biru `"INDOMARET GROUP"` dengan kartu ID berlogo Indomaret.
- Aset wajib saat karakter berseragam aktif: salin `assets/karakter/pin_cinta_karakter.png` DAN `assets/karakter/logo_indomaret_karakter.png` ke `public/` untuk `blazer`, `sweater`, maupun `toko`.
