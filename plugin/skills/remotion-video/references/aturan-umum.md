# ATURAN UMUM (berlaku untuk semua gaya, termasuk konsep baru)

Baca seluruhnya sebelum membangun scene.

## 1. Waktu dan teks
- Pengguna hanya mengirim script dan mp3; SRT dibuat Claude dengan `scripts/buat_srt.py` (script diselaraskan ke jeda di mp3). Teks subtitle = narasi script yang diucapkan. VO adalah patokan isi dan durasi: kalimat script yang tidak ada di VO tidak dipakai, dan bila pengguna mengatakan VO menyimpang dari script, ikuti VO (koreksi pengguna). Bila pengguna kebetulan mengirim SRT sendiri, pakai waktunya, dan gabungkan potongan yang terpotong-potong menjadi per frasa.
- Tabel waktu hasil `buat_srt.py` (dengan tanda CEK) ditunjukkan ke pengguna sebelum membangun scene. Itu PERKIRAAN untuk merancang scene. VO dan subtitle wajib akurat: waktu final selalu dari `npm run srt` (Whisper) di Codespace, yang wajib dijalankan di baris pemasangan; render ditolak sebelum itu.
- Teks subtitle harus sama dengan yang diucapkan di VO. Bila `npm run srt` melaporkan PERLU DICEK, perbaiki `text` cue sesuai ucapan VO (ejaan tetap mengikuti script dan aturan bagian 6).
- Subtitle boleh dimatikan atas pilihan pengguna (`ENABLE_SUBTITLE = false`). Tanpa subtitle, penyelarasan Whisper tidak wajib (dilewati otomatis); waktu scene memakai perkiraan `buat_srt.py`, jadi tabel waktu tetap ditunjukkan dan dikoreksi bersama pengguna.
- Tiap scene dimulai pada kata pertamanya di SRT hasil penyelarasan dan selesai pada kata terakhirnya. Total video = akhir suara + ekor 0,5 detik. Semua dihitung dari data (`src/data/video.json`), tanpa angka mati.
- `voFile` selalu `"vo.mp3"` (huruf kecil). Mp3 pengguna disalin ke `public/vo.mp3` di dalam zip.
- Teks di layar: kata sebelum ":" di script (Pita, Pill, Kartu, Sumber, Lencana, dan sejenisnya) adalah JENIS komponen, bukan teks. Tampilkan hanya teks setelah ":".
- Transisi fade, push, iris, banjir, tirai, dan lesat memakai TransitionSeries lewat `kind` di video.json. Transisi lain (tembus titik lewat `Kamera tembus`/`datang`, match cut, pan, mundur kamera) dibuat di dalam scene dengan `kind: "cut"`. Transisi besar (banjir, tirai, tembus) maksimal satu tiap 3 scene.
- Gerak kamera selalu lewat komponen `Kamera` (batas halus sudah terpasang). Satu gerak utama per scene (dorong ATAU geser ATAU miring), boleh ditambah `fokus`, `datang`, atau `tembus`. Scene yang berpindah dari elemen ke elemen (grafis penuh di mode B, papan atau diagram lebar) boleh memakai titik kunci `kunci` (maks 4 titik, jarak antartitik â‰¥ 0,35 detik) sebagai pengganti gerak utama. Logo dan subtitle tidak ikut kamera.
- Animasi tiap scene jatuh pada kata yang sedang diucapkan (acuan SRT), ditulis dalam `t` dari `useT()`.
- Teks di layar yang tidak ada di script (judul tambahan, label teknik penekanan) hanya bila disetujui pengguna di langkah bedah script. Isi VO tidak pernah diubah.
- Waktu baca: sejak teks selesai masuk sampai mulai keluar (atau sampai scene berganti), teks diam di layar minimal (jumlah huruf dan angka Ã· 15) + 1,5 detik. Judul besar (ukuran 72 px ke atas) dan kartu judul minimal 4 detik. Berlaku untuk `Teks` dan `Balon`. Bila waktunya tidak cukup, persingkat teksnya, munculkan lebih awal, atau biarkan tetap sampai akhir scene. Jangan memperlambat dengan mengubah VO, dan jangan membuat teks cepat dengan memotong sebelum terbaca: buat cepat dengan lebih sedikit kata per layar. Diperiksa dengan `scripts/cek_waktu_baca.py` (yang dihitung hanya huruf dan angka; tanda baca dan simbol seperti Â° tidak). Pengecualian `Angka` di scene pendek: angka tetap muncul tepat saat diucapkan; bila waktu tidak cukup untuk hitungan penuh, persingkat hitungannya (mis. `lamaHitung` 0,3 detik) atau biarkan angka tetap sampai akhir scene, jangan memunculkan angka jauh sebelum diucapkan.

