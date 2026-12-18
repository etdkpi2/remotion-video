# PANDUAN GERAK KARAKTER

Karakter adalah satu gambar PNG utuh. Lengan, kepala, atau mulut tidak bisa bergerak sendiri. Kesan hidup dan "menunjukkan yang dijelaskan" dibuat dari gerak seluruh gambar yang LAMBAT dan kecil. Tidak memakai lingkaran sorot atau panah penunjuk.

## Prinsip
- Lambat dan halus, tidak patah. Umpan balik pengguna: gerak cepat dan kecil terlihat aneh.
- Siklus gerak diam 4 detik atau lebih. Easing sinus (naik-turun halus), tidak ada lompatan.
- Simpangan kecil: geser naik-turun ≤ 6 px, putar ≤ 1,5° dengan titik putar di kaki, skala 1,00 sampai 1,03.
- Satu karakter, satu mode pada satu waktu. Pergantian mode diberi waktu peralihan 0,8 sampai 1,2 detik.

## Tiga mode per scene
| Mode | Gerak | Pakai saat |
|---|---|---|
| `diam` | hanya muncul dan hilang halus (memudar dan naik sedikit, tanpa membal) | scene serius, karakter kecil di tepi, atau saat banyak objek lain bergerak |
| `goyang` | goyang pelan: naik-turun dan putar kecil, siklus ≥ 4 detik | karakter sedang berbicara atau menyapa |
| `hadap` | menghadap objek yang sedang dijelaskan (lihat bawah) | narasi membahas benda, angka, kartu, atau foto tertentu |

## Menunjukkan yang dijelaskan (mode `hadap`)
Digabung sesuai kebutuhan, semuanya lambat:
1. **Balik arah**: bila objek di sisi yang berlawanan dengan arah hadap gambar, cerminkan (`flip`). Pembalikan terjadi saat karakter memudar sebentar atau saat transisi, bukan membalik tiba-tiba di tengah layar.
2. **Bergeser mendekat**: geser ke arah objek 30 sampai 60 px selama 0,8 sampai 1,2 detik.
3. **Condong**: putar 2 sampai 3° ke arah objek, titik putar di kaki.
4. **Membesar sedikit saat bicara**: skala 1,03 saat kalimat tentang objek itu diucapkan, kembali 1,00 setelahnya.
5. **Objek ikut bergerak**: objek yang dibahas membesar 4-5% sekali lalu kembali (`sorot` pada `Objek`, total ≤ 1,5 detik), jatuh pada kata kuncinya. Tidak ada panah, lingkaran, atau garis dari karakter ke objek.

Arah hadap bawaan gambar ada di `src/data/gambar.json` (`hadap`: `kiri` atau `kanan`). Komponen memakai data itu untuk menentukan perlu `flip` atau tidak.

## Pemakaian komponen (rincian prop di `templat/README.md`)
```tsx
<Karakter
  file="pria_kasir.png"
  x={480} y={930} tinggi={760}          // x = tengah kaki, y = ujung sepatu
  masuk={0.3} keluar={9.5}              // detik sejak kata pertama scene
  mode={[
    {at: 0,   mode: 'goyang'},
    {at: 3.2, mode: 'hadap', target: 'kartu-harga'},   // jatuh pada kata kuncinya di SRT
  ]}
  garis                                  // garis tepi putih untuk latar ramai
/>
<Objek name="Kartu harga" file="kartu_harga.png" x={1250} y={470} lebar={420} masuk={1.0} sorot={[3.2, 4.4]} />
```

## Larangan
- Jangan meregangkan, memotong, atau mendistorsi gambar karakter.
- Jangan membuat gerak berbicara palsu (mulut, kedip) atau gerak cepat berulang.
- Jangan memutar lebih dari 3° atau menggeser lebih dari 60 px dalam satu gerakan.
- Ganti pose (bila pengguna memberi beberapa pose tokoh yang sama) dengan potong langsung, selang minimal 2 detik, tanpa transisi agar tidak ada bayangan ganda.
- Maksimal 3 karakter per scene; masuk bergantian (selisih 0,3 sampai 0,6 detik).

