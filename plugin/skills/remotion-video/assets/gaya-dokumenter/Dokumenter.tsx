// Komponen gaya "Dokumenter Gelap" (Host dan Kamera ada di templat): latar gelap berlapis, kartu kertas, kartu anggota tim,
// bilah kerja, riak dampak, kertas berserakan, dan ikon game. Semua digambar dengan kode.
import React, {forwardRef} from 'react';
import {AbsoluteFill, Interactive, random} from 'remotion';
import {useT} from '../sceneTime';
import {FPS} from '../timing';
import {clamp01, lerp, pop, ramp, rampOut} from '../anim';
import {C} from '../theme';
import {KotakEdit, angka} from './KotakEdit';
import {Ikon} from './infoDasar';

/* ------------------------------------------------------------------ */
/* LATAR                                                               */
/* ------------------------------------------------------------------ */
/** Butiran film (berganti 15 kali per detik, hanya di lapisan latar). */
export const Butiran: React.FC<{kuat?: number}> = ({kuat = 0.09}) => {
  const {f} = useT();
  const seed = Math.floor((f * 15) / FPS) % 8;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen'}}>
      <svg width={1920} height={1080}>
        <filter id={`butir${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={3} seed={seed} />
          <feColorMatrix values={`0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 ${kuat} 0`} />
        </filter>
        <rect width={1920} height={1080} filter={`url(#butir${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};

/** Latar gelap berlapis: arang, grid samar, garis lampu samar, vinyet, butiran. */
export const LatarGelap: React.FC<{tulisanSamar?: string}> = ({tulisanSamar}) => {
  const {t} = useT();
  const geserGrid = (t * 6) % 80;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #1D1D1D 0%, #0E0E0E 70%)'}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <g stroke="#fff" strokeOpacity={0.045}>
          {Array.from({length: 26}, (_, i) => (
            <line key={`v${i}`} x1={i * 80 - geserGrid} y1={0} x2={i * 80 - geserGrid} y2={1080} />
          ))}
          {Array.from({length: 15}, (_, i) => (
            <line key={`h${i}`} x1={0} y1={i * 80} x2={1920} y2={i * 80} />
          ))}
        </g>
        <rect x={0} y={1012} width={1920} height={2} fill="#fff" opacity={0.05} />
        {tulisanSamar ? (
          <text x={1880} y={1040} textAnchor="end" fontFamily="monospace" fontSize={22} fill="#fff" opacity={0.12} letterSpacing={6}>
            {tulisanSamar}
          </text>
        ) : null}
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.8) 100%)'}} />
      <Butiran kuat={0.07} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* KARTU KERTAS (pembatas bagian, ala berkas investigasi)              */
/* ------------------------------------------------------------------ */
export type KartuKertasProps = {
  x: number;
  y: number;
  lebar: number;
  tinggi: number;
  putar?: number;
  masuk?: number;
  keluar?: number | null;
  /** Penjepit kertas di pojok kanan atas. */
  penjepit?: boolean;
};

const KartuKertasGambar: React.FC<KartuKertasProps> = ({x, y, lebar, tinggi, putar = 0, masuk = 0, keluar, penjepit = true}) => {
  const {t} = useT();
  const inK = rampOut(t, masuk, masuk + 0.7);
  const outK = keluar != null ? ramp(t, keluar, keluar + 0.45) : 0;
  const vis = inK * (1 - outK);
  if (vis <= 0.001) return null;
  const ay = Math.sin((2 * Math.PI * (t - masuk)) / 6) * 3;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: lebar,
        height: tinggi,
        opacity: vis,
        transform: `translateY(${(1 - inK) * 60 + outK * -40 + ay}px) rotate(${putar + (1 - inK) * 4}deg)`,
      }}
    >
      {/* kertas di belakang */}
      <div style={{position: 'absolute', inset: 0, background: '#CFCBC2', transform: 'rotate(3deg) translate(18px, 14px)', boxShadow: '0 20px 40px rgba(0,0,0,0.6)'}} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(170deg, #F2EFE8 0%, #E4E0D6 100%)', boxShadow: '0 24px 50px rgba(0,0,0,0.55)'}}>
        <svg width={lebar} height={tinggi} style={{position: 'absolute'}}>
          {Array.from({length: Math.floor(tinggi / 46)}, (_, i) => (
            <line key={i} x1={30} x2={lebar - 30} y1={60 + i * 46} y2={60 + i * 46} stroke="#B9B3A6" strokeOpacity={0.35} strokeWidth={1.5} />
          ))}
          <line x1={70} x2={70} y1={0} y2={tinggi} stroke={C.red} strokeOpacity={0.35} strokeWidth={2} />
        </svg>
      </div>
      {/* penjepit kertas */}
      {penjepit && <svg width={60} height={130} style={{position: 'absolute', right: 70, top: -40}}>
        <path d="M20 120 V22 a14 14 0 0 1 28 0 V100 a9 9 0 0 1 -18 0 V34" fill="none" stroke="#9EA3A8" strokeWidth={6} strokeLinecap="round" />
      </svg>}
    </div>
  );
};

