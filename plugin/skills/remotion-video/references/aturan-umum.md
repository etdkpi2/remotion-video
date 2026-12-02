# ATURAN UMUM (berlaku untuk semua gaya, termasuk konsep baru)

Baca seluruhnya sebelum membangun scene.

## 1. Waktu dan teks
- SRT adalah sumber kebenaran untuk suara. Bila narasi di script berbeda dari yang diucapkan, pakai SRT.
- Tiap scene dimulai pada kata pertamanya di SRT dan selesai pada kata terakhirnya. Total video = akhir suara + ekor 0,5 detik. Semua dihitung dari data (`src/data/video.json`), tanpa angka mati.
- `voFile` selalu `"vo.mp3"` (huruf kecil). Mp3 pengguna disalin ke `public/vo.mp3` di dalam zip.
- Teks di layar: kata sebelum ":" di script (Pita, Pill, Kartu, Sumber, Lencana, dan sejenisnya) adalah JENIS komponen, bukan teks. Tampilkan hanya teks setelah ":".
- Transisi fade, push, dan iris memakai TransitionSeries lewat `kind` di video.json. Transisi lain (zoom-through, match cut, pan, mundur kamera) dibuat sebagai animasi di dalam scene dengan `kind: "cut"`.
- Animasi tiap scene jatuh pada kata yang sedang diucapkan (acuan SRT), ditulis dalam `t` dari `useT()`.

## 2. Visual dan gerak
- Latar tidak pernah polos: berlapis dan penuh warna sesuai gaya. Tekstur hanya di lapisan latar, tidak menimpa teks, kartu, ikon, gambar pengguna, logo, atau subtitle.
- Tidak ada jeda visual: selama suara bicara, maksimal 2 detik tanpa kejadian visual baru (elemen masuk, berubah, disorot, penunjuk muncul, atau kamera pindah).
- Label muncul 0 sampai 0,3 detik sebelum katanya diucapkan.
- Setiap elemen punya animasi masuk, gerak halus saat diam, dan animasi keluar. Elemen dalam satu kelompok masuk bergantian (selisih 0,08-0,15 s).
- Semua gerak diam (idle) LAMBAT: siklus 4 detik atau lebih, simpangan kecil, easing sinus. Tidak ada goyang cepat. Rincian untuk karakter di `panduan-gerak.md`.
- Minimal 3 jenis transisi per video; jenis yang sama tidak dipakai dua kali berturut-turut.
- Fokus lewat pop-up ±8% atau penunjuk (panah, lingkaran sorot) pada elemen yang sedang dibahas. Jangan meredupkan elemen lain. Maksimal 3 warna aksen per scene.
- Kontras: objek berwarna di depan latar ramai diberi garis tepi putih 5 px; grafik diletakkan di atas kartu putih.
- Istilah asing (training, update, briefing, KPI) dicetak miring, termasuk di subtitle (lewat `istilahAsing` di video.json). Nama merek dan singkatan unit kerja tetap tegak.
- Jangan pakai glyph di luar subset latin (misalnya panah): gambar sebagai SVG.
- Jangan pakai Math.random (pakai `random("seed")` dari remotion) dan jangan pakai animasi CSS. Animasi hanya lewat useCurrentFrame, spring, interpolate.

## 3. Zona aman
- Zona logo: tidak ada teks atau objek penting di x > 1580 dan y < 165.
- Zona subtitle: tidak ada teks atau objek penting di y > 760. Pengecualian: ujung kaki karakter boleh sampai y 930.

## 4. Gambar pengguna dan gambar kode
- Semua gambar dari pengguna (karakter, objek, ilustrasi, foto) diatur oleh `panduan-aset-gambar.md`. Karakter digerakkan menurut `panduan-gerak.md`.
- Bagian yang tidak punya gambar pengguna digambar dengan kode (SVG, ikon, diagram, kartu) sesuai gaya terpilih. JANGAN membuat gambar raster.
- Tanpa gambar karakter dari pengguna: tawarkan karakter vektor buatan Claude (komponen `KarakterVektor`). Bila pengguna menjawab ya, orang di video HANYA lewat komponen itu (jangan menggambar orang dengan cara lain). Bila tidak, video tanpa orang: ilustrasi SVG, ikon, dan kartu.
- Warna `KarakterVektor` (baju, celana, aksen, kerudung) mengikuti palet gaya terpilih; kulit dan rambut boleh bervariasi antar tokoh. Satu tokoh, satu kombinasi warna sepanjang video.
- Jangan mengubah file gambar pengguna (ukuran, warna, potongan). Salin apa adanya ke `public/gambar/`. Pengecualian: WebP berekstensi .png disimpan ulang sebagai PNG asli.

## 5. Logo
- Logo wajib ada di setiap video. Bawaan: salin `assets/logo/Logo_Indomaret.png` ke `public/Logo_Indomaret.png`. Bila pengguna mengirim logo sendiri, salin logo itu dengan nama aslinya dan sesuaikan nama file di `src/flags.ts` (`LOGO_FILE`).
- `ENABLE_LOGO = true`. Bila file berformat WebP walau berekstensi .png, simpan ulang sebagai PNG asli.
- Tampil kanan atas, tinggi 78 px (lebar mengikuti rasio), margin 60 px, diatur oleh Overlay di templat. Jangan digambar ulang. Lapisan paling atas, tidak ikut gerak kamera atau transisi.

## 6. Subtitle
- Diatur oleh Overlay di templat: Poppins SemiBold 600, 34 px, putih, garis tepi hitam 3 px, tanpa kotak atau pita, satu baris, baseline y=1000, rata tengah.
- Tugasmu: isi `cues[].text` di video.json dengan kata yang SAMA persis dengan SRT, penulisan dirapikan: potongan yang memulai kalimat baru diawali huruf kapital, titik hanya di akhir kalimat, "Bapak/Ibu" selalu kapital, ejaan baku. Potongan yang terlalu panjang dibagi otomatis oleh kode.

## 7. Outro
Kode outro tetap ada di zip dalam keadaan mati: `ENABLE_OUTRO = false` di `src/flags.ts`. Pengguna yang menghapus sendiri bila tidak perlu.

## 8. Efek suara (SFX)
- Hanya bila pengguna menjawab ya. Ikuti `sfx-peta.md`.
- Bila tidak: `sfx.json` berisi `[]` dan `ENABLE_SFX = false`.

## 9. Pemeriksaan sebelum mengirim
- `tsc` sampai bersih.
- Tabel awal tiap scene (detik) dan durasi total.
- Gambar diam hanya untuk 3-4 frame paling berisiko (scene paling ramai, scene dengan karakter menghadap objek, kartu foto, teks terpanjang). Periksa: zona logo dan subtitle, zona aman karakter, karakter menghadap ke objek yang benar, penunjuk mengenai objeknya, teks bertumpuk, teks muat di kotaknya, keterangan kartu foto terbaca, kontras cukup, latar penuh. Perbaiki semua temuan dalam satu putaran.
- JANGAN merender video. Jangan push atau mengubah GitHub.
- Bila font Google tidak bisa dimuat di ruang kerjamu, untuk gambar uji pakai salinan sementara dengan font sistem; jangan ubah `fonts.ts` di zip.
