# Cara menguji plugin remotion-video

Pakai naskah `naskah-uji.txt` (sekitar 30 detik) setiap kali plugin naik versi. Naskahnya sengaja memuat semua
bagian yang sering salah: angka, tiga langkah berurutan, dialog pria-wanita, dan penutup.

## Persiapan (sekali saja)
1. Rekam VO dari `naskah-uji.txt` dengan dua suara (wanita untuk Narator dan Bu Rina, pria untuk Mas Dodi). Simpan sebagai `uji.mp3`.
2. Simpan `uji.mp3` dan `naskah-uji.txt` di satu folder. Pakai VO yang SAMA untuk setiap versi, supaya hasilnya bisa dibandingkan.

## Menjalankan uji
1. Buka percakapan baru di Claude dengan plugin versi terbaru.
2. Kirim: isi `naskah-uji.txt` + `uji.mp3`, lalu tulis "uji plugin". Claude tidak berhenti untuk persetujuan tabel dan gaya, kecuali ada masalah yang butuh keputusan Anda.
3. Jawab pertanyaan awal: pakai karakter (bawaan), dengan subtitle, tanpa SFX. Uji kedua: tanpa karakter (`ENABLE_KARAKTER = false`).
4. Pilih gaya yang berbeda dari uji sebelumnya (catat hurufnya), supaya bentuk balon per gaya ikut teruji.
5. Pasang di Codespace dengan baris yang diberikan, buka Studio, lalu centang daftar di bawah.
6. Ulangi sekali dengan jawaban **tanpa subtitle**: `npm run srt` harus selesai dalam beberapa detik dan render tidak diblokir.

## Daftar periksa (centang semua; yang gagal dicatat dengan nomor scene dan detik)

### Versi 2.5.0-rc.2 (akting, kamera berbasis perhatian, siapa yang bersuara)
- [ ] Di awal Claude bertanya: hanya narator, karakter berbicara, atau campuran. Jawaban tercatat di `SUARA_KARAKTER` dan `RINGKASAN_GAYA.md`.
- [ ] Mode narator: mulut karakter tidak bergerak sama sekali. Mode berbicara/campuran (uji dengan dialog Bu Rina dan Mas Dodi, penanda `[wanita:Rina]` / `[pria:Dodi]`): mulut hanya bergerak pada kalimat tokoh itu.
- [ ] Storyboard menulis untuk tiap adegan: benda yang diikuti mata, pemicu → aksi → akibat, alasan gerak kamera, dan benda penghubung transisi; ada dua ide untuk momen kunci.
- [ ] Uji tanpa suara: dari 4-6 gambar diam momen kunci, masalah, pilihan, dan akibatnya terbaca tanpa subtitle.
- [ ] Karakter memakai `tatap`, `aksi`, atau `postur` di momen penting (tidak ada status AKTING di `cek_semua.py`, atau ada alasannya).
- [ ] Berbalik terlihat menyempit lalu melebar, tidak memudar menjadi transparan.
- [ ] Kamera diam selama teks dibaca; geraknya mengikuti pandangan karakter atau benda.
- [ ] Transisi `Jembatan`/`Babak asal` berangkat dari benda penghubung; delapan efek tampak berbeda satu sama lain.

### Dasar (sejak 1.1-1.5)
- [ ] Durasi video sama dengan durasi VO, tidak ada bagian VO yang terpotong (1.5.9).
- [ ] Logo tampil di setiap scene dan tidak tertimpa (1.1).
- [ ] Setiap teks bisa dipilih, digeser, dan diedit di Studio (1.2).
- [ ] Istilah asing seperti *chiller* miring (1.3).
- [ ] Teks diam cukup lama untuk dibaca (1.5.3).
- [ ] Angka "tiga ratus ribu" dan "dua sampai empat derajat" tampil sebagai angka, tepat saat diucapkan (1.5.5).

### Subtitle (1.6.1)
- [ ] Subtitle muncul sedikit sebelum suara (sekitar 0,15 detik), tidak pernah terlambat.
- [ ] Kalimat panjang dipecah, tiap baris tidak lebih dari dua baris di layar.
- [ ] Mode tanpa subtitle: tidak ada Whisper, render tetap jalan.

### Gerak dan transisi (1.6.0, 1.6.2)
- [ ] Tidak ada lingkaran sorot atau panah penunjuk; fokus hanya lewat gerak halus.
- [ ] Transisi tidak meninggalkan garis tipis atau frame kosong.
- [ ] Kamera bergerak pelan, tidak memusingkan.