## Karakter vektor (`KarakterVektor`, bila pengguna tidak mengirim gambar karakter)
Karakter flat buatan kode dengan bagian tubuh terpisah, jadi BISA bergerak lebih dari PNG:
- **Lengan berganti pose (14 pose; 4 pose kerja baru di 2.5.0-rc.2, lihat bagian Akting)** dengan peralihan halus 0,8 detik: `turun`, `menunjuk`, `melambai` (siklus 1,6 detik, ±12°), `menjelaskan`, `berpikir`, `setuju`, `presentasi`, `terbuka`, `jempol`, `catat`.
- **Mata berkedip** sendiri tiap 4 detik dengan waktu acak tetap (`seed` beda per tokoh).
- **Mulut bergerak (`bicara`, bawaan MATI — v2.2.2):** karakter **BUKAN host/narator utama**, jadi pada video narasi/penjelasan biasa **JANGAN menyalakan `bicara`** (karakter cukup tampil selektif dengan pose & ekspresi tanpa membacakan narasi VO). Nyalakan `bicara={[[0.2, 3.1], [6.0, 8.4]]}` **HANYA pada video adegan / dialog / roleplay** saat tokoh memang berdialog, hanya pada tokoh yang suaranya cocok dengan VO (pria/wanita), satu pembicara per waktu.
- **Ekspresi wajah (165 ekspresi — v2.4.0)** lewat `ekspresi={[{at: 0, ekspresi: 'netral'}, {at: 3.2, ekspresi: 'cemas'}]}`: alis, mata, dan mulut berubah halus 0,35 detik (preset baru: tatapan lebih dulu, 0,18 detik). Daftar lengkap, kelompok, dan pola pemakaian di `references/karakter-bawaan.md`; katalog bergambar di `assets/karakter/ekspresi/Katalog/`. 21 bawaan: `netral`, `kedip`, `senyum`, `bicara`, `bicara2`, `berpikir`, `cemas`, `malu`, `kaget`, `menyimak`, `antusias` (mata bulat biasa), `bangga`, `fokus`, `ragu`, `lega`, `empati`, `penasaran`, `yakin`, `lelah`, `tertawa`, `marah` (alias lama `senang`, `khawatir`, `serius`, `bingung` tetap didukung). Saat `bicara` aktif di adegan dialog, mulut bergantian `bicara` (A/E) dan `bicara2` (O/U). Tanpa pipi merah muda.
- **Aksesori menempel di karakter** (ikut angguk, berbalik, dan gerak badan): `topi="satpam"`, `topi="pet"`, `topi="helm"` (helm proyek/gudang), warna lewat `warnaTopi`; `kacamata`. Aksesori lain (masker, rompi, sarung tangan, tas) ditambahkan sebagai varian di dalam `KarakterVektor.tsx`: aksesori kepala di grup kepala (setelah `rambutDepan`), aksesori badan di grup badan, supaya selalu menempel. JANGAN memasang aksesori sebagai `Objek` atau gambar terpisah di atas karakter (pasti mengambang saat karakter bergerak).
- **Logo di karakter** lewat file dari pengguna: `logoBaju="logo_x.png"` (dada, seragam `biasa`/`satpam`) dan `logoTopi="logo_x.png"` (depan topi atau helm), file di `public/`. Logo tidak terbalik saat karakter berbalik. Jangan menggambar tiruan logo dengan kode; minta filenya dulu.
- **Mode badan** sama dengan Karakter PNG (`diam`, `goyang`, `hadap`), batas gerak sama.
- Rambut: `pendek` (bawaan), `panjang`, `cepol` (rambut diikat cepol), `kerudung`. Karakter netral secara bawaan: `kerudung` HANYA bila pengguna memintanya. Warna lewat `warna={{baju, celana, aksen, tali, kulit, rambut, sepatu}}`; tali kartu pengenal bawaan biru.
- **Pakaian** (`seragam`):
  - `biasa` (bawaan): kemeja polos, kerah aksen, tali kartu biru.
  - `toko`: seragam toko Indomaret. Kemeja biru lengan pendek, pita kuning dan panel merah diagonal, lengan merah di sisi pita, logo di dada (`logo_indomaret_karakter.png`), pin CINTA (`pin_cinta_karakter.png`), kartu jepit, celana biru tua.
  - `satpam`: seragam satpam biru tua dengan epolet, lencana emas, papan nama, sabuk; pasangkan `topi="satpam"`.
  - `blazer`: pakaian kantor formal. Blazer biru tua, kemeja biru muda berkerah putih, manset putih, celana hitam, lanyard biru dengan kartu ID, pin CINTA. Cocok dengan `rambut="cepol"`.
  - `sweater`: pakaian kantor kasual. Sweater ungu, kerah kemeja gelap, celana gelap, lanyard biru dengan kartu ID, pin CINTA.
  - Warna seragam sudah terkunci (tidak mengikuti palet gaya), kecuali bila pengguna meminta lain.
  - **Posisi atribut terkunci**: pita, logo, dan pin TIDAK ikut berpindah saat karakter berbalik atau berganti pose. Seragam toko: pita dan lengan merah selalu di kanan layar, logo di kiri. Karakter kantor: pin selalu di dada kiri layar. Logo dan pin tidak pernah tampil terbalik.
  - Seragam `toko`, `blazer`, dan `sweater` semuanya butuh dua aset di `public/` (salin dari `assets/karakter/`): `logo_indomaret_karakter.png` DAN `pin_cinta_karakter.png`.

