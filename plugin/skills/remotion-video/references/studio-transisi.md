# Panduan Studio dan transisi antar­babak

Untuk proyek Remotion 4.0.545. Pertahankan satu komposisi utama dan alur VO asli. Baca naskah lengkap, tandai maksud perpindahan, lalu pastikan gerak selesai sebelum bagian penting perlu dibaca. Satu kalimat tidak harus menjadi satu babak.

## Urutan pilihan (2.5.0-rc.2)

1. **Ada benda yang diikuti mata penonton?** Pakai benda itu sebagai jembatan: `<Jembatan>` bila benda berubah menjadi bingkai adegan berikutnya, atau `<Babak asal={{x, y}}>` bila efek cukup berangkat dari benda itu (zoomIn, zoomOut, iris, lembut memakai `asal` sebagai pusat).
2. **Pindah ruang di dunia yang sama?** Pakai `henti` Dunia yang dimulai setelah gestur atau pandangan karakter ke arah tujuan.
3. **Benda berpindah?** Kamera `ikut` benda dengan lintasan yang sama.
4. **Tidak ada benda penghubung** (mis. pergantian bab): baru pakai pilihan otomatis `rencanakan(seed, maksud)` di bawah, dan tulis alasannya di storyboard.

Untuk perpindahan yang terasa dua arah, bungkus isi babak lama dengan `<BabakKeluar>` memakai `mulai`, `durasi`, `jenis`, dan `asal` yang sama dengan `<Babak>` berikutnya (zoomIn: lama membesar dan memudar; samping/angkat: lama bergeser berlawanan).

```tsx
<BabakKeluar mulai={10.0} jenis="zoomIn" durasi={0.9} asal={{x: 980, y: 545}}>
  {/* isi babak lama */}
</BabakKeluar>
<Babak name="Masuk storyboard" mulai={10.0} otomatis="zoomIn" durasi={0.9} asal={{x: 980, y: 545}}>
  {/* isi babak baru */}
</Babak>
<Jembatan name="Baris ke bingkai" masuk={8.6} mulai={10.0} durasi={1.0}
  dari={{x: 700, y: 520, lebar: 560, tinggi: 52}} ke={{x: 300, y: 240, lebar: 1320, tinggi: 600}} lepas={11.3} />
```

Waktu baca dihitung setelah `Babak`, `BabakKeluar`, dan `Jembatan` selesai bergerak (`cek_waktu_baca.py`).

## Memilih gerak

| Maksud pada storyboard | Pilihan otomatis | Contoh penggunaan |
|---|---|---|
| fokus | zoomIn, iris, lembut | Masuk ke detail dokumen (isi `asal` dengan posisi detailnya) |
| konteks | zoomOut, angkat, larut | Kembali ke gambaran besar |
| lokasi | angkat, samping, zoomOut | Berpindah ruang |
| tenang | larut, lembut, zoomOut | Merenungkan pertanyaan |
| grafis | iris, belah, angkat, samping | Membuka bagian baru |

Untuk Story pertahankan arah pandang dan posisi objek penghubung. Untuk Motion Graphics gunakan objek yang sama atau batas bentuk sebagai titik temu. Untuk Hybrid pindahkan fokus dari karakter ke grafis saat VO beralih ke konsep. Tetap gunakan kamera Dunia lama bila perjalanan ruang memang diperlukan. Hindari dua gerakan kamera besar sekaligus.

## Merakit adegan

Gunakan template src/scenes/Scene1.tsx. Impor Babak dari ../components/Babak dan rencanakan dari ../components/pilihan. Contoh berikut mengasumsikan latar awal tetap terpasang.