## 2. Visual dan gerak
- Latar tidak pernah polos: berlapis dan penuh warna sesuai gaya. Tekstur hanya di lapisan latar, tidak menimpa teks, kartu, ikon, gambar pengguna, logo, atau subtitle.
- Tidak ada jeda visual: selama suara bicara, maksimal 2 detik tanpa kejadian visual baru (elemen masuk, berubah, bergerak menandai fokus, atau kamera pindah).
- Label muncul 0 sampai 0,3 detik sebelum katanya diucapkan. Pengecualian (1.7.1): label yang katanya jatuh di akhir scene dan tidak akan cukup waktu baca boleh muncul paling awal 0,8 detik sebelum katanya; bila masih kurang, persingkat teksnya. Waktu baca tetap lebih penting daripada ketepatan 0,3 detik.
- Setiap elemen punya animasi masuk, gerak halus saat diam, dan animasi keluar. Elemen dalam satu kelompok masuk bergantian (selisih 0,08-0,15 s).
- Semua gerak diam (idle) LAMBAT: siklus 4 detik atau lebih, simpangan kecil, easing sinus. Tidak ada goyang cepat. Rincian untuk karakter di `panduan-gerak.md`.
- Minimal 3 jenis transisi per video; jenis yang sama tidak dipakai dua kali berturut-turut.
- Fokus HANYA lewat gerak, halus dan singkat. TIDAK ADA lingkaran sorot, panah penunjuk, garis tunjuk, atau tanda yang menempel terus pada elemen (keputusan pengguna: terasa mengganggu). Pilihan gerak fokus:
  - elemen yang dibahas membesar sedikit (4-5%) lalu kembali, total â‰¤ 1,5 detik (`Objek` prop `sorot`);
  - karakter menghadap, condong, atau bergeser ke elemen itu (`mode` hadap) dan/atau ganti pose `menunjuk`/`menjelaskan`;
  - elemen masuk tepat saat disebut (masuk itu sendiri sudah menjadi fokus);
  - kamera mendorong pelan ke area itu (push 3-6%).
  Satu fokus pada satu waktu, tidak berulang-ulang, tidak berdenyut. Jangan meredupkan elemen lain. Maksimal 3 warna aksen per scene.
- Kontras: objek berwarna di depan latar ramai diberi garis tepi putih 5 px; grafik diletakkan di atas kartu putih.
- Panah dan diagram SELALU berlabel (label singkat di pangkal atau di samping panah, lewat `Teks`). Panah tidak boleh melewati atau menimpa label lain; belokkan dengan `lengkung` atau pindahkan labelnya.
- Balon ucapan atau pikiran lewat komponen `Balon`, menempel ke tokoh (ujung ekor tepat di atas kepala), isi maks 8 kata. Percakapan dua tokoh atau lebih WAJIB lewat satu `BalonDialog` (isi berganti, ekor pindah ke pembicara), bukan beberapa `Balon`. Bentuk balon mengikuti gaya (tabel "Balon per gaya" di `references/panduan-gerak.md`). MAKSIMAL SATU balon di layar pada satu waktu (balon berikutnya masuk setelah yang sebelumnya keluar). Badan balon tidak boleh menutupi kepala atau badan karakter mana pun, dan tidak menimpa teks atau kotak lain.
- Kotak, kartu, pita, dan judul berlatar TIDAK dimiringkan (`putar` 0), walau detail gaya menyebut "pita miring". Poin-poin yang setara (2-6 kotak) memakai `KotakSejajar`: ukuran sama, lurus, teks di tengah, jarak rata dalam grid. Elemen tidak boleh saling menimpa; beri jarak minimal 24 px.
- Mulut karakter hanya bergerak pada karakter yang suaranya sesuai dengan VO (jenis kelamin sama; lihat `scripts/cek_suara.py` dan jawaban pengguna). Hanya SATU karakter bicara pada satu waktu; dalam dialog, `bicara={[[dari, sampai]]}` bergantian per kalimat. Karakter lain diam (tersenyum).
- Benda di atas meja (monitor, laptop, berkas) berdiri TEPAT di permukaan meja. Layar komputer di depan memakai `MejaMonitor`, bukan objek monitor lepas. Meja dan monitor tidak berada di depan atau di belakang kepala karakter.
- Aksesori karakter (topi, helm) adalah bagian karakter (`topi` pada `KarakterVektor`), bukan objek terpisah yang ditaruh di atas kepala.
- Istilah asing (training, update, briefing, KPI) dicetak miring, termasuk di subtitle (lewat `istilahAsing` di video.json). Nama merek dan singkatan unit kerja tetap tegak.
- Jangan pakai glyph di luar subset latin (misalnya panah): gambar sebagai SVG.
- Jangan pakai Math.random (pakai `random("seed")` dari remotion) dan jangan pakai animasi CSS. Animasi hanya lewat useCurrentFrame, spring, interpolate.

