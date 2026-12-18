# Remotion Video 2.5.0-rc.1

Kandidat plugin utama yang diturunkan dari 2.4.1-rc.1. Gunakan plugin ini untuk proyek baru. Untuk langsung menguji klik, gunakan proyek terpisah Demo_Studio_250.zip dan baca MULAI.md.

- Delapan transisi dalam satu scene dengan pilihan otomatis sesuai maksud tiap babak. Nilai seed tetap, pilihan manual dan durasi bisa diubah di timeline Studio.
- Kontrol asli Studio diperluas untuk ruangan, benda, tanda emosi, karakter vektor dan logo penutup. Elemen menyediakan batas seleksi untuk ilustrasi khusus.
- Contoh template dan aturan untuk naskah berikutnya tersedia di [panduan Studio](plugin/skills/remotion-video/references/studio-transisi.md).
- Pengujian mencakup TypeScript template dan demo, 100 seed, klik beberapa jenis elemen, penyimpanan satu perubahan teks, muat ulang, render frame uji dan render demo 900 frame. Dua jenis transisi diperagakan pada video. Enam lainnya belum diperiksa satu per satu dalam render penuh.
- Kandidat ini tidak mengonversi proyek lama secara otomatis. Setiap objek mandiri harus diberi komponen interaktif. Detail yang berada di dalam satu ilustrasi tetap tergabung. Efek pada lapisan babak tidak mengubah VO.
- Paket Chat terpisah belum disinkronkan. Tidak ada perubahan yang diterapkan ke instalasi pengguna.
