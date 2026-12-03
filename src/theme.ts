// Palet gaya yang dipilih. GANTI isi C sesuai palet gaya (nama kunci boleh ditambah).
export {WIDTH, HEIGHT, FPS} from './timing';
export {FONT_JUDUL, FONT_SUB} from './fonts';
export {ENABLE_LOGO, LOGO_FILE, ENABLE_VO, ENABLE_MUSIC, MUSIC_FILE, MUSIC_VOLUME} from './flags';

export const C = {
  bg: '#14306B',
  bg2: '#0B1E4A',
  ink: '#0B1E4A',
  ray: '#1D4690',
  accent: '#F28A2E',
  accentDark: '#B85E10',
  sun: '#FFB24D',
  cream: '#FFF1D6',
  green: '#3DBE7A',
  greenDark: '#1F8F55',
  gray: '#8A93A6',
  grayDark: '#4A5368',
  yellow: '#FFC900',
  red: '#E5484D',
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