## 2c. Standar visual umum (kedua mode, dengan atau tanpa host)
Prinsip di bawah berlaku untuk gaya apa pun. Bentuk eksekusinya (warna, bentuk transisi, gaya gambar, desain penanda bab) SELALU mengikuti gaya visual terpilih; jangan menyalin eksekusi khas video acuan ke video lain (mis. kartu kertas, papan dart, pixel art) kecuali gayanya memang itu.
1. **Kamera tidak pernah statis, dan selalu halus.** Setiap scene, termasuk grafis penuh, punya gerak `Kamera` (dorong, geser, miring, atau titik kunci `kunci`) yang mengikuti isi narasi: kamera mendekat atau berpindah ke elemen yang sedang dibicarakan. Semua perubahan skala, posisi, atau bingkai memakai peralihan ber-easing (minimal 0,35 detik); tidak ada lompatan seketika selain pergantian scene. Batas kehalusan di bagian 1 dan `panduan-gerak.md` tetap berlaku.
2. **Transisi berkarakter dan selalu bersuara.** Setiap perpindahan scene punya transisi yang jelas dan SFX-nya (bila SFX dipilih). Bentuknya mengikuti gaya (flash kamera, sapuan, kilatan, sobekan kertas, dll).
3. **Setiap kemunculan bersuara.** Teks, gambar, angka, label, dan perubahan bingkai diberi SFX yang sesuai jenis geraknya (bila SFX dipilih). Elemen satu kelompok yang muncul dalam 1 detik berbagi satu SFX. Volume di bawah suara narasi; 1-2 detik hening sebelum momen paling penting.
4. **Visual pendukung, bukan hanya teks.** Tiap poin penting didukung gambar yang menggambarkan maknanya (ilustrasi kode, ikon, diagram, angka besar, grafik, karakter, atau gambar pengguna). Gaya gambarnya mengikuti gaya video.
5. **Bukti dan dokumen disorot mengikuti ucapan.** Bila menampilkan dokumen, SOP, data, atau kutipan, bagian yang sedang dibacakan disorot bertahap, sinkron dengan suara. Bentuk sorotannya mengikuti gaya (stabilo, garis bawah, kotak, warna). Bukan lingkaran sorot atau panah (dilarang sejak 1.6.0).
6. **Dibagi per bab.** Di langkah 1b, tentukan dari script titik pergantian topik dan usulkan pembagian bab (nomor dan judul diambil dari script) untuk disetujui. Mode B: jeda bab Â±2-3 detik disisipkan dengan `potong_jeda.py --bab`. Mode A: penanda bab diletakkan di awal scene pertama bab itu (atau di jeda narasi yang ada); VO tidak diubah. Desain penanda bab mengikuti gaya. Video pendek (< 1,5 menit) cukup 1-2 bab atau tanpa bab bila tidak ada pergantian topik.
7. **Teks proporsional terhadap wadahnya.** Kartu, panel, atau pita dibuat seukuran isinya: teks mengisi Â±60-80% lebar wadah, jarak tepi seimbang di keempat sisi, tidak ada ruang kosong besar di satu sisi. Ukur dengan gambar diam.
8. **Ritme.** Kejadian visual baru tiap â‰¤ 2 detik; mode B: selang-seling jenis tampilan (host, host + grafis, grafis penuh atau b-roll).

