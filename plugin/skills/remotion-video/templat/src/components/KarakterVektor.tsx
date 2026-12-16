// Karakter vektor buatan Claude (SVG flat), dipakai bila pengguna TIDAK mengirim gambar karakter.
// Bagian tubuh terpisah sehingga lengan bisa berganti pose dengan halus, mata berkedip, dan mulut bergerak
// saat karakter ini diberi giliran bicara (`bicara`). Tanpa blush di pipi. Semua gerak tubuh tetap LAMBAT (panduan-gerak.md).
import React, {forwardRef, useEffect, useState} from 'react';
import {KotakEdit, angka} from './KotakEdit';
import {Interactive, cancelRender, continueRender, delayRender, getRemotionEnvironment, random, staticFile} from 'remotion';
import {useT} from '../sceneTime';
import {back, clamp01, lerp, ramp} from '../anim';
import {FPS} from '../timing';
import {ENABLE_KARAKTER} from '../flags';
import {VO} from '../script';
import {Titik} from '../gambar';

export type PoseVektor =
  | 'turun'
  | 'menunjuk'
  | 'melambai'
  | 'menjelaskan'
  | 'berpikir'
  | 'setuju'
  | 'presentasi'
  | 'terbuka'
  | 'jempol'
  | 'catat';
export type ModeVektor = 'diam' | 'goyang' | 'hadap';
export type RambutVektor = 'pendek' | 'panjang' | 'kerudung' | 'cepol';
/** 'biasa' = kemeja polos + tali kartu; 'toko' = seragam toko (lengan pendek, pita kuning-merah diagonal, badge nama, kartu jepit). */
export type SeragamVektor = 'biasa' | 'toko' | 'blazer' | 'sweater' | 'satpam';
/** Topi yang MENEMPEL di kepala (ikut angguk, balik, dan gerak badan). Jangan menggambar topi sebagai objek terpisah. */
/** Ekspresi wajah (alis, mata, mulut) — 21 ekspresi utama v2.2.0 + alias kompatibilitas versi sebelumnya. Berganti halus 0,35 detik. */
export type EkspresiVektor =
  | 'netral'
  | 'kedip'
  | 'senyum'
  | 'bicara'
  | 'bicara2'
  | 'berpikir'
  | 'cemas'
  | 'malu'
  | 'kaget'
  | 'menyimak'
  | 'antusias'
  | 'bangga'
  | 'fokus'
  | 'ragu'
  | 'lega'
  | 'empati'
  | 'penasaran'
  | 'yakin'
  | 'lelah'
  | 'tertawa'
  | 'marah'
  | 'senang'
  | 'khawatir'
  | 'serius'
  | 'bingung';

type MataGaya = 'normal' | 'kedip' | 'senyum' | 'tawa' | 'kaget' | 'sipit' | 'lelah' | 'sayu' | 'marah';
type MulutGaya = 'garis' | 'senyumLebar' | 'tawa' | 'senyumMiring' | 'bicara' | 'bulatKecil' | 'kaget' | 'meringis' | 'lega' | 'lelah' | 'marah';

type Wajah = {
  /** alis kiri/kanan layar: geser y ujung luar, ujung dalam (negatif = naik), dan lengkung */
  ak: [number, number, number];
  an: [number, number, number];
  mata: number; // skala mata normal (1 = standar, 1.18 = lebar penasaran)
  mataTutup: number; // 0-1 paksa kedip penuh
  lirik: number; // geser horizontal pupil
  lirikY: number; // geser vertikal pupil (negatif = atas)
  lebar: number; // lebar mulut garis
  senyum: number; // + senyum, - cemas/sedih
  miring: number; // mulut miring tipis
  mataGaya: MataGaya;
  mulutGaya: MulutGaya;
};

const W_DASAR: Wajah = {
  ak: [0, 2, 7],
  an: [0, 2, 7],
  mata: 1,
  mataTutup: 0,
  lirik: 0,
  lirikY: 0,
  lebar: 21,
  senyum: 11,
  miring: 0,
  mataGaya: 'normal',
  mulutGaya: 'garis',
};

const WAJAH_INTI = {
  // --- 10 ekspresi inti (v2.1.0) ---
  netral: {...W_DASAR},
  kedip: {...W_DASAR, mataTutup: 1, mataGaya: 'kedip' as MataGaya, senyum: 9},
  senyum: {...W_DASAR, ak: [-3, -3, 12] as [number, number, number], an: [-3, -3, 12] as [number, number, number], mataGaya: 'senyum' as MataGaya, mulutGaya: 'senyumLebar' as MulutGaya},
  bicara: {...W_DASAR, ak: [-1, 0, 9] as [number, number, number], an: [-1, 0, 9] as [number, number, number], mulutGaya: 'bicara' as MulutGaya},
  bicara2: {...W_DASAR, ak: [0, 1, 8] as [number, number, number], an: [0, 1, 8] as [number, number, number], mulutGaya: 'bulatKecil' as MulutGaya},
  berpikir: {...W_DASAR, ak: [-4, -2, 11] as [number, number, number], an: [4, 5, 2] as [number, number, number], lirik: 4, lebar: 18, senyum: 0},
  cemas: {...W_DASAR, ak: [8, -11, 3] as [number, number, number], an: [8, -11, 3] as [number, number, number], mata: 1.05, lebar: 19, senyum: -12},
  malu: {...W_DASAR, ak: [3, -6, 6] as [number, number, number], an: [3, -6, 6] as [number, number, number], mataGaya: 'senyum' as MataGaya, mulutGaya: 'meringis' as MulutGaya},
  kaget: {...W_DASAR, ak: [-6, -7, 15] as [number, number, number], an: [-6, -7, 15] as [number, number, number], mataGaya: 'kaget' as MataGaya, mulutGaya: 'kaget' as MulutGaya},
  menyimak: {...W_DASAR, ak: [0, 1, 7] as [number, number, number], an: [0, 1, 7] as [number, number, number], mata: 0.98, lirik: 5, lebar: 20, senyum: 9},
  // --- 11 ekspresi tambahan (v2.2.0) ---
  antusias: {...W_DASAR, ak: [-6, -5, 14] as [number, number, number], an: [-6, -5, 14] as [number, number, number], mata: 1.12, mulutGaya: 'senyumLebar' as MulutGaya},
  bangga: {...W_DASAR, ak: [-2, -2, 10] as [number, number, number], an: [-2, -2, 10] as [number, number, number], mataGaya: 'senyum' as MataGaya, mulutGaya: 'senyumMiring' as MulutGaya},
  fokus: {...W_DASAR, ak: [2, 3, 2] as [number, number, number], an: [2, 3, 2] as [number, number, number], mataGaya: 'sipit' as MataGaya, lebar: 18, senyum: 0},
  ragu: {...W_DASAR, ak: [-8, -5, 14] as [number, number, number], an: [4, 5, 2] as [number, number, number], lirik: 4, lirikY: -4, lebar: 17, senyum: 2, miring: 5},
  lega: {...W_DASAR, ak: [4, -6, 6] as [number, number, number], an: [4, -6, 6] as [number, number, number], mataTutup: 1, mataGaya: 'kedip' as MataGaya, mulutGaya: 'lega' as MulutGaya},
  empati: {...W_DASAR, ak: [9, -10, 3] as [number, number, number], an: [9, -10, 3] as [number, number, number], mataGaya: 'sayu' as MataGaya, lebar: 20, senyum: -14},
  penasaran: {...W_DASAR, ak: [-6, -4, 13] as [number, number, number], an: [1, 2, 7] as [number, number, number], mata: 1.18, lirik: 4, lirikY: -1, mulutGaya: 'bulatKecil' as MulutGaya},
  yakin: {...W_DASAR, ak: [1, -1, 5] as [number, number, number], an: [1, -1, 5] as [number, number, number], lebar: 26, senyum: 18},
  lelah: {...W_DASAR, ak: [6, 3, 1] as [number, number, number], an: [6, 3, 1] as [number, number, number], mataGaya: 'lelah' as MataGaya, mulutGaya: 'lelah' as MulutGaya},
  tertawa: {...W_DASAR, ak: [-7, -6, 15] as [number, number, number], an: [-7, -6, 15] as [number, number, number], mataGaya: 'tawa' as MataGaya, mulutGaya: 'tawa' as MulutGaya},
  marah: {...W_DASAR, ak: [-8, 12, 2] as [number, number, number], an: [-8, 12, 2] as [number, number, number], mataGaya: 'marah' as MataGaya, mulutGaya: 'marah' as MulutGaya},
};