const KartuKertasInner = forwardRef<HTMLDivElement, KartuKertasProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => (
  <KotakEdit ref={ref} kotak={{left: p.x, top: p.y, width: p.lebar, height: p.tinggi}} style={style}>
    <KartuKertasGambar {...p} />
  </KotakEdit>
));
KartuKertasInner.displayName = 'KartuKertas';

export const KartuKertas = Interactive.create({
  Component: KartuKertasInner,
  componentName: 'KartuKertas',
  schema: {
    x: angka(400, 'Kiri (x)'),
    y: angka(300, 'Atas (y)'),
    lebar: angka(1100, 'Lebar (px)', 1, 100, 1800),
    tinggi: angka(420, 'Tinggi (px)', 1, 60, 1000),
    putar: angka(0, 'Putar (derajat)', 0.5, -20, 20),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});

/* ------------------------------------------------------------------ */
/* KARTU ANGGOTA TIM                                                   */
/* ------------------------------------------------------------------ */
export type KartuAnggotaProps = {
  x: number;
  y: number;
  lebar?: number;
  masuk?: number;
  keluar?: number | null;
  /** Detik kartu menjadi abu-abu (fokus tanpa warna). */
  abuDi?: number | null;
  /** Detik kartu kembali terang. */
  terangDi?: number | null;
  /** Detik kartu berbalik (dipakai untuk Andi saat cuti). */
  balikDi?: number | null;
  /** Ikon kalender kecil di pojok (petunjuk yang ditanam). */
  kalender?: boolean;
  /** Warna sorot tepi saat kartu menjadi fokus. */
  warnaSorot?: string;
  sorotDi?: number | null;
};

const KartuAnggotaGambar: React.FC<KartuAnggotaProps> = ({x, y, lebar = 250, masuk = 0, keluar, abuDi = null, terangDi = null, balikDi = null, kalender = false, warnaSorot = C.yellow, sorotDi = null}) => {
  const {t} = useT();
  const inK = Math.min(1, pop(t, masuk, 15));
  const outK = keluar != null ? ramp(t, keluar, keluar + 0.4) : 0;
  const vis = clamp01(rampOut(t, masuk, masuk + 0.3)) * (1 - outK);
  if (vis <= 0.001) return null;
  const tinggi = lebar * 1.2;
  const abu = abuDi != null ? ramp(t, abuDi, abuDi + 0.6) * (terangDi != null ? 1 - ramp(t, terangDi, terangDi + 0.6) : 1) : 0;
  // berbalik: skala X 1 -> 0 -> 1 selama 0,5 detik
  const bk = balikDi != null ? clamp01((t - balikDi) / 0.5) : 0;
  const flipX = balikDi != null && t >= balikDi && t <= balikDi + 0.5 ? Math.abs(Math.cos(bk * Math.PI)) : 1;
  const sorot = sorotDi != null ? rampOut(t, sorotDi, sorotDi + 0.4) : 0;
  const naik = sorotDi != null ? 1 + 0.045 * ramp(t, sorotDi, sorotDi + 0.4) * (1 - ramp(t, sorotDi + 1.0, sorotDi + 1.5)) : 1;
  const ay = Math.sin((2 * Math.PI * (t - masuk + x / 300)) / 5) * 3;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: lebar,
        height: tinggi,
        opacity: vis * lerp(1, 0.35, abu),
        transform: `translateY(${(1 - inK) * 50 + ay}px) scale(${(0.85 + 0.15 * inK) * naik}) scaleX(${flipX})`,
        filter: `grayscale(${abu})`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: C.cream,
          borderRadius: 10,
          boxShadow: `0 16px 34px rgba(0,0,0,0.6), 0 0 0 ${5 * sorot}px ${warnaSorot}`,
        }}
      />
      <svg width={lebar} height={tinggi} style={{position: 'absolute'}}>
        <circle cx={lebar / 2} cy={tinggi * 0.3} r={lebar * 0.21} fill="#2A2A2A" />
        <circle cx={lebar / 2} cy={tinggi * 0.26} r={lebar * 0.085} fill={C.cream} />
        <path d={`M${lebar / 2 - lebar * 0.15} ${tinggi * 0.43} q${lebar * 0.15} ${-lebar * 0.17} ${lebar * 0.3} 0`} fill={C.cream} />
        {kalender && (
          <g transform={`translate(${lebar - 58}, 16)`}>
            <rect x={0} y={6} width={40} height={36} rx={5} fill="none" stroke="#2A2A2A" strokeWidth={4} />
            <rect x={0} y={6} width={40} height={10} fill="#2A2A2A" />
            <line x1={10} y1={0} x2={10} y2={10} stroke="#2A2A2A" strokeWidth={4} strokeLinecap="round" />
            <line x1={30} y1={0} x2={30} y2={10} stroke="#2A2A2A" strokeWidth={4} strokeLinecap="round" />
            <rect x={8} y={22} width={8} height={7} fill="#2A2A2A" />
            <rect x={24} y={22} width={8} height={7} fill={C.red} />
          </g>
        )}
      </svg>
    </div>
  );
};