## 2b. Elemen yang bisa diedit di Studio (WAJIB)
- Pengguna harus bisa memilih, menggeser, dan mengedit SETIAP elemen sendiri di Remotion Studio, tanpa elemen lain ikut bergerak.
- Semua teks di layar (judul, pita, pill, kartu, label, angka) lewat komponen `Teks`. Jangan menulis teks langsung di `<div>` atau `<text>` SVG, kecuali teks dekoratif latar (mis. nomor bab samar).
- Gambar pengguna lewat `Karakter`, `Objek`, `KartuFoto`; karakter vektor lewat `KarakterVektor`; balon ucapan atau pikiran lewat `Balon`, dialog lewat `BalonDialog`; angka, grafik, label bagian benda, perbandingan, langkah, linimasa, dan jumlah ikon lewat komponen lapisan informatif (`references/panduan-informatif.md`).
- Setiap elemen ditulis sebagai elemen JSX TERPISAH langsung di scene, dengan `name` yang jelas dalam bahasa Indonesia (mis. `name="Judul scene 2"`, `name="Botol"`). Jangan membungkus beberapa elemen dalam satu komponen kelompok; jangan membuat elemen lewat `.map()` bila pengguna mungkin ingin menggesernya satu per satu.
- Nilai yang bisa diedit (teks, x, y, ukuran, lebar, tinggi, masuk, keluar, warna) ditulis sebagai angka atau teks langsung (literal), bukan konstanta atau hasil hitungan, supaya Studio bisa menyimpannya. Konstanta boleh untuk `target` mode hadap dan titik Penunjuk.
- Dekorasi latar (pola, gradasi, bentuk samar) boleh digabung dalam satu komponen latar.
- `Teks` membungkus otomatis bila lebih panjang dari `lebar` (default 800 px). Beri `lebar` yang cukup untuk judul besar dan cek di gambar diam bahwa teks yang membungkus tidak menimpa elemen di bawahnya.

## 3. Zona aman
- Zona logo: tidak ada teks atau objek penting di x > 1580 dan y < 165.
- Seluruh bingkai boleh dipakai (elemen boleh sampai ke bawah), DENGAN syarat: tidak ada teks, objek penting, atau wajah karakter di jalur subtitle y 960 sampai 1010, dan tidak ada elemen yang menutupi wajah karakter.
- Ujung kaki karakter boleh sampai y 930. Latar, lantai, dan dekorasi samar boleh melewati jalur subtitle.

## 4. Gambar pengguna dan gambar kode
- Semua gambar dari pengguna (karakter, objek, ilustrasi, foto) diatur oleh `panduan-aset-gambar.md`. Karakter digerakkan menurut `panduan-gerak.md`.
- Bagian yang tidak punya gambar pengguna digambar dengan kode (SVG, ikon, diagram, kartu) sesuai gaya terpilih. JANGAN membuat gambar raster.
- Dengan gambar karakter dari pengguna: tanyakan dulu, karakter bawaan atau karakter pengguna yang diubah menjadi karakter kode (`references/karakter-bawaan.md`).
- Tanpa gambar karakter dari pengguna: pakai karakter bawaan (komponen `KarakterVektor`) TANPA bertanya, ikuti `references/karakter-bawaan.md`. Wanita kantor dan pria kantor wajib ada; pria toko hanya bila script membahas toko, jangan dipaksakan. Orang di video HANYA lewat komponen itu (jangan menggambar orang dengan cara lain).
- Karakter vektor NETRAL secara bawaan: tanpa atribut agama atau identitas (kerudung, peci, simbol). `rambut="kerudung"` HANYA bila pengguna memintanya.
- Karakter berseragam (`seragam="toko" | "blazer" | "sweater"`) memakai warna seragamnya sendiri dan atribut yang posisinya terkunci (lihat `references/panduan-gerak.md`). Karakter `blazer` dan `sweater` berada di latar perkantoran (`LatarKantor`) saat adegannya di kantor. Bila script menempatkan adegan di luar kantor (toko, perjalanan ke kantor, halte, jalan, parkir), latar mengikuti tempat itu, digambar dengan kode sesuai gaya, dan tokoh tetap berpakaian kantor (sejak 1.7.1).
- Warna `KarakterVektor` pakaian `biasa` (baju, celana, aksen, kerudung bila diminta) mengikuti palet gaya terpilih, kecuali tali kartu pengenal yang selalu biru (bawaan); kulit dan rambut boleh bervariasi antar tokoh. Satu tokoh, satu kombinasi warna sepanjang video.
- Jangan mengubah file gambar pengguna (ukuran, warna, potongan). Salin apa adanya ke `public/gambar/`. Pengecualian: WebP berekstensi .png disimpan ulang sebagai PNG asli.

