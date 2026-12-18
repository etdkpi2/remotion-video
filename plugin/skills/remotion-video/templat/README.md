# Templat proyek Remotion (kode dasar)

Baru di 2.5.0-rc.2: `KarakterVektor` berakting (`tatap` ke titik, `aksi` dengan antisipasi, `postur` sekali yang bermotivasi, pose kerja `mengetik`/`pegangDokumen`/`pinggang`/`bersedekap`, `benda` di tangan, `pembicara` + saklar `SUARA_KARAKTER`), `Dunia` dengan `fokus` ke benda (`titikDunia`, `kembali: false`) dan `ikut` (`posisiLintasan`), `Babak asal` + `BabakKeluar`, dan `Jembatan` (transisi objek penghubung). Rincian: `references/panduan-gerak.md` dan `references/studio-transisi.md`.

Baru di 2.4.0: `Ruangan` (ruang sungguhan + `Jendela`, `Meja`, `Kipas`, `PapanTempel`, `JamDinding`, `Geser`, `Redup`, dan `waktuTenang`/`kadarTenang` untuk latar yang mereda), `Panah` (celah 24-36 px, tidak tampil saat panjang nol), `LapisanDepan` (paralaks depan lewat `<Dunia depan>`), `LogoPenutup` (logo hanya di akhir), `LatarHidup tenang`, `Area tanpaKarakter`, `C.benang`, saklar `PANDUAN_LAYOUT` (garis area aman dan jarak judul di Studio), dan `KarakterVektor` dengan 165 ekspresi.

Sudah teruji: `tsc` bersih; subtitle, logo, Karakter (goyang dan hadap), KarakterVektor 2.5D v2.2.2 (10 pose, 21 ekspresi wajah — antusias bermata biasa, bukan host utama, 4 rambut, 5 pakaian termasuk seragam toko, kantor dengan lanyard biru INDOMARET GROUP, dan satpam, topi pet/satpam/helm, kacamata, logo baju dan topi dari file, bicara per kalimat, hadap), LatarKantor (10 varian), Objek, KartuFoto, Balon, dan BalonDialog (7 bentuk) dicek lewat gambar diam. Salin SELURUH isi folder ini (kecuali file ini) ke proyek baru, lalu ganti hanya bagian yang boleh diganti. Remotion 4.0.545, React 19, TypeScript 5.9, 1920x1080, 30 fps bawaan (`FPS_VIDEO` di `src/flags.ts`, boleh 60).

## Boleh / harus diganti per video
- `src/data/video.json`: data video. WAJIB diisi dari hasil `scripts/buat_srt.py` (skema di bawah). SRT tidak diminta dari pengguna.
- `src/data/sfx.json`: daftar efek suara, hanya bila pengguna memilih SFX. Bila tidak, biarkan `[]`.
- `src/theme.ts`: isi `C` dengan palet gaya terpilih (kunci `bg`, `bg2`, `accent`, `white` harus tetap ada; `accent` dipakai iris wipe).
- `src/fonts.ts`: 8 peran font siap pakai (`FONT_JUDUL` Orbitron, `FONT_DISPLAY` Syne, `FONT_POSTER` Bebas Neue, `FONT_ISI` Exo 2, `FONT_MONO` Space Mono, `FONT_SERIF` Instrument Serif, `FONT_TULISAN` Caveat, `FONT_SUB` Poppins SemiBold). `FONT_SUB` JANGAN diganti. Sejak 2.2.1: setel `PAKAI_FONT` menjadi `false` untuk font yang tidak dipakai gaya terpilih (FONT_JUDUL, FONT_SERIF, FONT_SUB selalu dimuat).
- `src/flags.ts`: `ENABLE_KARAKTER` (true bila memakai karakter, false untuk infografis murni tanpa karakter), `ENABLE_TRANSISI` (opsional animasi transisi), `ENABLE_SFX` (true bila SFX dipilih), `FPS_VIDEO` (30 bawaan; 60 bila pengguna minta gerak lebih halus, render sekitar 2x lebih lama). `ENABLE_LOGO` tetap true; `ENABLE_OUTRO` tetap false.
- `src/data/gambar.json`: diisi oleh `scripts/data_gambar.py` dari `public/gambar/` (kosong `{}` di templat; isi hanya bila ada gambar pengguna). Periksa `peran` dan `hadap`; bila dibetulkan tangan, beri `"tetap": true`.
- `src/scenes/*`: standar v2.0.0 Mode A memakai **1 scene tunggal** (`Scene1.tsx` dan `SCENE_COMPONENTS = [Scene1]`) dengan pergantian babak internal (`masuk`/`keluar`, jeda >= 0,5 detik).
- `src/components/*` tambahan (ikon, label, dekorasi) buatan sendiri.
- `package.json`: boleh ganti `name`.

