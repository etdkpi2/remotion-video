# ATURAN UMUM (berlaku untuk semua gaya, termasuk konsep baru)

Baca seluruhnya sebelum membangun scene.

> **2.5.0-rc.2:** Standar 2.5 di `SKILL.md` (bagian "Aturan tetap") berlaku di atas seluruh isi file ini. Bagian yang sudah
> diselaraskan: kamera (0 no. 5, 1, 2c no. 1), gerak badan karakter (0 no. 6), dan siapa yang bersuara (0 no. 6, 2).

## 0. Standar Prioritas v2.0.0 (MENGALAHKAN aturan lama di bawah bila berbeda)
1. **Arsitektur 1 Scene Tunggal (Mode A):** Seluruh video Mode A disusun dalam **1 scene utuh** (`src/scenes/Scene1.tsx`, `scenes: [{"id": 1, "kind": "cut"}]`) tanpa memecah menjadi `Scene2`, `Scene3`, dst. Pergantian topik/babak diatur di timeline yang sama lewat prop `masuk` dan `keluar`.
2. **Nol Bertumpuk & Sistem Giliran Ketat:** Elemen babak lama **WAJIB keluar penuh** sebelum elemen babak baru masuk, dengan **jeda bersih minimal `0,5 detik`** (`masuk_baru >= keluar_lama + 0.5`). Dilarang menumpuk beberapa kelompok kartu/diagram bersamaan.
3. **Tiga Zona Kanvas Ketat (1920x1080):**
   - **Zona Judul (`y: 70–210`):** Hanya judul babak & subjudul singkat. Jauhi zona logo kanan atas (`x > 1580, y < 165`).
   - **Zona Panggung (`y: 230–860`):** Satu fokus visual utama per babak (kartu, diagram, linimasa, atau karakter + poin). Halaman tetap padat proporsional (subjek utama mengisi area panggung, tidak tampak kosong).
   - **Zona Subtitle (`y: 900–1080`):** Bersih dari semua teks, kartu, objek penting, dan wajah karakter. Yang boleh melewati y 900 hanya latar, lantai, tekstur, dekorasi samar, dan ujung kaki karakter (sampai y 930).
4. **Hanya Poin Singkat (2–5 Kata) & Rata Tengah (`rata="center"`):** Jangan menaruh kalimat panjang di layar (kalimat lengkap cukup di VO dan subtitle). Tampilkan hanya kata kunci **2–5 kata** per elemen/kartu. Semua judul babak, pita tengah, dan poin tunggal di tengah layar **WAJIB** memakai `rata="center"` (atau `<LayarNilai>`).
5. **Kamera Mengikuti Perhatian & Latar Bertekstur (`TeksturLatar`) (2.5.0-rc.2):** Kamera DIAM selama teks dibaca dan bergerak hanya ketika fokus cerita pindah (ke benda, wajah, atau ruang lain), dengan alasan yang ditulis di storyboard. Tetap dilarang: zoom ke poin tanpa alasan cerita, `miring` 3D, dan goyangan layar. Latar tidak pernah polos: selalu lapisi dengan `<TeksturLatar jenis="grain" | "kertas" | "grid" | "halftone" | "garis" />` di lapisan paling bawah. **Pengecualian v2.3.0 (gaya DH Dunia Hidup):** kamera boleh meluncur antar babak lewat `<Dunia henti>` (hanya saat ganti babak, diam selama babak tampil) dan latar memakai `<LatarHidup>` sebagai pengganti `TeksturLatar`; lihat `styles/detail/gaya-DH.md`.
6. **Karakter 2.5D Opsional (`ENABLE_KARAKTER`) & Transisi Opsional (`ENABLE_TRANSISI`):**
   - `ENABLE_KARAKTER` di `src/flags.ts` mengatur apakah karakter ditampilkan (`true`) atau dimatikan (`false`, untuk video konsep/infografis murni tanpa tokoh).
   - Bila karakter aktif: gunakan `KarakterVektor` v2.4.0 (shading 2.5D lembut, 10 pose, **165 ekspresi wajah** — 21 bawaan, 16 pilihan reaksi belajar, 16 kelompok × 8 variasi intensitas/tatapan, lihat `references/karakter-bawaan.md` — termasuk `marah` untuk adegan konflik/komplain dan `antusias` bermata bulat biasa, tanpa goyang badan terus-menerus (`bob=0`/`putar=0` tetap), tetapi dengan postur sekali yang bermotivasi (`postur`), tatapan ke benda (`tatap`), dan ketukan aksi (`aksi`) sejak 2.5.0-rc.2, serta nametag biru `"INDOMARET GROUP"` dengan kartu ID berlogo Indomaret). Salin `logo_indomaret_karakter.png` DAN `pin_cinta_karakter.png` ke `public/` untuk `toko`, `blazer`, maupun `sweater`.
   - **Karakter BUKAN host utama (v2.2.2):** karakter **tidak harus hadir di semua scene/babak** (babak infografis/penjelasan konsep tampil penuh tanpa tokoh). Siapa yang bersuara ditentukan `SUARA_KARAKTER` (2.5.0-rc.2, ditanyakan di awal): `narator` = mulut karakter TIDAK ikut membacakan narasi (bawaan, sama dengan aturan 2.2.2); `berbicara` = tokoh mengucapkan kalimatnya sendiri lewat `pembicara="Nama"`; `campuran` = narator, dengan adegan dialog yang ditandai.
   - `ENABLE_TRANSISI` di `src/flags.ts` mengatur apakah sapuan transisi aktif (`true`) atau pergantian bersih (`false`).
