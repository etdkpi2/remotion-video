// Saklar utama. Ubah di sini.

/** Logo wajib ada. Bawaan Logo_IDM_Group.png di public/. Bila pengguna mengirim logo sendiri, ganti LOGO_FILE dengan nama filenya. */
/** Pengaman logo (2.4.0): bila pengguna meminta logo HANYA di akhir, ubah menjadi false DAN pasang <LogoPenutup> di scene.
 *  scripts/cek_semua.py menolak ENABLE_LOGO = false tanpa LogoPenutup. */
export const ENABLE_LOGO: boolean = true;
export const LOGO_FILE = 'Logo_IDM_Group.png';

/** true = suara public/vo.mp3 diputar. Waktu scene dan subtitle selalu dari SRT (src/data/video.json). */
export const ENABLE_VO: boolean = true;

/** Subtitle di video. false = video tanpa subtitle (pilihan pengguna di awal): penyelarasan Whisper dilewati dan waktu scene memakai perkiraan dari Claude (buat_srt.py). */
export const ENABLE_SUBTITLE: boolean = true;

/** Karakter (KarakterVektor / Karakter PNG). Opsional di v2.0.0: true bila memakai karakter, false untuk video infografis/konsep murni tanpa karakter. */
export const ENABLE_KARAKTER: boolean = true;

/**
 * Siapa yang bersuara di video (2.5.0-rc.2, ditanyakan di awal bersama "pakai karakter?"):
 * - 'narator'   : VO dibacakan narator di luar layar. Karakter berakting tanpa mulut bergerak (bawaan, aturan sejak 2.2.2).
 * - 'berbicara' : karakter di layar mengucapkan kalimatnya. Tiap kalimat narasi.txt diberi penanda [pria:Nama] / [wanita:Nama],
 *                 lalu KarakterVektor dengan pembicara="Nama" bergerak mulutnya hanya pada kalimat itu.
 * - 'campuran'  : narator ([narator]) untuk sebagian besar video, karakter berbicara di adegan dialog yang ditandai.
 * Dicatat di RINGKASAN_GAYA.md supaya terkunci untuk video seri. Diperiksa scripts/cek_semua.py.
 */
export const SUARA_KARAKTER: 'narator' | 'berbicara' | 'campuran' = 'narator';

/** Animasi transisi (sapuan transisi babak internal atau TransitionSeries). Opsional di v2.0.0: false = pergantian bersih tanpa sapuan transisi. */
export const ENABLE_TRANSISI: boolean = true;

/** Musik latar opsional: taruh public/musik.mp3 lalu ubah menjadi true. */
export const ENABLE_MUSIC: boolean = false;
export const MUSIC_FILE = 'musik.mp3';
export const MUSIC_VOLUME = 0.12;

/** Outro (public/outro.mp4): kode tetap ada dalam keadaan mati. Pengguna boleh menghapusnya sendiri. Bila nanti dipakai, isi OUTRO_SECONDS dari durasi file (ffprobe). */
export const ENABLE_OUTRO: boolean = false;
export const OUTRO_FILE = 'outro.mp4';
export const OUTRO_SECONDS = 5;

/** Efek suara dari src/data/sfx.json. Hanya true bila pengguna memilih memakai SFX. */
export const ENABLE_SFX: boolean = false;
/**
 * Frame per detik video (2.2.5). Bawaan 30: render di Codespaces sekitar 2x lebih cepat dan file lebih kecil.
 * Ubah ke 60 bila ingin gerak lebih halus (render lebih lama). Semua animasi dihitung dalam detik, jadi ritme tetap sama.
 */
export const FPS_VIDEO: 30 | 60 = 30;

/**
 * Panduan tata letak di Studio (2.4.0): garis area aman 5% (96 px kiri-kanan, 54 px atas-bawah pada 1080p),
 * pita jarak judul ke objek (80-100 px di bawah zona judul), dan zona subtitle. Hanya tampil di Studio, tidak ikut render.
 */
export const PANDUAN_LAYOUT: boolean = false;
