# ATURAN UMUM (berlaku untuk semua gaya, termasuk konsep baru)

Baca seluruhnya sebelum membangun scene.

## 1. Waktu dan teks
- Pengguna hanya mengirim script dan mp3; SRT dibuat Claude dengan `scripts/buat_srt.py` (script diselaraskan ke jeda di mp3). Teks subtitle = narasi script yang diucapkan. VO adalah patokan isi dan durasi: kalimat script yang tidak ada di VO tidak dipakai, dan bila pengguna mengatakan VO menyimpang dari script, ikuti VO (koreksi pengguna). Bila pengguna kebetulan mengirim SRT sendiri, pakai waktunya, dan gabungkan potongan yang terpotong-potong menjadi per frasa.
- Tabel waktu hasil `buat_srt.py` (dengan tanda CEK) ditunjukkan ke pengguna sebelum membangun scene. Itu PERKIRAAN untuk merancang scene. VO dan subtitle wajib akurat: waktu final selalu dari `npm run srt` (Whisper) di Codespace, yang wajib dijalankan di baris pemasangan; render ditolak sebelum itu.
- Teks subtitle harus sama dengan yang diucapkan di VO. Bila `npm run srt` melaporkan PERLU DICEK, perbaiki `text` cue sesuai ucapan VO (ejaan tetap mengikuti script dan aturan bagian 6).
- Subtitle boleh dimatikan atas pilihan pengguna (`ENABLE_SUBTITLE = false`); waktu tetap wajib diselaraskan.
- Tiap scene dimulai pada kata pertamanya di SRT hasil penyelarasan dan selesai pada kata terakhirnya. Total video = akhir suara + ekor 0,5 detik. Semua dihitung dari data (`src/data/video.json`), tanpa angka mati.
- `voFile` selalu `"vo.mp3"` (huruf kecil). Mp3 pengguna disalin ke `public/vo.mp3` di dalam zip.
- Teks di layar: kata sebelum ":" di script (Pita, Pill, Kartu, Sumber, Lencana, dan sejenisnya) adalah JENIS komponen, bukan teks. Tampilkan hanya teks setelah ":".
- Transisi fade, push, dan iris memakai TransitionSeries lewat `kind` di video.json. Transisi lain (zoom-through, match cut, pan, mundur kamera) dibuat sebagai animasi di dalam scene dengan `kind: "cut"`.
- Animasi tiap scene jatuh pada kata yang sedang diucapkan (acuan SRT), ditulis dalam `t` dari `useT()`.
- Teks di layar yang tidak ada di script (judul tambahan, label teknik penekanan) hanya bila disetujui pengguna di langkah bedah script. Isi VO tidak pernah diubah.
- Waktu baca: sejak teks selesai masuk sampai mulai keluar (atau sampai scene berganti), teks diam di layar minimal (jumlah huruf dan angka ÷ 15) + 1,5 detik. Judul besar (ukuran 72 px ke atas) dan kartu judul minimal 4 detik. Berlaku untuk `Teks` dan `Balon`. Bila waktunya tidak cukup, persingkat teksnya, munculkan lebih awal, atau biarkan tetap sampai akhir scene. Jangan memperlambat dengan mengubah VO, dan jangan membuat teks cepat dengan memotong sebelum terbaca: buat cepat dengan lebih sedikit kata per layar. Diperiksa dengan `scripts/cek_waktu_baca.py`.

## 2. Visual dan gerak
- Latar tidak pernah polos: berlapis dan penuh warna sesuai gaya. Tekstur hanya di lapisan latar, tidak menimpa teks, kartu, ikon, gambar pengguna, logo, atau subtitle.
- Tidak ada jeda visual: selama suara bicara, maksimal 2 detik tanpa kejadian visual baru (elemen masuk, berubah, bergerak menandai fokus, atau kamera pindah).
- Label muncul 0 sampai 0,3 detik sebelum katanya diucapkan.
- Setiap elemen punya animasi masuk, gerak halus saat diam, dan animasi keluar. Elemen dalam satu kelompok masuk bergantian (selisih 0,08-0,15 s).
- Semua gerak diam (idle) LAMBAT: siklus 4 detik atau lebih, simpangan kecil, easing sinus. Tidak ada goyang cepat. Rincian untuk karakter di `panduan-gerak.md`.
- Minimal 3 jenis transisi per video; jenis yang sama tidak dipakai dua kali berturut-turut.
- Fokus HANYA lewat gerak, halus dan singkat. TIDAK ADA lingkaran sorot, panah penunjuk, garis tunjuk, atau tanda yang menempel terus pada elemen (keputusan pengguna: terasa mengganggu). Pilihan gerak fokus:
  - elemen yang dibahas membesar sedikit (4-5%) lalu kembali, total ≤ 1,5 detik (`Objek` prop `sorot`);
  - karakter menghadap, condong, atau bergeser ke elemen itu (`mode` hadap) dan/atau ganti pose `menunjuk`/`menjelaskan`;
  - elemen masuk tepat saat disebut (masuk itu sendiri sudah menjadi fokus);
  - kamera mendorong pelan ke area itu (push 3-6%).
  Satu fokus pada satu waktu, tidak berulang-ulang, tidak berdenyut. Jangan meredupkan elemen lain. Maksimal 3 warna aksen per scene.