## JANGAN diubah tanpa alasan kuat (bila terpaksa, catat di ringkasan)
`timing.ts`, `sceneTime.tsx`, `subtitles.ts`, `script.ts`, `transitions.tsx`, `Video.tsx`, `Root.tsx`, `gambar.ts`, `anim.ts`, `components/Overlay.tsx`, `components/Karakter.tsx`, `components/Objek.tsx`, `components/KartuFoto.tsx`, `components/KarakterVektor.tsx`, `components/LatarKantor.tsx`, `components/Teks.tsx`, `components/Balon.tsx`, `components/BalonDialog.tsx`, `components/miring.tsx`, `components/KotakEdit.tsx`, `components/Klip.tsx`, `components/infoDasar.tsx`, `components/Angka.tsx`, `components/Grafik.tsx`, `components/LabelPenunjuk.tsx`, `components/Bandingkan.tsx`, `components/Ceklis.tsx`, `components/Linimasa.tsx`, `components/BarisanIkon.tsx`, `components/Kamera.tsx`, `components/Rumus.tsx`, `components/KartuMelayang.tsx`, `components/JalurTitik.tsx`, `components/BentukBerubah.tsx`, `components/JudulEditorial.tsx`, `components/KotakSejajar.tsx`, `components/MejaMonitor.tsx`, `components/LayarNilai.tsx`, `components/Host.tsx`, `components/Dunia.tsx`, `components/LatarHidup.tsx`, `components/JalurDunia.tsx`, `components/TandaEmosi.tsx`, `components/Ruangan.tsx`, `components/Panah.tsx`, `components/LapisanDepan.tsx`, `components/LogoPenutup.tsx`, `components/Babak.tsx`, `components/Elemen.tsx`, `components/pilihan.ts`, `components/Jembatan.tsx`, `scripts/srt-presisi.mjs`.

## Skema `src/data/video.json`
- `judul`: judul video.
- `voFile`: `"vo.mp3"`; `voDuration`: durasi mp3 dalam detik (ukur dengan ffprobe).
- `istilahAsing`: istilah asing yang dicetak miring di subtitle (huruf kecil, tanpa duplikat).
- `scenes`: `[{ "id": 1, "kind": "cut" }, ...]` urut. `kind` = transisi MASUK ke scene itu: `fade`, `push`, `iris`, atau `cut` (`cut` = transisi dibuat sebagai animasi di dalam scene). Scene 1 selalu `cut`.
- `cues`: hasil `buat_srt.py` (`<prefix>.json`): `{ "scene": 1, "from": detik, "to": detik, "text": "..." }`. Waktu dari penyelarasan script ke mp3; `text` = narasi script yang diucapkan, sudah dirapikan. Waktu tampil minimal 1,8 detik dijaga di `subtitles.ts`. Setiap scene wajib punya minimal satu cue. Pemetaan cue ke scene berdasarkan ISI teks.

## Cara kerja waktu
- Awal scene = cue pertama scene (scene 1 mulai di frame 0). Akhir scene terakhir = `voDuration` + 0,5 detik. Semua dihitung dari data.
- Di dalam scene, `useT()` memberi `t` = detik sejak kata pertama scene. Semua momen animasi ditulis dalam `t`.
- Transisi `fade`, `push`, `iris` memakai TransitionSeries (0,5 detik pada FPS berapa pun, overlap). Scene `cut` mendapat pemanasan secukupnya.

## Bisa diedit di Studio
Semua komponen di bawah dibuat dengan `Interactive.create` (Remotion 4.0.545): setiap elemen muncul sebagai baris sendiri di timeline Studio, bisa dipilih dan diubah (teks, x, y, ukuran, waktu, warna, serta Offset/Scale/Rotation) tanpa elemen lain ikut bergerak, dan Studio menyimpan perubahannya ke file scene. Syarat: elemen ditulis terpisah di scene, diberi `name`, dan nilainya literal. Pembungkus kotak seleksi ada di `components/KotakEdit.tsx`.

