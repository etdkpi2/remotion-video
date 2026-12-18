# Revisi 02 • Memilih pendekatan dari isi naskah

## Sebelum merekomendasikan visual

Baca skrip dari pembuka sampai penutup. Rumuskan pesan utama, sasaran penonton, keadaan awal dan bukti yang seharusnya terlihat di akhir. Catat fakta, angka, istilah dan urutan yang wajib dipertahankan. Jika ada informasi yang mengubah arti kalimat terdahulu, pertimbangkan sejak awal. Jangan menambah fakta untuk membuat cerita lebih dramatis.

Pilih pendekatan setelah pemahaman ini. Mode A/B mengatur sumber dan alur produksi. Pilihan berikut mengatur penyajian. Tiga puluh gaya tetap tersedia sebagai pilihan rupa. Jangan mengganti pilihan pengguna atau identitas seri tanpa persetujuan.

| Pendekatan | Gunakan bila | Yang harus terlihat | Risiko |
|---|---|---|---|
| Story | Penonton perlu memahami keputusan, situasi atau konsekuensi | Tokoh melihat pemicu, bereaksi, melakukan sesuatu dan menerima hasil | Tokoh hanya berdiri di sebelah tulisan |
| Motion Graphics | Kunci materi adalah hubungan, prosedur, data, atau urutan | Perubahan posisi, nilai atau bentuk memperjelas hubungan. Label stabil ketika dibaca | Ikon sekadar mengulang kata VO |
| Hybrid | Kejadian memunculkan pertanyaan yang perlu dijawab dengan diagram, lalu diterapkan | Objek dari situasi membuka penjelasan; penjelasan memengaruhi tindakan | Beralih gaya tanpa hubungan atau terlalu sering |

Jelaskan satu rekomendasi dengan dua petunjuk konkret dari naskah. Tawarkan alternatif seperlunya. Pertahankan tiga usulan struktur di 1b, dan tawaran gaya di langkah 2 mengikuti aturan seri. Jangan memaksa satu struktur untuk setiap kalimat. Pada mode presenter, jaga area wajah, sinkronisasi dan durasi host.

## Format kerja

- **1b** — tujuan, penonton, tindakan akhir, konflik atau hubungan yang dijelaskan, pendekatan dan alasan. Tanyakan bersama keputusan lain di 1b.
- **2** — gaya dipilih di dalam pendekatan. DH cocok untuk cerita ruang tersambung. Untuk bagan murni periksa panduan informatif. Bila pengguna memilih tanpa karakter, hormati keputusan itu. Jika memakai DH, tuliskan pengecualian yang beralasan di setiap area terkait.
- **2b** — tiap kartu mencatat pemicu, arah perhatian, tindakan, hasil, penanda VO dan waktu baca. Catat objek yang masih harus tampak ketika kamera beralih. Minta persetujuan sesuai mode.
- **4** — gunakan komponen dari templat dan nama ekspresi sesuai katalog. Jika pose tidak tersedia, usulkan sudut pandang yang dapat disajikan tanpa berpura-pura ada gerak yang belum didukung.
- **5** — periksa hasil tanpa suara, dengan suara, lalu batas perpindahan. Teks biasa minimal 1,5 + jumlah huruf dan angka / 15 detik, judul besar minimal 4 detik, ikuti nilai yang lebih panjang dan perhitungan khusus komponen. Hitung setelah kamera diam dan teks lengkap. Jangan gunakan label baru hanya untuk menutup sambungan.

## Contoh tiga pendekatan untuk materi yang sama

Naskah tentang prioritas pekerjaan. Tokoh menemukan dua tugas dengan tenggat berbeda.

1. Story — peserta memeriksa waktu, memindahkan tugas yang lebih mendesak ke depan, lalu mulai bekerja. Tunjukkan perubahan urutan yang disebabkan pembacaan tenggat.
2. Motion Graphics — tampilkan dua kartu dengan tenggat sesuai sumber. Sejajarkan pada satu skala waktu. Geser kartu terpilih ke posisi pertama dan sisakan waktu membandingkan.
3. Hybrid — kamera mengikuti tangan menuju kalender; petak kalender menjadi sumbu waktu. Kartu pertama kembali ke meja dalam bentuk tugas yang siap dikerjakan. Pertahankan bentuk dan warna kartu saat berpindah.

Gunakan aset asli proyek dan gaya orisinal. Nilai keberhasilan dari apakah penonton bisa menjelaskan alasan keputusan. Jangan mengarang tenggat yang tidak disebutkan.

## Sambungan latar DH mendatar

Gunakan `sambungKiri` pada Ruangan tujuan saat kamera meluncur dari kiri ke kanan di lantai yang sama. Lebar area 1920. Nilai properti = x tujuan − x sebelumnya − 1920. Contoh pusat area lokal berawal di x dunia 0, 2300 dan 4600; berikan 380 untuk ruang kedua dan ketiga. Gunakan y Area, henti, benda depan, dan jalur yang konsisten. Pertahankan ketinggian lantai dunia yang sama.

- Jangan memasang mask pada ruang pertama. Latar di ruang tujuan memudar secara spasial hanya di lorong. Furnitur dan karakter bersifat terpisah, sehingga periksa agar tidak keluar dari area.
- Tampilkan Klip tujuan sebelum kamera bergerak. Pertahankan Klip asal sampai kamera tiba. Jangan menghapus satu latar untuk menggantinya dengan latar kedua di tengah perjalanan.
- Rentang yang didukung untuk celah adalah 0–624 piksel desain. Ruangan lama tanpa properti tetap memakai perilaku lama. Untuk arah terbalik, perubahan lantai, atau jarak lebih lebar, desain sambungan khusus dan uji terpisah.
- Pada 30 fps, tinjau minimal frame sebelum klip tujuan aktif, saat aktif, awal kamera, 25%, 50%, 75%, akhir, lalu satu frame sesudah klip asal dilepas. Perhatikan tepi kanan sebelum kamera bergerak, garis lantai, objek yang mengganda, gerak paralaks dan teks.
- Bila hasil cek_semua.py berstatus PERLU TINJAUAN, catat objek, nomor frame dan keputusan visual. Pemeriksaan statis tidak membuktikan kontinuitas.
