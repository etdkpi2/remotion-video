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

    rm -rf src public && unzip -o video_feedforward_lengkap.zip && rm video_feedforward_lengkap.zip && npm install && ls public public/gambar && npm run srt && npx remotion studio src/index.ts --force-new

Tanpa gambar pengguna, ganti `ls public public/gambar` dengan `ls public`.
Jelaskan singkat di bawah blok kode:
- `rm -rf src public` menghapus video lama di Codespace. Bila video lama belum di-push dan masih dibutuhkan, simpan dulu.
- Hasil `ls public` harus memuat `vo.mp3` dan file logo (bawaan `Logo_Indomaret.png`). Voice over, logo, gambar, dan SFX sudah ada di dalam zip; tidak ada yang perlu disalin.
- Video tanpa subtitle: `npm run srt` langsung menulis "Video tanpa subtitle: penyelarasan Whisper dilewati" dan Studio terbuka; tidak ada unduhan.
- `npm run srt` WAJIB: menyelaraskan waktu subtitle dan scene dengan suara VO memakai Whisper. Pertama kali memasang whisper.cpp dan mengunduh model (±500 MB, beberapa menit); berikutnya hanya transkripsi. Di akhir muncul "Semua subtitle cocok dengan suara VO" atau daftar PERLU DICEK (subtitle vs yang terdengar): minta pengguna mengirim daftar itu (juga tersimpan di `laporan-subtitle.txt`). Bila langkah ini gagal, Studio tidak terbuka: minta pesan errornya.
- Setelah Studio jalan, buka tautan port 3000 di panel Ports, lalu pilih "Main" di panel kiri Studio.

**2b. Membuka Studio lagi (WAJIB ditulis).** Jika sudah pernah dibuka dan ditutup, pengguna tinggal memanggil kembali:

    npx remotion studio src/index.ts --force-new

atau, bila muncul pesan Studio masih berjalan:

    pkill -f remotion; npx remotion studio src/index.ts --force-new

Tidak perlu unzip, `npm install`, atau `npm run srt` lagi (kecuali `public/vo.mp3` diganti; lalu jalankan `npm run srt` lagi). Pita merah "belum diselaraskan" di atas pratinjau berarti `npm run srt` belum berhasil.

**3. Periksa video.** Klik di area video, tekan spasi. Perhatikan: gambar pas dengan kata, karakter bergerak pelan dan menghadap objek yang dibahas, subtitle benar, tidak ada teks bertumpuk, logo di kanan atas, suara terdengar. Suara bisa putus di pratinjau karena berat; itu normal dan tidak terbawa ke hasil render. Bila ada masalah, kirim nomor scene dan detiknya.

**3b. Mengedit sendiri di Studio (bila perlu).** Tulis singkat:
- Di timeline bawah, setiap elemen punya baris sendiri dengan nama yang jelas (mis. "Judul scene 2"). Klik barisnya, atau klik elemennya di pratinjau.
- Panel kanan menampilkan kolom yang bisa diubah: isi teks, posisi x/y, ukuran, warna, detik muncul/keluar, serta Offset (geser), Scale, dan Rotation. Ubah nilainya; elemen lain tidak ikut bergerak.
- Perubahan langsung tersimpan ke file scene di folder `src/scenes/`. Batalkan dengan Ctrl+Z.
- Subtitle tidak diedit di Studio, tetapi di `src/data/video.json`.

**3c. Menyelaraskan ulang (bila VO diganti atau subtitle masih terasa meleset).** Hentikan Studio dengan Ctrl+C, lalu satu baris:

    npm run srt && npx remotion studio src/index.ts --force-new

Teks subtitle tetap dari script; waktunya diperbarui di `src/data/video.json` dan `subtitle.srt` (cadangan lama: `src/data/video.sebelum-srt.json`). Animasi scene ikut bergeser karena dihitung dari waktu kata. Bila masih ada yang meleset, minta nomor scene dan detiknya; model lebih besar: `WHISPER_MODEL=medium npm run srt` (±1,5 GB, lebih lama).

**4. Render (satu baris, setelah video dicek).** Hentikan Studio dulu dengan Ctrl+C di terminal, lalu:

    npm run render

