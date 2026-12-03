# Video: Fokus pada Perbaikan, Bukan pada Masalah (Feedforward)

- 12 scene, durasi sekitar 4 menit 47 detik (mengikuti voice over), 1920x1080, 60 fps.
- Gaya: Sunburst Poster Retro (biru-oranye). Karakter vektor buatan kode. Logo Indomaret bawaan. SFX aktif (106 efek, 17 file bawaan).
- Tidak ada gambar dari pengguna; semua visual digambar dengan kode.

## Cara pasang (ringkas)
1. Unggah `video-feedforward.zip` ke panel Explorer GitHub Codespaces, di area kosong di bawah daftar file.
2. Pasang dan buka Studio (satu baris):
   ```
   rm -rf src public && unzip -o video-feedforward.zip && rm video-feedforward.zip && npm install && ls public && npx remotion studio src/index.ts --force-new
   ```
3. Di Studio pilih "Main", klik di area video, tekan spasi.
3b. Bila waktu subtitle ada yang meleset (opsional):
   ```
   npm run srt && npx remotion studio src/index.ts --force-new
   ```
4. Render (hentikan Studio dengan Ctrl+C dulu):
   ```
   npx remotion render src/index.ts Main out/video.mp4
   ```
5. Simpan ke GitHub:
   ```
   git add . && git commit -m "video jadi" && git push
   ```
