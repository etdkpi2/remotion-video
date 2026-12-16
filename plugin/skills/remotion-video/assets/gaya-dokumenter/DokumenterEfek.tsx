// Efek tambahan gaya "Dokumenter Gelap" (diambil dari video referensi bergaya investigasi):
// Fokus (teks muncul dari kabur ke tajam, keluar memudar abu), Stabilo (sorot kuning menyapu),
// TeksDekode (nama/label muncul dari huruf acak), KilatCahaya (light leak untuk transisi),
// KotakIkon (ikon garis dalam kotak bergaris tipis), PanahPutus (panah putus-putus + silang merah),
// KartuJudulBerita (kotak putih judul berita yang muncul pop).
import React, {forwardRef} from 'react';
import {AbsoluteFill, Interactive, random} from 'remotion';
import {useT} from '../sceneTime';
import {FPS} from '../timing';
import {clamp01, lerp, pop, ramp, rampOut} from '../anim';
import {C, FONT_JUDUL} from '../theme';
import {KotakEdit, angka, tulisan} from './KotakEdit';
import {Ikon, type JenisIkon} from './infoDasar';

/* ------------------------------------------------------------------ */
/* FOKUS: pembungkus Teks. Masuk dari kabur ke tajam; keluar abu-abu,   */
/* kabur, lalu hilang (ciri khas teks kinetik di video referensi).      */
/* Pakai dengan <Teks animasi="pudar" masuk sama keluar kosong>.         */
/* ------------------------------------------------------------------ */
export const Fokus: React.FC<{masuk: number; keluar?: number | null; kabur?: number; children: React.ReactNode}> = ({masuk, keluar = null, kabur = 14, children}) => {
  const {t} = useT();
  const inK = rampOut(t, masuk, masuk + 0.45);
  const outK = keluar != null ? ramp(t, keluar, keluar + 0.5) : 0;
  if (inK <= 0.001 || outK >= 0.999) return null;
  const blur = (1 - inK) * kabur + outK * kabur * 0.7;
  return (
    <AbsoluteFill style={{filter: `blur(${blur}px) grayscale(${outK}) brightness(${1 - outK * 0.45})`, opacity: 1 - outK * outK, pointerEvents: 'none'}}>
      {children}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* STABILO: sorot kuning yang menyapu dari kiri ke kanan.               */
/* Taruh SEBELUM <Teks> yang disorot (di belakangnya).                  */
/* ------------------------------------------------------------------ */
export type StabiloProps = {x: number; y: number; lebar: number; tinggi: number; masuk?: number; durasi?: number; keluar?: number | null; warna?: string};

const StabiloGambar: React.FC<StabiloProps> = ({x, y, lebar, tinggi, masuk = 0, durasi = 0.6, keluar, warna = C.yellow}) => {
  const {t} = useT();
  const k = rampOut(t, masuk, masuk + durasi);
  const outK = keluar != null ? ramp(t, keluar, keluar + 0.4) : 0;
  if (k <= 0.001) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: x - 6,
        top: y + tinggi * 0.08,
        width: (lebar + 12) * k,
        height: tinggi * 0.86,
        background: warna,
        opacity: 0.88 * (1 - outK),
        transform: 'skewX(-6deg)',
        borderRadius: 3,
      }}
    />
  );
};

const StabiloInner = forwardRef<HTMLDivElement, StabiloProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => (
  <KotakEdit ref={ref} kotak={{left: p.x, top: p.y, width: p.lebar, height: p.tinggi}} style={style}>
    <StabiloGambar {...p} />
  </KotakEdit>
));
StabiloInner.displayName = 'Stabilo';

