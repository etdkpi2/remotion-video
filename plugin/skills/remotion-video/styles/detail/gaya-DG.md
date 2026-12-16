# GAYA DG: DOKUMENTER GELAP (draf; acuan: video YouTube bergaya investigasi bisnis)

Gaya ini adalah SATU cara mengeksekusi standar umum (`aturan-umum.md` 2c) dan standar host (`references/mode-video-host.md`). Elemennya (kartu kertas, kotak merah, stabilo kuning, flash kamera) khas gaya ini saja; jangan dibawa ke gaya lain.

**Konsep.** Dokumenter investigasi: serius, sinematik, terasa "membongkar kasus". Host tampil dengan warna asli; grafis datar di latar hitam, kalimat kunci besar di samping host, dokumen yang disorot, dan penanda bab bergaya berkas. Dua aksen bermakna: kuning = data atau hal yang benar, merah = masalah atau kata kunci.
**Bukan gaya ini.** Bukan kinetik minimalis gelap yang polos (ditolak pengguna): latar grafis penuh selalu berlapis dan tiap ≤ 2 detik ada kejadian. Bukan Neon Teknologi (G).
**Cocok untuk.** Video host, studi kasus, kepemimpinan, analisis masalah, materi reflektif yang serius. Bisa juga tanpa host.
**Kurang cocok.** Materi ceria, promo, karyawan baru.

## Latar
- Host: video ASLI tanpa filter (`Host`). Hitam putih hanya saat punch-in penekanan.
- Grafis penuh: arang #0E0E0E dengan gradasi radial ke #1D1D1D, grid 80 px samar yang bergeser pelan, vinyet, butiran film, satu tulisan samar di pojok kanan bawah (`LatarGelap`).
- Dokumen: kertas putih keabu-abuan, tegak (kotak tidak dimiringkan, aturan 1.6.3), tepi kabur; kamera menyusuri (`Kamera kunci`).

## Palet
Latar #0E0E0E, #1A1A1A, abu kartu #2A2A2A; kertas krem #EDEAE3; teks putih #FFFFFF; kuning #FFD400; merah #E2313B. Satu kotak merah dan satu sorotan kuning per layar.

## Font
Montserrat 800 kapital (kalimat kunci 54-68 px, label kecil 22-30 px), Playfair Display Italic (pengantar huruf kecil 50-60 px; angka besar), Special Elite (penanda bab), Poppins (subtitle). `assets/gaya-dokumenter/fonts.ts` dan `theme.ts`.

## Eksekusi standar di gaya ini
| Standar | Eksekusi DG |
|---|---|
| Kalimat kunci | label merah kecil di atas 2 baris kapital putih; muncul dari kabur ke tajam, keluar menjadi abu lalu kabur (`Fokus` + `Teks`). Di atas host: tengah bawah atau di samping host, dengan bayangan teks |
| Pengantar | serif miring huruf kecil, lalu kata besar, lalu frasa kunci di kotak merah |
| Punch-in | host 1,35x + hitam putih, zoom cepat tapi halus (`Host bingkai` dengan `lama` 0,4), teks terdorong keluar |
| Transisi | flash kamera "cekrek" (satu frame sangat terang, gambar mundur cepat dari zoom besar sambil kabur ke tajam, SFX `01_camera_flash`); panel gelap menyapu (`PanelGelap`); kilatan cahaya jingga (`KilatCahaya`) |
| Kamera di grafis | geser dan dorong mengikuti elemen yang dibicarakan; pindah fokus kabur ke tajam saat kembali ke host (`Kamera kunci` dengan `kabur`) |
| Bukti | dokumen tegak, stabilo kuning maju kata demi kata sinkron ucapan (`Stabilo`, satu per baris) |
| Visual pendukung | ikon garis putih di kotak bergaris tipis, panah putus-putus dengan silang merah (`KotakIkon`, `PanahPutus`), angka besar berhitung, ilustrasi kode sesuai topik |
| Nama narasumber | teks muncul dari huruf acak (`TeksDekode`) |
| Penanda bab | kartu kertas berpenjepit di meja gelap; label merah kecil "BAB 01", judul diketik dengan kursor. Judul mengisi ±70% lebar kartu |

## Kartu bab: proporsi
Lebar kartu = lebar baris judul terpanjang / 0,7; padding atas-bawah sama dengan kiri-kanan (±8% lebar kartu). Judul 80-110 px, label 26-32 px. Jangan menaruh judul kecil di pojok kartu besar. Periksa dengan gambar diam.

## SFX yang cocok
Flash kamera `01_camera_flash`; kartu kertas `23_paper_slide`; ketikan `15_typing` (`durasi` 0,9-1,3); kalimat dan kotak merah `25_rm_click` atau `02_click`; panel dan teks besar `04_short_whoosh`, `26_rm_whoosh`; punch-in `09_whoosh_fast`; angka `14_counter`; label masalah `13_wrong_answer`; momen terungkap `11_ting` (sekali, didahului hening 1-2 detik).

## Risiko dan jebakan
- Menggelapkan host sepanjang video (salah): host tetap warna asli.
- Menggeser host tanpa memperbesar (muncul tepi hitam): pakai `Host`, skala minimum otomatis.
- Teks putih di atas latar host yang terang tidak terbaca: bayangan atau kotak lokal.
- Terlalu banyak merah: satu kotak merah per layar.
- Kartu kecil dengan penjepit menutupi teks: `penjepit={false}` untuk kartu < 400 px.
- Teks 72 px ke atas butuh 4 detik tampil.
- Jangan meniru logo, judul berita, atau tampilan media asli; tulis ulang dari script.

## File pendukung
`assets/gaya-dokumenter/`: `Dokumenter.tsx` (LatarGelap, Butiran, KartuKertas, KartuAnggota, BilahKerja, RiakDampak, KertasBerserakan, IkonGame, PanelGelap), `DokumenterEfek.tsx` (Fokus, Stabilo, TeksDekode, KilatCahaya, KotakIkon, PanahPutus), `fonts.ts`, `theme.ts`. Salin dua file komponen ke `src/components/`; ganti `src/fonts.ts` dan `src/theme.ts` dengan versi di folder ini. `Host` dan `Kamera` ada di templat.
