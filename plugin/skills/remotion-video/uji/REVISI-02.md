# Uji regresi Revisi 02

Gunakan salinan templat yang sudah disiapkan seperti workflow CI. Ubah satu variabel per kasus lalu pulihkan sebelum uji berikutnya.

| Kasus | Hasil yang diminta |
|---|---|
| Salin ContohDunia.tsx ke src/scenes/Scene1.tsx | TypeScript lolos. Jam dinilai manual. Status akhir PERLU TINJAUAN |
| Ganti tenang pada LatarHidup menjadi tenang={[]} | Ditolak meskipun properti ada |
| ENABLE_KARAKTER = false pada contoh DH tanpa alasan | Ditolak |
| Karakter mati dan setiap Area diberi tanpaKarakter="alasan yang sesuai" | Alasan literal diterima. Evaluasi isi alasan secara manual |
| Dua permintaan jatuh di sampel jeda yang sama | Ditolak sebelum audio dan peta ditulis |
| Satu sisipan positif di titik hening valid | Audio bertambah sesuai durasi, cue setelahnya bergeser |
| Tiga naskah berbeda | Periksa alasan pemilihan pendekatan, arah perhatian, konsistensi aset, hasil uji tanpa suara, dan kepatuhan pada persetujuan |

Batas pemeriksa statis: daftar jeda dinamis, nilai prop dari fungsi dan komponen tersembunyi oleh opacity memerlukan peninjauan. Pemeriksaan manual tidak menyebabkan exit code gagal. Catat hasilnya sebelum rilis.
