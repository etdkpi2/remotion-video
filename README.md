# remotion-video

Plugin Claude untuk membuat proyek video motion grafis pembelajaran dengan Remotion.
Claude membuat proyeknya (zip). Anda yang memasang, memeriksa, dan merender sendiri di GitHub Codespaces.
Khusus pengguna Claude. Versi untuk Gemini dan GPT menyusul secara terpisah.

## Pasang (sekali saja)

Di aplikasi Claude: Personal plugins > Add marketplace > Add from a repository > isi `etdkpi2/remotion-video`, lalu pasang plugin `remotion-video`.

Di Claude Code (terminal):

    /plugin marketplace add etdkpi2/remotion-video
    /plugin install remotion-video@remotion-video

Repo privat: akun GitHub yang dipakai harus punya akses ke repo ini.
Plugin lama `video-remotion-pld` boleh tetap terpasang; keduanya terpisah. Supaya Claude tidak bingung memilih, sebut "remotion-video" di permintaan, atau lepas plugin lama.

## Pakai

1. Buka chat baru. Lampirkan:
   - script (teks), voice over (mp3), subtitle (srt): wajib
   - gambar karakter atau zip berisi karakter (PNG transparan paling baik; JPG boleh; satu karakter pun cukup). Tanpa gambar karakter, Claude bisa membuat karakter vektor sederhana (lengan bergerak, berkedip, mulut bicara).
   - gambar pendukung, SFX sendiri, logo sendiri: opsional
2. Tulis: "Buatkan video motion grafis dari bahan ini."
3. Claude merangkum scene dan mencocokkan gambar dengan script, lalu menawarkan 3 opsi gaya, masing-masing dengan satu gambar contoh. Jawab misalnya: "Opsi 2, SFX ya".
4. Claude membuat proyek, memeriksa beberapa gambar diam, lalu mengirim zip beserta semua langkah pemasangan.
5. Unggah zip ke Codespace, lalu tempel satu baris perintah dari Claude (hapus video lama, unzip, `npm install`, cek `public`, buka Studio). Periksa video, lalu render dan push, masing-masing satu baris.

## Isi

- `plugin/skills/remotion-video/SKILL.md`: alur kerja
- `.../references/`: aturan umum, panduan aset gambar, panduan gerak karakter, panduan pendampingan, peta SFX
- `.../styles/`: daftar singkat 10 gaya dan detail tiap gaya
- `.../templat/`: kerangka proyek Remotion (Karakter, KarakterVektor, Objek, KartuFoto, Penunjuk, subtitle, logo)
- `.../scripts/`: pembuat gambar kontak dan data gambar
- `.../assets/`: logo Indomaret (PNG 1568x549) dan 29 SFX (WAV, ±5,5 MB)

## Aturan tetap

Claude tidak merender video dan tidak push ke GitHub. Gambar diam untuk pemeriksaan boleh.
Logo Indomaret selalu ada (boleh diganti logo sendiri). SFX hanya bila dijawab ya.
Gerak karakter lambat dan halus. Kode outro ada tetapi mati (`ENABLE_OUTRO = false`).

## Lisensi Remotion

Remotion gratis untuk individu dan organisasi sampai 3 orang. Perusahaan 4 orang ke atas perlu Company License.
Tanyakan ke atasan atau bagian legal. Sumber: https://www.remotion.dev/docs/license/pricing