- Kontras: objek berwarna di depan latar ramai diberi garis tepi putih 5 px; grafik diletakkan di atas kartu putih.
- Panah dan diagram SELALU berlabel (label singkat di pangkal atau di samping panah, lewat `Teks`). Panah tidak boleh melewati atau menimpa label lain; belokkan dengan `lengkung` atau pindahkan labelnya.
- Balon ucapan atau pikiran lewat komponen `Balon`, menempel ke tokoh (ujung ekor tepat di atas kepala), isi maks 8 kata.
- Istilah asing (training, update, briefing, KPI) dicetak miring, termasuk di subtitle (lewat `istilahAsing` di video.json). Nama merek dan singkatan unit kerja tetap tegak.
- Jangan pakai glyph di luar subset latin (misalnya panah): gambar sebagai SVG.
- Jangan pakai Math.random (pakai `random("seed")` dari remotion) dan jangan pakai animasi CSS. Animasi hanya lewat useCurrentFrame, spring, interpolate.

## 2b. Elemen yang bisa diedit di Studio (WAJIB)
- Pengguna harus bisa memilih, menggeser, dan mengedit SETIAP elemen sendiri di Remotion Studio, tanpa elemen lain ikut bergerak.
- Semua teks di layar (judul, pita, pill, kartu, label, angka) lewat komponen `Teks`. Jangan menulis teks langsung di `<div>` atau `<text>` SVG, kecuali teks dekoratif latar (mis. nomor bab samar).
- Gambar pengguna lewat `Karakter`, `Objek`, `KartuFoto`; karakter vektor lewat `KarakterVektor`; balon ucapan atau pikiran lewat `Balon`; angka, grafik, label bagian benda, perbandingan, langkah, linimasa, dan jumlah ikon lewat komponen lapisan informatif (`references/panduan-informatif.md`).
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
- Karakter berseragam (`seragam="toko" | "blazer" | "sweater"`) memakai warna seragamnya sendiri dan atribut yang posisinya terkunci (lihat `references/panduan-gerak.md`). Karakter `blazer` dan `sweater` selalu berada di latar perkantoran (`LatarKantor`).
- Warna `KarakterVektor` pakaian `biasa` (baju, celana, aksen, kerudung bila diminta) mengikuti palet gaya terpilih, kecuali tali kartu pengenal yang selalu biru (bawaan); kulit dan rambut boleh bervariasi antar tokoh. Satu tokoh, satu kombinasi warna sepanjang video.
- Jangan mengubah file gambar pengguna (ukuran, warna, potongan). Salin apa adanya ke `public/gambar/`. Pengecualian: WebP berekstensi .png disimpan ulang sebagai PNG asli.

## 5. Logo
- Logo wajib ada di setiap video. Bawaan: salin `assets/logo/Logo_Indomaret.png` ke `public/Logo_Indomaret.png`. Bila pengguna mengirim logo sendiri, salin logo itu dengan nama aslinya dan sesuaikan nama file di `src/flags.ts` (`LOGO_FILE`).
- `ENABLE_LOGO = true`. Bila file berformat WebP walau berekstensi .png, simpan ulang sebagai PNG asli.
- Tampil kanan atas, tinggi 78 px (lebar mengikuti rasio), margin 60 px, diatur oleh Overlay di templat. Jangan digambar ulang. Lapisan paling atas, tidak ikut gerak kamera atau transisi.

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
- Bila tidak: `sfx.json` berisi `[]` dan `ENABLE_SFX = false`.

## 9. Pemeriksaan sebelum mengirim
- `tsc` sampai bersih.
- Tabel awal tiap scene (detik) dan durasi total.
- `python3 scripts/cek_waktu_baca.py <folder proyek>` tanpa KURANG; teks bertanda MANUAL (isi atau waktu berupa hitungan) diperiksa sendiri dengan aturan bagian 1.
- Gambar diam hanya untuk 3-4 frame paling berisiko (scene paling ramai, scene dengan karakter menghadap objek, kartu foto, teks terpanjang, satu frame di tengah transisi). Periksa: zona logo, jalur subtitle y 960-1010 bersih, wajah karakter tidak tertutup, panah berlabel dan tidak menimpa label, zona aman karakter, karakter menghadap ke objek yang benar, penunjuk mengenai objeknya, teks bertumpuk, teks muat di kotaknya, keterangan kartu foto terbaca, kontras cukup, latar penuh. Perbaiki semua temuan dalam satu putaran.
- Kegagalan yang paling sering, periksa di setiap gambar diam:
  - Subjek terlalu kecil, terlalu jauh, atau terdorong ke tepi. Pada momen inti, subjek (tokoh, objek, angka utama) setinggi minimal sepertiga layar.
  - Warna di atas warna sejenis (merah di atas merah, teks biru tua di atas latar biru tua) atau scene terlalu gelap untuk dibaca.
  - Subtitle atau teks lain menutupi subjek, wajah, atau objek yang sedang ditunjuk.
  - Frame kosong atau latar polos sesaat di tengah transisi.
  - Balon atau label penunjuk yang tidak lagi mengenai sasarannya setelah kamera atau objek bergerak.
  - Ada lingkaran sorot, panah penunjuk, atau gerak fokus yang berulang dan berlebihan (hapus; fokus cukup satu gerak halus).
  - Kejadian penting (contoh salah, kejutan, angka kunci) lewat terlalu cepat untuk dipahami.
- JANGAN merender video. Jangan push atau mengubah GitHub.
- Bila font Google tidak bisa dimuat di ruang kerjamu, untuk gambar uji pakai salinan sementara dengan font sistem; jangan ubah `fonts.ts` di zip.
