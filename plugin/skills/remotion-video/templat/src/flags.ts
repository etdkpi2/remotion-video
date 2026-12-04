// Saklar utama. Ubah di sini.

/** Logo wajib ada. Bawaan Logo_Indomaret.png di public/. Bila pengguna mengirim logo sendiri, ganti LOGO_FILE dengan nama filenya. */
export const ENABLE_LOGO: boolean = true;
export const LOGO_FILE = 'Logo_Indomaret.png';

/** true = suara public/vo.mp3 diputar. Waktu scene dan subtitle selalu dari SRT (src/data/video.json). */
export const ENABLE_VO: boolean = true;

/** Subtitle di video. false = video tanpa subtitle (pilihan pengguna di awal): penyelarasan Whisper dilewati dan waktu scene memakai perkiraan dari Claude (buat_srt.py). */
export const ENABLE_SUBTITLE: boolean = true;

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
