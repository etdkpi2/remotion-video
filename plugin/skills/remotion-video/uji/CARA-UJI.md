# Cara menguji plugin remotion-video

Pakai naskah `naskah-uji.txt` (sekitar 30 detik) setiap kali plugin naik versi. Naskahnya sengaja memuat semua
bagian yang sering salah: angka, tiga langkah berurutan, dialog pria-wanita, dan penutup.

## Persiapan (sekali saja)
1. Rekam VO dari `naskah-uji.txt` dengan dua suara (wanita untuk Narator dan Bu Rina, pria untuk Mas Dodi). Simpan sebagai `uji.mp3`.
2. Simpan `uji.mp3` dan `naskah-uji.txt` di satu folder. Pakai VO yang SAMA untuk setiap versi, supaya hasilnya bisa dibandingkan.

## Menjalankan uji
1. Buka percakapan baru di Claude dengan plugin versi terbaru.
2. Kirim: isi `naskah-uji.txt` + `uji.mp3`, lalu tulis "uji plugin". Claude tidak berhenti untuk persetujuan tabel dan gaya, kecuali ada masalah yang butuh keputusan Anda.
3. Jawab pertanyaan awal: karakter bawaan, dengan subtitle, tanpa SFX.
4. Pilih gaya yang berbeda dari uji sebelumnya (catat hurufnya), supaya bentuk balon per gaya ikut teruji.
5. Pasang di Codespace dengan baris yang diberikan, buka Studio, lalu centang daftar di bawah.
6. Ulangi sekali dengan jawaban **tanpa subtitle**: `npm run srt` harus selesai dalam beberapa detik dan render tidak diblokir.

## Daftar periksa (centang semua; yang gagal dicatat dengan nomor scene dan detik)

### Dasar (sejak 1.1-1.5)
- [ ] Durasi video sama dengan durasi VO, tidak ada bagian VO yang terpotong (1.5.9).
- [ ] Logo tampil di setiap scene dan tidak tertimpa (1.1).
- [ ] Setiap teks bisa dipilih, digeser, dan diedit di Studio (1.2).
- [ ] Istilah asing seperti *chiller* miring (1.3).
- [ ] Teks diam cukup lama untuk dibaca (1.5.3).
- [ ] Angka "tiga ratus ribu" dan "dua sampai empat derajat" tampil sebagai angka, tepat saat diucapkan (1.5.5).

### Subtitle (1.6.1)
- [ ] Subtitle muncul sedikit sebelum suara (sekitar 0,15 detik), tidak pernah terlambat.
- [ ] Kalimat panjang dipecah, tiap baris tidak lebih dari dua baris di layar.
- [ ] Mode tanpa subtitle: tidak ada Whisper, render tetap jalan.

### Gerak dan transisi (1.6.0, 1.6.2)
- [ ] Tidak ada lingkaran sorot atau panah penunjuk; fokus hanya lewat gerak halus.
- [ ] Transisi tidak meninggalkan garis tipis atau frame kosong.
- [ ] Kamera bergerak pelan, tidak memusingkan.

### Tata letak (1.6.3)
- [ ] Tidak ada kotak teks atau balon yang miring.
- [ ] Tiga kotak langkah sama ukuran dan sejajar.
- [ ] Teks atau balon tidak menutupi wajah atau badan karakter.
- [ ] Monitor (bila ada) berdiri di atas meja, tidak melayang.

### Karakter dan dialog (1.6.3, 1.6.4)
- [ ] Karakter memakai badan lama dengan baju fit, kaki baru, tanpa pipi merah muda.
- [ ] Hanya karakter yang suaranya sedang terdengar yang mulutnya bergerak (Bu Rina saat suara wanita, Mas Dodi saat suara pria).
- [ ] Dialog Bu Rina dan Mas Dodi memakai SATU balon: teks berganti cepat dan ekornya pindah ke yang sedang bicara.
- [ ] Bentuk balon sesuai gaya yang dipilih (lihat tabel "Balon per gaya" di `references/panduan-gerak.md`).
- [ ] Topi satpam (bila ada) menempel di kepala.
- [ ] (1.6.5) Bila memakai karakter dari gambar referensi: baju pas, aksesori menempel dan ikut bergerak, Claude meminta file logo dan logo tidak terbalik.

### Versi 1.6.6
- [ ] Logo kanan atas = logo IDM Group, tulisan GROUP terbaca di latar terang maupun gelap.
- [ ] Kalimat dialog terbagi benar: "Siap, Bu!" jatuh di suara pria (Mas Dodi), bukan wanita.
- [ ] Nilai di layar (mis. "6 °C" di layar chiller) tepat di tengah kotaknya.
- [ ] Istilah asing di kotak rekap (`KotakSejajar`) miring, tanpa tanda bintang.
- [ ] Wajah karakter berekspresi sesuai kalimat (mis. Bu Rina khawatir saat suhu 6 °C, Mas Dodi serius saat "Siap, Bu!").
- [ ] Bu Rina (kantor) tampil di toko sebagai penyelia tanpa dipaksa ke latar kantor.

### Pemeriksa otomatis (dijalankan Claude sebelum mengirim zip)
- [ ] Claude menyebut hasil `scripts/cek_semua.py`: bersih (0 temuan).

## Mencatat hasil
Tulis satu baris per uji di lembar catatanmu: tanggal, versi plugin, gaya, subtitle ya/tidak, jumlah butir gagal,
lalu daftar butir yang gagal dengan nomor scene dan detik. Kirim daftar itu ke Claude untuk perbaikan versi berikutnya.