7. **Semua Teks & Objek Bisa Diedit di Studio + Timeline Berdurasi (`<Klip>` — v2.2.3):** Semua teks layar wajib lewat `Teks`, `TeksGrafis` (termasuk `subteks`), `LayarNilai`, `Balon`/`BalonDialog`, atau komponen informatif (`Ceklis`, `KotakSejajar`, `Linimasa` yang mengekspos `teks1`–`teks4/5`). **WAJIB bungkus setiap babak (dan elemen yang durasinya lebih pendek dari babaknya) dengan `<Klip name="..." dari={masuk} sampai={keluar}>`** agar batang di timeline bawah Remotion Studio hanya muncul selama durasi tampilnya (hilang otomatis setelah lewat, tidak memanjang dari awal hingga akhir video).
8. **Tipografi 8 Peran Font:** Manfaatkan kombinasi `FONT_JUDUL` (Orbitron), `FONT_DISPLAY` (Syne), `FONT_POSTER` (Bebas Neue), `FONT_ISI` (Exo 2), `FONT_MONO` (Space Mono), `FONT_SERIF` (Instrument Serif italic), `FONT_TULISAN` (Caveat), dan `FONT_SUB` (Poppins SemiBold, khusus subtitle).
9. **SFX Natural, Tidak Dipaksakan (29 WAV Pustaka v2):** Bila pengguna memilih SFX (`ya`), pilih dari 29 file di `assets/sfx/` (`01`–`29`) secara **pas dan natural** sesuai kejadian visual nyata di layar (pergantian babak utama, kartu penting muncul, highlight). Jangan memaksakan SFX terlalu rapat pada setiap dekorasi kecil atau menimpa kata kunci VO.
10. **Pemeriksaan Gambar Diam Anti-Slop (WAJIB):** Sebelum mengirim zip, render 3–4 gambar diam (`REMOTION_TANPA_SELARAS=1 npx remotion still ...`) pada babak terpadat dan periksa secara visual: tidak ada pil/judul *off-center*, tidak ada teks kontras rendah (mis. kuning di atas latar terang), tidak ada garis putus-putus pucat yang tenggelam, dan nol elemen bertumpuk.

## 0b. Standar v2.4.0 (MENGALAHKAN aturan di atas dan di bawah bila berbeda)
1. **Alur kerja:** bedah naskah → storyboard terukur → persetujuan → kode → cek. Format dan daftar periksa di `references/storyboard.md`. Tidak ada kode Mode A sebelum storyboard disetujui.
2. **Waktu dari VO:** batas adegan diukur dari jeda hening mp3 (`scripts/jeda_vo.py ukur`). Bila waktu baca kurang, jeda tambahan disisipkan HANYA di titik hening (`jeda_vo.py sisip`), tanpa mengubah kata, urutan, atau tempo. Jeda tambahan diusulkan sebagai opsi dengan durasi total, dan dipakai hanya setelah disetujui.
3. **Layout (Panduan Revisi 01), diukur di 1920×1080 lalu dikalikan tinggi video ÷ 1080:**
   | Parameter | 1920 × 1080 | 1280 × 720 | Cara memakai |
   |---|---:|---:|---|
   | Area aman kiri-kanan (5%) | 96 px | 64 px | dari tiap tepi layar, untuk semua teks dan objek penting |
   | Area aman atas-bawah (5%) | 54 px | 36 px | sama |
   | Jarak judul ke objek | 80–100 px | 54–67 px | dari tepi bawah judul (termasuk baris kedua) ke tepi atas objek SETELAH rotasi, skala, dan gerak kamera; 80 ambang uji, 100 sasaran |
   | Jarak panah ke objek | 24–36 px | 16–24 px | di pangkal dan ujung panah (`<Panah celah>`) |
   | Waktu baca stabil | ≥ 45 frame | ≥ 45 frame | pada 30 fps = 1,5 detik, dihitung sejak teks lengkap DAN kamera diam; tambah untuk teks panjang |
   - Ukur judul setelah teks dibagi baris. Sejajarkan pusat visual objek satu alur; panah dari TEPI objek pertama ke tepi objek berikutnya. Panah tidak digambar sama sekali selama panjangnya nol (tidak ada titik sisa ujung bulat).
   - Periksa gerak, bukan hanya posisi akhir: sudut ekstrem rotasi, skala maksimum saat memantul, dan awal perlambatan kamera. Kamera yang mendekat sambil judul masih tampil: akhiri judul sebelum zoom atau batasi zoom.
   - Saat ruang kurang: kurangi ornamen, kecilkan ilustrasi proporsional, susun ulang. Pertahankan ukuran teks. Bila label sulit dibaca, tampilkan bertahap atau bagi dua tampilan.
   - Pengecualian disengaja (mis. kartu memenuhi layar untuk menutup pergantian sudut kamera) dicatat di storyboard bersama detik dan alasannya; judul sebelumnya harus sudah selesai dibaca.
   - Diperiksa otomatis: `cek_tata_letak.py` (AREA AMAN, JARAK JUDUL, ZOOM, PANAH, DEPAN) dan `cek_waktu_baca.py` (KAMERA). `PANDUAN_LAYOUT = true` di `src/flags.ts` menampilkan garis bantu di Studio.
