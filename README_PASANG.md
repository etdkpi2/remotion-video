# Feedforward: Evaluasi Tanpa Debat Kusir

- Gaya: Kertas Potong Berlapis (Fredoka + Nunito), 1920x1080, 60 fps
- 7 scene, durasi 3:09,6 (suara 3:09,07 + ekor 0,5 detik)
- Tanpa gambar pengguna; semua visual digambar dengan kode (SVG), tanpa gambar orang
- SFX bawaan: 73 titik, daftar di `src/data/sfx.json` (ubah `volume` atau hapus baris bila mengganggu)
- Logo: Logo_Indomaret.png (bawaan). Outro: mati (`ENABLE_OUTRO = false` di `src/flags.ts`)

| Scene | Mulai | Isi |
|---|---|---|
| 1 Hook | 0:00,0 | meja, monitor laporan salah, balon alasan |
| 2 Empati | 0:13,6 | Niat Evaluasi = Debat Kusir?, tiga balon pembelaan |
| 3 Citra Diri | 0:33,4 | siluet kepala, permata, pintu "Citra Diri", Satpam Ego |
| 4 Mode Defensif | 1:04,7 | kata menyerang, pagar menutup, satpam pasang badan |
| 5 Di Lapangan | 1:16,7 | teguran jadi tuduhan, alibi, waktu terbuang, timbangan |
| 6 Feedforward | 2:11,3 | Marshall Goldsmith, putar 180°, layar terbelah |
| 7 Masa Lalu vs Depan | 2:40,3 | dua pertanyaan, pintu masuk perbaikan |

# Cara pasang (ringkas)

1. Unggah zip ke panel Penjelajah (Explorer) di GitHub Codespaces, di area kosong di bawah daftar file.
2. Buka zip dan pasang:
   ```
   unzip -o video_feedforward_rev1.zip
   rm video_feedforward_rev1.zip
   npm install
   ```
3. Jalankan Studio:
   ```
   npx remotion studio src/index.ts --force-new
   ```
4. Di Studio pilih "Main", klik di area video, tekan spasi untuk memutar.
5. Render: klik Render, pilih Main, codec H.264. Atau lewat terminal:
   ```
   npx remotion render src/index.ts Main out/video.mp4
   ```
