// Karakter vektor buatan Claude (SVG flat), dipakai bila pengguna TIDAK mengirim gambar karakter.
// Bagian tubuh terpisah sehingga lengan bisa berganti pose dengan halus, mata berkedip, dan mulut bergerak
// saat narasi berbicara (mengikuti waktu subtitle). Semua gerak tubuh tetap LAMBAT (panduan-gerak.md).
import React, {forwardRef} from 'react';
import {KotakEdit, angka} from './KotakEdit';
import {Interactive, random} from 'remotion';
import {useT} from '../sceneTime';
import {clamp01, lerp, ramp} from '../anim';
import {FPS} from '../timing';
import {VO} from '../script';
import {Titik} from '../gambar';

export type PoseVektor = 'turun' | 'menunjuk' | 'melambai' | 'menjelaskan' | 'berpikir' | 'setuju';
export type ModeVektor = 'diam' | 'goyang' | 'hadap';
export type RambutVektor = 'pendek' | 'panjang' | 'kerudung';
/** Ekspresi wajah (ditambahkan untuk video ini): senyum (bawaan), kesal, bingung. */
export type EkspresiVektor = 'senyum' | 'kesal' | 'bingung';

export type WarnaVektor = {
  kulit: string;
  rambut: string; // juga warna kerudung bila rambut = 'kerudung'
  baju: string;
  celana: string;
  sepatu: string;
  aksen: string; // kerah
  tali: string; // tali kartu pengenal (lanyard), bawaan biru
};

const WARNA_BAWAAN: WarnaVektor = {
  kulit: '#F1C7A0',
  rambut: '#3A2A22',
  baju: '#1E6FD9',
  celana: '#27303F',
  sepatu: '#1B1B1F',
  aksen: '#FFC20E',
  tali: '#0D3B8C',
};

// Sudut lengan dalam derajat. a1 = lengan atas dari posisi tergantung, positif = ke luar badan.
// a2 = lengan bawah relatif terhadap lengan atas, positif = ke luar/atas, negatif = ke dalam (ke depan badan).
type Lengan = {a1: number; a2: number};
type SudutPose = {kanan: Lengan; kiri: Lengan};
const POSE: Record<PoseVektor, SudutPose> = {
  turun: {kanan: {a1: 8, a2: 4}, kiri: {a1: 8, a2: 4}},
  menunjuk: {kanan: {a1: 82, a2: 6}, kiri: {a1: 8, a2: 4}},
  melambai: {kanan: {a1: 140, a2: 25}, kiri: {a1: 8, a2: 4}},
  menjelaskan: {kanan: {a1: 38, a2: 45}, kiri: {a1: 38, a2: 45}},
  berpikir: {kanan: {a1: 12, a2: -160}, kiri: {a1: 8, a2: 4}},
  setuju: {kanan: {a1: 25, a2: -125}, kiri: {a1: 8, a2: 4}},
};

// Batas gerak (sama dengan Karakter PNG)
const PERALIHAN_POSE = 0.8;
const PERALIHAN_MODE = 1.0;
const GESER = 45;
const CONDONG = 2.5;
const SIKLUS_NAIK = 4.8;
const SIKLUS_PUTAR = 6.4;
const AMP_NAIK = 5;
const AMP_PUTAR = 1.2;
const FADE = 0.5;
const RISE = 20;
const BALIK = 0.6;

// Ukuran tubuh dalam satuan lokal (kaki di 0,0; tinggi total ±1030)
const TINGGI_LOKAL = 1030;
const BAHU_X = 118;
const BAHU_Y = -735;
const LENGAN_ATAS = 185;
const LENGAN_BAWAH = 170;

export type KarakterVektorProps = {
  /** Telapak kaki di kanvas: x = tengah, y = ujung sepatu (<= 930). */
  x: number;
  y: number;
  /** Tinggi tampil (px), disarankan 560-820. */
  tinggi: number;
  rambut?: RambutVektor;
  warna?: Partial<WarnaVektor>;
  /** Urutan pose lengan: [{at, pose}]. Peralihan halus 0,8 detik. */
  pose?: {at: number; pose: PoseVektor}[];
  /** Urutan mode gerak badan, sama seperti Karakter PNG. */
  mode?: {at: number; mode: ModeVektor; target?: Titik}[];
  /** Arah hadap saat tidak dalam mode hadap. Lengan "menunjuk" mengarah ke sisi ini. */
  hadap?: 'kiri' | 'kanan';
  /** Mulut bergerak saat narasi berbicara (dari waktu subtitle). Matikan bila karakter ini bukan pembicara. */
  bicara?: boolean;
  masuk?: number;
  keluar?: number | null;
  garis?: boolean;
  bayangan?: boolean;
  /** Benih acak untuk waktu kedip (beda per karakter). */
  seed?: string;
  /** Urutan ekspresi wajah: [{at, ekspresi}]. Peralihan halus 0,4 detik. Bawaan senyum. */
  ekspresi?: {at: number; ekspresi: EkspresiVektor}[];
};

