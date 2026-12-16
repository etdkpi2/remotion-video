# Mode B: video host (video presenter + grafis)

Dipakai bila pengguna memilih mode B di langkah 00 (atau mengirim VIDEO berisi host atau presenter (mp4) dan meminta grafis, teks, atau gambar ditambahkan sesuai isi, bukan motion grafis penuh). Semua aturan skill tetap berlaku (jangan render video Remotion, jangan push, semua teks lewat `Teks`), termasuk standar visual umum di `aturan-umum.md` bagian 2c.

## Standar khusus host
1. **Warna asli.** Footage host TIDAK diberi filter (tidak digelapkan, tidak dipucatkan) sepanjang video. Perubahan warna (hitam putih, redup) hanya penekanan sesaat lalu kembali normal.
2. **Bingkai dinamis tanpa ruang kosong.** Host boleh di kiri, tengah, atau kanan, dekat atau jauh, menyesuaikan grafis di scene itu. Grafis boleh di sisi mana pun (tidak selalu kanan). Saat digeser, host ikut diperbesar sehingga layar selalu penuh; komponen `Host` menghitungnya otomatis. Area logo (kanan atas) dan subtitle tetap bersih.
3. **Penekanan lewat bingkai (punch-in).** Di momen penting host diperbesar cepat (±1,3-1,5x), boleh disertai hitam putih atau efek lain sesuai gaya, lalu kembali. 3-5 kali per video. Gerak WAJIB halus: masuk `lama` 0,35-0,45 detik dengan ease-out (otomatis di `Host` saat skala naik), kembali `lama` 0,6-0,8 detik; mulai ±0,1 detik sebelum kata yang ditekankan. Jangan pakai `potong: true` untuk punch-in (lompatan seketika terasa kasar; keputusan pengguna).
4. **Latar ikut bercerita (opsional).** Latar boleh tetap asli atau diganti sesuai topik, asal menyatu (pencahayaan dan kedalaman cocok). Teks atau gambar boleh di belakang host. Ini butuh host yang dipisahkan dari latarnya (video transparan dari pengguna, mis. "hapus latar" CapCut, atau alat pemisah). Tanpa itu, jangan mengganti latar.
5. **B-roll.** Selang-seling host dengan b-roll (dokumen, SOP, cuplikan lapangan dari pengguna, atau grafis dan ilustrasi kode) yang menguatkan materi; bagian yang dibacakan disorot sinkron (standar 2c nomor 5).
6. **Teks di atas host butuh kontras.** Latar host biasanya terang atau ramai: beri teks bayangan, kotak, atau gradasi lokal di belakang teks saja, bukan menggelapkan seluruh video.
7. **Jangan menutupi wajah.** Cek posisi wajah di tiap klip (gambar kontak); host kadang pindah posisi antar klip.

## Bahan
- Video host (mp4), wajib. Bila suaranya sama dengan mp3 VO, cukup suara video; mp3 boleh dipakai sebagai `--audio`.
- SRT pengguna bila ada; waktunya dipakai (lebih tepat dari `buat_srt.py`). Bila tidak, jalankan `buat_srt.py` pada `vo.mp3` hasil potong.
- Script untuk ejaan. VO tetap patokan isi: kalimat script yang tidak diucapkan tidak dipakai, kata yang diucapkan tapi tidak ada di script ikut ditulis.
- B-roll, dokumen, atau gambar pendukung dari pengguna (opsional). Tanyakan di langkah 0.

## Langkah 1: periksa dan potong jeda
1. `ffprobe` video: resolusi, fps, durasi, ukuran. GitHub menolak file > 100 MB, jadi video SELALU dikodekan ulang oleh skrip potong (±5-10 MB per menit di 720p).
2. Satu gambar kontak (10-15 frame) untuk melihat posisi host per klip.
3. Cek kalimat yang terulang: bandingkan potongan audio yang teksnya sama di SRT (korelasi spektrum). Bila rekamannya hampir identik, tanyakan apakah dibuang.
4. Tentukan titik bab dari script (standar 2c nomor 6); minta persetujuan bersama ringkasan langkah 1b.
5. Jalankan:
   ```
   python3 scripts/potong_jeda.py <video.mp4> /tmp/potong --audio <vo.mp3> --srt <asli.srt> --refleksi <detik akhir pertanyaan> --buang <rentang ulangan> --bab <detik bab>
   ```
   - Jeda > 0,85 detik dipendekkan menjadi 0,6 detik; setelah pertanyaan reflektif disisakan 1,5 detik (`--refleksi`, waktu asli).
   - Titik potong ditaruh di pergantian klip bila ada di dalam jeda.
   - `--bab` menyisipkan jeda hitam + hening 2,5 detik (`--jeda-bab`) untuk penanda bab; waktu barunya di `bab.json`.
   - Keluaran: `host.mp4` (tanpa suara), `vo.mp3`, `pratinjau.mp4`, `potong.json`, `lompatan.json`, `bab.json`, `srt_potong.srt`.
