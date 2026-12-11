// Tipografi grafis buatan kode (efek gradien, bayangan 3D poster, outline, neon) yang tetap bisa diedit di Studio.
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {back, ramp} from '../anim';
import {C, FONT_JUDUL, FONT_SERIF} from '../theme';
import {KotakEdit, angka, tulisan, warnaBidang} from './KotakEdit';

export type GayaTeksGrafis = 'gradien' | 'bayangan3d' | 'outline' | 'neon';

export type TeksGrafisProps = {
  teks: string;
  /** Baris aksen opsional (mis. dengan font serif miring atau tulisan tangan). */
  subteks?: string;
  gaya?: GayaTeksGrafis;
  rata?: 'left' | 'center' | 'right';
  font?: string;
  fontSub?: string;
  x: number;
  y: number;
  lebar?: number;
  ukuran?: number;
  warna?: string;
  warnaAksen?: string;
  masuk?: number;
  keluar?: number | null;
  style?: React.CSSProperties;
};

const TeksGrafisGambar: React.FC<TeksGrafisProps> = ({
  teks,
  subteks,
  gaya = 'bayangan3d',
  rata = 'left',
  font = FONT_JUDUL,
  fontSub = FONT_SERIF,
  x,
  y,
  lebar = 1100,
  ukuran = 68,
  warna = C.white,
  warnaAksen = C.accent,
  masuk = 0,
  keluar,
}) => {
  const {t} = useT();
  const inK = back(t, masuk, masuk + 0.55, 1.35);
  const outK = keluar != null ? ramp(t, keluar, keluar + 0.4) : 0;
  const op = Math.min(1, Math.max(0, ramp(t, masuk, masuk + 0.25) * (1 - outK)));
  if (op <= 0.001) return null;

  const dy = (1 - inK) * 26 + outK * 18;
  const sc = 0.92 + 0.08 * inK;

  const styleUtama: React.CSSProperties =
    gaya === 'gradien'
      ? {
          backgroundImage: `linear-gradient(125deg, ${warna} 15%, ${warnaAksen} 85%)`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          filter: 'drop-shadow(0 8px 18px rgba(0,0,0,0.45))',
        }
      : gaya === 'bayangan3d'
        ? {
            color: warna,
            textShadow: `3px 3px 0 ${warnaAksen}, 6px 6px 0 ${C.ink}, 0 14px 24px rgba(0,0,0,0.45)`,
          }
        : gaya === 'outline'
          ? {
              color: 'transparent',
              WebkitTextStroke: `2.5px ${warna}`,
              textShadow: `0 0 24px ${warnaAksen}44`,
            }
          : {
              color: warna,
              textShadow: `0 0 12px ${warnaAksen}, 0 0 28px ${warnaAksen}88`,
            };

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: lebar,
        textAlign: rata,
        opacity: op,
        transform: `translateY(${dy}px) scale(${sc})`,
        transformOrigin: rata === 'center' ? 'center center' : rata === 'right' ? 'right center' : 'left center',
      }}
    >
      <div
        style={{
          fontFamily: font,
          fontSize: ukuran,
          fontWeight: 900,
          lineHeight: 1.08,
          letterSpacing: 1,
          ...styleUtama,
        }}
      >
        {teks}
      </div>
      {subteks && (
        <div
          style={{
            marginTop: 6,
            fontFamily: fontSub,
            fontSize: Math.round(ukuran * 0.78),
            fontWeight: 700,
            lineHeight: 1.1,
            color: warnaAksen,
            textShadow: '0 4px 16px rgba(0,0,0,0.45)',
          }}
        >
          {subteks}
        </div>
      )}
    </div>
  );
};

const TeksGrafisInner = forwardRef<HTMLDivElement, TeksGrafisProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => {
  const w = p.lebar ?? 1100;
  const h = (p.ukuran ?? 68) * (p.subteks ? 2.2 : 1.3);
  return (
    <KotakEdit ref={ref} kotak={{left: p.x, top: p.y, width: w, height: h}} style={style}>
      <TeksGrafisGambar {...p} />
    </KotakEdit>
  );
});
TeksGrafisInner.displayName = 'TeksGrafis';

export const TeksGrafis = Interactive.create({
  Component: TeksGrafisInner,
  componentName: 'TeksGrafis',
  schema: {
    teks: tulisan('Judul Grafis', 'Teks utama'),
    subteks: tulisan('', 'Subteks (baris kedua)'),
    x: angka(140, 'Posisi x'),
    y: angka(180, 'Posisi y'),
    lebar: angka(1100, 'Lebar (px)', 10, 200, 1800),
    ukuran: angka(68, 'Ukuran huruf', 1, 24, 180),
    warna: warnaBidang(C.white, 'Warna teks utama'),
    warnaAksen: warnaBidang(C.accent, 'Warna aksen'),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar', 0.05),
  },
});