const WAJAH: Record<EkspresiVektor, Wajah> = {
  ...WAJAH_INTI,
  // Alias kompatibilitas untuk proyek v1.x/v2.0.0
  senang: WAJAH_INTI.senyum,
  khawatir: WAJAH_INTI.cemas,
  serius: WAJAH_INTI.menyimak,
  bingung: WAJAH_INTI.berpikir,
};

const campur = (a: number, b: number, k: number) => a + (b - a) * k;
const campurWajah = (a: Wajah, b: Wajah, k: number): Wajah => ({
  ak: [campur(a.ak[0], b.ak[0], k), campur(a.ak[1], b.ak[1], k), campur(a.ak[2], b.ak[2], k)],
  an: [campur(a.an[0], b.an[0], k), campur(a.an[1], b.an[1], k), campur(a.an[2], b.an[2], k)],
  mata: campur(a.mata, b.mata, k),
  mataTutup: campur(a.mataTutup, b.mataTutup, k),
  lirik: campur(a.lirik, b.lirik, k),
  lirikY: campur(a.lirikY, b.lirikY, k),
  lebar: campur(a.lebar, b.lebar, k),
  senyum: campur(a.senyum, b.senyum, k),
  miring: campur(a.miring, b.miring, k),
  mataGaya: k >= 0.5 ? b.mataGaya : a.mataGaya,
  mulutGaya: k >= 0.5 ? b.mulutGaya : a.mulutGaya,
});

export type TopiVektor = 'tidak' | 'satpam' | 'pet' | 'helm';

export type WarnaVektor = {
  kulit: string;
  rambut: string; // juga warna kerudung bila rambut = 'kerudung'
  baju: string;
  celana: string;
  sepatu: string;
  aksen: string; // kerah
  tali: string; // tali kartu pengenal (lanyard), bawaan biru
  pita1: string; // seragam toko: pita diagonal (kuning)
  pita2: string; // seragam toko: panel sisi (merah)
};

const WARNA_BAWAAN: WarnaVektor = {
  kulit: '#F1C7A0',
  rambut: '#3A2A22',
  baju: '#1E6FD9',
  celana: '#27303F',
  sepatu: '#1B1B1F',
  aksen: '#FFC20E',
  tali: '#0D3B8C',
  pita1: '#FFC20E',
  pita2: '#E3262E',
};

const WARNA_BLAZER: Partial<WarnaVektor> = {baju: '#26396F', celana: '#1D1D22', sepatu: '#2A2026', rambut: '#6B3A2A', tali: '#2F7FD8'};
const WARNA_SWEATER: Partial<WarnaVektor> = {baju: '#4A3A7C', celana: '#2A2033', sepatu: '#231C26', rambut: '#1C1A1A', tali: '#2F7FD8'};
const WARNA_SATPAM: Partial<WarnaVektor> = {baju: '#22304F', celana: '#1A2238', sepatu: '#111216', rambut: '#1C1A1A', aksen: '#E2B33C'};
/** Aset khusus karakter berseragam (salin dari assets/karakter/ ke public/). */
export const PIN_FILE = 'pin_cinta_karakter.png';
export const LOGO_KARAKTER_FILE = 'logo_indomaret_karakter.png';

/** Tunggu aset gambar seragam termuat sebelum frame dirender (supaya pin dan logo tidak berkedip hilang). */
const useAsetSeragam = (files: string[]) => {
  const [h] = useState(() => (files.length ? delayRender('Memuat aset seragam') : null));
  useEffect(() => {
    if (h === null) return;
    Promise.all(
      files.map(
        (f) =>
          new Promise((res) => {
            const i = new Image();
            i.onload = () => res(null);
            i.onerror = () => {
              const pesan = `Aset seragam tidak ditemukan: public/${f}. Salin dari assets/karakter/ ke public/.`;
              // Saat render: hentikan dengan pesan jelas, supaya video tidak jadi tanpa pin/logo seragam.
              // Di Studio: cukup peringatan, supaya pratinjau tetap bisa dipakai.
              if (getRemotionEnvironment().isRendering) cancelRender(new Error(pesan));
              else console.warn(pesan);
              res(null);
            };
            i.src = staticFile(f);
          }),
      ),
    ).then(() => continueRender(h));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [h]);
};

const WARNA_TOKO: Partial<WarnaVektor> = {baju: '#1F5FC8', celana: '#1E2C5C', sepatu: '#141418', rambut: '#1C1A1A'};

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
  presentasi: {kanan: {a1: 72, a2: 28}, kiri: {a1: 16, a2: -42}},
  terbuka: {kanan: {a1: 54, a2: 38}, kiri: {a1: 54, a2: 38}},
  jempol: {kanan: {a1: 42, a2: -108}, kiri: {a1: 10, a2: 6}},
  catat: {kanan: {a1: 24, a2: -94}, kiri: {a1: 24, a2: -94}},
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
  /**
   * Mulut bergerak mengikuti suara VO. Bawaan MATI (false): hanya karakter yang SUARANYA cocok dengan VO
   * (jenis kelamin sama) yang diberi `bicara`. true = sepanjang scene; [[dari, sampai], ...] (detik scene) = hanya
   * pada kalimat itu, untuk dialog bergantian. Dua karakter tidak pernah bicara pada detik yang sama.
   */
  bicara?: boolean | [number, number][];
  /** Topi yang menempel di kepala: 'satpam' (topi pet satpam dengan lencana) atau 'pet'. */
  topi?: TopiVektor;
  /** Warna topi atau helm (bawaan: biru tua untuk satpam, warna baju untuk pet, kuning untuk helm). */
  warnaTopi?: string;
  /**
   * Ekspresi wajah per kalimat: [{at, ekspresi}] (detik scene). Bawaan 'senang'. Pilih sesuai isi kalimat:
   * kabar baik = senang, masalah = khawatir, kejutan = kaget, instruksi/aturan = serius, pertanyaan/ragu = bingung.
   */
  ekspresi?: {at: number; ekspresi: EkspresiVektor}[];
  /** Kacamata yang menempel di wajah (ikut angguk dan berbalik). */
  kacamata?: boolean;
  /**
   * Logo di dada baju (seragam 'biasa' atau 'satpam'): nama file di public/, dari pengguna. JANGAN menggambar tiruan logo;
   * minta file logonya ke pengguna. Logo tidak terbalik saat karakter berbalik.
   */
  logoBaju?: string;
  /** Logo di depan topi atau helm: nama file di public/, dari pengguna. */
  logoTopi?: string;
  masuk?: number;
  keluar?: number | null;
  garis?: boolean;
  bayangan?: boolean;
  /** Benih acak untuk waktu kedip (beda per karakter). */
  seed?: string;
  /** Jenis pakaian. Bawaan 'biasa'. */
  seragam?: SeragamVektor;
};