4. **Gaya bercerita (DH Dunia Hidup):** latar berupa ruang sungguhan yang tersambung (`Ruangan` + benda kegiatan ruang), bukan bidang warna polos; karakter selalu hadir dan beraksi di setiap ruang (pengecualian: `tanpaKarakter="alasan"`); latar hidup sesuai kegiatan ruang dan MEREDA saat teks dibaca (`tenang`); lapisan depan paralaks di tepi layar (`LapisanDepan`); SATU warna aksen (`C.benang`) hanya untuk objek benang merah, sedangkan jalur, panah, dan teks memakai warna netral. Rincian di `styles/detail/gaya-DH.md`.
5. **Teknis tetap:** `FPS_VIDEO = 30`. Pengaman logo tetap: logo pojok kanan atas (`ENABLE_LOGO = true`), atau bila pengguna meminta logo hanya di akhir, `ENABLE_LOGO = false` + `<LogoPenutup>` (diperiksa `cek_semua.py`).

## 1. Waktu dan teks
- Pengguna hanya mengirim script dan mp3; SRT dibuat Claude dengan `scripts/buat_srt.py` (script diselaraskan ke jeda di mp3). Teks subtitle = narasi script yang diucapkan. VO adalah patokan isi dan durasi: kalimat script yang tidak ada di VO tidak dipakai, dan bila pengguna mengatakan VO menyimpang dari script, ikuti VO (koreksi pengguna). Bila pengguna kebetulan mengirim SRT sendiri, pakai waktunya, dan gabungkan potongan yang terpotong-potong menjadi per frasa.
- Tabel waktu hasil `buat_srt.py` (dengan tanda CEK) ditunjukkan ke pengguna sebelum membangun scene. Itu PERKIRAAN untuk merancang scene. VO dan subtitle wajib akurat: waktu final selalu dari `npm run srt` (Whisper) di Codespace, yang wajib dijalankan di baris pemasangan; render ditolak sebelum itu.
- Teks subtitle harus sama dengan yang diucapkan di VO. Bila `npm run srt` melaporkan PERLU DICEK, perbaiki `text` cue sesuai ucapan VO (ejaan tetap mengikuti script dan aturan bagian 6).
- Subtitle boleh dimatikan atas pilihan pengguna (`ENABLE_SUBTITLE = false`). Tanpa subtitle, penyelarasan Whisper tidak wajib (dilewati otomatis); waktu scene memakai perkiraan `buat_srt.py`, jadi tabel waktu tetap ditunjukkan dan dikoreksi bersama pengguna.
- Tiap scene dimulai pada kata pertamanya di SRT hasil penyelarasan dan selesai pada kata terakhirnya. Total video = akhir suara + ekor 0,5 detik. Semua dihitung dari data (`src/data/video.json`), tanpa angka mati.
- `voFile` selalu `"vo.mp3"` (huruf kecil). Mp3 pengguna disalin ke `public/vo.mp3` di dalam zip.
- Teks di layar: kata sebelum ":" di script (Pita, Pill, Kartu, Sumber, Lencana, dan sejenisnya) adalah JENIS komponen, bukan teks. Tampilkan hanya teks setelah ":".
- (Mode B dan proyek lama multi-scene. Mode A v2 = 1 scene dengan pergantian babak internal, lihat bagian 0.) Transisi fade, push, iris, banjir, tirai, dan lesat memakai TransitionSeries lewat `kind` di video.json. Transisi lain (tembus titik lewat `Kamera tembus`/`datang`, match cut, pan, mundur kamera) dibuat di dalam scene dengan `kind: "cut"`. Transisi besar (banjir, tirai, tembus) maksimal satu tiap 3 scene.
- Kamera Mode A (2.5.0-rc.2): diam selama teks dibaca, bergerak hanya saat fokus cerita pindah (bagian 0 nomor 5 dan 2c nomor 1); DH memakai `Dunia` (`henti`, `fokus`, `ikut`). Aturan `Kamera` berikut untuk Mode B, atau Mode A non-DH bila cerita memerlukannya. Gerak kamera selalu lewat komponen `Kamera` (batas halus sudah terpasang). Satu gerak utama per scene (dorong ATAU geser ATAU miring), boleh ditambah `fokus`, `datang`, atau `tembus`. Scene yang berpindah dari elemen ke elemen (grafis penuh di mode B, papan atau diagram lebar) boleh memakai titik kunci `kunci` (maks 4 titik, jarak antartitik ≥ 0,35 detik) sebagai pengganti gerak utama. Logo dan subtitle tidak ikut kamera.
- Animasi tiap scene jatuh pada kata yang sedang diucapkan (acuan SRT), ditulis dalam `t` dari `useT()`.
- Teks di layar yang tidak ada di script (judul tambahan, label teknik penekanan) hanya bila disetujui pengguna di langkah bedah script. Isi VO tidak pernah diubah.
- Waktu baca: sejak teks selesai masuk sampai mulai keluar (atau sampai scene berganti), teks diam di layar minimal (jumlah huruf dan angka ÷ 15) + 1,5 detik. Judul besar (ukuran 72 px ke atas) dan kartu judul minimal 4 detik. Berlaku untuk `Teks` dan `Balon`. Bila waktunya tidak cukup, persingkat teksnya, munculkan lebih awal, atau biarkan tetap sampai akhir scene. Jangan memperlambat dengan mengubah VO, dan jangan membuat teks cepat dengan memotong sebelum terbaca: buat cepat dengan lebih sedikit kata per layar. Diperiksa dengan `scripts/cek_waktu_baca.py` (yang dihitung hanya huruf dan angka; tanda baca dan simbol seperti ° tidak). Pengecualian `Angka` di scene pendek: angka tetap muncul tepat saat diucapkan; bila waktu tidak cukup untuk hitungan penuh, persingkat hitungannya (mis. `lamaHitung` 0,3 detik) atau biarkan angka tetap sampai akhir scene, jangan memunculkan angka jauh sebelum diucapkan.

