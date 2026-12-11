// Saklar utama. Ubah di sini.

/** Logo wajib ada. Bawaan Logo_IDM_Group.png di public/. Bila pengguna mengirim logo sendiri, ganti LOGO_FILE dengan nama filenya. */
export const ENABLE_LOGO: boolean = true;
export const LOGO_FILE = 'Logo_IDM_Group.png';

/** true = suara public/vo.mp3 diputar. Waktu scene dan subtitle selalu dari SRT (src/data/video.json). */
export const ENABLE_VO: boolean = true;

/** Subtitle di video. false = video tanpa subtitle. */
export const ENABLE_SUBTITLE: boolean = true;

/** Opsi karakter vektor (true = tampilkan karakter di adegan; false = murni motion grafis center-stage tanpa karakter). */
export const ENABLE_KARAKTER: boolean = true;

/** Opsi animasi transisi antar-babak (true = kilatan light-sweep halus antar-babak; false = bergantian murni tanpa efek transisi). */
export const ENABLE_TRANSISI: boolean = true;

/** Musik latar opsional: taruh public/musik.mp3 lalu ubah menjadi true. */
export const ENABLE_MUSIC: boolean = false;
export const MUSIC_FILE = 'musik.mp3';
export const MUSIC_VOLUME = 0.12;

/** Outro (public/outro.mp4): kode tetap ada dalam keadaan mati. */
export const ENABLE_OUTRO: boolean = false;
export const OUTRO_FILE = 'outro.mp4';
export const OUTRO_SECONDS = 5;

/** Efek suara dari src/data/sfx.json. Hanya true bila pengguna memilih memakai SFX. */
export const ENABLE_SFX: boolean = true;