const KartuAnggotaInner = forwardRef<HTMLDivElement, KartuAnggotaProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => {
  const l = p.lebar ?? 250;
  return (
    <KotakEdit ref={ref} kotak={{left: p.x, top: p.y, width: l, height: l * 1.2}} style={style}>
      <KartuAnggotaGambar {...p} />
    </KotakEdit>
  );
});
KartuAnggotaInner.displayName = 'KartuAnggota';

export const KartuAnggota = Interactive.create({
  Component: KartuAnggotaInner,
  componentName: 'KartuAnggota',
  schema: {
    x: angka(300, 'Kiri (x)'),
    y: angka(380, 'Atas (y)'),
    lebar: angka(250, 'Lebar (px)', 1, 80, 600),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
    abuDi: angka(null, 'Detik jadi abu-abu', 0.05),
  },
});

/* ------------------------------------------------------------------ */
/* BILAH KERJA (kerjaan tetap jalan)                                   */
/* ------------------------------------------------------------------ */
export type BilahKerjaProps = {
  x: number;
  y: number;
  lebar: number;
  masuk?: number;
  keluar?: number | null;
  /** Kecepatan isi (bagian per detik). */
  laju?: number;
  warna?: string;
  /** Isi awal 0..1. */
  awal?: number;
};

const BilahKerjaGambar: React.FC<BilahKerjaProps> = ({x, y, lebar, masuk = 0, keluar, laju = 0.06, warna = C.yellow, awal = 0.2}) => {
  const {t} = useT();
  const vis = rampOut(t, masuk, masuk + 0.5) * (keluar != null ? 1 - ramp(t, keluar, keluar + 0.4) : 1);
  if (vis <= 0.001) return null;
  const isi = clamp01(awal + Math.max(0, t - masuk) * laju);
  const garis = ((t - masuk) * 60) % 40;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: lebar, height: 34, opacity: vis, borderRadius: 17, background: '#2A2A2A', overflow: 'hidden'}}>
      <div
        style={{
          width: `${isi * 100}%`,
          height: '100%',
          borderRadius: 17,
          background: `repeating-linear-gradient(-45deg, ${warna} ${-garis}px, ${warna} ${20 - garis}px, #E6BF00 ${20 - garis}px, #E6BF00 ${40 - garis}px)`,
        }}
      />
    </div>
  );
};

const BilahKerjaInner = forwardRef<HTMLDivElement, BilahKerjaProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => (
  <KotakEdit ref={ref} kotak={{left: p.x, top: p.y, width: p.lebar, height: 34}} style={style}>
    <BilahKerjaGambar {...p} />
  </KotakEdit>
));
BilahKerjaInner.displayName = 'BilahKerja';

