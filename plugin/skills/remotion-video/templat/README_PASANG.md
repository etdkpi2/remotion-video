# Cara pasang (ringkas)

Ganti README ini dengan ringkasan video (judul, jumlah scene, durasi, gaya, gambar pengguna dan SFX yang dipakai), lalu biarkan bagian di bawah. Ganti NAMAFILE.zip dengan nama zip yang sebenarnya; hapus ` public/gambar` bila tidak ada gambar pengguna.

1. Unggah zip ke panel Explorer di GitHub Codespaces, di area kosong di bawah daftar file.
2. Pasang dan buka Studio (satu baris):
   ```
   rm -rf src public && unzip -o NAMAFILE.zip && rm NAMAFILE.zip && npm install && ls public public/gambar && npm run srt && npx remotion studio src/index.ts --force-new
   ```
   Jika Studio sudah pernah dibuka lalu ditutup, cukup panggil kembali:
   ```
   npx remotion studio src/index.ts --force-new
   ```
   atau
   ```
   pkill -f remotion; npx remotion studio src/index.ts --force-new
   ```
3. Di Studio pilih "Main", klik di area video, tekan spasi untuk memutar.
   `npm run srt` menyelaraskan subtitle dan scene dengan suara VO (wajib; pertama kali mengunduh ±500 MB). Bila muncul daftar PERLU DICEK, kirim ke Claude.
3b. Bila vo.mp3 diganti, selaraskan ulang:
   ```
   npm run srt && npx remotion studio src/index.ts --force-new
   ```
4. Render (setelah dicek, hentikan Studio dengan Ctrl+C):
   ```
   npm run render
   ```
5. Simpan ke GitHub:
   ```
   git add . && git commit -m "video jadi" && git push
   ```
