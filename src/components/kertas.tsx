// Komponen dasar gaya Kertas Potong Berlapis: latar diorama, elemen muncul, papan, chip, balon kata.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT} from '../sceneTime';
import {pop, ramp} from '../anim';
import {BAYANG, C, FONT_ISI, FONT_JUDUL} from '../theme';

const TAU = Math.PI * 2;

/** Gerak diam lambat (siklus >= 5 detik). */
export const ayun = (t: number, periode: number, fase = 0): number => Math.sin((TAU * (t + fase)) / periode);

/** Kurva "sorot": naik 0..1 di sekitar [a, b]. */
export const bump = (t: number, a: number, b: number): number => ramp(t, a, a + 0.3) * (1 - ramp(t, b, b + 0.3));

export type Dari = 'bawah' | 'pop' | 'kiri' | 'kanan' | 'atas';

export type MunculProps = {
  x: number;
  y: number;
  masuk: number;
  keluar?: number;
  dari?: Dari;
  /** simpangan rotasi diam (derajat) */
  goyang?: number;
  fase?: number;
  miring?: number;
  skala?: number;
  sorot?: [number, number];
  z?: number;
  bayang?: boolean;
  children: React.ReactNode;
};

/** Pembungkus: tengah elemen di (x, y). Masuk dari bawah (lapisan kertas), diam bergoyang pelan, keluar tenggelam. */
export const Muncul: React.FC<MunculProps> = ({
  x,
  y,
  masuk,
  keluar,
  dari = 'bawah',
  goyang = 0.7,
  fase = 0,
  miring = 0,
  skala = 1,
  sorot,
  z,
  bayang = true,
  children,
}) => {
  const {t} = useT();
  if (t < masuk - 0.02) return null;
  const k = pop(t, masuk, 13);
  const o = ramp(t, masuk, masuk + 0.22);
  const e = keluar !== undefined ? ramp(t, keluar, keluar + 0.45) : 0;
  if (e >= 1) return null;
  let dx = 0;
  let dy = 0;
  let s = 1;
  if (dari === 'bawah') dy = (1 - k) * 170;
  if (dari === 'atas') dy = -(1 - k) * 170;
  if (dari === 'kiri') dx = -(1 - k) * 320;
  if (dari === 'kanan') dx = (1 - k) * 320;
  if (dari === 'pop') s = 0.45 + 0.55 * k;
  dy += e * 140;
  const idleR = goyang * ayun(t, 5.5, fase);
  const idleY = 4 * ayun(t, 6.5, fase + 1.3);
  const sor = sorot ? 1 + 0.08 * bump(t, sorot[0], sorot[1]) : 1;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        zIndex: z,
        opacity: o * (1 - e),
        transform: `translate(-50%, -50%) translate(${dx}px, ${dy + idleY}px) scale(${s * skala * sor}) rotate(${miring + idleR}deg)`,
        transformOrigin: '50% 60%',
        filter: bayang ? BAYANG : undefined,
      }}
    >
      {children}
    </div>
  );
};

/** Papan judul kertas dengan tepi terlipat di kanan atas. */
export const Papan: React.FC<{
  children: React.ReactNode;
  warna?: string;
  teks?: string;
  size?: number;
  w?: number;
  pad?: string;
  lipat?: boolean;
  align?: 'left' | 'center';
  font?: 'judul' | 'isi';
}> = ({children, warna = C.white, teks = C.ink, size = 64, w, pad = '26px 48px', lipat = true, align = 'center', font = 'judul'}) => (
  <div
    style={{
      position: 'relative',
      background: warna,
      color: teks,
      borderRadius: 18,
      padding: pad,
      width: w,
      fontFamily: font === 'judul' ? FONT_JUDUL : FONT_ISI,
      fontWeight: font === 'judul' ? 700 : 800,
      fontSize: size,
      lineHeight: 1.15,
      textAlign: align,
      whiteSpace: w ? 'normal' : 'nowrap',
    }}
  >
    {children}
    {lipat && (
      <svg width={46} height={46} style={{position: 'absolute', right: 0, top: 0}}>
        <path d="M0 0 H46 V46 Z" fill={C.krem} />
        <path d="M0 0 L46 46" stroke="rgba(0,0,0,0.12)" strokeWidth={2} />
      </svg>
    )}
  </div>
);

/** Label pil kecil. */
export const Chip: React.FC<{children: React.ReactNode; warna?: string; teks?: string; size?: number; ikon?: React.ReactNode}> = ({
  children,
  warna = C.white,
  teks = C.ink,
  size = 38,
  ikon,
}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      background: warna,
      color: teks,
      borderRadius: 999,
      padding: '14px 34px',
      fontFamily: FONT_ISI,
      fontWeight: 800,
      fontSize: size,
      whiteSpace: 'nowrap',
    }}
  >
    {ikon}
    {children}
  </div>
);