/** Titik ujung tangan kanan (sisi hadap) di kanvas untuk pose tertentu, untuk `dari` pada Penunjuk. */
export const posisiTanganVektor = (x: number, y: number, tinggi: number, arah: 'kiri' | 'kanan', pose: PoseVektor = 'menunjuk'): Titik => {
  const k = tinggi / TINGGI_LOKAL;
  const l = POSE[pose].kanan;
  const r1 = (l.a1 * Math.PI) / 180;
  const r2 = ((l.a1 + l.a2) * Math.PI) / 180;
  const lx = BAHU_X + Math.sin(r1) * LENGAN_ATAS + Math.sin(r2) * (LENGAN_BAWAH + 20);
  const ly = BAHU_Y + Math.cos(r1) * LENGAN_ATAS + Math.cos(r2) * (LENGAN_BAWAH + 20);
  const s = arah === 'kanan' ? 1 : -1;
  return {x: x + s * lx * k, y: y + ly * k};
};

const campurLengan = (a: Lengan, b: Lengan, k: number): Lengan => ({a1: lerp(a.a1, b.a1, k), a2: lerp(a.a2, b.a2, k)});

/** Dalam detik absolut video: apakah narasi sedang berbicara, dan seberapa jauh dari tepi cue (untuk buka-tutup halus). */
const sedangBicara = (abs: number): number => {
  for (const c of VO.cues) {
    if (abs >= c.from && abs <= c.to) return clamp01(Math.min(abs - c.from, c.to - abs) / 0.12);
  }
  return 0;
};

const LenganSvg: React.FC<{sisi: 1 | -1; l: Lengan; warna: WarnaVektor; ayun: number}> = ({sisi, l, warna, ayun}) => {
  // sisi 1 = kanan layar. SVG rotate positif = searah jarum jam; "ke luar" untuk kanan = berlawanan.
  const r1 = -sisi * (l.a1 + ayun);
  const r2 = -sisi * l.a2;
  return (
    <g transform={`translate(${sisi * BAHU_X} ${BAHU_Y}) rotate(${r1})`}>
      <rect x={-30} y={-10} width={60} height={LENGAN_ATAS + 20} rx={30} fill={warna.baju} />
      <g transform={`translate(0 ${LENGAN_ATAS}) rotate(${r2})`}>
        <rect x={-26} y={-8} width={52} height={LENGAN_BAWAH} rx={26} fill={warna.baju} />
        <circle cx={0} cy={LENGAN_BAWAH + 10} r={28} fill={warna.kulit} />
      </g>
    </g>
  );
};

