// Lapisan tekstur latar ringan buatan kode (tanpa gambar raster berat):
// grain, kertas, grid, halftone, garis. Selalu diletakkan di lapisan latar agar tidak menimpa teks/kartu/logo.
import React from 'react';
import {AbsoluteFill} from 'remotion';

export type JenisTekstur = 'grain' | 'kertas' | 'grid' | 'halftone' | 'garis';

export type TeksturLatarProps = {
  jenis?: JenisTekstur;
  warna?: string;
  opasitas?: number;
  ukuran?: number;
};

export const TeksturLatar: React.FC<TeksturLatarProps> = ({
  jenis = 'grid',
  warna = '#FFFFFF',
  opasitas = 0.08,
  ukuran = 48,
}) => {
  const id = `tekstur-${jenis}-${ukuran}`;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', overflow: 'hidden'}}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <defs>
          {jenis === 'grid' && (
            <pattern id={id} width={ukuran} height={ukuran} patternUnits="userSpaceOnUse">
              <path d={`M ${ukuran} 0 L 0 0 0 ${ukuran}`} fill="none" stroke={warna} strokeOpacity={opasitas} strokeWidth={1} />
            </pattern>
          )}
          {jenis === 'halftone' && (
            <pattern id={id} width={ukuran} height={ukuran} patternUnits="userSpaceOnUse">
              <circle cx={ukuran / 2} cy={ukuran / 2} r={Math.max(1.5, ukuran * 0.08)} fill={warna} fillOpacity={opasitas} />
            </pattern>
          )}
          {jenis === 'garis' && (
            <pattern id={id} width={ukuran} height={ukuran} patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
              <line x1={0} y1={0} x2={0} y2={ukuran} stroke={warna} strokeOpacity={opasitas} strokeWidth={2} />
            </pattern>
          )}
          {jenis === 'kertas' && (
            <pattern id={id} width={80} height={80} patternUnits="userSpaceOnUse">
              <circle cx={14} cy={22} r={1.1} fill={warna} fillOpacity={opasitas} />
              <circle cx={58} cy={12} r={0.9} fill={warna} fillOpacity={opasitas * 0.8} />
              <circle cx={36} cy={64} r={1.2} fill={warna} fillOpacity={opasitas * 0.9} />
              <path d="M 0 40 L 80 40" stroke={warna} strokeOpacity={opasitas * 0.45} strokeWidth={1} />
            </pattern>
          )}
          {jenis === 'grain' && (
            <filter id={id}>
              <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="2" stitchTiles="stitch" />
            </filter>
          )}
        </defs>
        {jenis === 'grain' ? (
          <rect width={1920} height={1080} filter={`url(#${id})`} opacity={opasitas} />
        ) : (
          <rect width={1920} height={1080} fill={`url(#${id})`} />
        )}
      </svg>
    </AbsoluteFill>
  );
};
