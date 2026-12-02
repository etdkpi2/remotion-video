# Feedforward: Detektif → Arsitek (proyek Remotion)

- Durasi 3:09 (189,07 s), 1920x1080, 60 fps, satu komposisi: **Main**.
- Gaya: Papan Kasus Noir → Blueprint (Opsi 13), 22 scene.
- Seluruh gambar digambar oleh mesin canvas di `src/engine/film.js` (sama dengan yang merender MP4 final). Subtitle dan logo ikut digambar di sana.
- Audio: `public/audio_final.m4a` = voice over + efek suara (CC0), sudah dinormalisasi ke −16 LUFS. Tidak perlu menyalin voice over lagi.
- Font lokal (OFL) di `public/fonts`, logo di `public/logo_223.png`.

## Mengubah isi
- Teks subtitle dan waktunya: `src/engine/subs.json` (format `[mulai, selesai, "teks"]`, istilah asing ditulis `*kata*`).
- Waktu scene: konstanta `SC` di bagian bawah `src/engine/film.js`.
- Waktu kalimat VO (patokan animasi): konstanta `SS` di bagian atas `src/engine/film.js`.

## Cara pasang (ringkas)
1. Unggah zip ke panel Explorer di GitHub Codespaces, di area kosong di bawah daftar file.
2. Buka zip dan pasang:
   ```
   unzip -o feedforward_remotion.zip
   rm feedforward_remotion.zip
   npm install
   ```
3. Jalankan Studio:
   ```
   npx remotion studio src/index.ts --force-new
   ```
4. Di Studio pilih "Main", klik di area video, tekan spasi untuk memutar.
5. Render:
   ```
   npx remotion render src/index.ts Main out/video.mp4
   ```
