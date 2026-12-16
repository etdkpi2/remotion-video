// Saklar utama. Ubah di sini.

/** Logo wajib ada. Bawaan Logo_IDM_Group.png di public/. Bila pengguna mengirim logo sendiri, ganti LOGO_FILE dengan nama filenya. */
export const ENABLE_LOGO: boolean = true;
export const LOGO_FILE = 'Logo_IDM_Group.png';

/** true = suara public/vo.mp3 diputar. Waktu scene dan subtitle selalu dari SRT (src/data/video.json). */
export const ENABLE_VO: boolean = true;

/** Subtitle di video. false = video tanpa subtitle (pilihan pengguna di awal): penyelarasan Whisper dilewati dan waktu scene memakai perkiraan dari Claude (buat_srt.py). */
export const ENABLE_SUBTITLE: boolean = true;

/** Karakter (KarakterVektor / Karakter PNG). Opsional di v2.0.0: true bila memakai karakter, false untuk video infografis/konsep murni tanpa karakter. */
export const ENABLE_KARAKTER: boolean = true;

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