### Tata letak (1.6.3)
- [ ] Tidak ada kotak teks atau balon yang miring.
- [ ] Tiga kotak langkah sama ukuran dan sejajar.
- [ ] Teks atau balon tidak menutupi wajah atau badan karakter.
- [ ] Monitor (bila ada) berdiri di atas meja, tidak melayang.

### Karakter dan dialog (1.6.3, 1.6.4)
- [ ] Karakter memakai badan lama dengan baju fit, kaki baru, tanpa pipi merah muda.
- [ ] Hanya karakter yang suaranya sedang terdengar yang mulutnya bergerak (Bu Rina saat suara wanita, Mas Dodi saat suara pria).
- [ ] Dialog Bu Rina dan Mas Dodi memakai SATU balon: teks berganti cepat dan ekornya pindah ke yang sedang bicara.
- [ ] Bentuk balon sesuai gaya yang dipilih (lihat tabel "Balon per gaya" di `references/panduan-gerak.md`).
- [ ] Topi satpam (bila ada) menempel di kepala.
- [ ] (1.6.5) Bila memakai karakter dari gambar referensi: baju pas, aksesori menempel dan ikut bergerak, Claude meminta file logo dan logo tidak terbalik.

### Versi 1.6.6
- [ ] Logo kanan atas = logo IDM Group, tulisan GROUP terbaca di latar terang maupun gelap.
- [ ] Kalimat dialog terbagi benar: "Siap, Bu!" jatuh di suara pria (Mas Dodi), bukan wanita.
- [ ] Nilai di layar (mis. "6 °C" di layar chiller) tepat di tengah kotaknya.
- [ ] Istilah asing di kotak rekap (`KotakSejajar`) miring, tanpa tanda bintang.
- [ ] Wajah karakter berekspresi sesuai kalimat (mis. Bu Rina khawatir saat suhu 6 °C, Mas Dodi serius saat "Siap, Bu!").
- [ ] Bu Rina (kantor) tampil di toko sebagai penyelia tanpa dipaksa ke latar kantor.

### Versi 1.7.0
- [ ] Di chat baru, pertanyaan pertama Claude adalah pilihan mode (A motion grafis atau B video host); bila naskah + mp3 uji sudah dilampirkan, Claude menganggap A dan cukup mengonfirmasi.
- [ ] Mode A berjalan sama seperti 1.6.6 (semua butir di atas tetap lolos), ditambah: setiap scene punya gerak kamera halus, setiap transisi bersuara bila SFX ya, dan pembagian bab diusulkan di langkah 1b.
- [ ] Mode B (uji dengan video host pendek ±30-60 detik): Claude mengirim `pratinjau.mp4` hasil potong jeda sebelum merancang scene; bibir tetap sinkron dengan suara.
- [ ] Mode B: host berwarna asli sepanjang video; saat digeser tidak ada tepi hitam; punch-in 3-5 kali dan halus (tidak melompat).
- [ ] Mode B: logo IDM Group kanan atas tidak tertutup; teks di atas host terbaca (bayangan/kotak lokal); wajah host tidak tertutup grafis.
- [ ] Mode B: di jeda bab tidak ada layar hitam kosong (penanda bab tampil).

### Versi 1.7.1 (perbaikan dari uji 1.7.0, naskah "berangkat kerja saat hujan")
- [ ] Dialog dengan penanda `[pria]`/`[wanita]`: tabel waktu `buat_srt.py` tidak bergeser (tiap kalimat dialog jatuh di suaranya sendiri), dan baris "Batas nada pria/wanita dari VO" muncul.
- [ ] `cek_suara.py` membaca suara pria bernada agak tinggi (150-175 Hz) sebagai PRIA, bukan RAGU.
- [ ] Judul berpita dengan pill di bawahnya (rata kiri) tidak lagi ditandai UKURAN BEDA.
- [ ] Scene dengan `Kamera kunci`: tidak ada teks yang terpotong tepi layar (pemeriksa KAMERA).
- [ ] `teks="BARIS 1\nBARIS 2"` tampil dua baris, bukan tulisan `\n`.
- [ ] Setelah `git push`, file `public/sfx/*.wav` ada di repo GitHub.
- [ ] Tokoh kantor boleh tampil di halte atau jalan bila script membahas perjalanan.
- [ ] Bila diminta "video host dan motion grafis" sekaligus, Claude mengerjakan satu proyek per mode dan menanyakan urutannya; mode B menunggu video host asli.
- Mode B tetap diuji dengan video host pendek milik Anda sendiri (folder `uji/` tidak menyertakan video host).