const KarakterVektorGambar: React.FC<KarakterVektorProps> = ({
  x,
  y,
  tinggi,
  rambut = 'pendek',
  warna: warnaProp,
  pose = [{at: -10, pose: 'turun'}],
  mode = [{at: -10, mode: 'goyang'}],
  hadap = 'kanan',
  bicara = true,
  masuk = 0,
  keluar,
  garis = false,
  bayangan = true,
  seed = 'vektor',
  ekspresi = [],
}) => {
  const {t, slot} = useT();
  const warna: WarnaVektor = {...WARNA_BAWAAN, ...(rambut === 'kerudung' ? {rambut: '#6B4E9B'} : {}), ...warnaProp};

  // --- pose lengan (peralihan halus) ---
  const urutPose = [...pose].sort((a, b) => a.at - b.at);
  let kanan = POSE.turun.kanan;
  let kiri = POSE.turun.kiri;
  let kLambai = 0;
  for (const p of urutPose) {
    const k = ramp(t, p.at, p.at + PERALIHAN_POSE);
    kanan = campurLengan(kanan, POSE[p.pose].kanan, k);
    kiri = campurLengan(kiri, POSE[p.pose].kiri, k);
    kLambai = lerp(kLambai, p.pose === 'melambai' ? 1 : 0, k);
  }
  // lambaian pelan (siklus 1,6 detik, ±12°) hanya saat pose melambai
  const ayunKanan = Math.sin((2 * Math.PI * t) / 1.6) * 12 * kLambai;

  // --- mode badan (sama dengan Karakter PNG) ---
  type K = {dx: number; lean: number; s: number; sway: number};
  const DIAM: K = {dx: 0, lean: 0, s: 1, sway: 0};
  const untuk = (c: {mode: ModeVektor; target?: Titik}): K => {
    if (c.mode === 'diam') return DIAM;
    if (c.mode === 'goyang') return {dx: 0, lean: 0, s: 1, sway: 1};
    const dir = c.target ? Math.sign(c.target.x - x) : 0;
    const jarak = c.target ? Math.abs(c.target.x - x) : 0;
    return {dx: dir * Math.min(GESER, jarak * 0.15), lean: dir * CONDONG, s: 1.03, sway: 0.35};
  };
  const urutMode = [...mode].sort((a, b) => a.at - b.at);
  let st: K = DIAM;
  let arah: 'kiri' | 'kanan' = hadap;
  let redup = 0;
  for (const c of urutMode) {
    const k = ramp(t, c.at, c.at + PERALIHAN_MODE);
    const b = untuk(c);
    st = {dx: lerp(st.dx, b.dx, k), lean: lerp(st.lean, b.lean, k), s: lerp(st.s, b.s, k), sway: lerp(st.sway, b.sway, k)};
    const arahBaru: 'kiri' | 'kanan' = c.mode === 'hadap' && c.target && Math.abs(c.target.x - x) >= 1 ? (c.target.x > x ? 'kanan' : 'kiri') : hadap;
    if (arahBaru !== arah) {
      const tengah = c.at + BALIK / 2;
      redup = Math.max(redup, 1 - clamp01(Math.abs(t - tengah) / (BALIK / 2)));
      if (t >= tengah) arah = arahBaru;
    } else if (t >= c.at) {
      arah = arahBaru;
    }
  }

  // --- muncul dan hilang ---
  const inK = ramp(t, masuk, masuk + FADE);
  const outK = keluar != null ? ramp(t, keluar, keluar + FADE) : 0;
  if (inK * (1 - outK) <= 0.001) return null;
  const vis = inK * (1 - outK) * (1 - 0.85 * redup);
  const naikMasuk = (1 - inK) * RISE + outK * RISE * 0.6;
  const bob = Math.sin((2 * Math.PI * t) / SIKLUS_NAIK) * AMP_NAIK * st.sway;
  const putar = Math.sin((2 * Math.PI * t) / SIKLUS_PUTAR) * AMP_PUTAR * st.sway;

  // --- kedip: tiap 3,2-4,8 detik, tutup 0,14 detik ---
  const abs = slot.start / FPS + t;
  let kedip = 0;
  const blok = Math.floor(abs / 4);
  for (let i = blok - 1; i <= blok + 1; i++) {
    const awal = i * 4 + random(`${seed}-kedip-${i}`) * 1.6;
    const d = abs - awal;
    if (d >= 0 && d <= 0.14) kedip = Math.max(kedip, Math.sin((d / 0.14) * Math.PI));
  }

  // --- mulut bicara: buka-tutup ±3 kali per detik, mengikuti subtitle ---
  const kBicara = bicara ? sedangBicara(abs) : 0;
  const buka = kBicara * (0.35 + 0.65 * Math.abs(Math.sin(abs * Math.PI * 3.1)) * (0.7 + 0.3 * Math.sin(abs * 5.3)));
  // ekspresi wajah (campuran halus)
  let kKesal = 0;
  let kBingung = 0;
  for (const e of [...ekspresi].sort((a, b) => a.at - b.at)) {
    const k = ramp(t, e.at, e.at + 0.4);
    kKesal = lerp(kKesal, e.ekspresi === 'kesal' ? 1 : 0, k);
    kBingung = lerp(kBingung, e.ekspresi === 'bingung' ? 1 : 0, k);
  }
  const alisKiri = `M -62 ${-950 - 10 * kKesal - 16 * kBingung} Q -42 ${-962 + 8 * kKesal - 16 * kBingung} -22 ${-952 + 14 * kKesal - 12 * kBingung}`;
  const alisKanan = `M 22 ${-952 + 14 * kKesal} Q 42 ${-962 + 8 * kKesal} 62 ${-950 - 10 * kKesal}`;
  const mulutUjung = -856 + 8 * kKesal + 6 * kBingung;
  const mulutTengah = -834 - 34 * kKesal - 4 * kBingung;
  const mulutLebar = 26 - 6 * kKesal - 8 * kBingung;
  // anggukan kepala pelan saat bicara
  const angguk = kBicara * Math.sin((2 * Math.PI * t) / 2.4) * 1.5;

  const k = tinggi / TINGGI_LOKAL;
  const cermin = arah === 'kiri' ? -1 : 1;
  const o = garis ? 4 : 0;
  const outline = garis
    ? `drop-shadow(${o}px 0 0 #fff) drop-shadow(${-o}px 0 0 #fff) drop-shadow(0 ${o}px 0 #fff) drop-shadow(0 ${-o}px 0 #fff)`
    : undefined;

  const kepalaY = -905;
  const rambutBelakang =
    rambut === 'panjang' ? (
      <path d="M -125 -930 Q -140 -760 -110 -700 L 110 -700 Q 140 -760 125 -930 Z" fill={warna.rambut} />
    ) : rambut === 'kerudung' ? (
      <path d="M 0 -1040 Q 150 -1040 150 -900 Q 150 -800 165 -700 L -165 -700 Q -150 -800 -150 -900 Q -150 -1040 0 -1040 Z" fill={warna.rambut} />
    ) : null;
  const rambutDepan =
    rambut === 'kerudung' ? (
      // kerudung depan: menutup kepala, telinga, leher, dan dada atas; wajah terlihat lewat lubang oval
      <>
        <path
          fillRule="evenodd"
          d="M 0 -1042 Q 148 -1042 148 -900 Q 148 -790 182 -690 Q 0 -610 -182 -690 Q -148 -790 -148 -900 Q -148 -1042 0 -1042 Z M 0 -995 A 86 102 0 1 0 0.1 -995 Z"
          fill={warna.rambut}
        />
        <path d="M -60 -980 Q 0 -1002 60 -980" fill="none" stroke="#FFFFFF" strokeOpacity={0.25} strokeWidth={8} strokeLinecap="round" />
      </>
    ) : (
      <path
        d={
          rambut === 'panjang'
            ? 'M -122 -900 Q -130 -1035 0 -1032 Q 130 -1035 122 -900 Q 100 -975 20 -985 Q -60 -960 -122 -900 Z'
            : 'M -118 -910 Q -125 -1030 0 -1030 Q 125 -1030 118 -910 Q 105 -965 40 -975 Q -40 -990 -118 -910 Z'
        }
        fill={warna.rambut}
      />
    );

  return (
    <>
      {bayangan && (
        <div
          style={{
            position: 'absolute',
            left: x + st.dx - tinggi * 0.15,
            top: y - tinggi * 0.02,
            width: tinggi * 0.3,
            height: tinggi * 0.04,
            borderRadius: '50%',
            background: 'rgba(0,0,0,0.25)',
            filter: 'blur(6px)',
            opacity: vis,
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          left: x + st.dx,
          top: y,
          width: 0,
          height: 0,
          opacity: vis,
          transformOrigin: '0 0',
          transform: `translateY(${naikMasuk + bob}px) rotate(${st.lean + putar}deg) scale(${st.s})`,
          filter: outline,
        }}
      >
        <svg
          width={420 * k * 2}
          height={TINGGI_LOKAL * k + 10}
          viewBox={`-420 ${-TINGGI_LOKAL} 840 ${TINGGI_LOKAL + 10}`}
          style={{position: 'absolute', left: -420 * k, top: -TINGGI_LOKAL * k, overflow: 'visible'}}
        >
          <g transform={`scale(${cermin} 1)`}>
            {rambutBelakang}
            {/* kaki */}
            <rect x={-80} y={-440} width={70} height={420} rx={30} fill={warna.celana} />
            <rect x={10} y={-440} width={70} height={420} rx={30} fill={warna.celana} />
            <ellipse cx={-50} cy={-14} rx={58} ry={22} fill={warna.sepatu} />
            <ellipse cx={50} cy={-14} rx={58} ry={22} fill={warna.sepatu} />
            {/* lengan kiri (di belakang badan) */}
            <LenganSvg sisi={-1} l={kiri} warna={warna} ayun={0} />
            {/* badan */}
            <path d="M -125 -740 Q -135 -560 -110 -410 L 110 -410 Q 135 -560 125 -740 Q 0 -790 -125 -740 Z" fill={warna.baju} />
            <rect x={-110} y={-440} width={220} height={34} rx={12} fill={warna.celana} />
            {/* leher dan kerah */}
            <rect x={-30} y={-805} width={60} height={70} rx={20} fill={warna.kulit} />
            <path d="M -48 -752 L 0 -700 L 48 -752" fill="none" stroke={warna.aksen} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
            {/* tali dan kartu pengenal */}
            <path d="M -30 -745 L 0 -600 L 30 -745" fill="none" stroke={warna.tali} strokeWidth={9} />
            <rect x={-26} y={-602} width={52} height={66} rx={6} fill="#FFFFFF" />
            <rect x={-16} y={-590} width={32} height={22} rx={3} fill={warna.baju} opacity={0.5} />
            {/* kepala */}
            <g transform={`rotate(${angguk} 0 -800)`}>
              {rambut === 'kerudung' ? (
                <ellipse cx={0} cy={kepalaY - 2} rx={90} ry={106} fill={warna.kulit} />
              ) : (
                <circle cx={0} cy={kepalaY} r={112} fill={warna.kulit} />
              )}
              {rambut !== 'kerudung' && <circle cx={-110} cy={kepalaY + 10} r={20} fill={warna.kulit} />}
              {rambut !== 'kerudung' && <circle cx={110} cy={kepalaY + 10} r={20} fill={warna.kulit} />}
              {rambutDepan}
              {/* alis */}
              <path d={alisKiri} fill="none" stroke={warna.rambut} strokeWidth={8} strokeLinecap="round" />
              <path d={alisKanan} fill="none" stroke={warna.rambut} strokeWidth={8} strokeLinecap="round" />
              {/* mata (kedip = tinggi elips mengecil) */}
              <ellipse cx={-42} cy={-912} rx={11} ry={Math.max(1.5, 15 * (1 - kedip))} fill="#2A2224" />
              <ellipse cx={42} cy={-912} rx={11} ry={Math.max(1.5, 15 * (1 - kedip))} fill="#2A2224" />
              {/* pipi */}
              <ellipse cx={-70} cy={-870} rx={20} ry={11} fill="#F08C8C" opacity={0.45} />
              <ellipse cx={70} cy={-870} rx={20} ry={11} fill="#F08C8C" opacity={0.45} />
              {/* mulut: senyum saat diam, terbuka saat bicara */}
              {buka > 0.05 ? (
                <ellipse cx={0} cy={-848} rx={24 - 4 * buka} ry={4 + 16 * buka} fill="#7A2E2E" />
              ) : (
                <path d={`M ${-mulutLebar} ${mulutUjung} Q 0 ${mulutTengah} ${mulutLebar} ${mulutUjung + 6 * kBingung}`} fill="none" stroke="#7A2E2E" strokeWidth={8} strokeLinecap="round" />
              )}
            </g>
            {/* lengan kanan (sisi hadap, di depan badan) */}
            <LenganSvg sisi={1} l={kanan} warna={warna} ayun={ayunKanan} />
          </g>
        </svg>
      </div>
    </>
  );
};

const KarakterVektorInner = forwardRef<HTMLDivElement, KarakterVektorProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => {
  const kotak = {left: p.x - p.tinggi * 0.45, top: p.y - p.tinggi, width: p.tinggi * 0.9, height: p.tinggi};
  return (
    <KotakEdit ref={ref} kotak={kotak} style={style}>
      <KarakterVektorGambar {...p} />
    </KotakEdit>
  );
});
KarakterVektorInner.displayName = 'KarakterVektor';

export const KarakterVektor = Interactive.create({
  Component: KarakterVektorInner,
  componentName: 'KarakterVektor',
  schema: {
    x: angka(960, 'Tengah kaki (x)'),
    y: angka(930, 'Ujung sepatu (y, maks 930)'),
    tinggi: angka(760, 'Tinggi tampil (px)', 1, 200, 1000),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