## Akting karakter vektor (2.5.0-rc.2)

Karakter bukan tempelan di samping teks. Di tiap adegan bertokoh, penonton harus bisa melihat **pemicu → reaksi → aksi → akibat** tanpa suara. Urutan geraknya mengikuti prinsip animasi:

1. **Mata dulu, kepala menyusul** (`tatap`): mata berpindah dalam 0,2 detik, kepala menyusul 0,5 detik. Arahkan ke TITIK benda (koordinat kanvas sama dengan `x`, `y` karakter), bukan arah umum.
2. **Antisipasi sebelum aksi** (`aksi`): tiap ketukan punya tarikan kecil, aksi, tahan, lalu kembali ke pose yang berlaku.
3. **Tahan untuk dibaca:** setelah aksi penting, tahan 0,5-1 detik sebelum hal berikutnya terjadi.
4. **Reaksi terhadap hasil** (`postur`, `ekspresi`): satu perubahan postur yang bermotivasi, bukan goyang terus.

| Prop | Isi | Contoh pemakaian |
|---|---|---|
| `tatap` | `[{at, x, y}]`, `[{at, lepas: true}]` | mata beralih dari monitor ke dokumen; menatap lawan bicara |
| `aksi` | `mencentang`, `mengetik`, `mengetikRagu`, `menunjukKe`, `angguk`, `geleng`, `kaget` (+ `lama`) | `mengetikRagu` = tangan naik hendak mengetik lalu berhenti menggantung (bingung mulai dari mana) |
| `postur` | `tegak`, `lega`, `condong`, `mundur`, `lesu`, `tegang` | `lega` = tarik napas lalu bahu turun setelah mencentang baris terakhir |
| `pose` baru | `mengetik`, `pegangDokumen`, `pinggang`, `bersedekap` | bekerja di meja; membaca berkas |
| `benda` | `dokumen`, `pena`, `tablet`, `cangkir` (tangan sisi hadap, selalu tegak) | `pose: 'catat'` + `benda="pena"` |
| `pembicara` | nama tokoh dari penanda `[pria:Nama]` | hanya pada `SUARA_KARAKTER` `berbicara`/`campuran` |

