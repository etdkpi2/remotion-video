// Palet gaya "Dokumenter Gelap" (v2.2.4): hitam arang, kertas krem, aksen kuning dan merah.
export {WIDTH, HEIGHT, FPS} from './timing';
export {
  FONT_JUDUL,
  FONT_DISPLAY,
  FONT_POSTER,
  FONT_ISI,
  FONT_MONO,
  FONT_SERIF,
  FONT_TULISAN,
  FONT_KETIK,
  FONT_SUB,
} from './fonts';
export {
  ENABLE_LOGO,
  LOGO_FILE,
  ENABLE_VO,
  ENABLE_KARAKTER,
  ENABLE_TRANSISI,
  ENABLE_MUSIC,
  MUSIC_FILE,
  MUSIC_VOLUME,
} from './flags';

export const C = {
  bg: '#0E0E0E',
  bg2: '#1A1A1A',
  ink: '#0E0E0E',
  /** dipakai iris wipe */
  accent: '#E2313B',
  /** kertas krem */
  cream: '#EDEAE3',
  /** kuning: hal yang benar, data, sorotan */
  yellow: '#FFD400',
  white: '#FFFFFF',
  /** merah: masalah, peringatan, kata kunci */
  red: '#E2313B',
  abu: '#2A2A2A',
} as const;

/** Mengurangi kecerahan warna hex (0..1). */
export const shade = (hex: string, k = 0.8): string => {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * k);
  const g = Math.round(((n >> 8) & 255) * k);
  const b = Math.round((n & 255) * k);
  return `rgb(${r},${g},${b})`;
};