## 2. Visual dan gerak
- Latar tidak pernah polos: berlapis dan penuh warna sesuai gaya. Tekstur hanya di lapisan latar, tidak menimpa teks, kartu, ikon, gambar pengguna, logo, atau subtitle.
- Tidak ada jeda visual: selama suara bicara, maksimal 2 detik tanpa kejadian visual baru (elemen masuk, berubah, bergerak menandai fokus, atau kamera pindah).
- Label muncul 0 sampai 0,3 detik sebelum katanya diucapkan. Pengecualian (1.7.1): label yang katanya jatuh di akhir scene dan tidak akan cukup waktu baca boleh muncul paling awal 0,8 detik sebelum katanya; bila masih kurang, persingkat teksnya. Waktu baca tetap lebih penting daripada ketepatan 0,3 detik.
- Setiap elemen punya animasi masuk, gerak halus saat diam, dan animasi keluar. Elemen dalam satu kelompok masuk bergantian (selisih 0,08-0,15 s).
- Semua gerak diam (idle) LAMBAT: siklus 4 detik atau lebih, simpangan kecil, easing sinus. Tidak ada goyang cepat. Rincian untuk karakter di `panduan-gerak.md`.
- Transisi: Mode A v2.0.0 memakai 1 scene, jadi pergantian babak dibuat dengan animasi keluar-masuk elemen (opsional sapuan transisi bila `ENABLE_TRANSISI = true`). Hanya proyek multi-scene (Mode B): minimal 3 jenis transisi, jenis yang sama tidak dipakai dua kali berturut-turut.
- Fokus HANYA lewat gerak, halus dan singkat. TIDAK ADA lingkaran sorot, panah penunjuk, garis tunjuk, atau tanda yang menempel terus pada elemen (keputusan pengguna: terasa mengganggu). Pilihan gerak fokus:
  - elemen yang dibahas membesar sedikit (4-5%) lalu kembali, total ≤ 1,5 detik (`Objek` prop `sorot`);
  - karakter menghadap, condong, atau bergeser ke elemen itu (`mode` hadap) dan/atau ganti pose `menunjuk`/`menjelaskan`;
  - elemen masuk tepat saat disebut (masuk itu sendiri sudah menjadi fokus);
  - kamera mendorong pelan ke area itu (push 3-6%).
  Satu fokus pada satu waktu, tidak berulang-ulang, tidak berdenyut. Jangan meredupkan elemen lain. Maksimal 3 warna aksen per scene.
- Kontras: objek berwarna di depan latar ramai diberi garis tepi putih 5 px; grafik diletakkan di atas kartu putih.
- Panah dan diagram SELALU berlabel (label singkat di pangkal atau di samping panah, lewat `Teks`). Panah tidak boleh melewati atau menimpa label lain; belokkan dengan `lengkung` atau pindahkan labelnya.
- Balon ucapan atau pikiran lewat komponen `Balon`, menempel ke tokoh (ujung ekor tepat di atas kepala), isi maks 8 kata. Percakapan dua tokoh atau lebih WAJIB lewat satu `BalonDialog` (isi berganti, ekor pindah ke pembicara), bukan beberapa `Balon`. Bentuk balon mengikuti gaya (tabel "Balon per gaya" di `references/panduan-gerak.md`). MAKSIMAL SATU balon di layar pada satu waktu (balon berikutnya masuk setelah yang sebelumnya keluar). Badan balon tidak boleh menutupi kepala atau badan karakter mana pun, dan tidak menimpa teks atau kotak lain.
- Kotak, kartu, pita, dan judul berlatar TIDAK dimiringkan (`putar` 0), walau detail gaya menyebut "pita miring". Poin-poin yang setara (2-6 kotak) memakai `KotakSejajar`: ukuran sama, lurus, teks di tengah, jarak rata dalam grid. Elemen tidak boleh saling menimpa; beri jarak minimal 24 px.
- **Mulut karakter mengikuti `SUARA_KARAKTER` (2.5.0-rc.2):** `narator` = `bicara` MATI untuk semua karakter (dipaksa di kode dan diperiksa `cek_semua.py`); `berbicara`/`campuran` = pakai `pembicara="Nama"` sesuai penanda `[pria:Nama]`/`[wanita:Nama]` di `narasi.txt`, mulut bergerak hanya pada tokoh yang memang sedang berbicara dan jenis kelaminnya sesuai VO (`scripts/cek_suara.py`), maksimal SATU pembicara per waktu (`bicara={[[dari, sampai]]}`).
- Benda di atas meja (monitor, laptop, berkas) berdiri TEPAT di permukaan meja. Layar komputer di depan memakai `MejaMonitor`, bukan objek monitor lepas. Meja dan monitor tidak berada di depan atau di belakang kepala karakter.
- Aksesori karakter (topi, helm) adalah bagian karakter (`topi` pada `KarakterVektor`), bukan objek terpisah yang ditaruh di atas kepala.
- Istilah asing (training, update, briefing, KPI) dicetak miring, termasuk di subtitle (lewat `istilahAsing` di video.json). Nama merek dan singkatan unit kerja tetap tegak.
- Jangan pakai glyph di luar subset latin (misalnya panah): gambar sebagai SVG.
- Jangan pakai Math.random (pakai `random("seed")` dari remotion) dan jangan pakai animasi CSS. Animasi hanya lewat useCurrentFrame, spring, interpolate.