### Versi 2.4.0 (storyboard terukur, Panduan Revisi 01, gaya cerita DH, 165 ekspresi)
- [ ] Alur berhenti di storyboard (`references/storyboard.md`) sebelum kode: tabel waktu dari `jeda_vo.py ukur`, kartu per adegan (VO, visual, akting, kamera, latar, teks, transisi), opsi jeda tambahan beserta durasi total.
- [ ] `jeda_vo.py sisip` hanya menyisipkan di titik hening (titik yang tidak hening ditolak, kode 2); kata dan tempo VO sama saat didengar; `vo_jeda.json` / `vo_jeda.srt` bergeser sesuai `peta_jeda.json`.
- [ ] `cek_semua.py` melaporkan AREA AMAN, JARAK JUDUL (setelah putar/skala), ZOOM, PANAH, DEPAN, KAMERA, FPS, pengaman logo, dan aturan DH (ruang, karakter, tenang, depan, C.benang) bila dilanggar; contoh `ContohDunia.tsx` bersih.
- [ ] Di Studio dengan `PANDUAN_LAYOUT = true`: garis area aman 5%, pita jarak judul 80 px, zona subtitle, dan zona logo tampil; tidak ikut render.
- [ ] `Panah` tidak meninggalkan titik sebelum bergerak dan berhenti 24-36 px dari objek.
- [ ] Gaya DH: tiap area berupa ruang (dinding, lantai, benda kegiatan), karakter hadir dan beraksi, latar melambat saat judul dibaca, lapisan depan bergeser lebih cepat saat kamera meluncur, hanya objek benang merah yang kuning.
- [ ] Ekspresi 165: contoh `raguHalus`, `konsentrasiBacaKanan`, `mulaiPaham`, `mantap` tampil sesuai katalog `assets/karakter/ekspresi/Katalog/`; tatapan bergerak lebih dulu dari alis/mulut.
- [ ] FPS 30; logo pojok tetap, atau `ENABLE_LOGO = false` hanya bersama `LogoPenutup`.

### Versi 2.3.0 (gaya DH Dunia Hidup)
- [ ] Minta video "seperti animasi berjalan, bukan slide": Claude menawarkan gaya DH.
- [ ] Babak ditata di `<Dunia>`; kamera meluncur hanya saat ganti babak dan diam saat teks dibaca.
- [ ] Minimal satu zoom ke wajah karakter (`fokus`) dengan `TandaEmosi` di momen bingung/bertanya; judul tidak sedang tampil saat zoom.
- [ ] Latar `LatarHidup` bergerak dan berganti warna per babak; tepi area tidak terlihat saat luncuran atau zoom.
- [ ] `cek_semua.py` bersih.

### Versi 2.2.5 (perapian repo, FPS 30, pemeriksaan otomatis)
- [ ] Tab Actions di GitHub: workflow **Cek templat** hijau (typecheck templat & Gaya DG, `cek_semua.py`, gambar diam).
- [ ] Proyek baru berjalan di 30 fps (`FPS_VIDEO = 30`); ritme animasi, transisi 0,5 detik, dan subtitle sama dengan versi 60 fps. Ubah ke 60 lalu cek Studio: ritme tetap sama.
- [ ] Karakter berseragam tanpa `pin_cinta_karakter.png` di `public/`: render berhenti dengan pesan "Aset seragam tidak ditemukan"; Studio hanya memberi peringatan.

### Versi 2.2.4 (perapian Mode B video host & Gaya Dokumenter Gelap)
- [ ] Mode B dengan Gaya Dokumenter Gelap (`assets/gaya-dokumenter/fonts.ts` & `theme.ts`): lulus `npx tsc --noEmit` 0 error bersama komponen templat v2.2.x.
- [ ] Mode B: elemen grafis & b-roll di atas `<Host>` dibungkus `<Klip>` agar timeline Studio berdurasi dan rapi; wajah host, zona logo, dan zona subtitle (`y >= 900`) bersih.
- [ ] Mode B + `cek_semua.py`: lulus bersih tanpa peringatan `MANUAL` palsu pada komponen Gaya DG dan tanpa memaksa SFX di setiap pergantian scene (SFX natural).

### Versi 2.2.3 (timeline bawah Remotion Studio berdurasi lewat Klip)
- [ ] Di `Scene1.tsx`, setiap babak (dan elemen berdurasi pendek) dibungkus `<Klip name="..." dari={...} sampai={...}>`.
- [ ] Di panel timeline bawah Remotion Studio, batang tiap babak/elemen hanya muncul selama durasi tampilnya (otomatis menghilang setelah lewat, tidak memanjang dari detik 0 sampai akhir video) dan bisa dibuka-tutup per babak.
- [ ] Elemen teks yang sudah lewat tidak menghalangi klik elemen babak berikutnya di kanvas Studio.

