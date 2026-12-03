# Bukan Semua Konflik Itu Sama: Kenali 5 Jenisnya

- 9 scene, durasi 2:28 (suara 2:24,5, ditambah ekor 3,5 detik untuk layar sumber), 1920x1080, 60 fps
- Gaya: Dunia Pixel Art, senja ungu-jingga (lihat RINGKASAN_GAYA.md)
- Karakter: tiga tokoh vektor buatan kode (rekan pria, rekan wanita, rekan pemandu)
- Gambar pengguna: 1 foto (`foto_rekan_berselisih.png`, scene 1)
- SFX: 54 efek bawaan (daftar di `src/data/sfx.json`)

# Cara pasang (ringkas)

1. Unggah zip ke panel Explorer di GitHub Codespaces, di area kosong di bawah daftar file.
2. Pasang dan buka Studio (satu baris):
   ```
   rm -rf src public && unzip -o video_konflik_5_jenis_v2.zip && rm video_konflik_5_jenis_v2.zip && npm install && ls public public/gambar && npx remotion studio src/index.ts --force-new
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
3b. Bila ada subtitle yang waktunya meleset (opsional, pertama kali mengunduh ±500 MB):
   ```
   npm run srt && npx remotion studio src/index.ts --force-new
   ```
4. Render (setelah dicek, hentikan Studio dengan Ctrl+C):
   ```
   npx remotion render src/index.ts Main out/video.mp4
   ```
5. Simpan ke GitHub:
   ```
   git add . && git commit -m "video jadi" && git push
   ```
