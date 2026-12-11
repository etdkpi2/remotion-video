# PETA SFX (bawaan di `assets/sfx/`, ditambah SFX pengguna)

Dipakai hanya bila pengguna menjawab YA untuk efek suara. File ada di `assets/sfx/`; salin hanya yang dipakai ke `public/sfx/`.

Semua file WAV stereo 48 kHz, sudah dinormalkan ke puncak -1 dB, jadi jauh lebih keras dari suara narasi bila dipakai penuh. Volume bawaan di tabel dihitung dari kekerasan tiap file (file yang keras diberi volume kecil) dan memakai satuan `volume` Remotion 0 sampai 1. Di sini ditulis dengan koma; di JSON pakai titik (0.32). Mulai dari angka ini lalu turunkan bila menutupi narasi.

| File | Durasi (s) | Volume | Pakai untuk |
|---|---|---|---|
| 01_camera_flash | 0,52 | 0,33 | foto/bukti muncul, momen "klik" dokumentasi |
| 02_click | 0,28 | 0,17 | tombol ditekan, pilihan dipilih |
| 03_whoosh_digital | 0,59 | 0,23 | transisi digital, panel/kartu meluncur |
| 04_short_whoosh | 0,63 | 0,28 | elemen masuk cepat |
| 05_slide | 0,38 | 0,43 | geser pendek (push) |
| 06_enter | 0,23 | 0,39 | konfirmasi, centang |
| 07_fade_in | 1,91 | 0,31 | pembuka scene lembut, suasana |
| 08_cash | 0,90 | 0,73 | uang, biaya, angka rupiah |
| 09_whoosh_fast | 0,52 | 0,23 | zoom-through, gerak kamera cepat |
| 10_loading | 4,31 | 0,29 | proses berjalan; potong dengan `durasi` |
| 11_ting | 0,84 | 0,23 | ide, jawaban benar, highlight |
| 12_pop | 0,28 | 0,24 | elemen atau karakter muncul (pop) |
| 13_wrong_answer | 0,79 | 0,25 | salah, larangan, contoh buruk |
| 14_counter | 1,29 | 0,28 | angka berhitung naik |
| 15_typing | 1,64 | 0,74 | teks diketik, catatan ditulis |
| 16_aww | 1,56 | 0,36 | simpati, kekecewaan ringan |
| 17_beep | 0,35 | 0,09 | peringatan, notifikasi (SANGAT keras, jaga kecil) |
| 18_clean_fast | 0,49 | 0,32 | membersihkan, merapikan, menghapus |
| 19_data_transfer | 1,50 | 0,35 | data berpindah, unggah/unduh |
| 21_keyboard_press | 0,25 | 0,37 | satu ketukan tombol |
| 22_mouse_click | 0,21 | 0,40 | klik mouse |
| 23_paper_slide | 0,56 | 0,29 | kertas/kartu/catatan masuk |
| 24_rewind | 2,66 | 0,30 | kilas balik; potong dengan `durasi` |
| 25_rm_click | 0,17 | 0,34 | klik pendek |
| 26_rm_whoosh | 0,84 | 0,24 | whoosh sedang, transisi antar bagian |
| 27_transition | 2,10 | 0,43 | pergantian bagian besar (iris wipe, ganti topik) |
| 28_glass_shatter | 0,80 | 0,55 | sesuatu pecah, gagal total, kejutan |
| 29_build_up | 1,68 | 0,31 | ketegangan naik menjelang poin penting |
| 30_flick | 1,93 | 0,10 | jentikan tegas, elemen penting muncul cepat (keras, jaga kecil) |
| 31_key_collect | 0,41 | 0,42 | poin, lencana, atau item didapat; naik level (gaya K, T) |
| 32_metal_impact | 11,50 | 0,19 | hantaman sinematik besar untuk pembuka atau pengungkapan; potong `durasi` 2-3 |
| 33_woosh_short | 0,90 | 0,42 | whoosh pendek, kartu atau teks masuk |
| 34_logo_reveal | 9,95 | 0,23 | logo atau judul besar muncul di pembuka/penutup; potong `durasi` 3-4 |
| 35_camera_flash_2 | 1,07 | 0,44 | variasi `01_camera_flash` |
| 36_ese | 5,15 | 0,27 | BELUM DIKETAHUI isinya (nama asli "ese"); jangan dipakai sebelum pengguna menyebut kegunaannya |
| 37_anime_swing | 1,00 | 0,17 | ayunan besar, gerak cepat ala komik (gaya N, K, L) |
| 38_muffled_boom | 2,02 | 0,17 | dentuman teredam, angka besar atau fakta mengejutkan muncul |
| 39_tense_hit | 3,15 | 0,27 | ketegangan, risiko, akibat pelanggaran (materi serius) |
| 40_soft_transition | 2,63 | 0,80 | transisi lembut antar bagian, variasi `07_fade_in` (file pelan, volume besar wajar) |
| 41_punch | 0,65 | 0,11 | hantaman cepat, stempel atau cap jatuh, tanda tegas (keras, jaga kecil) |
| 42_woosh_soft | 0,95 | 0,30 | whoosh lembut, kamera geser pelan |
| 43_shutter_click | 0,11 | 0,35 | klik rana kamera, tangkapan layar, bukti dicatat |
| 44_coin | 1,01 | 0,16 | koin atau poin diterima, bonus, hemat biaya (variasi `08_cash`) |
| 45_swoosh | 0,88 | 0,29 | swoosh, elemen keluar atau berganti |
| 46_wrong_place | 29,52 | 0,11 | suasana janggal dan tegang yang panjang; SELALU potong `durasi` maks 4, hanya di bawah contoh salah atau kejanggalan |