`npm run render` memastikan waktu sudah selaras dengan VO lalu merender ke `out/video.mp4`; render ditolak bila belum diselaraskan. Alternatif di Studio: Render, pilih Main, codec H.264. Video 2-3 menit bisa puluhan menit; jangan tutup tab. Hasil ada di folder `out/`; putar, lalu unduh (klik kanan, Download).

**5. Simpan ke GitHub (satu baris, hanya setelah hasil baik).**

    git add . && git commit -m "video jadi" && git push

Penutup: minta pengguna mengirim hasil atau pesan error dari baris yang gagal, dan tanyakan apakah ada revisi.

PENTING tentang revisi: baris pemasangan diawali `rm -rf src public`, jadi edit pengguna di Studio akan hilang bila zip revisi dipasang. Ingatkan: bila sudah mengedit di Studio lalu ingin revisi dari Claude, push dulu (baris langkah 5), lalu kirim folder `src` terbaru (zip dari Codespace: `zip -r src_terbaru.zip src`) atau tautan repo, supaya Claude merevisi dari versi pengguna.

## Bila ada error (sebutkan hanya bila terjadi)
- `unzip: cannot find or open ...`: zip belum terunggah atau namanya beda. Jalankan `ls`, pastikan nama zip sama persis, lalu jalankan ulang baris pemasangan.
- `Cannot find module '@remotion/transitions'`: jalankan `npm install` lagi, lalu `npx remotion studio src/index.ts --force-new`.
- `ls: cannot access 'public/gambar'`: zip tanpa gambar pengguna; jalankan `npx remotion studio src/index.ts --force-new`.
- "No Remotion entrypoint was found": folder `src` belum terbentuk; cek `ls src`, lalu ulangi baris pemasangan.
- "Already running ... --force-new": jalankan satu baris `pkill -f remotion; npx remotion studio src/index.ts --force-new`.
- Studio mati sendiri: Codespace tertidur. Muat ulang halaman, lalu `npx remotion studio src/index.ts --force-new`.
- Peringatan `npm warn install-scripts` tentang esbuild boleh diabaikan.
- `npm run srt` gagal saat mengunduh atau memasang whisper.cpp: ulangi sekali (`npm run srt && npx remotion studio src/index.ts --force-new`). Bila tetap gagal, minta pesan errornya; jangan melewati langkah ini karena waktu subtitle dari Claude hanya perkiraan. Studio bisa dibuka sementara dengan `npx remotion studio src/index.ts --force-new` (ada pita merah), tetapi render ditolak.
- Subtitle terlambat atau mendahului suara: pastikan `npm run srt` sudah berhasil (tidak ada pita merah di Studio). Bila sudah dan masih meleset, minta nomor scene dan detiknya, lalu coba `WHISPER_MODEL=medium npm run srt`.
- "Subtitle dan waktu scene belum diselaraskan" saat render: jalankan `npm run srt` dulu, lalu `npm run render`.
- `npm run srt` berhenti dengan "SUARA LEBIH PENDEK DARI SCRIPT": mp3 di `public/` tidak memuat seluruh narasi (sering karena VO terbagi beberapa file). Minta mp3 lengkap; bila VO memang beberapa file, gabungkan dulu: `npx remotion ffmpeg -i bagian1.mp3 -i bagian2.mp3 -filter_complex "[0:a][1:a]concat=n=2:v=0:a=1" public/vo.mp3 -y`, lalu `npm run srt` lagi.
- `npm run srt` berhenti dengan "DIBATALKAN: hasil penyelarasan tidak wajar": `video.json` tidak diubah, Studio tetap bisa dibuka. Minta pengguna mengirim pesan itu; biasanya isi VO berbeda dari script atau mp3 sudah diganti.
- `durationInFrames ... must be positive` di Studio (proyek dari plugin sebelum 1.5.7, biasanya setelah `npm run srt`): waktu cue di `src/data/video.json` rusak. Pulihkan dengan `cp src/data/video.sebelum-srt.json src/data/video.json` (versi 1.5.7 ke atas) atau `git checkout -- src/data/video.json` (bila sudah pernah di-push), lalu buka Studio lagi. Untuk versi lama, kirim zip proyek baru yang sudah memakai pengaman 1.5.7.