```tsx
<KarakterVektor name="Perancang" x={620} y={900} tinggi={620} hadap="kanan" seragam="blazer"
  pose={[{at: 0, pose: 'catat'}, {at: 4.2, pose: 'turun'}]} benda="pena"
  aksi={[{at: 0.6, aksi: 'mencentang'}, {at: 4.6, aksi: 'mengetikRagu'}]}
  postur={[{at: 1.6, postur: 'lega'}, {at: 5.4, postur: 'mundur'}]}
  tatap={[{at: 0.2, x: 760, y: 640}, {at: 2.4, x: 1300, y: 420}, {at: 5.6, x: 820, y: 660}]}
  ekspresi={[{at: 0, ekspresi: 'konsentrasiBacaKanan'}, {at: 1.7, ekspresi: 'puas'}, {at: 5.5, ekspresi: 'raguHalus'}]} />
```

Batas: satu aksi besar pada satu waktu, aksi tidak jatuh saat teks penting sedang dibaca di dekat karakter, dan `postur` paling banyak 2-3 kali per babak. `cek_semua.py` memberi status MANUAL "AKTING" bila karakter hanya punya satu pose dan satu ekspresi tanpa `aksi`, `postur`, atau `tatap`.

## Balon dan dialog (`Balon`, `BalonDialog`)
- **Satu tokoh bicara atau berpikir**: `Balon`, ekornya tepat di atas kepala tokoh.
- **Percakapan dua tokoh atau lebih**: SATU `BalonDialog` untuk seluruh percakapan, bukan beberapa `Balon`. Badan balon diam di satu tempat (biasanya tengah atas, di antara kepala tokoh), isinya berganti cepat tiap kalimat (pudar-ganti sekitar 0,15 detik), dan ekornya meluncur ke tokoh yang sedang bicara (sekitar 0,2 detik).
```tsx
<BalonDialog name="Dialog chiller" x={460} y={60} lebar={1000} tinggi={130} bentuk="pil" kalimat={[
  {teks: 'Suhu chillernya berapa?', at: 0.3, ke: {x: 520, y: 300}},   // ke = titik di atas kepala pembicara
  {teks: 'Enam derajat, Bu.',       at: 2.4, ke: {x: 1400, y: 285}},
]} />
<KarakterVektor name="Bu Rina"  x={520}  ... bicara={[[0.3, 2.2]]} />   // rentang bicara = kalimat miliknya
<KarakterVektor name="Mas Dodi" x={1400} ... bicara={[[2.4, 4.1]]} />
```
- `at` setiap kalimat = detik kalimat itu mulai diucapkan di VO (dari cue). Rentang `bicara` tokoh yang ditunjuk ekor harus memuat `at` itu. `cek_tata_letak.py` memeriksa ini (SINKRON), juga isi yang tidak muat (TERPOTONG), kalimat yang terlalu cepat berganti (CEPAT), dan dialog yang masih memakai beberapa `Balon` (DIALOG).
- Isi tiap kalimat maks 8-10 kata. Ringkas ucapan VO bila perlu; subtitle tetap memuat kalimat utuh.
- Badan balon tidak menutupi kepala tokoh mana pun; `tinggi` tetap supaya balon tidak berubah ukuran saat isi berganti.

### Balon per gaya (`bentuk` sama untuk `Balon` dan `BalonDialog`)
Bentuk: `bulat` (sudut membulat), `pil` (lonjong penuh), `kotak` (sudut tajam), `komik` (garis tebal + bayangan keras), `awan` (tepi bergelombang), `catatan` (kertas tanpa garis, bayangan lembut), `kaca` (tembus pandang, garis tipis).
Warna: `latar` = warna terang dari palet gaya (atau gelap untuk gaya berlatar papan), `garis` = warna tinta/teks gaya, teks = warna tinta. Jangan memakai putih polos bila palet gaya punya warna kertas.