- `<Klip name dari sampai ekor>...</Klip>` (v2.2.3): pembungkus `<Sequence layout="none">` untuk setiap babak dan elemen yang durasinya tidak sepanjang video, supaya batang di timeline bawah Remotion Studio hanya muncul selama waktu tampilnya lalu menghilang (unmount). `dari` = detik `masuk`, `sampai` = detik `keluar` (kosong = sampai akhir scene), `ekor` = `0.5` dtk bawaan untuk animasi keluar. Angka `dari`/`sampai` selalu dalam detik scene, aman meski bersarang di dalam `<Klip>` babak.
- Baris baru di semua komponen teks: tulis `\n` langsung di atribut, mis. `teks="BERANGKAT KERJA\nSAAT HUJAN"` (sejak 1.7.1; sebelumnya tampil sebagai `\n`).
- `<Teks name teks x y lebar ukuran warna tebal font rata miring latar radius padding bayangan garisKiri garisBawah putar lebarTetap tinggi masuk keluar animasi melayang />`: SEMUA teks di layar. `x, y` = pojok kiri atas. `animasi`: `pudar`, `geser`, `pop`, `ketik`. Pita: `latar` (lurus, `putar` 0); kotak sama besar: `lebarTetap` + `tinggi`; kartu: `latar="#fff"` + `garisKiri` + `bayangan`; judul: `garisBawah`. Istilah asing ditulis `*kata*` agar miring.
- `<Balon name teks x y jenis bentuk sisi lebar ukuran warna latar garis masuk keluar />`: balon ucapan (`jenis="ucapan"`) atau balon pikiran (`"pikiran"`) yang menempel ke tokoh. `x, y` = ujung ekor, letakkan tepat di atas kepala tokoh. `sisi`: `kanan`, `kiri`, `tengah` (letak badan balon). `bentuk`: `bulat` (bawaan), `pil`, `kotak`, `komik`, `awan`, `catatan`, `kaca`, mengikuti gaya (tabel "Balon per gaya" di `references/panduan-gerak.md`). Isi singkat (maks 8 kata).
- `<LayarNilai name teks x y lebar tinggi ukuran latar warna garis tebalGaris radius font masuk keluar />`: layar atau kotak nilai (layar suhu, timbangan, papan harga). Kotak dan teks digambar bersama; teks selalu tepat di tengah. `x, y` = pojok kiri atas kotak.
- `<BalonDialog name x y lebar tinggi ukuran bentuk latar warna garis masuk keluar kalimat={[{teks, at, ke: {x, y}}]} />`: SATU balon untuk percakapan. `x, y` = pojok kiri atas badan balon (tetap), `kalimat` = isi per kalimat; `at` = detik kalimat mulai diucapkan, `ke` = titik di atas kepala pembicara (ujung ekor). Isi berganti cepat dan ekor meluncur ke pembicara berikutnya. Samakan dengan `bicara={[[at, akhir]]}` pada KarakterVektor pembicara. Jangan memakai beberapa `Balon` untuk dialog.

