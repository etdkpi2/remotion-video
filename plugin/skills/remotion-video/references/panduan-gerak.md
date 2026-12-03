# PANDUAN GERAK KARAKTER

Karakter adalah satu gambar PNG utuh. Lengan, kepala, atau mulut tidak bisa bergerak sendiri. Kesan hidup dan "menunjukkan yang dijelaskan" dibuat dari gerak seluruh gambar yang LAMBAT dan kecil, ditambah penunjuk.

## Prinsip
- Lambat dan halus, tidak patah. Umpan balik pengguna: gerak cepat dan kecil terlihat aneh.
- Siklus gerak diam 4 detik atau lebih. Easing sinus (naik-turun halus), tidak ada lompatan.
- Simpangan kecil: geser naik-turun ≤ 6 px, putar ≤ 1,5° dengan titik putar di kaki, skala 1,00 sampai 1,03.
- Satu karakter, satu mode pada satu waktu. Pergantian mode diberi waktu peralihan 0,8 sampai 1,2 detik.

## Tiga mode per scene
| Mode | Gerak | Pakai saat |
|---|---|---|
| `diam` | hanya muncul dan hilang halus (memudar dan naik sedikit, tanpa membal) | scene serius, karakter kecil di tepi, atau saat banyak objek lain bergerak |
| `goyang` | goyang pelan: naik-turun dan putar kecil, siklus ≥ 4 detik | karakter sedang berbicara atau menyapa |
| `hadap` | menghadap objek yang sedang dijelaskan (lihat bawah) | narasi membahas benda, angka, kartu, atau foto tertentu |

## Menunjukkan yang dijelaskan (mode `hadap`)
Digabung sesuai kebutuhan, semuanya lambat:
1. **Balik arah**: bila objek di sisi yang berlawanan dengan arah hadap gambar, cerminkan (`flip`). Pembalikan terjadi saat karakter memudar sebentar atau saat transisi, bukan membalik tiba-tiba di tengah layar.
2. **Bergeser mendekat**: geser ke arah objek 30 sampai 60 px selama 0,8 sampai 1,2 detik.
3. **Condong**: putar 2 sampai 3° ke arah objek, titik putar di kaki.
4. **Membesar sedikit saat bicara**: skala 1,03 saat kalimat tentang objek itu diucapkan, kembali 1,00 setelahnya.
5. **Penunjuk**: panah, lingkaran sorot, atau garis putus dari tangan atau badan karakter ke objek. Penunjuk muncul 0 sampai 0,3 detik sebelum nama objek diucapkan dan hilang setelah kalimat selesai. Warna penunjuk dari aksen gaya.

`dari` pada Penunjuk adalah titik tangan SETELAH karakter bergeser dan condong (posisi akhir mode hadap), bukan posisi awal. Cek dengan gambar diam 1,5 detik setelah mode hadap dimulai.

Arah hadap bawaan gambar ada di `src/data/gambar.json` (`hadap`: `kiri` atau `kanan`). Komponen memakai data itu untuk menentukan perlu `flip` atau tidak.

## Pemakaian komponen (rincian prop di `templat/README.md`)
```tsx
<Karakter
  file="pria_kasir.png"
  x={480} y={930} tinggi={760}          // x = tengah kaki, y = ujung sepatu
  masuk={0.3} keluar={9.5}              // detik sejak kata pertama scene
  mode={[
    {at: 0,   mode: 'goyang'},
    {at: 3.2, mode: 'hadap', target: 'kartu-harga'},   // jatuh pada kata kuncinya di SRT
  ]}
  garis                                  // garis tepi putih untuk latar ramai
/>
<Penunjuk dari="karakter" ke="kartu-harga" jenis="panah" muncul={3.0} hilang={6.5} />
```

## Larangan
- Jangan meregangkan, memotong, atau mendistorsi gambar karakter.
- Jangan membuat gerak berbicara palsu (mulut, kedip) atau gerak cepat berulang.
- Jangan memutar lebih dari 3° atau menggeser lebih dari 60 px dalam satu gerakan.
- Ganti pose (bila pengguna memberi beberapa pose tokoh yang sama) dengan potong langsung, selang minimal 2 detik, tanpa transisi agar tidak ada bayangan ganda.
- Maksimal 3 karakter per scene; masuk bergantian (selisih 0,3 sampai 0,6 detik).

## Karakter vektor (`KarakterVektor`, bila pengguna tidak mengirim gambar karakter)
Karakter flat buatan kode dengan bagian tubuh terpisah, jadi BISA bergerak lebih dari PNG:
- **Lengan berganti pose** dengan peralihan halus 0,8 detik: `turun`, `menunjuk`, `melambai` (melambai pelan, siklus 1,6 detik, ±12°), `menjelaskan` (kedua tangan terbuka), `berpikir` (tangan ke dagu), `setuju` (tangan di depan dada).
- **Mata berkedip** sendiri tiap 4 detik dengan waktu acak tetap (`seed` beda per tokoh).
- **Mulut bergerak** saat narasi berbicara (otomatis dari waktu subtitle), tersenyum saat jeda. Kepala mengangguk sangat pelan saat bicara. Matikan dengan `bicara={false}` untuk tokoh yang bukan pembicara.
- **Mode badan** sama dengan Karakter PNG (`diam`, `goyang`, `hadap`), batas gerak sama.
- Rambut: `pendek` (bawaan), `panjang`, `kerudung`. Karakter netral secara bawaan: `kerudung` HANYA bila pengguna memintanya. Warna lewat `warna={{baju, celana, aksen, tali, kulit, rambut, sepatu}}`; tali kartu pengenal bawaan biru.

```tsx
const BOTOL = {x: 1250, y: 440};
<KarakterVektor
  x={520} y={920} tinggi={760} rambut="pendek" warna={{baju: C.blue, rambut: '#3A2A20'}}
  pose={[{at: -10, pose: 'turun'}, {at: 0.8, pose: 'menunjuk'}]}   // pose jatuh pada kata kuncinya
  mode={[{at: -1, mode: 'goyang'}, {at: 0.8, mode: 'hadap', target: BOTOL}]}
/>
// titik tangan untuk Penunjuk: hitung dari posisi SETELAH bergeser (x + 45) dan skala 1,03
<Penunjuk jenis="panah" dari={posisiTanganVektor(565, 920, 760 * 1.03, 'kanan')} ke={{x: 1110, y: 420}} muncul={1.2} hilang={5} />
```
Aturan: ganti pose lengan hanya saat makna kalimat berubah, selang minimal 2 detik. Pose `menunjuk` dan `menjelaskan` mengarah ke objek yang sedang dibahas.
