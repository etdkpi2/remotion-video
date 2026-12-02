// Palet gaya H: Kertas Potong Berlapis.
export {WIDTH, HEIGHT, FPS} from './timing';
export {FONT_JUDUL, FONT_ISI, FONT_SUB} from './fonts';
export {ENABLE_LOGO, LOGO_FILE, ENABLE_VO, ENABLE_MUSIC, MUSIC_FILE, MUSIC_VOLUME} from './flags';

export const C = {
  bg: '#BFE3F2', // langit
  bg2: '#7FC4E2', // lapisan biru
  hijauMuda: '#A9D89B',
  hijau: '#6DB46A',
  krem: '#F6E7C8',
  accent: '#F29E4C', // oranye (dipakai iris wipe)
  bata: '#D9573B',
  coklat: '#8C5A3C',
  white: '#FFFDF7', // putih kertas
  ink: '#2A2A35',
  biru: '#3F6FB5', // aksen biru tua (seragam satpam, garis)
  abu: '#9AA3AE',
  abuMuda: '#D3D8DE',
  abuTua: '#5E6672',
  kuning: '#F6C94C',
} as const;

/** Mengurangi kecerahan warna hex (0..1). */
export const shade = (hex: string, k = 0.8): string => {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * k);
  const g = Math.round(((n >> 8) & 255) * k);
  const b = Math.round((n & 255) * k);
  return `rgb(${r},${g},${b})`;
};

/** Bayangan jatuh kertas per lapisan. */
export const BAYANG = 'drop-shadow(0 6px 0 rgba(0,0,0,0.15))';