## 2c. Standar visual umum (kedua mode, dengan atau tanpa host)
Prinsip di bawah berlaku untuk gaya apa pun. Bentuk eksekusinya (warna, bentuk transisi, gaya gambar, desain penanda bab) SELALU mengikuti gaya visual terpilih; jangan menyalin eksekusi khas video acuan ke video lain (mis. kartu kertas, papan dart, pixel art) kecuali gayanya memang itu.
1. **Kamera mengikuti perhatian, layar tetap hidup (2.5.0-rc.2).** Kamera diam selama teks dibaca dan tidak pernah bergoyang. Kamera bergerak hanya ketika fokus cerita pindah: ke benda yang sedang dibahas, ke wajah yang bereaksi, mengikuti benda yang berpindah, atau ke ruang lain. Tiap gerak punya alasan yang tertulis di storyboard. Kehidupan layar sehari-hari tetap dari animasi elemen dan aksi karakter. `Kamera` hanya dipakai di Mode B atau bila pengguna memintanya, dengan gerak geser halus tanpa dorong/miring. Gaya DH (v2.3.0) memakai `Dunia` (kamera meluncur hanya saat ganti babak), bukan `Kamera`. Semua perubahan posisi memakai easing (minimal 0,35 detik).
2. **Pergantian babak jelas.** Setiap pergantian babak (Mode A) atau scene (Mode B) terbaca jelas: elemen lama keluar penuh, jeda >= 0,5 detik, elemen baru masuk. Sapuan transisi opsional (`ENABLE_TRANSISI`), bentuknya mengikuti gaya. SFX hanya bila SFX dipilih dan pas dengan kejadiannya.
3. **SFX natural, tidak dipaksakan.** Bila SFX dipilih, beri bunyi hanya pada kejadian visual yang memang penting (babak baru, kartu kunci, angka, highlight pesan inti), bukan pada setiap dekorasi. Elemen satu kelompok yang muncul dalam 1 detik berbagi satu SFX. Volume di bawah suara narasi; 1-2 detik hening sebelum momen paling penting.
4. **Visual pendukung, bukan hanya teks.** Tiap poin penting didukung gambar yang menggambarkan maknanya (ilustrasi kode, ikon, diagram, angka besar, grafik, karakter, atau gambar pengguna). Gaya gambarnya mengikuti gaya video.
5. **Bukti dan dokumen disorot mengikuti ucapan.** Bila menampilkan dokumen, SOP, data, atau kutipan, bagian yang sedang dibacakan disorot bertahap, sinkron dengan suara. Bentuk sorotannya mengikuti gaya (stabilo, garis bawah, kotak, warna). Bukan lingkaran sorot atau panah (dilarang sejak 1.6.0).
6. **Dibagi per bab.** Di langkah 1b, tentukan dari script titik pergantian topik dan usulkan pembagian bab (nomor dan judul diambil dari script) untuk disetujui. Mode B: jeda bab ±2-3 detik disisipkan dengan `potong_jeda.py --bab`. Mode A: penanda bab diletakkan di awal scene pertama bab itu (atau di jeda narasi yang ada); VO tidak diubah. Desain penanda bab mengikuti gaya. Video pendek (< 1,5 menit) cukup 1-2 bab atau tanpa bab bila tidak ada pergantian topik.
7. **Teks proporsional terhadap wadahnya.** Kartu, panel, atau pita dibuat seukuran isinya: teks mengisi ±60-80% lebar wadah, jarak tepi seimbang di keempat sisi, tidak ada ruang kosong besar di satu sisi. Ukur dengan gambar diam.
8. **Ritme.** Kejadian visual baru tiap ≤ 2 detik; mode B: selang-seling jenis tampilan (host, host + grafis, grafis penuh atau b-roll).