## 5. Logo
- Logo wajib ada di setiap video. Bawaan: salin `assets/logo/Logo_IDM_Group.png` ke `public/Logo_IDM_Group.png`. Bila pengguna mengirim logo sendiri, salin logo itu dengan nama aslinya dan sesuaikan nama file di `src/flags.ts` (`LOGO_FILE`).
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
- Bila ya: SETIAP transisi antar scene dan SETIAP kemunculan elemen atau perubahan bingkai (termasuk punch-in host) punya SFX (standar 2c nomor 2-3). Periksa daftar `sfx.json` terhadap semua momen `masuk` dan semua transisi sebelum mengirim.
- Bila tidak: `sfx.json` berisi `[]` dan `ENABLE_SFX = false`.

## 9. Pemeriksaan sebelum mengirim
- `tsc` sampai bersih.
- `python3 scripts/cek_semua.py <folder proyek>` sampai HASIL bersih. Ini menjalankan `cek_waktu_baca.py` dan `cek_tata_letak.py` sekaligus, lalu memeriksa bahan (jumlah scene, cue, VO, logo, aset seragam, file gambar) dan kesalahan yang pernah terjadi (daftar di bawah). Jangan mengirim zip sebelum bersih.
- Tabel awal tiap scene (detik) dan durasi total.
- `python3 scripts/cek_waktu_baca.py <folder proyek>` tanpa KURANG; teks bertanda MANUAL (isi atau waktu berupa hitungan) diperiksa sendiri dengan aturan bagian 1.
- Gambar diam hanya untuk 3-4 frame paling berisiko (scene paling ramai, scene dengan karakter menghadap objek, kartu foto, teks terpanjang, satu frame di tengah transisi). Periksa: zona logo, jalur subtitle y 960-1010 bersih, wajah karakter tidak tertutup, panah berlabel dan tidak menimpa label, zona aman karakter, karakter menghadap ke objek yang benar, penunjuk mengenai objeknya, teks bertumpuk, teks muat di kotaknya, keterangan kartu foto terbaca, kontras cukup, latar penuh. Perbaiki semua temuan dalam satu putaran.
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
  - Nilai di layar atau kotak ("6 Â°C" di layar chiller, harga di papan) condong ke satu sisi: pakai `LayarNilai` (kotak dan teks digambar bersama, teks tepat di tengah), atau `Teks` dengan `rata="center"`, `lebarTetap`, dan `lebar`/`tinggi` sama dengan kotaknya. `cek_tata_letak.py` memeriksa ini (TENGAH).
  - Wajah karakter datar sepanjang video: beri `ekspresi` per kalimat sesuai isi.
  - Istilah asing di dalam kotak tampil dengan bintang (`*chiller*`): semua komponen teks kini mendukung miring; tetap tulis `*kata*`.
  - Dialog salah dibagi (kalimat pria jatuh ke suara wanita): beri penanda `[pria]`/`[wanita]` di `narasi.txt` agar `buat_srt.py` membagi di pergantian suara.
  - Logo di baju karakter digambar tiruan: minta file logo pengguna, pasang lewat `logoBaju`/`logoTopi`.
  - Karakter baru dari gambar referensi dengan baju kedodoran atau proporsi berbeda: pakai badan bawaan yang pas, ubah warna dan detail saja.
  - Logo tertimpa atau hilang; subtitle menimpa teks penting.
