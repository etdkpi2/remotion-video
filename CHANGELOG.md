# Catatan perubahan remotion-video

| Versi | Perubahan utama |
|---|---|
| **1.6.6** | Logo kanan atas diganti logo IDM Group (dipangkas, bayangan tipis agar tulisan GROUP terbaca di latar terang); logo seragam karakter tetap. Ekspresi wajah karakter (`ekspresi`: senang, netral, khawatir, kaget, serius, bingung) per kalimat, berganti halus. Komponen `LayarNilai` (nilai di layar/kotak selalu tepat di tengah) dan pemeriksaan TENGAH. Perbaikan dari uji 1.6.5: `buat_srt.py` membagi dialog di pergantian suara pria/wanita (penanda `[pria]`/`[wanita]` di narasi), semua komponen teks mendukung miring `*kata*`, `cek_waktu_baca.py` hanya menghitung huruf dan angka dengan toleransi pembulatan, aturan Angka di scene pendek, karakter kantor boleh tampil di toko, "uji plugin" boleh melewati titik berhenti, pemeriksa menandai komponen buatan sendiri dan entri contoh di `gambar.json`, templat punya folder `public/`. |
| 1.6.5 | Aturan karakter dari gambar referensi mengikuti konsep satpam: baju pas di badan bawaan, aksesori menjadi bagian karakter (`topi="helm"`, `warnaTopi`, `kacamata`, atau varian di grup kepala/badan), warna dan atribut mengikuti referensi. Logo karakter dari file pengguna lewat `logoBaju` dan `logoTopi`; Claude meminta file logo dulu, tidak menggambar tiruan. `cek_semua.py` menangkap aksesori sebagai objek terpisah, file logo karakter yang belum ada, logo tiruan (`<text>`) di karakter, blush yang muncul lagi, dan topi bersama kerudung. |
| 1.6.4 | Karakter: badan, kepala, dan lengan versi lama dengan baju lebih pas, kaki dan sepatu versi 1.6.3, pipi merah muda (blush) dihapus. `BalonDialog`: satu balon untuk percakapan, isi berganti cepat dan ekor pindah ke pembicara. Bentuk balon (`bulat`, `pil`, `kotak`, `komik`, `awan`, `catatan`, `kaca`) mengikuti gaya A-AA. Pemeriksa gabungan `cek_semua.py` (waktu baca, tata letak, bahan, dan daftar kesalahan yang pernah terjadi). `cek_tata_letak.py` memeriksa dialog (DIALOG, SINKRON, TERPOTONG, CEPAT). Proyek uji: `uji/naskah-uji.txt` + `uji/CARA-UJI.md`. CHANGELOG ini. |
| 1.6.3 | Perbaikan dari lembar masalah video pengguna: `MejaMonitor` (monitor tidak melayang), `KotakSejajar` dan `Teks lebarTetap/tinggi` (kotak sama ukuran), tidak ada kotak miring, seragam dan topi satpam, `bicara` bawaan mati dengan rentang per kalimat, `cek_tata_letak.py`, `cek_suara.py` (suara VO pria/wanita). |
| 1.6.2 | Tanpa subtitle melewati Whisper dan render tidak diblokir. Gaya AA Editorial Studio. Komponen `Kamera`, transisi banjir, tirai, lesat. Komponen `Rumus`, `KartuMelayang`, `JalurTitik`, `BentukBerubah`, `JudulEditorial`. |
| 1.6.1 | Penyelarasan Whisper wajib sebelum render ber-subtitle, subtitle muncul 0,15 detik sebelum suara, kalimat panjang dipecah di waktu kata, opsi tanpa subtitle. |
| 1.6.0 | Lingkaran sorot dan panah penunjuk dihapus; fokus lewat gerak halus saja. |
| 1.5.9 | VO menjadi patokan isi dan durasi; pemeriksaan laju bicara. |
| 1.5.7-1.5.8 | Pengaman durasi negatif dan deteksi VO yang lebih pendek dari script. |
| 1.5.6 | SFX nomor 30-46 (total 45). |
| 1.5.5 | Komponen infografis: Angka, Grafik, LabelPenunjuk, Bandingkan, Ceklis, Linimasa, BarisanIkon. |
| 1.5.4 | Gaya U-Z (26 gaya). |
| 1.5.3 | `cek_waktu_baca.py` (waktu baca teks). |
| 1.5.2 | Bertanya: karakter bawaan atau karakter pengguna. |
| 1.5.1 | `karakter-bawaan.md` (wanita kantor, pria kantor, pria toko). |
| 1.5.0 | SRT tidak perlu lagi (dibuat dari script + mp3), `LatarKantor`, seragam karakter. |
| 1.4.0-1.4.1 | Gaya K-T (20 gaya). |
| 1.3.0 | `buat_srt.py`, `srt-presisi.mjs` (Whisper), komponen `Balon`, istilah asing miring. |
| 1.2.0 | `KotakEdit` dan `Teks`: setiap elemen bisa diedit di Remotion Studio. |
| 1.1.0 | Rilis awal plugin: script + mp3 + SRT, 10 gaya, `KarakterVektor`, logo, SFX opsional. |

Cara menguji tiap versi: `plugin/skills/remotion-video/uji/CARA-UJI.md`.