## 2b. Elemen yang bisa diedit di Studio (WAJIB)
- Pengguna harus bisa memilih, menggeser, dan mengedit SETIAP elemen sendiri di Remotion Studio, tanpa elemen lain ikut bergerak.
- Semua teks di layar (judul, pita, pill, kartu, label, angka) lewat komponen `Teks`. Jangan menulis teks langsung di `<div>` atau `<text>` SVG, kecuali teks dekoratif latar (mis. nomor bab samar).
- Gambar pengguna lewat `Karakter`, `Objek`, `KartuFoto`; karakter vektor lewat `KarakterVektor`; balon ucapan atau pikiran lewat `Balon`, dialog lewat `BalonDialog`; angka, grafik, label bagian benda, perbandingan, langkah, linimasa, dan jumlah ikon lewat komponen lapisan informatif (`references/panduan-informatif.md`).
- Setiap elemen ditulis sebagai elemen JSX TERPISAH langsung di scene, dengan `name` yang jelas dalam bahasa Indonesia (mis. `name="Judul scene 2"`, `name="Botol"`). Jangan membungkus beberapa elemen dalam satu komponen kelompok; jangan membuat elemen lewat `.map()` bila pengguna mungkin ingin menggesernya satu per satu.
- Nilai yang bisa diedit (teks, x, y, ukuran, lebar, tinggi, masuk, keluar, warna) ditulis sebagai angka atau teks langsung (literal), bukan konstanta atau hasil hitungan, supaya Studio bisa menyimpannya. Konstanta boleh untuk `target` mode hadap dan titik Penunjuk.
- **Durasi panel timeline Studio (`<Klip>`, v2.2.3):** bungkus setiap babak dengan `<Klip name="Babak N: ..." dari={awal} sampai={akhir}>` dan bungkus elemen pendek di dalamnya dengan `<Klip name="..." dari={masuk} sampai={keluar}>`. Angka `dari` dan `sampai` selalu dalam detik scene (sama dengan `masuk` dan `keluar`), termasuk saat bersarang; `<Klip>` otomatis menghitung `Sequence` + ekor `0,5 detik` untuk animasi keluar sehingga elemen yang sudah lewat langsung menghilang dari timeline dan kanvas.
- Dekorasi latar (pola, gradasi, bentuk samar) boleh digabung dalam satu komponen latar.
- `Teks` membungkus otomatis bila lebih panjang dari `lebar` (default 800 px). Beri `lebar` yang cukup untuk judul besar dan cek di gambar diam bahwa teks yang membungkus tidak menimpa elemen di bawahnya.

## 3. Zona aman
- Zona logo: tidak ada teks atau objek penting di x > 1580 dan y < 165.
- Zona subtitle (kedua mode): y 900 sampai 1080 bersih dari teks, kartu, objek penting, dan wajah karakter. Latar, lantai, tekstur, dan dekorasi samar boleh melewatinya; ujung kaki karakter boleh sampai y 930.
- Mode A memakai tiga zona di bagian 0 nomor 3 (judul y 70-210, panggung y 230-860, subtitle y ≥ 900). Mode B boleh memakai seluruh bingkai di atas y 900.
- Tidak ada elemen yang menutupi wajah karakter.
- Area aman 5% (96 px kiri-kanan, 54 px atas-bawah di 1080p) untuk semua teks dan objek penting; jarak judul ke objek 80-100 px; panah 24-36 px dari objek (bagian 0b).
- Diperiksa otomatis oleh `scripts/cek_tata_letak.py` (LOGO dan SUBTITLE sejak 2.2.1; AREA AMAN, JARAK JUDUL, ZOOM, PANAH, DEPAN sejak 2.4.0).

## 4. Gambar pengguna dan gambar kode
- Semua gambar dari pengguna (karakter, objek, ilustrasi, foto) diatur oleh `panduan-aset-gambar.md`. Karakter digerakkan menurut `panduan-gerak.md`.
- Bagian yang tidak punya gambar pengguna digambar dengan kode (SVG, ikon, diagram, kartu) sesuai gaya terpilih. JANGAN membuat gambar raster.
- Dengan gambar karakter dari pengguna: tanyakan dulu, karakter bawaan atau karakter pengguna yang diubah menjadi karakter kode (`references/karakter-bawaan.md`).
- Karakter opsional (`ENABLE_KARAKTER`, ditanyakan sekali di langkah 0). Bila dipakai tanpa gambar karakter dari pengguna: pakai karakter bawaan (komponen `KarakterVektor`), ikuti `references/karakter-bawaan.md`; wanita kantor dan pria kantor sebagai tokoh utama, pria toko hanya bila script membahas toko. Orang di video HANYA lewat komponen itu (jangan menggambar orang dengan cara lain).
- Karakter vektor NETRAL secara bawaan: tanpa atribut agama atau identitas (kerudung, peci, simbol). `rambut="kerudung"` HANYA bila pengguna memintanya.
- Karakter berseragam (`seragam="toko" | "blazer" | "sweater"`) memakai warna seragamnya sendiri dan atribut yang posisinya terkunci (lihat `references/panduan-gerak.md`). Karakter `blazer` dan `sweater` berada di latar perkantoran (`LatarKantor`) saat adegannya di kantor. Bila script menempatkan adegan di luar kantor (toko, perjalanan ke kantor, halte, jalan, parkir), latar mengikuti tempat itu, digambar dengan kode sesuai gaya, dan tokoh tetap berpakaian kantor (sejak 1.7.1).
- Warna `KarakterVektor` pakaian `biasa` (baju, celana, aksen, kerudung bila diminta) mengikuti palet gaya terpilih, kecuali tali kartu pengenal yang selalu biru (bawaan); kulit dan rambut boleh bervariasi antar tokoh. Satu tokoh, satu kombinasi warna sepanjang video.
- Jangan mengubah file gambar pengguna (ukuran, warna, potongan). Salin apa adanya ke `public/gambar/`. Pengecualian: WebP berekstensi .png disimpan ulang sebagai PNG asli.

