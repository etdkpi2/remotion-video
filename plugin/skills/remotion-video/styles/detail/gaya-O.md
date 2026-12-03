# GAYA O: PAPAN KAPUR (draf baru)

**Konsep.** Papan tulis hijau tua di kelas: tulisan dan gambar kapur muncul seperti sedang digambar, dengan bingkai kayu. Terasa seperti pelatih yang menjelaskan langsung.
**Cocok untuk.** Rumus, perhitungan, langkah prosedur, penjelasan konsep, materi pelatihan dasar.

**Palet.** Papan #1F3B2D → #2A4D3A dengan bekas hapusan samar, kapur putih #F2F2EA, kapur kuning #F5D76E, kapur merah muda #F29CA3, kapur biru #8FD3F4, bingkai kayu #7A4E2D (gelap #5A3820).

**Font.** Caveat Bold atau Patrick Hand (judul tulisan tangan), Nunito Bold (isi dan angka panjang).

**Elemen khas.** Garis kapur bertekstur (stroke dengan `filter` turbulensi halus, hanya di lapisan gambar), animasi tulis lewat `strokeDashoffset`, coretan lingkaran dan garis bawah, bingkai kayu di tepi, penghapus dan kapur di ambang bawah (di bawah jalur subtitle).

**Gerak dan transisi.** Garis "tergambar" mengikuti kata yang diucapkan, teks muncul per kata. Transisi: dihapus penghapus (sapuan kiri ke kanan), geser ke papan sebelah, fade.
**Kamera.** Diam; sesekali zoom pelan ke bagian papan.

**Gambar pengguna.** Karakter berdiri di depan papan (di luar bingkai, sisi kiri atau kanan) dengan `garis` putih. Kartu foto ditempel dengan selotip kapur di papan. Objek PNG dilingkari kapur.
**Risiko.** Tekstur kapur jangan dipakai pada teks utama (sulit dibaca); teks utama tetap rapi. Animasi tulis harus selesai sebelum kalimat berikutnya.
