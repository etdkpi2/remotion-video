# remotion-video 2.4.1-rc.1 • Kandidat Revisi 02

18 Desember 2026. Basis 2.4.0 dipertahankan. Versi ini untuk pengujian sebelum dipromosikan menjadi master.

## Apa yang berubah

1. Pilihan Story, Motion Graphics dan Hybrid setelah pembacaan naskah utuh, terpisah dari Mode A/B serta 30 pilihan gaya. Lihat plugin/skills/remotion-video/references/pendekatan-cerita.md.
2. Ruangan mendukung sambungKiri untuk koridor mendatar. Contoh DH memakai garis lantai sejajar, dinding yang menyatu di celah 380 px dan waktu klip yang saling menutup selama gerak kamera. Proyek lama tidak berubah otomatis.
3. Pemeriksa membedakan PERLU TINJAUAN dari bersih, mendeteksi properti tenang kosong secara literal dan saklar karakter mati tanpa alasan pada DH. Tuliskan alasan area tanpa tokoh sebagai string literal.
4. Skrip jeda menolak dua permintaan ke titik hening sama serta durasi tidak valid. Uji tercantum di uji/REVISI-02.md.

## Memakai dan menguji

Pasang kandidat ini pada salinan terpisah dari plugin sesuai metode pemasangan master. Jangan menimpa versi yang dipakai untuk produksi. Instruksi penggunaan ada di README.md. Untuk menggunakan hanya aturan kreatif, baca references/pendekatan-cerita.md dari folder skill.

Gunakan hasil pratinjau untuk menilai kesinambungan. Walau pemeriksa lulus, cek perubahan warna dinding, pergeseran garis lantai dan posisi karakter saat melewati batas ruang. Ukuran transisi mendatar bukan solusi umum untuk kamera vertikal atau lintasan balik.

Distribusi ini hanya untuk plugin. Paket chat terpisah belum disinkronkan. Perbaikan font lokal yang dipakai untuk render contoh belum diterapkan pada instalasi master.