6. Kirim `pratinjau.mp4` ke pengguna dengan ringkasan (durasi lama → baru, jeda yang disisakan, bab, lompatan gambar yang akan ditutup grafis).

## Langkah 2: rancang scene
- Langkah 1b dan 2 skill tetap berlaku. Gambar contoh gaya memakai frame host asli (ambil dengan ffmpeg dari `host.mp4`) dengan warna asli dan bingkai yang benar (tanpa area kosong).
- Campur host, host + grafis, dan grafis penuh atau b-roll. Grafis penuh dipakai untuk menutup lompatan gambar (`lompatan.json`), studi kasus, data, dan bagian inti.
- Badge judul topik (bila diminta) hanya tampil di pembuka dan awal bab, kecil.

## Langkah 3: bangun
- Salin `host.mp4` dan `vo.mp3` ke `public/`. `voFile` = `vo.mp3`.
- `video.json`: cue dari `srt_potong.srt` (frasa pendek digabung per kalimat, teks dirapikan dengan ejaan script). Salin juga ke `subtitle.srt`.
- Penanda bab: tiap scene wajib punya cue, jadi jeda bab tidak dijadikan scene sendiri. Taruh penanda bab di awal scene pertama bab itu dengan `masuk` negatif (scene `cut` mendapat pemanasan hingga ±0,5 detik; bila jeda bab lebih panjang, taruh sisa penanda di akhir scene sebelumnya), atau tutupi jeda dengan elemen di akhir scene sebelumnya. Periksa dengan gambar diam di tengah jeda bab: tidak boleh ada layar hitam kosong.
- Scene host memakai `<Host bingkai tutup />` (`src/components/Host.tsx`): warna asli, titik kunci bingkai (x, skala, abu, lama), skala minimum otomatis. Isi `tutup` dengan detik dari `lompatan.json` bila jatuh di scene host.
- Scene grafis memakai `<Kamera>` (`src/components/Kamera.tsx`): `dorong`/`geser` untuk satu gerak, atau `kunci={[{at, x, y, skala, kabur}]}` untuk berpindah dari elemen ke elemen. Scene host tidak perlu dibungkus `Kamera` (bingkai diatur `Host`).
- **Timeline Studio berdurasi (`<Klip>`, v2.2.4):** bungkus elemen grafis, teks, kartu, dan b-roll yang muncul di atas `<Host>` dengan `<Klip name="..." dari={masuk} sampai={keluar}>` (`src/components/Klip.tsx`) supaya batang di timeline bawah Studio hanya muncul selama durasi tampilnya lalu menghilang (*unmount*) dan tidak menghalangi klik di kanvas.
- **Zona aman (v2.2.4):** logo `Logo_IDM_Group.png` kanan atas (`x > 1580, y < 165`) dan jalur subtitle (`y 900–1080`) wajib bersih dari teks, kartu, dan grafis penting; wajah host tidak boleh tertutup grafis.
- Resolusi render mengikuti video asli. Sumber 1280x720: komposisi tetap 1920x1080, skrip render diberi `--scale=0.6666666666666666` (TEPAT 16 angka 6; `0.6666666667` gagal karena tinggi menjadi 720,000000036). Sumber 1080p: tanpa `--scale`. Sumber 854x480: `--scale=0.4447916666666667` tidak menghasilkan bilangan bulat; render 1280x720 saja.

## Langkah 4: periksa
1. `npx tsc --noEmit` sampai bersih (0 error).
2. `python3 scripts/cek_semua.py <folder proyek>` sampai HASIL bersih (sudah mencakup `cek_waktu_baca.py`, `cek_tata_letak.py` termasuk zona LOGO/SUBTITLE, serta pemeriksaan khusus Mode B: `host.mp4` < 100 MB, durasi sama dengan `vo.mp3`, tanpa filter gelap, dan punch-in halus tanpa `potong: true`).
3. Bila SFX dipilih (`ENABLE_SFX = true`): periksa `sfx.json` agar efek dipasang secara **natural** pada pergantian penting, punch-in, dan kemunculan grafis kunci (tidak perlu dipaksakan pada setiap dekorasi kecil).
4. Render 4–6 gambar diam (`REMOTION_TANPA_SELARAS=1`): minimal satu punch-in, satu host digeser (pastikan tidak ada tepi kosong), satu di tengah jeda bab (proporsi teks dan wadah, tidak ada layar hitam kosong), dan satu dengan `--scale` render bila sumber 1280x720. Bila font Google tidak bisa diunduh di ruang kerja, pakai salinan proyek sementara dengan font sistem; jangan ubah `fonts.ts` di zip yang dikirim.