/** Titik ujung tangan kanan (sisi hadap) di kanvas untuk pose tertentu (mis. untuk menaruh benda di tangan). */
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

const BADAN_TOKO = 'M -60 -772 Q -128 -760 -134 -730 Q -136 -560 -116 -390 Q 0 -378 116 -390 Q 136 -560 134 -730 Q 128 -760 60 -772 Q 0 -790 -60 -772 Z';

const campurLengan = (a: Lengan, b: Lengan, k: number): Lengan => ({a1: lerp(a.a1, b.a1, k), a2: lerp(a.a2, b.a2, k)});

/** Dalam detik absolut video: apakah narasi sedang berbicara, dan seberapa jauh dari tepi cue (untuk buka-tutup halus). */
const sedangBicara = (abs: number): number => {
  for (const c of VO.cues) {
    if (abs >= c.from && abs <= c.to) return clamp01(Math.min(abs - c.from, c.to - abs) / 0.12);
  }
  return 0;
};

const LenganSvg: React.FC<{sisi: 1 | -1; l: Lengan; warna: WarnaVektor; ayun: number; ayunBawah?: number; pendek?: string; manset?: string}> = ({sisi, l, warna, ayun, ayunBawah = 0, pendek, manset}) => {
  // sisi 1 = kanan layar. SVG rotate positif = searah jarum jam; "ke luar" untuk kanan = berlawanan.
  const r1 = -sisi * (l.a1 + ayun);
  const r2 = -sisi * (l.a2 + ayunBawah);
  const telapak = (
    <g>
      <ellipse cx={0} cy={LENGAN_BAWAH + 10} rx={24} ry={28} fill={warna.kulit} />
      <ellipse cx={-sisi * 20} cy={LENGAN_BAWAH + 2} rx={9} ry={15} fill={warna.kulit} transform={`rotate(${sisi * 28} ${-sisi * 20} ${LENGAN_BAWAH + 2})`} />
      <path d={`M -15 ${LENGAN_BAWAH + 20} Q 0 ${LENGAN_BAWAH + 34} 15 ${LENGAN_BAWAH + 20}`} fill="none" stroke="#000" strokeOpacity={0.14} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
  if (pendek) {
    return (
      <g transform={`translate(${sisi * BAHU_X} ${BAHU_Y}) rotate(${r1})`}>
        <rect x={-24} y={-10} width={48} height={LENGAN_ATAS + 20} rx={24} fill={warna.kulit} />
        <rect x={-24} y={-10} width={12} height={LENGAN_ATAS + 20} rx={6} fill="#000" opacity={0.1} />
        <g transform={`translate(0 ${LENGAN_ATAS}) rotate(${r2})`}>
          <rect x={-23} y={-12} width={46} height={LENGAN_BAWAH + 4} rx={23} fill={warna.kulit} />
          {telapak}
        </g>
        <path d="M -36 -14 Q 0 -30 36 -14 L 40 108 Q 0 118 -40 108 Z" fill={pendek} />
        <path d="M -40 104 Q 0 114 40 104" fill="none" stroke="#000" strokeOpacity={0.18} strokeWidth={6} />
      </g>
    );
  }
  return (
    <g transform={`translate(${sisi * BAHU_X} ${BAHU_Y}) rotate(${r1})`}>
      <rect x={-27} y={-10} width={54} height={LENGAN_ATAS + 20} rx={27} fill={warna.baju} />
      <rect x={-27} y={-10} width={14} height={LENGAN_ATAS + 20} rx={7} fill="#000" opacity={0.15} />
      <rect x={14} y={-6} width={7} height={LENGAN_ATAS + 10} rx={4} fill="#FFF" opacity={0.14} />
      <g transform={`translate(0 ${LENGAN_ATAS}) rotate(${r2})`}>
        <rect x={-23} y={-8} width={46} height={LENGAN_BAWAH} rx={23} fill={warna.baju} />
        <rect x={-23} y={-8} width={12} height={LENGAN_BAWAH} rx={6} fill="#000" opacity={0.12} />
        {manset && <rect x={-24} y={LENGAN_BAWAH - 26} width={48} height={20} rx={8} fill={manset} />}
        {telapak}
      </g>
    </g>
  );
};

/** Badan pakaian kantor (office policy / formal casual): blazer + kemeja, atau sweater + kerah kemeja. Lanyard biru + kartu, pin CINTA dari aset. */
const BadanKantor: React.FC<{jenis: 'blazer' | 'sweater'; warna: WarnaVektor; cermin: number}> = ({jenis, warna, cermin}) => {
  const gelap = 'rgba(0,0,0,0.22)';
  const tali = (
    <>
      {/* Lanyard biru Indomaret Group dengan teks "INDOMARET GROUP" sesuai referensi */}
      <path d="M -34 -770 L -8 -628 M 34 -770 L 8 -628" stroke="#1265AC" strokeWidth={15} strokeLinecap="round" fill="none" />
      <g transform={`scale(${cermin} 1)`}>
        <text
          x={-21}
          y={-699}
          fill="#FFFFFF"
          fontSize={7.8}
          fontWeight={700}
          fontFamily="sans-serif"
          letterSpacing={0.6}
          textAnchor="middle"
          dominantBaseline="central"
          transform="rotate(79.6 -21 -699)"
        >
          INDOMARET GROUP
        </text>
        <text
          x={21}
          y={-699}
          fill="#FFFFFF"
          fontSize={7.8}
          fontWeight={700}
          fontFamily="sans-serif"
          letterSpacing={0.6}
          textAnchor="middle"
          dominantBaseline="central"
          transform="rotate(-79.6 21 -699)"
        >
          INDOMARET GROUP
        </text>
      </g>
      {/* Pengait logam (lobster clasp) silver-gelap */}
      <rect x={-10} y={-632} width={20} height={11} rx={3} fill="#0F4E8A" />
      <circle cx={0} cy={-616} r={6} fill="none" stroke="#94A3B8" strokeWidth={3.5} />
      <path d="M -5 -611 L -4 -595 Q 0 -590 4 -595 L 5 -611 Z" fill="#64748B" stroke="#CBD5E1" strokeWidth={1.5} />
      {/* Casing plastik bening buram (frosted holder) */}
      <rect x={-35} y={-594} width={70} height={92} rx={9} fill="rgba(226,232,240,0.42)" stroke="#94A3B8" strokeWidth={2.5} />
      <rect x={-10} y={-591} width={20} height={4} rx={2} fill="#475569" opacity={0.55} />
      {/* Kartu ID putih di dalam casing */}
      <rect x={-30} y={-584} width={60} height={77} rx={5} fill="#FFFFFF" />
      {/* Aksen garis diagonal biru muda pojok kiri atas & lingkaran latar foto */}
      <path d="M -30 -584 L -6 -584 L -30 -560 Z" fill="#D6E4F0" />
      <circle cx={2} cy={-542} r={19} fill="#DCEAF7" />
      {/* Logo Indomaret asli (terkunci agar tidak terbalik saat berbalik arah) */}
      <g transform={`scale(${cermin} 1)`}>
        <image href={staticFile('logo_indomaret_karakter.png')} x={-19} y={-581} width={38} height={14} preserveAspectRatio="xMidYMid meet" />
      </g>
      {/* Siluet foto karyawan */}
      <circle cx={0} cy={-551} r={8.5} fill="#E9B48F" />
      <path d="M -8 -556 Q 0 -564 8 -556 Q 8 -561 0 -562 Q -8 -561 -8 -556 Z" fill="#2A2628" />
      <path d="M -16 -527 Q -15 -541 0 -541 Q 15 -541 16 -527 Z" fill="#525B6B" />
      {/* Baris nama biru tua & NIK tipis di bagian bawah */}
      <rect x={-20} y={-521} width={40} height={4.5} rx={2} fill="#0F3D7A" />
      <rect x={-12} y={-514} width={24} height={3} rx={1.5} fill="#64748B" />
    </>
  );
  const pin = (
    <g transform={`translate(-84 0) scale(1 1) translate(84 0)`}>
      <image href={staticFile(PIN_FILE)} x={-102} y={-702} width={36} height={48} preserveAspectRatio="xMidYMid meet" />
    </g>
  );
  if (jenis === 'blazer') {
    const badan = 'M -60 -772 Q -126 -762 -132 -728 Q -134 -560 -114 -380 Q 0 -368 114 -380 Q 134 -560 132 -728 Q 126 -762 60 -772 Q 0 -790 -60 -772 Z';
    return (
      <>
        <rect x={-30} y={-812} width={60} height={70} rx={20} fill={warna.kulit} />
        <path d={badan} fill={warna.baju} />
        {/* kemeja biru muda di bukaan blazer, lalu celana di bawah kancing */}
        <path d="M -44 -770 L 44 -770 L 40 -452 L -40 -452 Z" fill="#CFE0F5" />
        <path d="M -40 -452 L 40 -452 L 30 -368 L -30 -368 Z" fill={warna.celana} />
        <path d="M -40 -452 L 40 -452" stroke={gelap} strokeWidth={4} />
        {/* kerah kemeja putih */}
        <path d="M -30 -790 L 0 -722 L 30 -790 Z" fill={warna.kulit} />
        <path d="M -34 -786 Q -24 -750 -2 -718 L -62 -728 Q -58 -770 -34 -786 Z" fill="#FFFFFF" stroke="#C9D3E0" strokeWidth={3} strokeLinejoin="round" />
        <path d="M 34 -786 Q 24 -750 2 -718 L 62 -728 Q 58 -770 34 -786 Z" fill="#FFFFFF" stroke="#C9D3E0" strokeWidth={3} strokeLinejoin="round" />
        {tali}
        {/* kerah jas (lapel) */}
        <path d="M -58 -772 L -46 -452 L -64 -452 L -96 -640 L -76 -664 L -92 -700 Z" fill={warna.baju} stroke={gelap} strokeWidth={4} strokeLinejoin="round" />
        <path d="M 58 -772 L 46 -452 L 64 -452 L 96 -640 L 76 -664 L 92 -700 Z" fill={warna.baju} stroke={gelap} strokeWidth={4} strokeLinejoin="round" />
        {/* saku */}
        <path d="M -112 -470 L -72 -470 M 72 -470 L 112 -470" stroke={gelap} strokeWidth={4} strokeLinecap="round" />
        {pin}
      </>
    );
  }
  const badan = 'M -60 -770 Q -126 -762 -132 -728 Q -134 -560 -110 -404 Q 0 -392 110 -404 Q 134 -560 132 -728 Q 126 -762 60 -770 Q 0 -788 -60 -770 Z';
  return (
    <>
      <path d={badan} fill={warna.baju} />
      {/* karet bawah sweater */}
      <path d="M -113 -430 Q 0 -418 113 -430 L 110 -404 Q 0 -392 -110 -404 Z" fill="rgba(0,0,0,0.16)" />
      {/* kemeja gelap di dalam leher sweater (di belakang leher) */}
      <path d="M -56 -774 Q 0 -732 56 -774 L 40 -796 L -40 -796 Z" fill="#3A3550" />
      <rect x={-30} y={-812} width={60} height={62} rx={20} fill={warna.kulit} />
      <path d="M -30 -770 L 0 -744 L 30 -770 Z" fill={warna.kulit} />
      {/* daun kerah kemeja, rebah ke bawah */}
      <path d="M -36 -790 L -4 -744 L -60 -752 Q -58 -776 -36 -790 Z" fill="#3A3550" stroke="rgba(0,0,0,0.3)" strokeWidth={3} strokeLinejoin="round" />
      <path d="M 36 -790 L 4 -744 L 60 -752 Q 58 -776 36 -790 Z" fill="#3A3550" stroke="rgba(0,0,0,0.3)" strokeWidth={3} strokeLinejoin="round" />
      {/* rib leher bulat sweater */}
      <path d="M -54 -762 Q 0 -722 54 -762" fill="none" stroke="#3B2D66" strokeWidth={12} strokeLinecap="butt" />
      {tali}
      {pin}
    </>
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
  bicara = false,
  topi = 'tidak',
  warnaTopi,
  kacamata = false,
  ekspresi = [],
  logoBaju,
  logoTopi,
  masuk = 0,
  keluar,
  garis = false,
  bayangan = true,
  seed = 'vektor',
  seragam = 'biasa',
}) => {
  const {t, slot} = useT();
  useAsetSeragam([
    ...(seragam === 'toko' ? [LOGO_KARAKTER_FILE, PIN_FILE] : seragam === 'blazer' || seragam === 'sweater' ? [PIN_FILE] : []),
    ...(logoBaju ? [logoBaju] : []),
    ...(logoTopi && topi !== 'tidak' ? [logoTopi] : []),
  ]);
  const toko = seragam === 'toko';
  const kantor = seragam === 'blazer' || seragam === 'sweater';
  const satpam = seragam === 'satpam';
  const warna: WarnaVektor = {...WARNA_BAWAAN, ...(toko ? WARNA_TOKO : seragam === 'blazer' ? WARNA_BLAZER : seragam === 'sweater' ? WARNA_SWEATER : satpam ? WARNA_SATPAM : {}), ...(rambut === 'kerudung' ? {rambut: '#6B4E9B'} : {}), ...warnaProp};

  // --- pose lengan (peralihan halus + overshoot tipis & ayunan bicara alami) ---
  const urutPose = [...pose].sort((a, b) => a.at - b.at);
  let kanan = POSE.turun.kanan;
  let kiri = POSE.turun.kiri;
  let kLambai = 0;
  let kBicaraPose = 0;
  for (const p of urutPose) {
    const k = p.at < 0 ? ramp(t, p.at, p.at + PERALIHAN_POSE) : back(t, p.at, p.at + PERALIHAN_POSE, 1.15);
    kanan = campurLengan(kanan, POSE[p.pose].kanan, k);
    kiri = campurLengan(kiri, POSE[p.pose].kiri, k);
    const kSmooth = ramp(t, p.at, p.at + PERALIHAN_POSE);
    kLambai = lerp(kLambai, p.pose === 'melambai' ? 1 : 0, kSmooth);
    kBicaraPose = lerp(
      kBicaraPose,
      p.pose === 'menjelaskan' || p.pose === 'menunjuk' || p.pose === 'presentasi' || p.pose === 'terbuka' ? 1 : 0,
      kSmooth,
    );
  }
  // lambaian & ayunan bicara dihitung setelah kBicara tersedia (di bawah)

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
  const bob = 0;
  const putar = 0;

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
  const dalamGiliran = bicara === true || (Array.isArray(bicara) && bicara.some(([a, b]) => t >= a && t <= b));
  const kBicara = dalamGiliran ? sedangBicara(abs) : 0;
  // lambaian pelan (siklus 1,6 detik, ±12°) hanya saat pose melambai + micro-gesture lengan bawah saat bicara
  const ayunKanan = Math.sin((2 * Math.PI * t) / 1.6) * 12 * kLambai;
  const ayunBawahBicara = kBicaraPose * kBicara * Math.sin((2 * Math.PI * t) / 2.2) * 5;
  const lirikDasar = st.lean !== 0 ? Math.sign(st.lean) * 4 * (arah === 'kiri' ? -1 : 1) : 0;
  // --- ekspresi wajah (21 ekspresi, peralihan halus 0,35 detik) ---
  let wajah = WAJAH.netral;
  for (const e of [...ekspresi].sort((a, b) => a.at - b.at)) {
    const targetWajah = WAJAH[e.ekspresi] ?? WAJAH.netral;
    wajah = campurWajah(wajah, targetWajah, ramp(t, e.at, e.at + 0.35));
  }
  const lirikX = lirikDasar + wajah.lirik;
  const lirikY = wajah.lirikY;
  const kedipPenuh = Math.max(kedip, wajah.mataTutup);
  const buka = kBicara * (0.35 + 0.65 * Math.abs(Math.sin(abs * Math.PI * 3.1)) * (0.7 + 0.3 * Math.sin(abs * 5.3)));
  const bulatBicara = kBicara > 0.05 ? Math.max(0, Math.sin(abs * Math.PI * 2.15)) : 0;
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
    ) : rambut === 'cepol' ? (
      <circle cx={112} cy={-925} r={40} fill={warna.rambut} />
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
            <path d="M -100 -430 L 100 -430 Q 102 -320 88 -36 L 14 -36 Q 10 -250 0 -322 Q -10 -250 -14 -36 L -88 -36 Q -102 -320 -100 -430 Z" fill={warna.celana} />
            <path d="M -102 -4 Q -104 -40 -62 -42 L -22 -42 Q -10 -42 -10 -28 L -10 -4 Z" fill={warna.sepatu} />
            <path d="M 102 -4 Q 104 -40 62 -42 L 22 -42 Q 10 -42 10 -28 L 10 -4 Z" fill={warna.sepatu} />
            {/* lengan kiri (di belakang badan) */}
            <LenganSvg sisi={-1} l={kiri} warna={warna} ayun={0} pendek={toko ? (cermin === -1 ? warna.pita2 : warna.baju) : undefined} manset={seragam === 'blazer' ? '#EEF3FA' : seragam === 'sweater' ? '#3B2D66' : undefined} />
            {/* badan + atribut (pin, logo, pita) tidak ikut dicerminkan: posisinya tetap di layar saat karakter berbalik.
                Seragam toko: pita selalu di kanan layar, logo di kiri (sesuai referensi). */}
            <g transform={`scale(${toko ? -cermin : cermin} 1)`}>
            {kantor ? (
              <BadanKantor jenis={seragam as 'blazer' | 'sweater'} warna={warna} cermin={cermin} />
            ) : toko ? (
              <>
                {/* badan seragam (tidak dimasukkan), pita diagonal dan panel sisi */}
                <clipPath id={`badan-${seed}`}>
                  <path d={BADAN_TOKO} />
                </clipPath>
                <path d={BADAN_TOKO} fill={warna.baju} />
                <g clipPath={`url(#badan-${seed})`}>
                  <path d="M -64 -790 L -250 -790 L -250 -370 L -96 -370 Z" fill={warna.pita2} />
                  <path d="M -38 -790 L -64 -790 L -96 -370 L -70 -370 Z" fill={warna.pita1} />
                  <path d="M -140 -380 L 140 -380" stroke="#000" strokeOpacity={0.12} strokeWidth={10} />
                </g>
                {/* kancing */}
                <path d="M 6 -705 L 6 -392" stroke="#000" strokeOpacity={0.18} strokeWidth={5} />
                {[-630, -570, -510, -450].map((cy) => (
                  <circle key={cy} cx={14} cy={cy} r={5} fill="#FFFFFF" opacity={0.85} />
                ))}
                {/* kerah kemeja: kerah belakang di balik leher, leher menyatu dengan bukaan V, dua daun kerah runcing */}
                <path d="M -58 -768 Q -56 -800 0 -806 Q 56 -800 58 -768 L 40 -756 Q 0 -770 -40 -756 Z" fill="#1A4FA8" />
                <path d="M -29 -812 L 29 -812 L 29 -770 L 0 -712 L -29 -770 Z" fill={warna.kulit} strokeLinejoin="round" />
                <path d="M -50 -788 Q -34 -748 -3 -708 L -80 -716 Q -74 -760 -50 -788 Z" fill="#2A6BD6" stroke="#174A9E" strokeWidth={4} strokeLinejoin="round" />
                <path d="M 50 -788 Q 34 -748 3 -708 L 80 -716 Q 74 -760 50 -788 Z" fill="#2A6BD6" stroke="#174A9E" strokeWidth={4} strokeLinejoin="round" />
                {/* logo di dada: aset khusus karakter (public/logo_indomaret_karakter.png), tidak terbalik saat berbalik */}
                <rect x={11} y={-688} width={74} height={27} rx={5} fill="#FFFFFF" />
                <g transform={`translate(48 0) scale(-1 1) translate(-48 0)`}>
                  <image href={staticFile(LOGO_KARAKTER_FILE)} x={13} y={-686.5} width={70} height={24} preserveAspectRatio="xMidYMid meet" />
                </g>
                {/* pin CINTA (public/pin_cinta_karakter.png) di sisi pita */}
                <g transform={`translate(-87 0) scale(-1 1) translate(87 0)`}>
                  <image href={staticFile(PIN_FILE)} x={-105} y={-706} width={36} height={48} preserveAspectRatio="xMidYMid meet" />
                </g>
                {/* kartu pengenal jepit */}
                <rect x={60} y={-636} width={10} height={14} rx={2} fill="#B0B6C0" />
                <rect x={42} y={-624} width={46} height={62} rx={5} fill="#FFFFFF" stroke="#000" strokeOpacity={0.15} strokeWidth={2} />
                <rect x={54} y={-614} width={22} height={24} rx={3} fill={warna.baju} opacity={0.6} />
                <rect x={50} y={-584} width={30} height={4} rx={2} fill="#9AA3B0" />
                <rect x={54} y={-576} width={22} height={4} rx={2} fill="#9AA3B0" />
              </>
            ) : (
              <>
              {/* badan */}
              <path d="M -125 -740 Q -128 -560 -104 -410 L 104 -410 Q 128 -560 125 -740 Q 0 -790 -125 -740 Z" fill={warna.baju} />
              <rect x={-106} y={-440} width={212} height={32} rx={12} fill={satpam ? '#151515' : warna.celana} />
              {satpam && <rect x={-20} y={-442} width={40} height={36} rx={5} fill={warna.aksen} />}
              {/* leher dan kerah */}
              <rect x={-30} y={-805} width={60} height={70} rx={20} fill={warna.kulit} />
              <path d="M -48 -752 L 0 -700 L 48 -752" fill="none" stroke={satpam ? '#151B2C' : warna.aksen} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
              {satpam ? (
                <>
                  {/* seragam satpam: kancing, epolet, lencana emas di dada kiri, papan nama di dada kanan */}
                  <path d="M 0 -700 L 0 -425" stroke="#000" strokeOpacity={0.25} strokeWidth={5} />
                  {[-650, -590, -530, -470].map((cy) => <circle key={cy} cx={8} cy={cy} r={5} fill={warna.aksen} />)}
                  <rect x={-124} y={-756} width={56} height={16} rx={6} fill="#151B2C" transform="rotate(10 -96 -748)" />
                  <rect x={68} y={-756} width={56} height={16} rx={6} fill="#151B2C" transform="rotate(-10 96 -748)" />
                  <path d="M -88 -676 L -70 -686 L -52 -676 L -56 -642 Q -70 -630 -84 -642 Z" fill={warna.aksen} />
                  <rect x={40} y={-670} width={60} height={18} rx={3} fill="#E9EDF3" />
                  {logoBaju && (
                    <g>
                      <image href={staticFile(logoBaju)} x={38} y={-720} width={64} height={40} preserveAspectRatio="xMidYMid meet" />
                    </g>
                  )}
                </>
              ) : (
                <>
                  {/* tali dan kartu pengenal */}
                  <path d="M -30 -745 L 0 -600 L 30 -745" fill="none" stroke={warna.tali} strokeWidth={9} />
                  <rect x={-26} y={-602} width={52} height={66} rx={6} fill="#FFFFFF" />
                  <rect x={-16} y={-590} width={32} height={22} rx={3} fill={warna.baju} opacity={0.5} />
                  {logoBaju && (
                    <g>
                      <image href={staticFile(logoBaju)} x={-108} y={-706} width={64} height={44} preserveAspectRatio="xMidYMid meet" />
                    </g>
                  )}
                </>
              )}
              </>
            )}
            </g>
            {/* kepala */}
            <g transform={`rotate(${angguk} 0 -800)`}>
              {rambut === 'kerudung' ? (
                <ellipse cx={0} cy={kepalaY - 2} rx={90} ry={106} fill={warna.kulit} />
              ) : (
                <>
                  <circle cx={0} cy={kepalaY} r={112} fill={warna.kulit} />
                  {/* Shading 2.5D wajah (volume pipi bawah & rim light kiri atas) */}
                  <path d={`M -112 ${kepalaY} A 112 112 0 0 0 112 ${kepalaY} A 112 86 0 0 1 -112 ${kepalaY} Z`} fill="#000" opacity={0.09} />
                  <path d={`M -92 ${kepalaY - 58} A 104 104 0 0 1 25 ${kepalaY - 102}`} fill="none" stroke="#FFF" strokeOpacity={0.25} strokeWidth={8} strokeLinecap="round" />
                </>
              )}
              {/* Bayangan dagu lembut di leher */}
              <ellipse cx={0} cy={kepalaY + 114} rx={40} ry={12} fill="#000" opacity={0.14} />
              {rambut !== 'kerudung' && <circle cx={-110} cy={kepalaY + 10} r={20} fill={warna.kulit} />}
              {rambut !== 'kerudung' && <circle cx={110} cy={kepalaY + 10} r={20} fill={warna.kulit} />}
              {rambutDepan}
              {topi === 'helm' && (
                <>
                  {/* helm proyek/gudang: kubah menutup ubun-ubun sampai pelipis, tulang tengah, dan pinggiran keliling */}
                  <path d="M -124 -968 Q -132 -1082 0 -1086 Q 132 -1082 124 -968 Z" fill={warnaTopi ?? '#F2B705'} />
                  <path d="M -18 -1084 Q 0 -1088 18 -1084 L 16 -972 L -16 -972 Z" fill="#000" opacity={0.12} />
                  <path d="M -142 -970 Q 0 -990 142 -970 Q 138 -950 0 -948 Q -138 -950 -142 -970 Z" fill={warnaTopi ?? '#F2B705'} />
                  <path d="M -142 -970 Q 0 -990 142 -970 Q 138 -950 0 -948 Q -138 -950 -142 -970 Z" fill="#000" opacity={0.15} />
                  {logoTopi && (
                    <g transform={`scale(${cermin} 1)`}>
                      <image href={staticFile(logoTopi)} x={-44} y={-1044} width={88} height={48} preserveAspectRatio="xMidYMid meet" />
                    </g>
                  )}
                </>
              )}
              {topi !== 'tidak' && topi !== 'helm' && rambut !== 'kerudung' && (
                <>
                  {/* topi pet: mahkota menutup ubun-ubun, pita, dan pet (visor) di atas alis */}
                  <path d="M -112 -980 Q -118 -1058 0 -1062 Q 118 -1058 112 -980 Z" fill={warnaTopi ?? (topi === 'satpam' ? '#22304F' : warna.baju)} />
                  <rect x={-114} y={-994} width={228} height={18} rx={6} fill={topi === 'satpam' ? '#151B2C' : 'rgba(0,0,0,0.25)'} />
                  <path d="M -104 -978 Q 0 -990 104 -978 Q 96 -962 0 -958 Q -96 -962 -104 -978 Z" fill="#111216" />
                  {logoTopi ? (
                    <g transform={`scale(${cermin} 1)`}>
                      <image href={staticFile(logoTopi)} x={-36} y={-1050} width={72} height={44} preserveAspectRatio="xMidYMid meet" />
                    </g>
                  ) : (
                    topi === 'satpam' && <path d="M 0 -1046 L 15 -1034 L 12 -1012 L 0 -1005 L -12 -1012 L -15 -1034 Z" fill="#E2B33C" />
                  )}
                </>
              )}
              {/* alis */}
              <path d={`M -62 ${-950 + wajah.ak[0]} Q -42 ${-951 + (wajah.ak[0] + wajah.ak[1]) / 2 - wajah.ak[2]} -22 ${-952 + wajah.ak[1]}`} fill="none" stroke={warna.rambut} strokeWidth={8} strokeLinecap="round" />
              <path d={`M 22 ${-952 + wajah.an[1]} Q 42 ${-951 + (wajah.an[0] + wajah.an[1]) / 2 - wajah.an[2]} 62 ${-950 + wajah.an[0]}`} fill="none" stroke={warna.rambut} strokeWidth={8} strokeLinecap="round" />
              {/* mata: ragam bentuk mengikuti 21 ekspresi v2.2.2 */}
              {wajah.mataGaya === 'kaget' ? (
                <g>
                  <circle cx={-42} cy={-912} r={19} fill="#FFFFFF" stroke="#201A1D" strokeWidth={3.5} />
                  <circle cx={42} cy={-912} r={19} fill="#FFFFFF" stroke="#201A1D" strokeWidth={3.5} />
                  <circle cx={-42 + lirikX * 0.4} cy={-912} r={7.2} fill="#201A1D" />
                  <circle cx={42 + lirikX * 0.4} cy={-912} r={7.2} fill="#201A1D" />
                  <circle cx={-39 + lirikX * 0.4} cy={-915} r={2.4} fill="#FFFFFF" />
                  <circle cx={45 + lirikX * 0.4} cy={-915} r={2.4} fill="#FFFFFF" />
                </g>
              ) : wajah.mataGaya === 'senyum' ? (
                <g fill="none" stroke="#201A1D" strokeWidth={7} strokeLinecap="round">
                  <path d="M -56 -908 Q -42 -926 -28 -908" />
                  <path d="M 28 -908 Q 42 -926 56 -908" />
                </g>
              ) : wajah.mataGaya === 'tawa' ? (
                <g fill="none" stroke="#201A1D" strokeWidth={7.5} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M -58 -905 Q -42 -929 -26 -908" />
                  <path d="M 26 -908 Q 42 -929 58 -905" />
                </g>
              ) : wajah.mataGaya === 'kedip' || kedipPenuh > 0.65 ? (
                <g fill="none" stroke="#201A1D" strokeWidth={6.5} strokeLinecap="round">
                  <path d="M -56 -914 Q -42 -900 -28 -914" />
                  <path d="M 28 -914 Q 42 -900 56 -914" />
                </g>
              ) : wajah.mataGaya === 'sipit' ? (
                <g>
                  <ellipse cx={-42 + lirikX} cy={-911} rx={13} ry={Math.max(1.5, 10.5 * (1 - kedipPenuh))} fill="#201A1D" />
                  <ellipse cx={42 + lirikX} cy={-911} rx={13} ry={Math.max(1.5, 10.5 * (1 - kedipPenuh))} fill="#201A1D" />
                  {kedipPenuh < 0.5 && (
                    <>
                      <circle cx={-38 + lirikX} cy={-914} r={3.2} fill="#FFFFFF" opacity={0.9} />
                      <circle cx={46 + lirikX} cy={-914} r={3.2} fill="#FFFFFF" opacity={0.9} />
                    </>
                  )}
                  <line x1={-58} y1={-921} x2={-26} y2={-920} stroke={warna.kulit} strokeWidth={6} />
                  <line x1={26} y1={-920} x2={58} y2={-921} stroke={warna.kulit} strokeWidth={6} />
                </g>
              ) : wajah.mataGaya === 'lelah' ? (
                <g>
                  <ellipse cx={-42 + lirikX} cy={-910} rx={12.5} ry={13} fill="#201A1D" />
                  <ellipse cx={42 + lirikX} cy={-910} rx={12.5} ry={13} fill="#201A1D" />
                  <rect x={-58} y={-928} width={32} height={16} fill={warna.kulit} />
                  <rect x={26} y={-928} width={32} height={16} fill={warna.kulit} />
                  <line x1={-56} y1={-912} x2={-28} y2={-912} stroke="#201A1D" strokeWidth={4.5} strokeLinecap="round" />
                  <line x1={28} y1={-912} x2={56} y2={-912} stroke="#201A1D" strokeWidth={4.5} strokeLinecap="round" />
                </g>
              ) : wajah.mataGaya === 'sayu' ? (
                <g>
                  <ellipse cx={-42 + lirikX} cy={-910} rx={12} ry={Math.max(1.5, 14.5 * (1 - kedipPenuh))} fill="#201A1D" />
                  <ellipse cx={42 + lirikX} cy={-910} rx={12} ry={Math.max(1.5, 14.5 * (1 - kedipPenuh))} fill="#201A1D" />
                  {kedipPenuh < 0.5 && (
                    <>
                      <circle cx={-46 + lirikX} cy={-915} r={4.5} fill="#FFFFFF" opacity={0.92} />
                      <circle cx={38 + lirikX} cy={-915} r={4.5} fill="#FFFFFF" opacity={0.92} />
                      <circle cx={-38 + lirikX} cy={-905} r={2.2} fill="#FFFFFF" opacity={0.65} />
                      <circle cx={46 + lirikX} cy={-905} r={2.2} fill="#FFFFFF" opacity={0.65} />
                    </>
                  )}
                </g>
              ) : wajah.mataGaya === 'marah' ? (
                <g>
                  <ellipse cx={-42 + lirikX} cy={-910} rx={13} ry={Math.max(1.5, 13.5 * (1 - kedipPenuh))} fill="#201A1D" />
                  <ellipse cx={42 + lirikX} cy={-910} rx={13} ry={Math.max(1.5, 13.5 * (1 - kedipPenuh))} fill="#201A1D" />
                  {kedipPenuh < 0.5 && (
                    <>
                      <circle cx={-39 + lirikX} cy={-913} r={3.4} fill="#FFFFFF" opacity={0.9} />
                      <circle cx={45 + lirikX} cy={-913} r={3.4} fill="#FFFFFF" opacity={0.9} />
                    </>
                  )}
                  <path d="M -58 -927 L -24 -916 L -24 -929 Z" fill={warna.kulit} />
                  <path d="M 58 -927 L 24 -916 L 24 -929 Z" fill={warna.kulit} />
                </g>
              ) : (
                <>
                  <ellipse cx={-42 + lirikX} cy={-912 + lirikY} rx={12 * Math.min(1.2, wajah.mata)} ry={Math.max(1.5, 16 * wajah.mata * (1 - kedipPenuh))} fill="#201A1D" />
                  <ellipse cx={42 + lirikX} cy={-912 + lirikY} rx={12 * Math.min(1.2, wajah.mata)} ry={Math.max(1.5, 16 * wajah.mata * (1 - kedipPenuh))} fill="#201A1D" />
                  {kedipPenuh < 0.5 && (
                    <>
                      <circle cx={-38 + lirikX} cy={-918 + lirikY} r={4.2 * Math.min(1.15, wajah.mata)} fill="#FFFFFF" opacity={0.92 * (1 - kedipPenuh)} />
                      <circle cx={46 + lirikX} cy={-918 + lirikY} r={4.2 * Math.min(1.15, wajah.mata)} fill="#FFFFFF" opacity={0.92 * (1 - kedipPenuh)} />
                    </>
                  )}
                </>
              )}
              {/* garis hidung manusiawi tipis */}
              <path d="M -2 -892 Q 6 -878 -3 -872" fill="none" stroke="#000" strokeOpacity={0.18} strokeWidth={4.5} strokeLinecap="round" />
              {kacamata && (
                <g fill="rgba(255,255,255,0.18)" stroke="#1E1E24" strokeWidth={7} strokeLinejoin="round">
                  {/* kacamata menempel di wajah: dua lensa, jembatan, dan gagang ke telinga */}
                  <rect x={-78} y={-940} width={68} height={54} rx={18} />
                  <rect x={10} y={-940} width={68} height={54} rx={18} />
                  <path d="M -10 -918 Q 0 -926 10 -918" fill="none" />
                  <path d="M -78 -920 L -108 -926" fill="none" />
                  <path d="M 78 -920 L 108 -926" fill="none" />
                </g>
              )}
              {/* mulut: 21 ekspresi + lip-sync bergantian bicara (A/E) & bicara2 (O/U) */}
              {buka > 0.05 ? (
                bulatBicara > 0.62 ? (
                  <g>
                    <ellipse cx={0} cy={-845} rx={10 + 4 * buka} ry={11 + 5 * buka} fill="#6E2428" />
                    <ellipse cx={0} cy={-838} rx={6} ry={3.5} fill="#E07A82" opacity={0.85} />
                  </g>
                ) : (
                  <g>
                    <path d={`M -22 -854 Q 0 -852 22 -854 Q 20 ${-846 + 24 * buka} 0 ${-844 + 26 * buka} Q -20 ${-846 + 24 * buka} -22 -854 Z`} fill="#6E2428" />
                    <rect x={-14} y={-854} width={28} height={6} rx={2.5} fill="#FFFFFF" opacity={0.92} />
                    {buka > 0.35 && <ellipse cx={0} cy={-846 + 18 * buka} rx={10} ry={4.5} fill="#E07A82" opacity={0.9} />}
                  </g>
                )
              ) : wajah.mulutGaya === 'senyumLebar' ? (
                <g>
                  <path d="M -30 -858 Q 0 -855 30 -858 Q 27 -828 0 -826 Q -27 -828 -30 -858 Z" fill="#6E2428" />
                  <path d="M -23 -857 L 23 -857 L 20 -849 L -20 -849 Z" fill="#FFFFFF" />
                  <ellipse cx={0} cy={-834} rx={14} ry={6.5} fill="#E07A82" />
                </g>
              ) : wajah.mulutGaya === 'tawa' ? (
                <g>
                  <path d="M -34 -860 Q 0 -856 34 -860 Q 32 -820 0 -818 Q -32 -820 -34 -860 Z" fill="#6E2428" />
                  <path d="M -27 -858 L 27 -858 L 24 -848 L -24 -848 Z" fill="#FFFFFF" />
                  <ellipse cx={0} cy={-828} rx={17} ry={8} fill="#E07A82" />
                </g>
              ) : wajah.mulutGaya === 'senyumMiring' ? (
                <path d="M -22 -849 Q 4 -838 28 -858" fill="none" stroke="#6E2428" strokeWidth={7.5} strokeLinecap="round" />
              ) : wajah.mulutGaya === 'meringis' ? (
                <g>
                  <rect x={-25} y={-855} width={50} height={17} rx={8.5} fill="#FFFFFF" stroke="#6E2428" strokeWidth={4} />
                  <line x1={-21} y1={-846.5} x2={21} y2={-846.5} stroke="#6E2428" strokeWidth={2.2} opacity={0.65} />
                </g>
              ) : wajah.mulutGaya === 'bicara' ? (
                <g>
                  <path d="M -21 -855 Q 0 -853 21 -855 Q 19 -830 0 -829 Q -19 -830 -21 -855 Z" fill="#6E2428" />
                  <rect x={-13} y={-854.5} width={26} height={6} rx={2} fill="#FFFFFF" />
                  <ellipse cx={0} cy={-835} rx={10} ry={5} fill="#E07A82" />
                </g>
              ) : wajah.mulutGaya === 'bulatKecil' ? (
                <g>
                  <ellipse cx={0} cy={-845} rx={12} ry={13.5} fill="#6E2428" />
                  <ellipse cx={0} cy={-837} rx={6.5} ry={3.5} fill="#E07A82" opacity={0.85} />
                </g>
              ) : wajah.mulutGaya === 'kaget' ? (
                <g>
                  <ellipse cx={0} cy={-844} rx={13} ry={16} fill="#6E2428" />
                  <ellipse cx={0} cy={-834} rx={7} ry={4} fill="#E07A82" opacity={0.8} />
                </g>
              ) : wajah.mulutGaya === 'lega' ? (
                <g>
                  <path d="M -18 -852 Q 0 -838 18 -852 Q 10 -833 0 -833 Q -10 -833 -18 -852 Z" fill="#6E2428" />
                  <ellipse cx={0} cy={-838} rx={7} ry={3.5} fill="#E07A82" opacity={0.85} />
                </g>
              ) : wajah.mulutGaya === 'lelah' ? (
                <ellipse cx={0} cy={-847} rx={15} ry={6.5} fill="#6E2428" />
              ) : wajah.mulutGaya === 'marah' ? (
                <g>
                  <path d="M -24 -840 Q 0 -860 24 -840 Q 20 -834 0 -842 Q -20 -834 -24 -840 Z" fill="#6E2428" />
                  <path d="M -23 -841 Q 0 -859 23 -841" fill="none" stroke="#6E2428" strokeWidth={6.5} strokeLinecap="round" />
                </g>
              ) : (
                <path
                  d={`M ${-wajah.lebar} ${-852 + wajah.miring - wajah.senyum / 4} Q 0 ${-852 + wajah.senyum * 0.75} ${wajah.lebar} ${-852 - wajah.miring - wajah.senyum / 4}`}
                  fill="none"
                  stroke="#6E2428"
                  strokeWidth={7.5}
                  strokeLinecap="round"
                />
              )}
            </g>
            {/* lengan kanan (sisi hadap, di depan badan) + micro-gesture saat bicara */}
            <LenganSvg sisi={1} l={kanan} warna={warna} ayun={ayunKanan} ayunBawah={ayunBawahBicara} pendek={toko ? (cermin === 1 ? warna.pita2 : warna.baju) : undefined} manset={seragam === 'blazer' ? '#EEF3FA' : seragam === 'sweater' ? '#3B2D66' : undefined} />
          </g>
        </svg>
      </div>
    </>
  );
};

const KarakterVektorInner = forwardRef<HTMLDivElement, KarakterVektorProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => {
  if (!ENABLE_KARAKTER) return null;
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