/** Balon kata kertas dengan ekor. */
export const Balon: React.FC<{
  children: React.ReactNode;
  w: number;
  warna?: string;
  teks?: string;
  ekor?: 'kiri' | 'kanan' | 'bawah';
  size?: number;
  italic?: boolean;
}> = ({children, w, warna = C.white, teks = C.ink, ekor = 'bawah', size = 36, italic = false}) => {
  const tail =
    ekor === 'bawah' ? (
      <svg width={60} height={44} style={{position: 'absolute', left: 70, bottom: -40}}>
        <path d="M0 0 H50 L8 44 Z" fill={warna} />
      </svg>
    ) : ekor === 'kiri' ? (
      <svg width={50} height={60} style={{position: 'absolute', left: -44, bottom: 24}}>
        <path d="M50 0 V46 L0 60 Z" fill={warna} />
      </svg>
    ) : (
      <svg width={50} height={60} style={{position: 'absolute', right: -44, bottom: 24}}>
        <path d="M0 0 V46 L50 60 Z" fill={warna} />
      </svg>
    );
  return (
    <div
      style={{
        position: 'relative',
        width: w,
        background: warna,
        color: teks,
        borderRadius: 34,
        padding: '26px 36px',
        fontFamily: FONT_ISI,
        fontWeight: 800,
        fontStyle: italic ? 'italic' : 'normal',
        fontSize: size,
        lineHeight: 1.25,
        textAlign: 'center',
      }}
    >
      {children}
      {tail}
    </div>
  );
};

/** Istilah asing dicetak miring di dalam teks layar. */
export const Mir: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{fontStyle: 'italic'}}>{children}</span>;

export type Tema = 'pagi' | 'senja' | 'abu' | 'hijau';

const TEMA: Record<Tema, {langit: [string, string]; l1: string; l2: string; l3: string; awan: string}> = {
  pagi: {langit: ['#CDEBF6', C.bg], l1: C.bg2, l2: C.hijauMuda, l3: C.hijau, awan: C.white},
  senja: {langit: ['#FBE3C4', '#F6CFA0'], l1: '#E9A877', l2: C.krem, l3: '#D9B48A', awan: C.white},
  abu: {langit: ['#E4E7EB', '#C9CED4'], l1: C.abu, l2: C.abuMuda, l3: '#B6BDC6', awan: '#F2F3F5'},
  hijau: {langit: ['#E3F4DA', '#C8EBB8'], l1: '#8FD08A', l2: C.hijauMuda, l3: C.hijau, awan: C.white},
};

const Awan: React.FC<{x: number; y: number; s: number; warna: string}> = ({x, y, s, warna}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 60 q10-60 80-46 q30-50 100-14 q70-10 66 60 Z" fill={warna} />
  </g>
);

/**
 * Latar diorama kertas: langit, awan bergerak pelan, tiga lapisan bukit dengan parallax.
 * camX = geser kamera (px). Maks 4 lapisan + awan (batas 6 lapisan per scene).
 */
export const LatarKertas: React.FC<{tema?: Tema; camX?: number; tanah?: boolean}> = ({tema = 'pagi', camX = 0, tanah = true}) => {
  const {t} = useT();
  const w = TEMA[tema];
  const drift = t * 6;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${w.langit[0]}, ${w.langit[1]})`}} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        <g style={{filter: BAYANG}}>
          <Awan x={((140 + drift - camX * 0.1) % 2200) - 140} y={150} s={1.1} warna={w.awan} />
          <Awan x={((900 + drift * 0.7 - camX * 0.1) % 2200) - 140} y={250} s={0.8} warna={w.awan} />
          <Awan x={((1500 + drift * 0.85 - camX * 0.1) % 2200) - 140} y={110} s={1.0} warna={w.awan} />
        </g>
        {tanah && (
          <>
            <g transform={`translate(${-camX * 0.25 - 100} 0)`} style={{filter: BAYANG}}>
              <path d="M0 790 Q320 650 660 750 T1320 720 T2120 660 H3400 V1080 H0Z" fill={w.l1} />
            </g>
            <g transform={`translate(${-camX * 0.5 - 100} 0)`} style={{filter: BAYANG}}>
              <path d="M0 880 Q400 790 800 860 T1560 830 T2120 800 H3400 V1080 H0Z" fill={w.l2} />
            </g>
            <g transform={`translate(${-camX * 0.8 - 100} 0)`} style={{filter: BAYANG}}>
              <path d="M0 960 Q420 900 940 950 T2120 920 H3400 V1080 H0Z" fill={w.l3} />
            </g>
          </>
        )}
      </svg>
    </AbsoluteFill>
  );
};

/** Kamera: skala dan geser terhadap titik pusat (cx, cy). */
export const Kamera: React.FC<{s?: number; x?: number; y?: number; cx?: number; cy?: number; children: React.ReactNode}> = ({
  s = 1,
  x = 0,
  y = 0,
  cx = 960,
  cy = 540,
  children,
}) => (
  <AbsoluteFill style={{transform: `translate(${x}px, ${y}px) scale(${s})`, transformOrigin: `${cx}px ${cy}px`}}>{children}</AbsoluteFill>
);

/** Tirai kertas: lapisan depan menutup lalu membuka layar (transisi di dalam scene). a = mulai menutup. */
export const Tirai: React.FC<{a: number; warna?: string; arah?: 'naik' | 'turun'}> = ({a, warna = C.hijau, arah = 'naik'}) => {
  const {t} = useT();
  const tutup = ramp(t, a, a + 0.35);
  const buka = ramp(t, a + 0.45, a + 0.85);
  const k = tutup - buka;
  if (k <= 0.001) return null;
  const h = 1200 * k;
  const top = arah === 'naik' ? (buka > 0 ? -40 : 1120 - h) : -40;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, zIndex: 50}}>
      <path
        d={`M0 ${top + 40} Q480 ${top} 960 ${top + 40} T1920 ${top + 40} V${top + h + 40} H0 Z`}
        fill={warna}
        style={{filter: 'drop-shadow(0 -6px 0 rgba(0,0,0,0.15))'}}
      />
    </svg>
  );
};
