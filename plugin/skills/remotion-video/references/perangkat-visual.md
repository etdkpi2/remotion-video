# Perangkat visual untuk momen kunci (2.5.0-rc.2)

Dipakai di langkah 1b dan 2b. Tujuannya mencegah ide pertama yang paling mudah (karakter di kiri, teks di kanan) menjadi satu-satunya ide.

## Cara memakai: dua ide untuk tiap momen kunci

1. Pilih 1-2 momen kunci dari naskah: tempat pesan inti paling kuat, atau titik balik (masalah terlihat, keputusan diambil, hasil muncul).
2. Tulis DUA ide dari jenis yang berbeda di tabel bawah. Untuk tiap ide, isi tiga baris: pemicu, aksi karakter atau perubahan benda, akibat yang terlihat.
3. Pilih satu dengan alasan dari naskah (bukan karena lebih mudah dibuat). Ide yang tidak dipilih ditulis singkat di storyboard supaya pengguna bisa memilihnya.
4. Cari benda penghubung dari ISI materi (dokumen, kartu, layar, barang di toko, angka). Jangan memaksakan metafora yang sama untuk topik lain.

## Daftar perangkat

| Perangkat | Kapan dipakai | Cara di plugin | Risiko |
|---|---|---|---|
| Match cut objek | Satu benda berlanjut ke adegan berikutnya dengan makna baru | `<Jembatan dari ke>`: benda membesar menjadi bingkai berikutnya | Bentuk awal dan akhir terlalu beda sehingga mata kehilangan pegangan |
| Benda berubah wujud | Konsep berubah status (rencana → tindakan, data → keputusan) | `BentukBerubah`, atau `Jembatan` dengan `isiAkhir` | Perubahan terlalu cepat untuk dibaca |
| Sebelum / sesudah | Membandingkan cara lama dan cara baru | `Bandingkan`, atau dua `Area` berdampingan dengan kamera `henti` bolak-balik | Dua sisi terlalu padat teks |
| Sisipan close-up tangan | Tindakan kecil yang penting (mencentang, menandatangani, memilih) | `fokus` ke benda (`titikDunia`) + `aksi` karakter, `kembali: false` | Zoom saat teks masih harus dibaca |
| Ikuti benda | Proses berpindah tangan atau tempat | Benda bergerak pada lintasan, kamera `ikut` dengan titik yang sama (`posisiLintasan`) | Lintasan berbelok tajam, terasa pusing |
| Sudut pandang layar | Penonton melihat apa yang dilihat karakter (layar, dokumen) | `Babak asal` di monitor, isi layar memenuhi bingkai, lalu `zoomOut` kembali ke karakter | Lupa kembali ke karakter sehingga konteks hilang |
| Reaksi dulu, sebab kemudian | Membangun rasa penasaran | Tampilkan `ekspresi` dan `postur` (mis. `mundur`) sebelum benda pemicu terlihat | Jeda terlalu lama tanpa informasi |
| Hening visual | Memberi waktu merenung sebelum poin inti | Latar `tenang`, `Redup`, kamera diam 1-2 detik, satu benda bergerak (jam) | Terasa macet bila lebih dari 2 detik |
| Pengulangan dengan makna baru | Penutup yang mengikat pembuka | Benda pembuka kembali di akhir dalam keadaan berubah (terisi, selesai, dipakai orang lain) | Penonton tidak ingat benda pembuka; tanam dengan jelas di awal |
| Kontras skala | Satu bagian kecil berpengaruh besar | Benda kecil di tangan → `Jembatan` menjadi bidang besar | Teks di benda kecil tidak terbaca |
| Hitung mundur / urutan | Prosedur dengan langkah | `Ceklis`, `Linimasa`, karakter `mencentang` tiap langkah | Menjadi daftar teks tanpa aksi |
| Tanya-jawab dua tokoh | Keraguan peserta dijawab | `SUARA_KARAKTER` `campuran`/`berbicara`, `tatap` ke lawan bicara, kamera `henti` bergantian | Mulut bergerak di kalimat narator; cek `pembicara` |

## Uji tanpa suara

Sebelum menyerahkan storyboard dan setelah kode jadi, lihat 4-6 gambar diam berurutan dari tiap momen kunci tanpa membaca subtitle. Jawab tiga pertanyaan:

1. Apa masalah atau situasi tokohnya?
2. Benda atau pilihan apa yang ia hadapi?
3. Apa yang berubah setelahnya?

Bila salah satu tidak terjawab dari gambar saja, perjelas aksi karakter (`tatap`, `aksi`, `postur`) atau perubahan benda. Jangan menambah efek atau teks untuk menutupinya.