## 5. Logo
- Logo wajib ada di setiap video. Pengecualian yang diizinkan (2.4.0): pengguna meminta logo hanya di akhir → `ENABLE_LOGO = false` dan `<LogoPenutup pudar logo>` di luar `<Dunia>`, tampil minimal 2 detik. Bawaan: salin `assets/logo/Logo_IDM_Group.png` ke `public/Logo_IDM_Group.png`. Bila pengguna mengirim logo sendiri, salin logo itu dengan nama aslinya dan sesuaikan nama file di `src/flags.ts` (`LOGO_FILE`).
- `ENABLE_LOGO = true`. Bila file berformat WebP walau berekstensi .png, simpan ulang sebagai PNG asli.
- Tampil kanan atas, tinggi 104 px (lebar mengikuti rasio, sekitar 195 px), margin 50 px, dengan bayangan gelap tipis supaya tulisan GROUP yang putih tetap terbaca di latar terang. Diatur oleh Overlay di templat. Logo di seragam karakter (`logo_indomaret_karakter.png`) tidak berubah. Jangan digambar ulang. Lapisan paling atas, tidak ikut gerak kamera atau transisi.

## 6. Subtitle
- Diatur oleh Overlay di templat: Poppins SemiBold 600, 34 px, putih, garis tepi hitam 3 px, tanpa kotak atau pita, satu baris, baseline y=1000, rata tengah.
- Tugasmu: isi `cues[].text` di video.json dengan narasi yang diucapkan, penulisan dirapikan: potongan yang memulai kalimat baru diawali huruf kapital, titik hanya di akhir kalimat, ejaan baku. Potongan yang terlalu panjang dibagi otomatis oleh kode.
- Subtitle muncul 0,15 detik SEBELUM kata pertamanya diucapkan, tidak pernah sesudahnya. Potongan kalimat panjang dipecah pada waktu kata dari Whisper (`npm run srt`), bukan dibagi rata.
- Waktu tampil minimal 1,8 detik per potongan (dijaga oleh `buat_srt.py` dan `subtitles.ts`). Potongan per frasa, bukan per beberapa kata.
- "Bapak/Ibu" selalu kapital dan diikuti koma bila menjadi sapaan ("Bapak/Ibu, coba perhatikan").
- Angka: tahun, persen, dan data ditulis angka (2025, 30%, 12 toko). Bilangan satu sampai sembilan yang berdiri sendiri ditulis huruf ("tiga langkah").
- Istilah asing yang tidak ada di KBBI dicetak miring (masuk `istilahAsing`). Nama merek, nama orang, dan singkatan unit kerja tetap tegak.

## 7. Outro
Kode outro tetap ada di zip dalam keadaan mati: `ENABLE_OUTRO = false` di `src/flags.ts`. Pengguna yang menghapus sendiri bila tidak perlu.

## 8. Efek suara (SFX)
- Hanya bila pengguna menjawab ya. Ikuti `sfx-peta.md`.
- Bila ya: SFX dipasang pada kejadian visual penting saja (pergantian babak atau scene, kartu/angka kunci, punch-in host, highlight pesan inti), natural dan tidak dipaksakan (standar 2c nomor 3). Periksa `sfx.json` terhadap momen visualnya sebelum mengirim.
- Bila tidak: `sfx.json` berisi `[]` dan `ENABLE_SFX = false`.

