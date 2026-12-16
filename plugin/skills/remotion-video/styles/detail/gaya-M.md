# GAYA M: CAIRAN GRADIEN (draf baru)

**Konsep.** Bentuk cair bergradasi yang bergerak pelan seperti lava lamp, dengan kartu kaca buram (glassmorphism) di atasnya. Modern, lembut, dan premium.
**Cocok untuk.** Pengenalan program, visi dan nilai, materi layanan pelanggan, pembuka atau penutup yang elegan.

**Palet.** Latar gelap #140A2E, ungu #6C3BF5, magenta #E03C8A, sian #22C7E8, jingga lembut #FF9A5A, kartu kaca putih 14% + garis putih 30%, teks putih #FFFFFF, teks redup #CFC7F2.

**Font.** Sora ExtraBold (judul), Inter SemiBold (isi).

**Elemen khas.** 3-5 gumpalan (blob) SVG dengan path yang berubah pelan (interpolasi titik, siklus 8-12 detik) dan `filter: blur(40px)`, butir halus (noise) di lapisan latar, kartu kaca dengan `backdrop-filter: blur(18px)`, garis kontur tipis melengkung.

**Gerak dan transisi.** Semua lambat dan cair; kartu naik sambil memudar. Transisi: fade silang panjang, iris lembut berwarna gradien, gumpalan membesar menutup layar lalu membuka scene berikut.
**Kamera.** Hampir diam; latar yang bergerak.

**Gambar pengguna.** Karakter dengan cahaya lembut warna gumpalan di belakangnya dan `garis` putih tipis. Kartu foto di dalam kartu kaca. Objek PNG melayang dengan bayangan berwarna.
**Risiko.** `backdrop-filter` dan blur besar memperberat render; batasi 3 kartu kaca per scene. Kontras teks di atas magenta terang: tetap di atas kartu kaca gelap.