## Aturan memakai SFX
- Efek glitch DILARANG (tidak ada di pustaka; jangan pula memakai SFX glitch dari pengguna). Untuk gangguan atau error, pakai `28_glass_shatter` kecil atau tanpa efek.
- Satu efek per kejadian visual; elemen satu kelompok yang muncul dalam 1 detik berbagi satu efek; jangan menumpuk dua efek pada detik yang sama.
- Letakkan efek 0 sampai 0,05 detik sebelum kejadian visualnya (`at` dalam detik absolut video = awal scene + `t` momen animasi; hitung dari tabel waktu).
- Jangan menaruh efek saat kata penting sedang diucapkan bila efeknya panjang atau berfrekuensi tinggi (whoosh panjang, beep). Geser ke jeda antar kalimat.
- Transisi antar scene SELALU diberi efek (standar `aturan-umum.md` 2c): `fade`: `07_fade_in` atau `40_soft_transition`; `push`: `05_slide`, `45_swoosh`, atau `42_woosh_soft`; `iris`: `27_transition` (potong `durasi` 1,2) atau `26_rm_whoosh`; zoom-through: `09_whoosh_fast` atau `37_anime_swing`; flash kamera ("cekrek"): `01_camera_flash` atau `35_camera_flash_2`; potong langsung (`cut`) dengan animasi di dalam scene: efek sesuai animasinya. Mode B: punch-in host `09_whoosh_fast` atau `41_punch` (pelan). Pakai hanya file yang ada di `assets/sfx/`.
- Efek panjang (`10_loading`, `24_rewind`, `27_transition`, `07_fade_in`, `32_metal_impact`, `34_logo_reveal`, `36_ese`, `39_tense_hit`, `40_soft_transition`, `46_wrong_place`) dipotong dengan `durasi` agar tidak melewati scene.
- Format di `src/data/sfx.json`: `{"at": 12.4, "file": "12_pop.wav", "volume": 0.23, "durasi": 0.3}`; file ada di `public/sfx/`. Salin hanya file yang dipakai.
- Beri tahu di ringkasan: daftar efek yang dipakai beserta detiknya, supaya mudah disesuaikan.

## Lapisan suara (menyusun SFX sebagai bagian dari cerita)
- Kejadian visual penting punya bunyi yang sesuai bahannya: kertas atau kartu dengan `23_paper_slide`, layar dan aplikasi dengan `22_mouse_click` atau `03_whoosh_digital`, uang dengan `08_cash`, benar dengan `11_ting`. Dekorasi dan gerak diam tidak diberi bunyi. Batas satu efek per detik tetap berlaku: pilih kejadian yang paling penting.
- Hening sebelum pesan inti: kosongkan SFX 1 sampai 2 detik sebelum adegan khas atau bagian inti (dari langkah 1b). Efek pertama sesudah hening adalah efek terpenting di video (mis. `11_ting` saat jawaban terungkap). Pakai hening ATAU `29_build_up` sebelum momen yang sama, tidak keduanya.
- Suara sebagai jembatan transisi, minimal dua kali per video bila jumlah scene cukup: efek transisi dimulai 0,2 sampai 0,4 detik sebelum scene berganti (suara scene berikutnya datang lebih dulu), atau ekor efek dibiarkan melewati batas scene paling lama 0,5 detik. Ini pengecualian dari aturan "0 sampai 0,05 detik sebelum kejadian" dan "dipotong agar tidak melewati scene".
- Jangan memakai file yang sama lebih dari tiga kali berturut-turut; variasikan dengan efek sejenis (`12_pop` dan `25_rm_click`; `04_short_whoosh`, `26_rm_whoosh`, dan `33_woosh_short`; `08_cash` dan `44_coin`; `01_camera_flash`, `35_camera_flash_2`, dan `43_shutter_click`).
- Efek sinematik besar (`32_metal_impact`, `34_logo_reveal`, `38_muffled_boom`, `39_tense_hit`) paling banyak satu kali per video, di pembuka atau momen inti; jangan di bawah kalimat yang sedang diucapkan.
- Di ringkasan, tandai efek mana yang menjadi jembatan transisi dan di mana hening sebelum pesan inti.

## SFX dari pengguna
- Pengguna boleh menambah SFX sendiri (wav atau mp3). SFX pengguna dipakai lebih dulu bila cocok dengan kejadian visualnya; SFX bawaan mengisi sisanya.
- Ukur durasi dengan ffprobe dan kekerasan dengan `ffmpeg -af volumedetect`. Tentukan volume awal supaya setara dengan efek bawaan yang mirip (puncak -1 dB setara volume 0,2 sampai 0,4), lalu turunkan bila menutupi narasi.
- Salin ke `public/sfx/` dengan nama asli (huruf kecil, spasi diganti `_`). Jangan mengubah isi file.
- Sebutkan di ringkasan mana yang SFX pengguna dan mana yang bawaan.

## Aturan v2.0.0: SFX Natural & Kontekstual
- **SFX harus pas dengan apa yang ditampilkan di video.** Jangan memaksakan SFX di setiap elemen kecil atau teks biasa.
- Jika suatu kemunculan tidak membutuhkan bunyi atau justru mengganggu fokus narasi VO, biarkan hening/tanpa SFX.