## Lapisan informatif (angka, grafik, label, perbandingan, langkah)
Semua bisa diedit di Studio seperti `Teks` (posisi, ukuran, waktu, sebagian teks). Data berupa daftar (`data`, `butir`, `titik`, `poin`) ditulis langsung di scene. Warna default mengikuti `C.accent`; sesuaikan dengan palet gaya. Kapan memakai yang mana: `references/panduan-informatif.md`.
- `<Angka name nilai dari awalan akhiran desimal keterangan x y ukuran warna warnaKeterangan lamaHitung latar masuk keluar />`: angka berhitung naik mulai `masuk`, format Indonesia (titik ribuan, koma desimal). `awalan="Rp "`, `akhiran="%"`.
- `<Grafik name jenis data x y lebar tinggi judul satuan desimal warna warnaSorot latar warnaTeks selisih masuk keluar />`: `jenis` = `batang` | `donat` | `garis`. `data`: `[{label, nilai, sorot?, warna?}]`, maks 6. Kartu putih; batang selalu dari nol; donat menulis persen otomatis.
- `<LabelPenunjuk name titik label teks subteks rata lebar warna latar warnaTeks ukuran masuk keluar />`: titik pada bagian benda (`titik`), garis siku, kotak label (`label` = pojok kiri atas, atau kanan atas bila `rata="kanan"`).
- `<Bandingkan name jenis kiri kanan x y lebar tinggi warnaKiri warnaKanan ukuran masuk masukKanan keluar />`: `jenis` = `benarSalah` (silang dan centang) | `sebelumSesudah` (nomor dan panah). `kiri`/`kanan`: `{judul, poin: [maks 3]}`. Tinggi otomatis.
- `<Ceklis name butir judul gaya x y lebar ukuran warna latar warnaTeks masuk keluar />`: `butir`: `[{teks, at}]`, maks 5; tiap butir menyala dan tercentang pada `at`. `gaya` = `centang` | `nomor`.
- `<Linimasa name titik x y lebar ukuran warna warnaGaris warnaTeks masuk keluar />`: `titik`: `[{label, sub?, at}]`, maks 6; garis tumbuh ke tiap titik pada `at`, titik terbaru diberi aksen. `y` = tinggi garis.
- `<Rumus name suku operator hasil awalan akhiran desimal hasilAt ketHasil x y ukuran warna latar warnaTeks masuk keluar />`: `suku`: `[{nilai, ket?, at}]` maks 5, `operator`: `['×', '+', ...]` (panjang suku - 1). `x` = tengah baris. Pil hasil gelap berhitung dari `hasilAt` (1,2 s).
- `<KartuMelayang name kartu ukuran warna latar warnaTeks masuk keluar />`: `kartu`: `[{teks, sub?, x, y, at}]` maks 6, posisi pojok kiri atas tiap kartu; jauhkan dari jalur subtitle dan logo.
- `<JalurTitik name titik warna warnaGaris warnaTeks ukuran labelBawah masuk keluar />`: `titik`: `[{x, y, label?, at}]` maks 6; titik berjalan 0,9 s menuju tiap perhentian dan tiba pada `at`.
- `<BentukBerubah name bentuk at label x y ukuran warna warnaLabel cincin keluar />`: `bentuk`: `lingkaran` | `segitiga` | `bintang` | `kotak` | `segienam`; `at` = detik tiap bentuk tercapai (berubah 0,5 s sebelumnya).
- `<JudulEditorial name tegas miring stabilo stabiloAt baruBaris x y lebar ukuran rata warna warnaStabilo masuk keluar />`: sans tebal + serif miring (`FONT_SERIF`), stabilo blok sekali di kata `stabilo`.
- `<KotakSejajar name butir susunan kolom x y lebar tinggiKotak jarak ukuran latar warnaTeks font radius masuk keluar />`: `butir`: `[{teks, sub?, at, warna?, warnaTeks?}]` maks 6; semua kotak sama ukuran (`lebar` x `tinggiKotak` per kotak), lurus, teks di tengah; `susunan` = `baris` | `kolom` | `grid`.
- `<MejaMonitor name x y lebarMeja lebarLayar layar layarAt warnaKayu warnaAksen masuk keluar />`: meja depan dengan monitor yang berdiri di permukaan meja (`y` = permukaan). `layar` = `daftar` | `grafik` | `peringatan` | `centang` | `kosong`.
- `<BarisanIkon name jumlah sorot sorotDi ikon kolom ukuran x y warna warnaSorot keterangan selang masuk keluar />`: `ikon` = `orang` | `toko` | `keranjang` | `kotak` | `koin` | `jam`; maks 60 ikon; `sorot` ikon pertama berganti warna pada `sorotDi`. Tulis skala di `keterangan`.

## Komponen gambar pengguna (file di `public/gambar/`, data di `src/data/gambar.json`)
- `<Karakter file x y tinggi mode masuk keluar hadap poses garis bayangan />`
  - `x, y` = tengah kaki dan ujung sepatu (y <= 930). `tinggi` 560-820, dibatasi 1,2 x tinggi asli.
  - `mode`: `[{at, mode: 'diam' | 'goyang' | 'hadap', target?: {x, y}}]`. Default goyang. Peralihan antar mode 1 detik.
  - `hadap` dengan `target`: geser mendekat (maks 45 px), condong 2,5°, skala 1,03, dan berbalik arah otomatis (meredup 0,6 detik) bila objek di sisi lain.
  - `hadap` (prop) = arah saat tidak dalam mode hadap; default arah bawaan gambar.
  - `poses`: `[{at, file}]` untuk pose lain tokoh yang sama (potong langsung).