```tsx
const gerak = rencanakan('pelatihan-07', ['konteks', 'grafis']);
// Di dalam Content, setelah lapisan awal
<Babak name="Transisi tujuan" mulai={6.4} otomatis={gerak[0]} durasi={0.75}>
  <Ruangan name="Ruang tujuan" warnaDinding="#195965" warnaLantai="#173545" />
</Babak>
<Babak name="Transisi peta" mulai={12.4} otomatis={gerak[1]} durasi={0.85}>
  <Ruangan name="Ruang peta" warnaDinding="#25345b" warnaLantai="#181f39" />
</Babak>
```

- Penulis menentukan maksud dan waktu sesuai VO. Pemilih memakai seed proyek yang tetap. Urutan otomatis tidak mengulang efek bersebelahan. Penggantian manual dapat mengulang efek. Seed tidak boleh bergantung pada frame, tanggal atau Math.random().
- Studio menampilkan setiap Babak di timeline. Pilih barisnya, buka Controls, pilih Transisi masuk atau Durasi. Mode auto mengembalikan hasil seed. Durasi 0,4–1,5 detik, bawaan 0,8. Saklar ENABLE_TRANSISI mematikan efek, tetapi animasi objek yang ditulis terpisah tetap berjalan.
- Gunakan dua latar opak berukuran penuh. Pertahankan latar lama sampai transisi selesai. Jika pengguna ingin bebas mengubah durasi, sediakan 1,5 detik ruang. Turunkan opacity objek lama menjelang pertengahan, lalu masuk­kan objek baru. Jaga VO dan subtitle di luar Babak. Periksa kembali waktu baca setelah mengubah durasi. Pangkas lapisan lama memakai Klip setelah fase tumpang tindih.
- Pertahankan identitas tiap objek dengan satu pemanggilan JSX dan name yang jelas per objek. Gunakan nilai literal untuk properti yang ingin diedit. Hindari merender deretan objek yang mesti diedit satu per satu dari satu pemanggilan di map. Studio bisa mengubah sumber bersama.
- Teks dan KarakterVektor sudah punya kontrol. Pose tetap dan Ekspresi tetap mengganti seluruh urutan karakter itu. Pilih auto untuk mengaktifkan kembali animasi asli. Menu wajah berisi pilihan ringkas. Katalog lengkap tetap dapat dipakai dalam naskah adegan.
- Pakai Ruangan, Jendela, JamDinding, PapanTempel, Kipas, Meja, TandaEmosi dan LogoPenutup langsung. Untuk ilustrasi khusus gunakan Elemen. Anak memakai titik lokal 0,0 dan sebaiknya mengikuti ukuran induknya. Contoh berikut memisahkan satu ikon dari kelompoknya.

```tsx
<Elemen name="Ikon target" x={760} y={420} lebar={160} tinggi={160}>
  <Img src={staticFile('target.svg')} style={{width:'100%', height:'100%'}} />
</Elemen>
```

## Pemeriksaan sebelum dikirim

Jalankan npm run typecheck dan node scripts/uji-transisi.mjs. Buka Main, jeda di tengah babak, klik objek dan periksa panel kanan. Jika terhalang, gunakan baris timeline. Di Studio lokal dengan akses tulis, ubah satu properti lalu pindah fokus. Periksa perubahan berkas, muat ulang dan render satu frame. Kembalikan nilai uji. Simpan salinan sumber yang sudah diedit sebelum membuat ulang proyek.

Tinjau awal, tengah dan akhir transisi serta frame di kedua sisinya. Periksa tepi, bayangan ganda, kelancaran, logo dan waktu baca. Catat komponen yang masih dikelompokkan. Elemen di dalam gambar datar, rincian SVG dan efek tanpa kontrol eksplisit tidak mendapat panel terpisah secara otomatis. Panel pengaturan terikat pada proyek Studio, bukan pada MP4. Proyek lama perlu memasukkan komponen baru secara eksplisit.

Jika menggunakan depan pada Dunia, berikan pointerEvents none pada wadah transparan seluas layar dan letakkan tiap objek di Elemen. Bidang seleksi Ruangan masuk 2 px dari tepi agar berbeda dari induknya. Gambar dinding tetap meliputi layar penuh.