## 9. Pemeriksaan sebelum mengirim
- `tsc` sampai bersih.
- `python3 scripts/cek_semua.py <folder proyek>` sampai HASIL bersih. Ini menjalankan `cek_waktu_baca.py` dan `cek_tata_letak.py` sekaligus, lalu memeriksa bahan (jumlah scene, cue, VO, logo, aset seragam, file gambar) dan kesalahan yang pernah terjadi (daftar di bawah). Jangan mengirim zip sebelum bersih.
- Tabel awal tiap scene (detik) dan durasi total.
- `python3 scripts/cek_waktu_baca.py <folder proyek>` tanpa KURANG; teks bertanda MANUAL (isi atau waktu berupa hitungan) diperiksa sendiri dengan aturan bagian 1.
- Gambar diam hanya untuk 3-4 frame paling berisiko (scene paling ramai, scene dengan karakter menghadap objek, kartu foto, teks terpanjang, satu frame di tengah transisi). Periksa: zona logo, zona subtitle y ≥ 900 bersih, wajah karakter tidak tertutup, panah berlabel dan tidak menimpa label, zona aman karakter, karakter menghadap ke objek yang benar, penunjuk mengenai objeknya, teks bertumpuk, teks muat di kotaknya, keterangan kartu foto terbaca, kontras cukup, latar penuh. Perbaiki semua temuan dalam satu putaran.
- Kegagalan yang paling sering, periksa di setiap gambar diam:
  - Subjek terlalu kecil, terlalu jauh, atau terdorong ke tepi. Pada momen inti, subjek (tokoh, objek, angka utama) setinggi minimal sepertiga layar.
  - Warna di atas warna sejenis (merah di atas merah, teks biru tua di atas latar biru tua) atau scene terlalu gelap untuk dibaca.
  - Subtitle atau teks lain menutupi subjek, wajah, atau objek yang sedang ditunjuk.
  - Frame kosong atau latar polos sesaat di tengah transisi.
  - Balon atau label penunjuk yang tidak lagi mengenai sasarannya setelah kamera atau objek bergerak.
  - Temuan `scripts/cek_tata_letak.py` (bertumpuk, menutupi karakter, miring, ukuran beda, dua balon, dua pembicara, monitor melayang): semua harus nol sebelum zip dikirim.
  - Ada lingkaran sorot, panah penunjuk, atau gerak fokus yang berulang dan berlebihan (hapus; fokus cukup satu gerak halus).
  - Kejadian penting (contoh salah, kejutan, angka kunci) lewat terlalu cepat untuk dipahami.
- **Kesalahan yang pernah terjadi di video pengguna** (cegah sejak menulis scene, jangan menunggu pemeriksa):
  - Subtitle terlambat atau tidak cocok dengan suara: waktu selalu dari VO (Whisper lewat `npm run srt`); Claude tidak mengisi `selaras`.
  - Video lebih pendek atau lebih panjang dari VO: VO adalah patokan isi dan durasi.
  - Teks terlalu cepat hilang: ikuti rumus waktu baca bagian 1.
  - Lingkaran sorot dan panah penunjuk yang berlebihan: tidak dipakai lagi; fokus lewat satu gerak halus.
  - Kotak teks atau balon miring: semua lurus (`putar` 0).
  - Kotak sejajar beda ukuran: pakai `KotakSejajar` atau `lebarTetap` + `tinggi`.
  - Teks atau balon menutupi wajah atau badan karakter.
  - Dua balon tampil bersamaan, atau dialog memakai beberapa balon: pakai satu `BalonDialog`.
  - Mulut karakter bergerak padahal suaranya bukan suaranya (pria vs wanita), atau dua karakter bicara bersamaan: `bicara` hanya pada rentang kalimat miliknya (cek dengan `scripts/cek_suara.py`).
  - Monitor atau benda melayang: monitor selalu lewat `MejaMonitor`.
  - Topi atau aksesori terpisah dari karakter: pakai prop `topi`/`kacamata` atau varian di `KarakterVektor.tsx`, jangan `Objek`.
  - Nilai di layar atau kotak ("6 °C" di layar chiller, harga di papan) condong ke satu sisi: pakai `LayarNilai` (kotak dan teks digambar bersama, teks tepat di tengah), atau `Teks` dengan `rata="center"`, `lebarTetap`, dan `lebar`/`tinggi` sama dengan kotaknya. `cek_tata_letak.py` memeriksa ini (TENGAH).
  - Wajah karakter datar sepanjang video: beri `ekspresi` per kalimat sesuai isi.
  - Istilah asing di dalam kotak tampil dengan bintang (`*chiller*`): semua komponen teks kini mendukung miring; tetap tulis `*kata*`.
  - Dialog salah dibagi (kalimat pria jatuh ke suara wanita): beri penanda `[pria]`/`[wanita]` di `narasi.txt` agar `buat_srt.py` membagi di pergantian suara.
  - Logo di baju karakter digambar tiruan: minta file logo pengguna, pasang lewat `logoBaju`/`logoTopi`.
  - Karakter baru dari gambar referensi dengan baju kedodoran atau proporsi berbeda: pakai badan bawaan yang pas, ubah warna dan detail saja.
  - Logo tertimpa atau hilang; subtitle menimpa teks penting.
  - (2.4.0) Sudut kartu miring hampir menyentuh huruf judul: jarak diukur dari pusat kartu, bukan dari sudut tertinggi setelah rotasi. Ukur setelah putar, skala, dan kamera (JARAK JUDUL).
  - (2.4.0) Titik kecil terlihat sebelum panah bergerak (ujung bulat dengan panjang nol): pakai `<Panah>` yang tidak menggambar apa pun saat panjangnya nol.
  - (2.4.0) Judul dua baris menyentuh label di bawahnya; judul masih tampil saat kamera mendekat lalu keluar area aman (ZOOM).
  - (2.4.0) Label terbaca sambil kamera mulai bergerak: waktu baca dihitung hanya saat kamera diam (KAMERA).
  - (2.4.0) Latar warna polos di gaya cerita, karakter hilang di beberapa ruang, warna kuning dipakai untuk banyak hal sekaligus.
- JANGAN merender video. Jangan push atau mengubah GitHub.
- Bila font Google tidak bisa dimuat di ruang kerjamu, untuk gambar uji pakai salinan sementara dengan font sistem; jangan ubah `fonts.ts` di zip.
