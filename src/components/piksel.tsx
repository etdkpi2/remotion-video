// Alat bantu gaya piksel: menggambar peta piksel (huruf = warna) sebagai SVG tajam, dan gerak bertangga.
import React from 'react';
import {C} from '../theme';

/** Warna tiap huruf di peta piksel. */
export const PALET: Record<string, string> = {
  k: C.ink,
  w: C.cream,
  y: C.accent,
  o: C.senja,
  r: C.red,
  t: C.teal,
  T: '#167A85',
  g: C.rumput,
  G: C.rumputGelap,
  b: C.tanah,
  B: C.tanahGelap,
  p: C.ungu,
  P: '#6A3FB0',
  s: '#C9C2D9',
  S: '#8A80A8',
  l: '#BFE0EA',
  h: '#F2B98C',
  H: '#C98E6A',
};

/** Membulatkan ke kelipatan langkah (gerak bertangga, terasa piksel). */
export const tangga = (v: number, langkah = 6): number => Math.round(v / langkah) * langkah;

/** Gambar peta piksel. `sel` = ukuran satu piksel (px). Baris yang sama warnanya digabung agar ringan. */
export const PetaPiksel: React.FC<{peta: string[]; sel: number; ganti?: Record<string, string>; style?: React.CSSProperties}> = ({peta, sel, ganti, style}) => {
  const w = peta[0].length;
  const h = peta.length;
  const rects: React.ReactNode[] = [];
  peta.forEach((baris, y) => {
    let x = 0;
    while (x < w) {
      const ch = baris[x];
      let x2 = x + 1;
      while (x2 < w && baris[x2] === ch) x2++;
      if (ch !== '.') {
        const warna = (ganti && ganti[ch]) || PALET[ch] || ch;
        rects.push(<rect key={`${y}-${x}`} x={x} y={y} width={x2 - x} height={1} fill={warna} />);
      }
      x = x2;
    }
  });
  return (
    <svg width={w * sel} height={h * sel} viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" style={{display: 'block', overflow: 'visible', ...style}}>
      {rects}
    </svg>
  );
};

/** Kumpulan sel [x, y, warna] digambar sebagai SVG tajam (untuk bentuk buatan kode: pohon, akar, roda). */
export const SelPiksel: React.FC<{sel: [number, number, string][]; ukuran: number; lebar: number; tinggi: number; style?: React.CSSProperties}> = ({sel, ukuran, lebar, tinggi, style}) => (
  <svg width={lebar * ukuran} height={tinggi * ukuran} viewBox={`0 0 ${lebar} ${tinggi}`} shapeRendering="crispEdges" style={{display: 'block', overflow: 'visible', ...style}}>
    {sel.map(([x, y, c], i) => (
      <rect key={i} x={x} y={y} width={1.02} height={1.02} fill={c} />
    ))}
  </svg>
);
