# GAYA H: KERTAS POTONG BERLAPIS (draf baru)

**Konsep.** Lapisan kertas berwarna yang dipotong (bukit, awan, gedung, bingkai) dengan bayangan jatuh antar lapisan sehingga terasa berkedalaman, seperti diorama kertas.
**Cocok untuk.** Cerita, nilai perusahaan, motivasi, pembuka dan penutup program, materi budaya kerja.

**Palet.** Langit #BFE3F2, lapisan biru #7FC4E2, hijau muda #A9D89B, hijau #6DB46A, krem #F6E7C8, oranye #F29E4C, merah bata #D9573B, cokelat #8C5A3C, putih kertas #FFFDF7, teks #2A2A35.

**Font.** Fredoka SemiBold/Bold (judul), Nunito Bold (isi).

**Elemen khas.** Bentuk SVG bertepi bergerigi halus atau melengkung, bayangan `drop-shadow(0 6px 0 rgba(0,0,0,.15))` per lapisan, papan judul kertas dengan tepi lipat, bunga dan daun kertas kecil.

**Gerak dan transisi.** Lapisan muncul dari bawah satu per satu (selisih 0,1 s), bergoyang sangat pelan seperti tergantung. Transisi: lapisan depan menutup layar lalu terbuka (cut + animasi), selingi fade dan push.
**Kamera.** Parallax kuat antar lapisan saat bergeser.

**Gambar pengguna.** Karakter berdiri di antara lapisan (lapisan depan sedikit menutup kaki boleh, asal wajah dan tangan terlihat), bayangan kertas di belakangnya. Kartu foto seperti foto ditempel di papan kertas. Objek PNG dengan bayangan jatuh kertas.
**Risiko.** Banyak lapisan berat untuk render; batasi 6 lapisan per scene.
