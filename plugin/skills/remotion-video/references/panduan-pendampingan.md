# PANDUAN PENDAMPINGAN (dipakai setelah proyek dikirim)

Tulis panduan di pesan YANG SAMA dengan zip. Pengguna pemula di GitHub Codespaces; kamu tidak punya akses ke Codespace atau GitHub pengguna, pengguna yang menjalankan semua perintah.

## Aturan menulis perintah
- Perintah pemasangan ditulis sebagai SATU BARIS yang digabung dengan `&&`, dalam satu blok kode, siap disalin dan ditempel sekali.
- Pakai nama zip yang SEBENARNYA (nama file zip yang kamu kirim), jangan tulis NAMA.zip.
- `ls public/gambar` hanya ditulis bila zip memuat folder `public/gambar/`. Bila tidak ada gambar pengguna, cukup `ls public` (bila folder tidak ada, `ls` gagal dan rantai `&&` berhenti sebelum Studio).
- Render dan push masing-masing juga satu baris, ditulis terpisah karena dijalankan setelah video diperiksa.

## Isi pesan (urut)

**1. Unggah zip.** Seret zip dari komputer ke panel Explorer (kiri), di area kosong di bawah daftar file, bukan ke atas file atau folder.

**2. Pasang dan buka Studio (satu baris).** Contoh untuk zip `video_feedforward_lengkap.zip` dengan gambar pengguna:

    rm -rf src public && unzip -o video_feedforward_lengkap.zip && rm video_feedforward_lengkap.zip && npm install && ls public public/gambar && npx remotion studio src/index.ts --force-new

Tanpa gambar pengguna, ganti `ls public public/gambar` dengan `ls public`.
Jelaskan singkat di bawah blok kode:
- `rm -rf src public` menghapus video lama di Codespace. Bila video lama belum di-push dan masih dibutuhkan, simpan dulu.
- Hasil `ls public` harus memuat `vo.mp3` dan file logo (bawaan `Logo_Indomaret.png`). Voice over, logo, gambar, dan SFX sudah ada di dalam zip; tidak ada yang perlu disalin.
- Setelah Studio jalan, buka tautan port 3000 di panel Ports, lalu pilih "Main" di panel kiri Studio.

**3. Periksa video.** Klik di area video, tekan spasi. Perhatikan: gambar pas dengan kata, karakter bergerak pelan dan menghadap objek yang dibahas, subtitle benar, tidak ada teks bertumpuk, logo di kanan atas, suara terdengar. Suara bisa putus di pratinjau karena berat; itu normal dan tidak terbawa ke hasil render. Bila ada masalah, kirim nomor scene dan detiknya.

**4. Render (satu baris, setelah video dicek).** Hentikan Studio dulu dengan Ctrl+C di terminal, lalu:

    npx remotion render src/index.ts Main out/video.mp4

Alternatif di Studio: Render, pilih Main, codec H.264. Video 2-3 menit bisa puluhan menit; jangan tutup tab. Hasil ada di folder `out/`; putar, lalu unduh (klik kanan, Download).

**5. Simpan ke GitHub (satu baris, hanya setelah hasil baik).**

    git add . && git commit -m "video jadi" && git push

Penutup: minta pengguna mengirim hasil atau pesan error dari baris yang gagal, dan tanyakan apakah ada revisi.

## Bila ada error (sebutkan hanya bila terjadi)
- `unzip: cannot find or open ...`: zip belum terunggah atau namanya beda. Jalankan `ls`, pastikan nama zip sama persis, lalu jalankan ulang baris pemasangan.
- `Cannot find module '@remotion/transitions'`: jalankan `npm install` lagi, lalu `npx remotion studio src/index.ts --force-new`.
- `ls: cannot access 'public/gambar'`: zip tanpa gambar pengguna; jalankan `npx remotion studio src/index.ts --force-new`.
- "No Remotion entrypoint was found": folder `src` belum terbentuk; cek `ls src`, lalu ulangi baris pemasangan.
- "Already running ... --force-new": jalankan satu baris `pkill -f remotion; npx remotion studio src/index.ts --force-new`.
- Studio mati sendiri: Codespace tertidur. Muat ulang halaman, lalu `npx remotion studio src/index.ts --force-new`.
- Peringatan `npm warn install-scripts` tentang esbuild boleh diabaikan.