- JANGAN merender video. Jangan push atau mengubah GitHub.
- Bila font Google tidak bisa dimuat di ruang kerjamu, untuk gambar uji pakai salinan sementara dengan font sistem; jangan ubah `fonts.ts` di zip.

## 10. STANDAR WAJIB & ANTI-SLOP (v2.0.0 — PRIORITAS TERTINGGI UNTUK SEMUA 29 GAYA)
Aturan di bawah ini **WAJIB** diterapkan secara seragam pada seluruh gaya (A–Z, AA, AB, DG, maupun konsep baru) dan **mengalahkan aturan lama (1.6/1.7)** bila ada yang bertentangan. Perbedaan antar-gaya HANYA pada palet warna, tekstur latar, pasangan font, dan dekorasi khasnya.

### WAJIB:
1. **Struktur 1 Scene Tunggal (`Scene1.tsx`):** Video disusun dalam **1 scene saja** tanpa pergantian/transisi antar-scene yang kaku. Animasi transisi antar-babak diatur lewat saklar opsional `ENABLE_TRANSISI` di `src/flags.ts`.
2. **3 Zona Ketat Anti-Tumpuk:**
   - Zona Judul Atas: `y = 55–190` (judul tengah WAJIB memakai `rata="center"`, bebas dari logo kanan atas `x > 1580, y < 165`).
   - Zona Visual Tengah: `y = 220–760`.
   - Zona Keterangan/CTA Bawah: `y = 785–895` (aman di atas subtitle `y = 960–1010`).
3. **Jeda Bergantian Ketat (`>= 0,5 detik`):** Elemen baru WAJIB `masuk` minimal `0,5 detik` setelah `keluar` elemen sebelumnya (lebih lama dari durasi *fade-out*), sehingga **0% bertumpuk**.
4. **Teks Poin Singkat (2–5 Kata):** Tampilkan hanya kata kunci/poin singkat di layar; kalimat lengkap cukup di VO dan subtitle.
5. **Semua Objek & Teks WAJIB Editable (`Interactive.create`):** Gunakan `Teks`, `TeksGrafis` (`rata`, `subteks`, `warna`, `warnaAksen`), `Ceklis`/`KotakSejajar`/`Linimasa` (`teks1`–`teks5`), dan bungkus setiap objek ilustrasi kustom dengan `Interactive.create` + `KotakEdit`.
6. **Latar Overscan + `TeksturLatar`:** Kanvas latar WAJIB `2400x1350` di luar `<Kamera>`, dilapisi `<TeksturLatar jenis="grain|kertas|grid|halftone|garis" />` hanya pada lapisan latar.
7. **Karakter Opsional (`ENABLE_KARAKTER`):** Default `false` untuk materi konsep/alur (*center-stage* 2D), `true` untuk cerita tokoh/dialog. Karakter 2.5D (`KarakterVektor.tsx`) mendukung 10 pose + lanyard biru `INDOMARET GROUP` + logo Indomaret asli (`public/logo_indomaret_karakter.png`).
8. **Wajib Cek Still Frame (Anti-Slop):** Sebelum mengirim zip, periksa gambar diam tiap babak untuk memastikan teks rata & muat di dalam pita/kartu, garis bawah pas di bawah kata, dan tidak ada elemen meleset atau menabrak.
9. **Aset Siap Pakai:** Manfaatkan `assets/lottie/` (302 animasi Lottie JSON gratis) dan `assets/ikon/` (70 ikon SVG Lucide) bila cocok dengan konsep.

### DILARANG KERAS:
- **DILARANG** memakai *zoom* kamera bolak-balik (`dorong` besar, `kunci` skala ke poin-poin) atau kemiringan 3D berlebihan (`miring`).
- **DILARANG** memakai ekspresi marah (alis menukik tajam) atau gerak goyang badan karakter (`bob`/`putar`).
- **DILARANG** memaksakan SFX di setiap elemen kecil; pasang SFX hanya jika benar-benar pas dengan visual yang tampil.