export const Stabilo = Interactive.create({
  Component: StabiloInner,
  componentName: 'Stabilo',
  schema: {
    x: angka(400, 'Kiri (x)'),
    y: angka(400, 'Atas (y)'),
    lebar: angka(500, 'Lebar (px)', 1, 20, 1800),
    tinggi: angka(60, 'Tinggi (px)', 1, 10, 300),
    masuk: angka(0, 'Detik mulai menyapu', 0.05),
    durasi: angka(0.6, 'Lama menyapu (detik)', 0.05, 0.1, 3),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});

/* ------------------------------------------------------------------ */
/* TEKS DEKODE: teks muncul dari huruf acak (nama narasumber, label).   */
/* Komponen teks yang setara Teks: bisa diedit di Studio.               */
/* ------------------------------------------------------------------ */
export type TeksDekodeProps = {
  teks: string;
  x: number;
  y: number;
  ukuran?: number;
  warna?: string;
  tebal?: number;
  font?: string;
  /** Lama huruf acak berubah menjadi teks asli (detik). */
  lama?: number;
  masuk?: number;
  keluar?: number | null;
};

const ACAK = '<>/_#%&*+=[]{}?';

const TeksDekodeGambar: React.FC<TeksDekodeProps> = ({teks, x, y, ukuran = 40, warna = C.white, tebal = 800, font = FONT_JUDUL, lama = 0.8, masuk = 0, keluar}) => {
  const {t, f} = useT();
  const vis = (t >= masuk ? 1 : 0) * (keluar != null ? 1 - ramp(t, keluar, keluar + 0.35) : 1);
  if (vis <= 0.001) return null;
  const n = teks.length;
  const tick = Math.floor((f * 20) / FPS);
  const tampil = teks
    .split('')
    .map((ch, i) => {
      if (ch === ' ' || ch === '\n') return ch;
      const jadi = masuk + (lama * (i + 1)) / n;
      if (t >= jadi) return ch;
      return ACAK[Math.floor(random(`dk${i}-${tick}`) * ACAK.length)];
    })
    .join('');
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: vis, fontFamily: font, fontWeight: tebal, fontSize: ukuran, color: warna, lineHeight: 1.1, whiteSpace: 'pre', letterSpacing: 1, textShadow: '0 3px 14px rgba(0,0,0,0.6)'}}>
      {tampil}
    </div>
  );
};

const TeksDekodeInner = forwardRef<HTMLDivElement, TeksDekodeProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => {
  const u = p.ukuran ?? 40;
  const baris = p.teks.split('\n');
  const w = Math.max(...baris.map((b) => b.length)) * u * 0.66;
  return (
    <KotakEdit ref={ref} kotak={{left: p.x, top: p.y, width: w, height: baris.length * u * 1.1}} style={style}>
      <TeksDekodeGambar {...p} />
    </KotakEdit>
  );
});
TeksDekodeInner.displayName = 'TeksDekode';