- 2.5.0-rc.2, prop akting `KarakterVektor`: `tatap={[{at, x, y} | {at, lepas: true}]}`, `aksi={[{at, aksi: 'mencentang'|'mengetik'|'mengetikRagu'|'menunjukKe'|'angguk'|'geleng'|'kaget', lama?}]}`, `postur={[{at, postur: 'tegak'|'lega'|'condong'|'mundur'|'lesu'|'tegang'}]}`, `benda="dokumen"|"pena"|"tablet"|"cangkir"`, `pembicara="Nama"` (mulut otomatis dari cue; mode `narator` selalu diam). Berbalik kini menyempit-melebar, bukan memudar.
- `<KarakterVektor x y tinggi rambut seragam warna pose mode hadap bicara topi warnaTopi kacamata logoBaju logoTopi ekspresi masuk keluar garis seed />`: karakter flat buatan kode bila pengguna tidak mengirim gambar karakter. Pakaian `biasa` tidak butuh file gambar. `topi`: `satpam`, `pet`, `helm`; `kacamata` = true untuk kacamata; keduanya menempel di kepala. `logoBaju`/`logoTopi` = nama file logo pengguna di `public/` (jangan menggambar tiruan logo). `ekspresi={[{at, ekspresi}]}`: 21 ekspresi v2.2.0 (`netral` bawaan, `kedip`, `senyum`, `bicara`, `bicara2`, `berpikir`, `cemas`, `malu`, `kaget`, `menyimak`, `antusias`, `bangga`, `fokus`, `ragu`, `lega`, `empati`, `penasaran`, `yakin`, `lelah`, `tertawa`, `marah`; alias lama `senang`/`khawatir`/`serius`/`bingung` tetap bekerja), berganti halus 0,35 detik.
  - `seragam`: `biasa` (bawaan), `toko` (seragam toko Indomaret), `blazer` (kantor formal), `sweater` (kantor kasual). `toko`, `blazer`, dan `sweater` semuanya butuh `public/logo_indomaret_karakter.png` DAN `public/pin_cinta_karakter.png` (salin dari `assets/karakter/`).
  - Komponen gaya DH v2.3.0 (lihat `styles/detail/gaya-DH.md`, contoh `assets/gaya-dunia-hidup/ContohDunia.tsx`): `<Dunia lebar tinggi henti={[{at, x, y, lama}]} fokus={[{at, x, y, skala, lama, tahan, kembali}]} ikut={[{dari, sampai, titik, skala}]} latar={<LatarHidup .../>}>` (semua babak di satu kanvas lebar; kamera meluncur hanya saat ganti babak, `fokus` = zoom sesaat ke wajah), `<Area x y>` (isi babak dengan koordinat layar biasa), `<LatarHidup warna={[{at, atas, bawah, aksen}]} kepadatan kecepatan />` (latar bergerak berlapis, paralaks), `<JalurDunia titik={[{x, y, at, lama}]} lebar tinggi warna hilangSetelah />` (garis penuntun antar area), `<TandaEmosi jenis="?" | "!" | "..." | "ide" | "keringat" x y ukuran masuk keluar />`. Bantuan posisi: `wajahDunia(areaX, areaY, x, y, tinggi)` dan `titikDunia(areaX, areaY, x, y)` untuk `fokus`, `posisiLintasan(titik, t)` untuk benda + kamera `ikut`, `atasKepala(x, y, tinggi, geser)` untuk `TandaEmosi`.
  - Komponen 2.4.0: `<Dunia ... depan={<LapisanDepan benda={[{ax, ay, x, y?, jenis: 'tanaman' | 'tiang' | 'lampu' | 'mejaDepan' | 'rak', skala?}]} kedalaman={1.4} />}>`, `<Area x y tanpaKarakter="alasan">`, `<LatarHidup ... tenang={[{dari, sampai}]} />`, `<Ruangan warnaDinding warnaLantai lantaiY pola="panel" | "bata" | "garis" | "polos" masuk keluar />`, `<Jendela x y tenang />`, `<Meja x y lebar />`, `<Kipas x y tenang />`, `<PapanTempel x y tenang />`, `<JamDinding x y ukuran tenang />`, `<Geser dariX dariY mulai selesai>…</Geser>`, `<Redup dari sampai kuat />`, `<Panah name x1 y1 x2 y2 celah={30} warna tebal masuk lama keluar />` (titik = tepi objek), `<LogoPenutup pudar logo tinggiLogo />` (di luar Dunia; dengan `ENABLE_LOGO = false`). Saklar `PANDUAN_LAYOUT` di `src/flags.ts` menampilkan garis bantu layout di Studio (kembalikan ke false sebelum zip).
  - Komponen tambahan v2.0.0: `<TeksturLatar jenis="grain" | "kertas" | "grid" | "halftone" | "garis" warna opasitas ukuran />` untuk lapisan latar bertekstur, dan `<TeksGrafis name teks subteks gaya rata font fontSub x y lebar ukuran warna warnaAksen masuk keluar />` untuk tipografi poster/3D/gradien yang bisa diedit di Studio. Posisi pita, logo, dan pin terkunci di layar saat berbalik.
  - `pose`: `[{at, pose: 'turun' | 'menunjuk' | 'melambai' | 'menjelaskan' | 'berpikir' | 'setuju' | 'presentasi' | 'terbuka' | 'jempol' | 'catat'}]`, peralihan 0,8 detik.
  - `mode` sama dengan Karakter. Mata berkedip sendiri. Mulut bergerak hanya dengan `bicara` (bawaan false): **JANGAN dinyalakan untuk narasi VO biasa** (karakter bukan host utama); pakai `bicara={[[dari, sampai]]}` **HANYA pada video adegan/dialog**. Satu pembicara per waktu.
  - `seragam="satpam"` + `topi="satpam"` (atau `topi="pet"`): topi menempel di kepala.
  - `rambut`: `pendek` (bawaan), `panjang`, `cepol`, `kerudung` (HANYA bila diminta pengguna; karakter netral tanpa atribut agama atau identitas). `warna`: `{kulit, rambut, baju, celana, sepatu, aksen, tali}` (`aksen` = kerah; `tali` = tali kartu pengenal, bawaan biru #0D3B8C; baju jangan biru yang sama dengan tali).
  - `posisiTanganVektor(x, y, tinggi, arah, pose)` memberi titik tangan (mis. untuk menaruh benda di tangan).
- `<LatarKantor varian palet />`: latar perkantoran SVG 1920x1080 (10 varian, lihat `VARIAN_KANTOR`), diletakkan paling bawah di scene. Dipakai untuk karakter `blazer` dan `sweater` saat adegannya di kantor; adegan luar kantor dari script (toko, perjalanan, jalan) memakai latar tempat itu buatan kode.
- `<Objek file x y lebar masuk keluar melayang sorot garis miring />`: PNG transparan benda/ikon. `x, y` = titik tengah. `sorot: [dari, sampai]` membesar 5% lalu kembali; jaga `sampai - dari` ≤ 1,5 detik. Ini satu-satunya cara menyorot objek (tidak ada lingkaran sorot atau panah).
- `<KartuFoto file x y ukuran keterangan masuk keluar miring />`: JPG atau gambar berlatar. `ukuran`: `kecil` (480), `sedang` (760), `besar` (1100). Keterangan maks 8 kata, harus di atas y 940.
- Aturan lengkap: `references/panduan-aset-gambar.md` dan `references/panduan-gerak.md`.

## Kamera dan transisi
> 2.5.0-rc.2: Mode A 1 scene; kamera diam saat teks dibaca dan bergerak hanya saat fokus cerita pindah (DH: `Dunia henti/fokus/ikut`). Transisi babak: `Jembatan` atau `Babak asal` lebih dulu, pilihan otomatis seed sebagai cadangan. `Kamera` dan TransitionSeries untuk Mode B atau Mode A non-DH.
- `<Kamera dorong pusatX pusatY geserX geserY miring miringX mulai selesai fokus datang tembus kunci>…isi scene…</Kamera>`: `kunci={[{at, x, y, skala, putar, kabur}]}` = titik kunci (titik kanvas dibawa ke tengah, berpindah halus; menggantikan dorong/geser/miring; jangan bersama `tembus`). bungkus seluruh isi scene (di dalam `AbsoluteFill` latar). Batas otomatis: dorong ≤ 0,12, geser ≤ 120 px, miring ≤ 10°. `tembus={{at, x, y, warna?}}` untuk transisi tembus titik (scene berikut `kind: "cut"` + `<Kamera datang>`). `<Lapisan kedalaman={0.6}>` di dalam Kamera untuk paralaks. Logo dan subtitle tidak ikut kamera.
- `<Host bingkai={[{at, x, y, skala, abu, lama, potong}]} tutup={[detik]} hanyut file />`: mode B. Video host dari `public/host.mp4` (hasil `potong_jeda.py`), warna asli, tanpa suara (suara dari `vo.mp3`), sinkron dengan waktu komposisi. Skala minimum dihitung otomatis supaya tidak ada tepi kosong saat digeser. `lama` = lama peralihan (punch-in 0,35-0,45 dengan ease-out otomatis; kembali 0,6-0,8). `potong: true` = lompat seketika, jangan untuk punch-in. `tutup` = detik ABSOLUT lompatan gambar (`lompatan.json`) yang ditutup gelap singkat. `abu: true` = hitam putih sesaat.
- `kind` transisi di video.json: `fade`, `push`, `iris`, `banjir` (lingkaran warna aksen), `tirai` (blok bertangga warna `C.ink`), `lesat` (geser cepat dengan kabur), `cut`.

## Penyelarasan subtitle dengan VO (WAJIB, di Codespace)
`npm run srt` memasang whisper.cpp dan model `small` (sekali, unduhan ±500 MB), mentranskripsi `public/vo.mp3`, menggabungkan token menjadi kata dengan waktu DTW, lalu menyelaraskan kata-kata script ke waktu kata Whisper. Hasilnya menimpa `cues` di `src/data/video.json`, menulis `subtitle.srt`, dan mengisi `selaras` (ukuran vo.mp3, model, tanggal). Teks tetap dari script. Model lain: `WHISPER_MODEL=medium npm run srt`.
- Cue dengan kecocokan < 80% dilaporkan sebagai PERLU DICEK beserta kata yang terdengar (juga di `laporan-subtitle.txt`). Koreksi `text` cue itu agar sama dengan ucapan VO (abaikan salah dengar Whisper yang jelas), lalu jalankan lagi.
- `npm run dev` dan `npm run render` menjalankan `srt-presisi.mjs --pastikan` dulu (dilewati bila `selaras.voBytes` sama dengan ukuran vo.mp3).
- Tanpa `selaras`, Studio menampilkan pita merah dan render `Main` ditolak. Claude TIDAK mengisi `selaras` sendiri. Gambar diam untuk pemeriksaan Claude: awali dengan `REMOTION_TANPA_SELARAS=1`.
- Tanpa subtitle: `ENABLE_SUBTITLE = false` di `src/flags.ts`. Penyelarasan Whisper dilewati otomatis (waktu scene dari perkiraan `buat_srt.py`), tidak ada pita merah, dan render tidak ditolak. Paksa menyelaraskan: `npm run srt -- --paksa`.

## SFX dan logo
- SFX: `[{ "at": detik, "file": "12_pop.wav", "volume": 0.23, "durasi": 0.3 }]` (durasi opsional), file di `public/sfx/`. Lihat `references/sfx-peta.md`.
- Logo: `public/<LOGO_FILE>` (PNG asli) tampil otomatis di kanan atas, tinggi 78 px.

## Git
`.gitignore` hanya membuang `/*.wav` di akar proyek. SFX di `public/sfx/*.wav` harus ikut ter-push (sebelum 1.7.1 `*.wav` membuangnya).

## Struktur zip hasil
```
package.json, tsconfig.json, README_PASANG.md, RINGKASAN_GAYA.md, .gitignore, subtitle.srt, scripts/srt-presisi.mjs
public/  vo.mp3, Logo_IDM_Group.png (atau logo pengguna), gambar/ (gambar pengguna yang dipakai), (sfx/ yang dipakai)
src/     (semua file di templat ini, scene sudah diganti)
```

## Catatan uji
- Bila font Google tidak bisa dimuat di ruang kerja (jaringan diblokir), saat membuat gambar diam pakai salinan proyek sementara dengan `fonts.ts` yang hanya mengekspor nama font sistem (`'Montserrat'`, `'Poppins'`). Jangan mengubah `fonts.ts` di zip.
- Gambar uji: `REMOTION_TANPA_SELARAS=1 npx remotion still src/index.ts Main out/fN.png --frame=N --scale=0.5`. Jangan merender video.
- Bila unduhan Chrome Headless Shell diblokir, pakai Chrome yang sudah ada: tambahkan `--browser-executable=/usr/bin/google-chrome` (atau jalur Chromium lain).
- Pada skala 0,5 spasi subtitle tampak hilang karena pengecilan. Itu bukan kesalahan: periksa subtitle dengan potongan frame skala 1.
