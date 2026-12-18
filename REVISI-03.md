# remotion-video 2.5.0-rc.2 • Revisi 03

Kandidat dari 2.5.0-rc.1, menindaklanjuti evaluasi pengguna: visual sudah oke, tetapi animasi karakter, kamera dan transisi, storytelling, dan kreativitas masih kurang. Gaya ilustrasi tidak diubah.

## Apa yang berubah

1. **Satu lapis aturan.** `SKILL.md` kini berisi satu Standar 2.5. Aturan lama "kamera stabil tanpa zoom" dan "tanpa goyang badan" diganti menjadi "kamera diam saat teks dibaca, bergerak saat fokus cerita pindah" dan "tanpa goyang terus-menerus, postur sekali yang bermotivasi boleh".
2. **Pilihan suara di awal.** Hanya narator, karakter berbicara, atau campuran (`SUARA_KARAKTER`). Pada mode narator mulut dipaksa diam di kode.
3. **Karakter berakting.** `tatap`, `aksi`, `postur`, pose kerja, `benda`. Lihat `references/panduan-gerak.md` bagian "Akting karakter vektor".
4. **Kamera dan transisi berbasis perhatian.** `fokus` ke benda, `kembali: false`, `ikut`, `Babak asal`, `BabakKeluar`, dan `Jembatan`. Lihat `references/studio-transisi.md`.
5. **Cerita dan kreativitas.** Kartu storyboard menulis benda yang diikuti mata dan pemicu → aksi → akibat; dua ide untuk momen kunci (`references/perangkat-visual.md`); uji tanpa suara.
6. **Pemeriksa.** Mengenal komponen 2.5, menghitung waktu baca setelah transisi, memberi status AKTING dan menegakkan aturan SUARA.

## Batas pengujian

- Diuji di sini: `tsc` (templat, Gaya DG, contoh DH), `cek_semua.py` (templat dan contoh DH bersih), `uji-transisi.mjs`, gambar diam contoh DH dan lembar kontak delapan efek, `buat_srt.py` dengan penanda tokoh.
- Belum diuji: penyimpanan perubahan lewat panel Studio untuk prop baru, render video penuh, dan proyek demo `Demo_Studio_250` (berkasnya belum diterima).
- Paket Chat terpisah belum disinkronkan. Proyek lama tidak berubah otomatis; prop baru opsional sehingga proyek lama tetap jalan.