export const TeksDekode = Interactive.create({
  Component: TeksDekodeInner,
  componentName: 'TeksDekode',
  schema: {
    teks: tulisan('NAMA', 'Teks'),
    x: angka(120, 'Kiri (x)'),
    y: angka(820, 'Atas (y)'),
    ukuran: angka(40, 'Ukuran huruf', 1, 12, 200),
    masuk: angka(0, 'Detik muncul', 0.05),
    lama: angka(0.8, 'Lama acak (detik)', 0.05, 0.1, 3),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});

/* ------------------------------------------------------------------ */
/* KILAT CAHAYA: light leak jingga-putih dari bawah untuk transisi cut. */
/* Puncak terang di detik `di`. Taruh paling atas di scene.             */
/* ------------------------------------------------------------------ */
export const KilatCahaya: React.FC<{di: number; lama?: number; kuat?: number}> = ({di, lama = 0.7, kuat = 1}) => {
  const {t} = useT();
  const naik = ramp(t, di - lama * 0.45, di);
  const turun = 1 - ramp(t, di, di + lama * 0.55);
  const k = naik * turun * kuat;
  if (k <= 0.001) return null;
  const geser = lerp(30, -10, clamp01((t - di + lama * 0.45) / lama));
  return (
    <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 120% 70% at 50% ${100 + geser}%, rgba(255,255,255,${k}) 0%, rgba(255,190,110,${k * 0.95}) 35%, rgba(230,90,30,${k * 0.6}) 60%, rgba(0,0,0,0) 85%)`}} />
      <AbsoluteFill style={{backgroundColor: '#fff', opacity: Math.max(0, k - 0.55) * 1.6}} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* KOTAK IKON: ikon garis putih di kotak gelap bergaris tipis.          */
/* Label ditulis dengan <Teks> terpisah di bawahnya.                    */
/* ------------------------------------------------------------------ */
export type KotakIkonProps = {x: number; y: number; ukuran?: number; ikon?: JenisIkon; warna?: string; masuk?: number; keluar?: number | null; sorotDi?: number | null};

const KotakIkonGambar: React.FC<KotakIkonProps> = ({x, y, ukuran = 160, ikon = 'toko', warna = C.white, masuk = 0, keluar, sorotDi = null}) => {
  const {t} = useT();
  const inK = Math.min(1, pop(t, masuk, 14));
  const vis = rampOut(t, masuk, masuk + 0.25) * (keluar != null ? 1 - ramp(t, keluar, keluar + 0.35) : 1);
  if (vis <= 0.001) return null;
  const sorot = sorotDi != null ? rampOut(t, sorotDi, sorotDi + 0.35) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: ukuran, height: ukuran, opacity: vis, transform: `scale(${0.8 + 0.2 * inK})`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: 'rgba(14,14,14,0.85)', border: `3px solid ${sorot > 0.5 ? C.yellow : warna}`, boxShadow: '0 14px 30px rgba(0,0,0,0.5)'}} />
      <svg width={ukuran} height={ukuran} style={{position: 'absolute', left: 0, top: 0}}>
        <Ikon jenis={ikon} warna={sorot > 0.5 ? C.yellow : warna} x={ukuran * 0.2} y={ukuran * 0.2} ukuran={ukuran * 0.6} />
      </svg>
    </div>
  );
};

const KotakIkonInner = forwardRef<HTMLDivElement, KotakIkonProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => {
  const u = p.ukuran ?? 160;
  return (
    <KotakEdit ref={ref} kotak={{left: p.x, top: p.y, width: u, height: u}} style={style}>
      <KotakIkonGambar {...p} />
    </KotakEdit>
  );
});
KotakIkonInner.displayName = 'KotakIkon';

export const KotakIkon = Interactive.create({
  Component: KotakIkonInner,
  componentName: 'KotakIkon',
  schema: {
    x: angka(1200, 'Kiri (x)'),
    y: angka(400, 'Atas (y)'),
    ukuran: angka(160, 'Ukuran (px)', 1, 60, 500),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});

/* ------------------------------------------------------------------ */
/* PANAH PUTUS: panah putus-putus yang tergambar, opsional silang merah */
/* ------------------------------------------------------------------ */
export type PanahPutusProps = {x1: number; y1: number; x2: number; y2: number; masuk?: number; lama?: number; silangDi?: number | null; keluar?: number | null; warna?: string};

const PanahPutusGambar: React.FC<PanahPutusProps> = ({x1, y1, x2, y2, masuk = 0, lama = 0.6, silangDi = null, keluar, warna = C.white}) => {
  const {t} = useT();
  const k = rampOut(t, masuk, masuk + lama);
  const vis = (k > 0 ? 1 : 0) * (keluar != null ? 1 - ramp(t, keluar, keluar + 0.35) : 1);
  if (vis <= 0.001) return null;
  const ex = lerp(x1, x2, k);
  const ey = lerp(y1, y2, k);
  const sudut = Math.atan2(y2 - y1, x2 - x1);
  const s = silangDi != null ? Math.min(1, pop(t, silangDi, 16)) : 0;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const merah = s > 0.01;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: vis, overflow: 'visible'}}>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={merah ? C.red : warna} strokeWidth={4} strokeDasharray="12 10" strokeLinecap="round" />
      {k > 0.95 && (
        <path
          d={`M${x2} ${y2} l${-22 * Math.cos(sudut - 0.45)} ${-22 * Math.sin(sudut - 0.45)} M${x2} ${y2} l${-22 * Math.cos(sudut + 0.45)} ${-22 * Math.sin(sudut + 0.45)}`}
          stroke={merah ? C.red : warna}
          strokeWidth={4}
          strokeLinecap="round"
        />
      )}
      {merah && (
        <g transform={`translate(${mx}, ${my}) scale(${s})`}>
          <path d="M-22 -22 L22 22 M22 -22 L-22 22" stroke={C.red} strokeWidth={9} strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};

const PanahPutusInner = forwardRef<HTMLDivElement, PanahPutusProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => (
  <KotakEdit
    ref={ref}
    kotak={{left: Math.min(p.x1, p.x2) - 20, top: Math.min(p.y1, p.y2) - 30, width: Math.abs(p.x2 - p.x1) + 40, height: Math.abs(p.y2 - p.y1) + 60}}
    style={style}
  >
    <PanahPutusGambar {...p} />
  </KotakEdit>
));
PanahPutusInner.displayName = 'PanahPutus';

export const PanahPutus = Interactive.create({
  Component: PanahPutusInner,
  componentName: 'PanahPutus',
  schema: {
    x1: angka(800, 'Awal x'),
    y1: angka(500, 'Awal y'),
    x2: angka(1100, 'Ujung x'),
    y2: angka(500, 'Ujung y'),
    masuk: angka(0, 'Detik mulai', 0.05),
    silangDi: angka(null, 'Detik silang merah (kosong = tanpa)', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