| Gaya | Bentuk | Catatan warna |
|---|---|---|
| A Kota Malam Flat | bulat | latar krem terang, garis biru malam |
| B Isometrik Toko | kotak | latar terang, garis tinta gelap |
| C Diagram Penampang Kertas | kotak | latar kertas, garis tinta tipis |
| D Stiker Kawaii Skala | pil | latar putih, garis tinta tebal |
| E Infografis Korporat Bersih | kotak | latar putih, garis biru korporat |
| F Buku Catatan Coretan | catatan | latar kertas bergaris |
| G Neon Teknologi Gelap | kaca | latar gelap tembus, garis neon, teks terang |
| H Kertas Potong Berlapis | catatan | latar kertas warna palet |
| I Poster Retro Tebal | komik | latar krem, garis biru tua |
| J Layar Aplikasi | pil | latar putih, garis abu tipis (gaya chat) |
| K Dunia Pixel Art | kotak | latar terang, garis hitam tebal |
| L Arena Olahraga | komik | latar putih, garis gelap |
| M Cairan Gradien | kaca | latar putih tembus |
| N Komik Halftone | komik | latar putih, garis hitam |
| O Papan Kapur | kotak | latar papan gelap, garis dan teks kapur putih |
| P Memphis 80-an | komik | latar warna palet cerah |
| Q Misi Luar Angkasa | kaca | latar gelap tembus, teks terang |
| R Ledakan Promo | komik | latar kuning/putih, garis gelap |
| S Diorama Tanah Liat | bulat | latar krem lembut |
| T Papan Permainan | pil | latar putih, garis warna papan |
| U Papan Tulis Spidol | bulat | latar putih, garis spidol hitam |
| V Catatan Visual | catatan | latar kertas |
| W Piktogram Bergerak | pil | latar warna padat palet, teks putih |
| X Gambar Buku Panduan | kotak | latar kertas, garis tinta tipis |
| Y Peta Jalur Kereta | pil | latar putih, garis warna jalur |
| Z Buku Pop-up Kertas | awan | latar kertas warna palet |
| AA Editorial Studio | pil | latar putih gading, garis tinta tipis |
| Konsep baru | pilih yang paling dekat dengan karakter gaya | catat di `RINGKASAN_GAYA.md` |

Balon pikiran (`Balon jenis="pikiran"`) memakai bentuk gaya dengan ekor bulatan; `awan` cocok untuk pikiran di semua gaya.

## Latar perkantoran (`LatarKantor`)
Setiap scene yang menampilkan karakter `blazer` atau `sweater` di kantor berlatar perkantoran (kecuali pengguna meminta lain). Adegan yang menurut script terjadi di luar kantor (toko, perjalanan, halte, jalan, parkir) memakai latar tempat itu yang digambar dengan kode sesuai gaya. Karakter bawaan dan kapan munculnya: `references/karakter-bawaan.md`. Seragam `toko` boleh memakai latar ini bila adegannya di kantor.
- `<LatarKantor varian palet />`, diletakkan paling bawah di scene (sebelum karakter dan teks). Gambar SVG penuh 1920x1080, lantai mulai y 700, jadi kaki karakter (y 900-1000) berdiri di lantai.
- 10 varian: `ruang-kerja`, `kubikel`, `ruang-rapat`, `lobi` (dinding logo dari `LOGO_FILE`), `pantry`, `ruang-manajer`, `ruang-pelatihan`, `lorong`, `ruang-arsip`, `area-santai`. Daftar ada di `VARIAN_KANTOR`.
- Pilih varian yang cocok dengan isi narasi tiap scene (rapat → `ruang-rapat`, pelatihan → `ruang-pelatihan`, istirahat → `pantry` atau `area-santai`). Variasikan antar scene; varian yang sama boleh berulang bila ceritanya tetap di ruang yang sama.
- `palet`: `{dinding, dinding2, lantai, lantai2, kayu, kayuGelap, aksen, aksen2, aksen3}` untuk menyesuaikan warna dengan gaya terpilih. Bawaan memakai biru, kuning, merah Indomaret.
- Latar tidak berisi teks. Gerak hanya awan pelan di jendela. Teks, ikon, dan panah tetap di atas latar lewat komponen biasa; jaga keterbacaan (beri latar kartu pada teks bila perlu).

