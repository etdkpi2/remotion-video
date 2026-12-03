// Palet gaya terpilih: DUNIA PIXEL ART (gaya K), senja ungu-jingga.
export {WIDTH, HEIGHT, FPS} from './timing';
export {FONT_JUDUL, FONT_SUB, FONT_PIKSEL} from './fonts';
export {ENABLE_LOGO, LOGO_FILE, ENABLE_VO, ENABLE_MUSIC, MUSIC_FILE, MUSIC_VOLUME} from './flags';

export const C = {
  bg: '#2B1B4F', // langit atas
  bg2: '#6B2F6E', // langit tengah
  senja: '#E8743B', // langit bawah, aksen jingga
  matahari: '#FFD15C',
  gunungJauh: '#3E2C6B',
  gunungDekat: '#1F4E5F',
  rumput: '#4CAF50',
  rumputGelap: '#2E7D32',
  tanah: '#8D5A3B',
  tanahGelap: '#6E432B',
  ink: '#1A1030', // teks gelap, garis tepi piksel
  cream: '#FFF6E0', // putih piksel
  accent: '#FFC20E', // koin: aksen utama, iris wipe, penunjuk
  teal: '#22A6B3',
  ungu: '#8C5BD6',
  red: '#D83A3A', // hanya untuk masalah atau peringatan
  white: '#FFFFFF',
} as const;

/** Mengurangi kecerahan warna hex (0..1). */
export const shade = (hex: string, k = 0.8): string => {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * k);
  const g = Math.round(((n >> 8) & 255) * k);
  const b = Math.round((n & 255) * k);
  return `rgb(${r},${g},${b})`;
};