export const BilahKerja = Interactive.create({
  Component: BilahKerjaInner,
  componentName: 'BilahKerja',
  schema: {
    x: angka(330, 'Kiri (x)'),
    y: angka(815, 'Atas (y)'),
    lebar: angka(1260, 'Lebar (px)', 1, 100, 1800),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});

/* ------------------------------------------------------------------ */
/* RIAK DAMPAK (satu keputusan berdampak ke orang lain)                */
/* ------------------------------------------------------------------ */
export type RiakDampakProps = {
  /** Titik tengah. */
  x: number;
  y: number;
  masuk?: number;
  /** Detik riak menyebar dan orang di sekitar menyala. */
  riakDi?: number;
  keluar?: number | null;
  jarak?: number;
};

const SUDUT = [-150, -90, -30, 30, 90, 150];

const RiakDampakGambar: React.FC<RiakDampakProps> = ({x, y, masuk = 0, riakDi = 1, keluar, jarak = 330}) => {
  const {t} = useT();
  const vis = rampOut(t, masuk, masuk + 0.5) * (keluar != null ? 1 - ramp(t, keluar, keluar + 0.4) : 1);
  if (vis <= 0.001) return null;
  const riak = (k: number) => clamp01((t - riakDi - k * 0.45) / 1.6);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: vis}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {[0, 1, 2].map((k) => {
          const r = riak(k);
          return r > 0 && r < 1 ? <circle key={k} cx={x} cy={y} r={110 + r * (jarak + 80)} fill="none" stroke={C.red} strokeWidth={4} opacity={(1 - r) * 0.8} /> : null;
        })}
        {SUDUT.map((s, i) => {
          const a = (s * Math.PI) / 180;
          const px = x + Math.cos(a) * jarak * 1.25;
          const py = y + Math.sin(a) * jarak * 0.82;
          const masukOrang = masuk + 0.15 + i * 0.1;
          const ok = rampOut(t, masukOrang, masukOrang + 0.4);
          const nyala = ramp(t, riakDi + 0.35 + i * 0.12, riakDi + 0.75 + i * 0.12);
          return (
            <g key={i} opacity={ok}>
              <line x1={x} y1={y} x2={px} y2={py} stroke="#fff" strokeOpacity={0.12 + 0.25 * nyala} strokeWidth={2} strokeDasharray="6 10" />
              <circle cx={px} cy={py} r={58} fill={nyala > 0.5 ? '#3A1214' : '#1F1F1F'} stroke={nyala > 0.01 ? C.red : '#444'} strokeWidth={3 + 2 * nyala} />
              <g transform={`translate(${px - 30}, ${py - 32})`}>
                <Ikon jenis="orang" warna={nyala > 0.5 ? C.cream : '#777'} ukuran={60} />
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

const RiakDampakInner = forwardRef<HTMLDivElement, RiakDampakProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => {
  const j = p.jarak ?? 330;
  return (
    <KotakEdit ref={ref} kotak={{left: p.x - j * 1.25 - 60, top: p.y - j * 0.82 - 60, width: j * 2.5 + 120, height: j * 1.64 + 120}} style={style}>
      <RiakDampakGambar {...p} />
    </KotakEdit>
  );
});
RiakDampakInner.displayName = 'RiakDampak';

export const RiakDampak = Interactive.create({
  Component: RiakDampakInner,
  componentName: 'RiakDampak',
  schema: {
    x: angka(960, 'Titik tengah (x)'),
    y: angka(520, 'Titik tengah (y)'),
    jarak: angka(330, 'Jarak orang (px)', 1, 120, 600),
    masuk: angka(0, 'Detik muncul', 0.05),
    riakDi: angka(1, 'Detik riak menyebar', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});

/* ------------------------------------------------------------------ */
/* KERTAS BERSERAKAN (keputusan jadi berantakan)                       */
/* ------------------------------------------------------------------ */
export type KertasBerserakanProps = {
  x: number;
  y: number;
  masuk?: number;
  /** Detik kertas tercerai-berai. */
  pecahDi?: number;
  keluar?: number | null;
};

const KertasBerserakanGambar: React.FC<KertasBerserakanProps> = ({x, y, masuk = 0, pecahDi = 1, keluar}) => {
  const {t} = useT();
  const vis = rampOut(t, masuk, masuk + 0.5) * (keluar != null ? 1 - ramp(t, keluar, keluar + 0.4) : 1);
  if (vis <= 0.001) return null;
  const p = rampOut(t, pecahDi, pecahDi + 1.1);
  const n = 6;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, opacity: vis}}>
      {Array.from({length: n}, (_, i) => {
        const dx = (random(`kx${i}`) - 0.5) * 620;
        const dy = (random(`ky${i}`) - 0.5) * 120;
        const rot = (random(`kr${i}`) - 0.5) * 70;
        const drift = Math.sin((2 * Math.PI * (t + i)) / 6) * 4;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: -110 + i * 3,
              top: -70 - i * 4,
              width: 220,
              height: 150,
              background: i % 3 === 0 ? '#E4E0D6' : C.cream,
              boxShadow: '0 12px 24px rgba(0,0,0,0.55)',
              transform: `translate(${dx * p}px, ${dy * p + drift}px) rotate(${(i - n / 2) * 2 + rot * p}deg)`,
            }}
          >
            <svg width={220} height={150}>
              {[40, 70, 100].map((ly) => (
                <line key={ly} x1={24} x2={24 + 120 + random(`kl${i}${ly}`) * 60} y1={ly} y2={ly} stroke="#8F887A" strokeWidth={6} strokeLinecap="round" opacity={0.5} />
              ))}
              {i === n - 1 && <rect x={150} y={20} width={50} height={22} fill={C.red} opacity={0.85} />}
            </svg>
          </div>
        );
      })}
    </div>
  );
};