```tsx
const BOTOL = {x: 1250, y: 440};
<LatarKantor varian="ruang-rapat" />
<KarakterVektor
  x={520} y={920} tinggi={760} rambut="cepol" seragam="blazer"
  pose={[{at: -10, pose: 'turun'}, {at: 0.8, pose: 'menunjuk'}]}   // pose jatuh pada kata kuncinya
  mode={[{at: -1, mode: 'goyang'}, {at: 0.8, mode: 'hadap', target: BOTOL}]}
/>
```
Aturan: ganti pose lengan hanya saat makna kalimat berubah, selang minimal 2 detik. Pose `menunjuk` dan `menjelaskan` mengarah ke objek yang sedang dibahas.

## Kamera (`Kamera`, berlaku untuk semua gaya)

> 2.5.0-rc.2: kamera Mode A diam selama teks dibaca dan bergerak hanya saat fokus cerita pindah (SKILL.md Standar 2.5 no. 4). Di DH pakai `Dunia` (`henti`, `fokus`, `ikut`); `Kamera` di bawah untuk Mode B atau Mode A non-DH.

Kamera membuat gambar terasa sinematik, tetapi HALUS: pengguna tidak ingin gerak berlebihan.
- Bungkus seluruh isi scene: `<AbsoluteFill style={{background: ...}}><Kamera dorong={0.05}> ... </Kamera></AbsoluteFill>`. Latar polos boleh di luar Kamera; latar bergambar di dalam (pakai `Lapisan` untuk paralaks).
- SATU gerak utama per scene:
  - `dorong` 0,03-0,06 (sampai 0,08 untuk momen inti) ke `pusatX/pusatY` = area yang dibahas. Ini gerak bawaan yang paling aman.
  - `geserX/geserY` ≤ 80 px untuk adegan lebar (deretan kartu, jalur proses).
  - `miring` 5-8° (dan/atau `miringX` 3-5°) untuk tumpukan kartu atau layar aplikasi yang tampak 3D, perlahan lurus.
- Tambahan opsional: `fokus="masuk"` untuk pembuka scene (kabur → tajam 0,6 s); `datang` membuka scene dari dekat; `tembus={{at, x, y}}` menutup scene dengan masuk menembus satu titik (scene berikutnya `kind: "cut"` + `datang`).
- Titik kunci (pengganti gerak utama, sejak 1.7.0): `kunci={[{at, x, y, skala, putar, kabur}]}` membawa titik (x, y) ke tengah layar dan berpindah halus antartitik. Untuk scene yang berpindah dari elemen ke elemen (grafis penuh mode B, papan atau diagram lebar). Maks 4 titik, jarak ≥ 0,35 detik, `skala` 1-1,3 (maks 1,6), `putar` ≤ 2°, `kabur` 6-8 → 0 untuk pindah fokus. Jangan bersama `tembus`. Area yang terlihat di satu titik = x ± 960/skala dan y ± 540/skala; teks yang sedang tampil harus utuh di dalamnya atau sepenuhnya di luar, tidak terpotong tepi. Untuk tata letak selebar layar (deretan kotak 1600 px ke atas), jaga x titik di 880-1040 dengan skala ≤ 1,05, atau taruh judul dan penanda bab di luar `Kamera`. `cek_tata_letak.py` memeriksa ini (KAMERA, sejak 1.7.1).
- `mulai`/`selesai` menjatuhkan gerak pada kalimat yang tepat; tanpa itu gerak berlangsung sepanjang narasi scene.
- `<Lapisan kedalaman>` di dalam Kamera: 0,5-0,8 untuk latar atau judul jauh, 1,2-1,5 untuk kartu di depan. Maksimal 3 lapisan.
- Jangan: dorong + geser + miring sekaligus; tembus di dua scene berturut-turut; gerak kamera saat teks panjang sedang dibaca (dorong saja, ≤ 0,04); kamera pada scene yang karakternya sedang mode `hadap` (pilih salah satu).
- Periksa gambar diam di awal dan akhir gerak: wajah, teks, dan label tidak terpotong tepi layar, tidak masuk zona logo atau jalur subtitle.