### Versi 2.2.2 (ekspresi antusias mata biasa & peran karakter bukan host)
- [ ] Ekspresi `antusias` memakai mata bulat biasa yang segar (tanpa bintang berbinar) dengan alis semangat dan senyum lebar.
- [ ] Pada video penjelasan/narasi biasa (bukan adegan dialog): karakter tidak tampil di semua babak (ada babak murni infografis/konsep), dan mulut karakter tidak bergerak membacakan narasi (`bicara` tidak dipasang).
- [ ] Pada bagian dialog/adegan (mis. dialog Bu Rina & Mas Dodi di `naskah-uji.txt`): `bicara={[[dari, sampai]]}` tetap aktif sinkron dengan `BalonDialog`.

### Versi 2.2.0 (21 ekspresi karakter)
- [ ] Karakter bawaan mendukung seluruh **21 ekspresi**: 10 inti (`netral`, `kedip`, `senyum`, `bicara`, `bicara2`, `berpikir`, `cemas`, `malu`, `kaget`, `menyimak`) + 11 baru (`antusias`, `bangga`, `fokus`, `ragu`, `lega`, `empati`, `penasaran`, `yakin`, `lelah`, `tertawa`, `marah`).
- [ ] `menyimak`/`serius` tetap lembut (tidak terlihat marah), sedangkan `marah` tampil tegas dengan alis menukik khusus adegan konflik/komplain.
- [ ] Gambar contoh `assets/karakter/contoh-karakter-bawaan.png` menampilkan 3 tokoh bawaan + 21 ekspresi secara jelas tanpa kedip acak.

### Versi 2.1.0 (10 ekspresi karakter)
- [ ] Karakter bawaan (wanita kantor, pria kantor, pria toko) mendukung seluruh 10 ekspresi: `netral`, `kedip`, `senyum`, `bicara`, `bicara2`, `berpikir`, `cemas`, `malu`, `kaget`, `menyimak` (serta alias lama `senang`, `khawatir`, `serius`, `bingung`).
- [ ] Saat `bicara` aktif, mulut karakter bergantian halus antara bentuk `bicara` (A/E) dan `bicara2` (O/U).
- [ ] Gambar contoh `assets/karakter/contoh-karakter-bawaan.png` menampilkan 3 tokoh bawaan + 10 ekspresi lengkap dengan jelas.

### Versi 2.0.0 (standar motion grafis 1 scene)
- [ ] Mode A: `src/scenes/index.ts` hanya berisi `[Scene1]`, `video.json` hanya punya 1 scene; tidak ada pergantian scene, pergantian babak lewat animasi keluar-masuk.
- [ ] Tidak ada elemen yang bertumpuk: elemen babak lama keluar penuh sebelum babak baru masuk (jeda >= 0,5 detik).
- [ ] Tiga zona terjaga: judul di y 70-210, panggung y 230-860, jalur subtitle y >= 900 bersih; logo kanan atas tidak tertutup.
- [ ] Teks di layar hanya poin singkat (2-5 kata); kalimat panjang hanya di subtitle.
- [ ] Judul dan pita di tengah benar-benar di tengah (`rata="center"`), tidak condong ke kiri.
- [ ] Latar tidak polos (ada `TeksturLatar`), kamera tidak zoom dan layar tidak bergoyang.
- [ ] Semua teks (termasuk `subteks` TeksGrafis dan `teks1`-`teks5` Ceklis, KotakSejajar, Linimasa) bisa diedit di panel kanan Studio.
- [ ] Dengan karakter: shading 2.5D, nametag biru bertulisan INDOMARET GROUP dengan kartu ID berlogo Indomaret (tidak terbalik), tanpa goyang badan, ekspresi serius tanpa alis marah.
- [ ] Tanpa karakter (`ENABLE_KARAKTER = false`): tidak ada tokoh tampil, layar tetap padat oleh infografis.
- [ ] `ENABLE_TRANSISI = false`: pergantian babak tetap bersih tanpa sapuan.
- [ ] Bila SFX ya: bunyi pas dengan kejadian di layar, tidak terlalu rapat, tidak menutupi kata penting VO.

### Pemeriksa otomatis (dijalankan Claude sebelum mengirim zip)
- [ ] Claude menyebut hasil `scripts/cek_semua.py`: bersih (0 temuan).

## Mencatat hasil
Tulis satu baris per uji di lembar catatanmu: tanggal, versi plugin, gaya, subtitle ya/tidak, jumlah butir gagal,
lalu daftar butir yang gagal dengan nomor scene dan detik. Kirim daftar itu ke Claude untuk perbaikan versi berikutnya.