const KertasBerserakanInner = forwardRef<HTMLDivElement, KertasBerserakanProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => (
  <KotakEdit ref={ref} kotak={{left: p.x - 420, top: p.y - 220, width: 840, height: 440}} style={style}>
    <KertasBerserakanGambar {...p} />
  </KotakEdit>
));
KertasBerserakanInner.displayName = 'KertasBerserakan';

export const KertasBerserakan = Interactive.create({
  Component: KertasBerserakanInner,
  componentName: 'KertasBerserakan',
  schema: {
    x: angka(1450, 'Titik tengah (x)'),
    y: angka(700, 'Titik tengah (y)'),
    masuk: angka(0, 'Detik muncul', 0.05),
    pecahDi: angka(1, 'Detik tercerai-berai', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});

/* ------------------------------------------------------------------ */
/* IKON GAME (stik game)                                               */
/* ------------------------------------------------------------------ */
export type IkonGameProps = {x: number; y: number; ukuran?: number; masuk?: number; keluar?: number | null};

const IkonGameGambar: React.FC<IkonGameProps> = ({x, y, ukuran = 220, masuk = 0, keluar}) => {
  const {t} = useT();
  const inK = Math.min(1.05, pop(t, masuk, 10));
  const vis = rampOut(t, masuk, masuk + 0.3) * (keluar != null ? 1 - ramp(t, keluar, keluar + 0.4) : 1);
  if (vis <= 0.001) return null;
  const goyang = Math.sin((2 * Math.PI * (t - masuk)) / 4.5) * 3;
  const k = ukuran / 220;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: ukuran, height: ukuran * 0.65, opacity: vis, transform: `scale(${0.6 + 0.4 * inK}) rotate(${goyang}deg)`}}>
      <svg width={ukuran} height={ukuran * 0.65} viewBox="0 0 220 143">
        <path d="M50 20 H170 a45 45 0 0 1 44 52 l-10 45 a22 22 0 0 1 -38 8 l-22 -25 H76 l-22 25 a22 22 0 0 1 -38 -8 L6 72 a45 45 0 0 1 44 -52z" fill={C.cream} stroke="#0E0E0E" strokeWidth={5 / k} />
        <rect x={46} y={52} width={14} height={44} rx={3} fill="#0E0E0E" />
        <rect x={31} y={67} width={44} height={14} rx={3} fill="#0E0E0E" />
        <circle cx={160} cy={58} r={9} fill={C.red} />
        <circle cx={180} cy={76} r={9} fill={C.yellow} stroke="#0E0E0E" strokeWidth={2} />
        <circle cx={140} cy={76} r={9} fill="#0E0E0E" />
        <circle cx={160} cy={94} r={9} fill="#0E0E0E" />
      </svg>
    </div>
  );
};

const IkonGameInner = forwardRef<HTMLDivElement, IkonGameProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => {
  const u = p.ukuran ?? 220;
  return (
    <KotakEdit ref={ref} kotak={{left: p.x, top: p.y, width: u, height: u * 0.65}} style={style}>
      <IkonGameGambar {...p} />
    </KotakEdit>
  );
});
IkonGameInner.displayName = 'IkonGame';

export const IkonGame = Interactive.create({
  Component: IkonGameInner,
  componentName: 'IkonGame',
  schema: {
    x: angka(1300, 'Kiri (x)'),
    y: angka(300, 'Atas (y)'),
    ukuran: angka(220, 'Lebar (px)', 1, 60, 800),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});

/* ------------------------------------------------------------------ */
/* PANEL GELAP (grafis penuh yang menutup host di tengah scene)        */
/* ------------------------------------------------------------------ */
/** Panel latar gelap yang menyapu masuk dari kanan pada detik `masuk`. */
export const PanelGelap: React.FC<{masuk: number; tulisanSamar?: string; children?: React.ReactNode}> = ({masuk, tulisanSamar, children}) => {
  const {t} = useT();
  const k = rampOut(t, masuk, masuk + 0.55);
  if (k <= 0) return null;
  return (
    <AbsoluteFill style={{clipPath: `inset(0 0 0 ${(1 - k) * 100}%)`}}>
      <LatarGelap tulisanSamar={tulisanSamar} />
      {children}
      <div style={{position: 'absolute', top: 0, bottom: 0, left: `${(1 - k) * 100}%`, width: 10, background: C.red, opacity: k < 1 ? 1 : 0}} />
    </AbsoluteFill>
  );
};
