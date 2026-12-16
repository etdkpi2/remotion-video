// Latar perkantoran buatan kode (SVG flat 1920x1080), untuk scene dengan karakter kantor atau seragam.
// 10 varian. Lantai mulai di y 700, jadi kaki karakter (y 900-1000) berdiri di lantai depan.
// Tidak ada teks di latar (semua teks lewat <Teks>). Gerak hanya awan pelan di jendela.
// Warna bisa disesuaikan dengan palet gaya lewat prop `palet`.
import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {useT} from '../sceneTime';
import {LOGO_FILE} from '../flags';

export type VarianKantor =
  | 'ruang-kerja'
  | 'kubikel'
  | 'ruang-rapat'
  | 'lobi'
  | 'pantry'
  | 'ruang-manajer'
  | 'ruang-pelatihan'
  | 'lorong'
  | 'ruang-arsip'
  | 'area-santai';

export const VARIAN_KANTOR: VarianKantor[] = [
  'ruang-kerja',
  'kubikel',
  'ruang-rapat',
  'lobi',
  'pantry',
  'ruang-manajer',
  'ruang-pelatihan',
  'lorong',
  'ruang-arsip',
  'area-santai',
];

export type PaletKantor = {
  dinding: string;
  dinding2: string;
  lantai: string;
  lantai2: string;
  kayu: string;
  kayuGelap: string;
  aksen: string;
  aksen2: string;
  aksen3: string;
};

const BAWAAN: PaletKantor = {
  dinding: '#E9EEF5',
  dinding2: '#DCE4EE',
  lantai: '#C9B79C',
  lantai2: '#BBA88B',
  kayu: '#B98A5E',
  kayuGelap: '#8E6643',
  aksen: '#1F5FC8',
  aksen2: '#FFC20E',
  aksen3: '#E3262E',
};

const T = {
  kaca: '#BFDDF2',
  bingkai: '#7C8796',
  monitor: '#2B2F38',
  layar: '#4E8FD6',
  daun: '#4FA36B',
  daunGelap: '#3B8256',
  pot: '#E9E3D8',
  kursi: '#3D4A63',
  abu: '#C8D3E2',
  putih: '#FFFFFF',
  logam: '#9AA3B0',
};

const LANTAI = 700;

// ---------- bagian kecil ----------
const Jendela: React.FC<{x: number; y: number; w: number; h: number; t: number; id: string}> = ({x, y, w, h, t, id}) => {
  const geser = (t * 6) % (w + 200);
  return (
    <g>
      <clipPath id={`kaca-${id}`}>
        <rect x={x} y={y} width={w} height={h} />
      </clipPath>
      <rect x={x} y={y} width={w} height={h} fill={T.kaca} />
      <g clipPath={`url(#kaca-${id})`}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} x={x + i * (w / 6) - 20} y={y + h * (0.35 + ((i * 37) % 30) / 100)} width={w / 7} height={h} fill={i % 2 ? '#9DBBD6' : '#A9C5DE'} />
        ))}
        <ellipse cx={x - 100 + geser} cy={y + h * 0.18} rx={70} ry={20} fill={T.putih} opacity={0.8} />
      </g>
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={T.bingkai} strokeWidth={10} />
      <path d={`M ${x + w / 2} ${y} L ${x + w / 2} ${y + h} M ${x} ${y + h / 2} L ${x + w} ${y + h / 2}`} stroke={T.bingkai} strokeWidth={6} />
    </g>
  );
};

const Tanaman: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={-30} cy={-120} rx={34} ry={70} fill={T.daun} transform="rotate(-25 -30 -120)" />
    <ellipse cx={30} cy={-125} rx={34} ry={70} fill={T.daunGelap} transform="rotate(25 30 -125)" />
    <ellipse cx={0} cy={-150} rx={30} ry={80} fill={T.daun} />
    <path d="M -45 -60 L 45 -60 L 35 0 L -35 0 Z" fill={T.pot} />
  </g>
);

const Monitor: React.FC<{cx: number; y: number; s?: number}> = ({cx, y, s = 1}) => (
  <g transform={`translate(${cx} ${y}) scale(${s})`}>
    <rect x={-70} y={-110} width={140} height={90} rx={6} fill={T.monitor} />
    <rect x={-62} y={-102} width={124} height={74} rx={3} fill={T.layar} />
    <rect x={-8} y={-20} width={16} height={20} fill={T.monitor} />
    <rect x={-40} y={-6} width={80} height={6} rx={3} fill={T.monitor} />
  </g>
);

const Meja: React.FC<{x: number; y: number; w: number; p: PaletKantor; monitor?: boolean}> = ({x, y, w, p, monitor = true}) => (
  <g>
    {monitor && <Monitor cx={x + w / 2} y={y} />}
    <rect x={x} y={y} width={w} height={18} rx={4} fill={p.kayu} />
    <rect x={x + 12} y={y + 18} width={14} height={120} fill={p.kayuGelap} />
    <rect x={x + w - 26} y={y + 18} width={14} height={120} fill={p.kayuGelap} />
  </g>
);

const Kursi: React.FC<{x: number; y: number; warna?: string}> = ({x, y, warna = T.kursi}) => (
  <g>
    <rect x={x - 40} y={y - 110} width={80} height={90} rx={18} fill={warna} />
    <rect x={x - 46} y={y - 26} width={92} height={22} rx={10} fill={warna} />
    <rect x={x - 5} y={y - 4} width={10} height={40} fill="#555" />
    <path d={`M ${x - 40} ${y + 40} L ${x + 40} ${y + 40}`} stroke="#555" strokeWidth={8} strokeLinecap="round" />
  </g>
);

const Rak: React.FC<{x: number; y: number; p: PaletKantor; w?: number; tingkat?: number}> = ({x, y, p, w = 220, tingkat = 3}) => {
  const warna = [p.aksen, p.aksen3, p.aksen2, T.daun, T.bingkai];
  const n = Math.floor((w - 40) / 26);
  return (
    <g>
      <rect x={x} y={y} width={w} height={tingkat * 96 + 12} fill={p.kayuGelap} />
      {Array.from({length: tingkat}).map((_, i) => (
        <g key={i}>
          <rect x={x + 10} y={y + 10 + i * 96} width={w - 20} height={84} fill="#F3EEE6" />
          {Array.from({length: n}).map((__, j) => (
            <rect key={j} x={x + 20 + j * 26} y={y + 30 + i * 96} width={20} height={64} fill={warna[(i + j) % 5]} />
          ))}
        </g>
      ))}
    </g>
  );
};

const Jam: React.FC<{cx: number; cy: number}> = ({cx, cy}) => (
  <g>
    <circle cx={cx} cy={cy} r={62} fill={T.putih} stroke={T.bingkai} strokeWidth={10} />
    <path d={`M ${cx} ${cy} L ${cx} ${cy - 40} M ${cx} ${cy} L ${cx + 28} ${cy + 14}`} stroke={T.monitor} strokeWidth={7} strokeLinecap="round" />
  </g>
);

const Bingkai: React.FC<{x: number; y: number; w: number; h: number; isi: string}> = ({x, y, w, h, isi}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={T.putih} stroke={T.bingkai} strokeWidth={8} />
    <rect x={x + 16} y={y + 16} width={w - 32} height={h - 32} fill={isi} opacity={0.35} />
  </g>
);

const Papan: React.FC<{x: number; y: number; w: number; h: number; p: PaletKantor}> = ({x, y, w, h, p}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={8} fill={T.putih} stroke={T.bingkai} strokeWidth={8} />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <circle cx={x + 50} cy={y + 60 + i * 60} r={10} fill={[p.aksen3, p.aksen2, T.daun, p.aksen][i]} />
        <rect x={x + 74} y={y + 52 + i * 60} width={w - 140 - (i % 2) * 60} height={16} rx={8} fill={T.abu} />
      </g>
    ))}
  </g>
);

const LayarPresentasi: React.FC<{x: number; y: number; w: number; h: number; p: PaletKantor}> = ({x, y, w, h, p}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={10} fill={T.monitor} />
    <rect x={x + 16} y={y + 16} width={w - 32} height={h - 32} rx={4} fill={T.putih} />
    <rect x={x + 50} y={y + 50} width={w * 0.45} height={26} rx={6} fill={p.aksen} />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={x + 50} y={y + 100 + i * 40} width={w * 0.4 - i * 40} height={16} rx={8} fill={T.abu} />
    ))}
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={x + w * 0.62 + i * 42} y={y + h - 50 - (i + 1) * (h * 0.13)} width={30} height={(i + 1) * (h * 0.13)} fill={[p.aksen, p.aksen2, p.aksen3, T.daun][i]} />
    ))}
  </g>
);

const Sofa: React.FC<{x: number; y: number; w: number; warna?: string}> = ({x, y, w, warna = '#5C6B8A'}) => (
  <g>
    <rect x={x} y={y - 140} width={w} height={70} rx={24} fill={warna} opacity={0.85} />
    <rect x={x} y={y - 100} width={w} height={100} rx={24} fill={warna} />
    <rect x={x - 14} y={y - 110} width={40} height={110} rx={16} fill={warna} />
    <rect x={x + w - 26} y={y - 110} width={40} height={110} rx={16} fill={warna} />
  </g>
);

const Lemari: React.FC<{x: number; y: number; w: number; h: number; laci?: number}> = ({x, y, w, h, laci = 4}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={6} fill="#AEB7C4" />
    {Array.from({length: laci}).map((_, i) => (
      <g key={i}>
        <rect x={x + 10} y={y + 10 + (i * (h - 20)) / laci} width={w - 20} height={(h - 20) / laci - 10} rx={4} fill="#C3CBD6" />
        <rect x={x + w / 2 - 22} y={y + 10 + (i * (h - 20)) / laci + 18} width={44} height={10} rx={5} fill={T.bingkai} />
      </g>
    ))}
  </g>
);

const Ruang: React.FC<{p: PaletKantor; dinding?: string}> = ({p, dinding}) => (
  <>
    <rect width={1920} height={LANTAI} fill={dinding ?? p.dinding} />
    <rect y={LANTAI - 24} width={1920} height={24} fill={p.dinding2} />
    <rect y={LANTAI} width={1920} height={1080 - LANTAI} fill={p.lantai} />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
      <path key={i} d={`M ${i * 300 - 300} 1080 L ${i * 240} ${LANTAI}`} stroke={p.lantai2} strokeWidth={3} />
    ))}
  </>
);

// ---------- varian ----------
const Isi: React.FC<{v: VarianKantor; p: PaletKantor; t: number}> = ({v, p, t}) => {
  switch (v) {
    case 'ruang-kerja':
      return (
        <>
          <Ruang p={p} />
          <Jendela id="a" x={120} y={110} w={520} h={380} t={t} />
          <Jendela id="b" x={1280} y={110} w={520} h={380} t={t + 40} />
          <Jam cx={960} cy={190} />
          <Rak x={850} y={300} p={p} />
          <Meja x={80} y={600} w={360} p={p} />
          <Kursi x={260} y={700} />
          <Meja x={1480} y={600} w={360} p={p} />
          <Kursi x={1660} y={700} />
          <Tanaman x={700} y={700} />
          <Tanaman x={1220} y={700} s={0.9} />
        </>
      );
    case 'kubikel':
      return (
        <>
          <Ruang p={p} />
          <Jendela id="a" x={60} y={90} w={1800} h={300} t={t} />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <Monitor cx={190 + i * 385} y={540} s={0.8} />
              <rect x={20 + i * 385} y={540} width={360} height={160} rx={8} fill={p.aksen} opacity={0.85} />
              <rect x={20 + i * 385} y={540} width={360} height={14} rx={6} fill={T.bingkai} />
              <rect x={340 + i * 385} y={480} width={16} height={220} fill={T.bingkai} />
            </g>
          ))}
        </>
      );
    case 'ruang-rapat':
      return (
        <>
          <Ruang p={p} />
          <LayarPresentasi x={660} y={110} w={600} h={340} p={p} />
          <Jendela id="a" x={100} y={110} w={420} h={380} t={t} />
          <Papan x={1400} y={110} w={420} h={330} p={p} />
          {[560, 760, 960, 1160, 1360].map((cx) => (
            <Kursi key={cx} x={cx} y={640} />
          ))}
          <path d="M 420 640 L 1500 640 L 1560 700 L 360 700 Z" fill={p.kayu} />
          <rect x={360} y={700} width={1200} height={16} fill={p.kayuGelap} />
          <Tanaman x={250} y={700} />
          <Tanaman x={1680} y={700} />
        </>
      );
    case 'lobi':
      return (
        <>
          <Ruang p={p} />
          <rect x={560} y={90} width={800} height={420} rx={16} fill={p.dinding2} />
          <image href={staticFile(LOGO_FILE)} x={680} y={160} width={560} height={196} preserveAspectRatio="xMidYMid meet" />
          <path d="M 600 560 L 1320 560 L 1320 700 L 600 700 Z" fill={T.putih} />
          <rect x={600} y={540} width={720} height={26} rx={6} fill={p.kayu} />
          <rect x={600} y={610} width={720} height={14} fill={p.aksen} />
          <rect x={600} y={630} width={720} height={8} fill={p.aksen2} />
          <rect x={600} y={644} width={720} height={8} fill={p.aksen3} />
          <Jendela id="a" x={90} y={110} w={380} h={400} t={t} />
          <Jendela id="b" x={1450} y={110} w={380} h={400} t={t + 30} />
          <Sofa x={110} y={700} w={340} />
          <Sofa x={1480} y={700} w={340} />
          <Tanaman x={530} y={700} s={1.1} />
          <Tanaman x={1390} y={700} s={1.1} />
        </>
      );
    case 'pantry':
      return (
        <>
          <Ruang p={p} dinding="#F1EDE6" />
          {Array.from({length: 12}).map((_, i) => (
            <rect key={i} x={i * 160} y={380} width={156} height={180} fill="#E4E9EF" stroke="#D3DAE3" strokeWidth={3} />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={260 + i * 230} y={110} width={220} height={210} rx={8} fill={p.kayu} stroke={p.kayuGelap} strokeWidth={6} />
          ))}
          <rect x={200} y={560} width={1000} height={140} fill={p.kayuGelap} />
          <rect x={190} y={548} width={1020} height={24} rx={6} fill="#D9DEE5" />
          <rect x={290} y={430} width={90} height={118} rx={10} fill={T.putih} stroke={T.bingkai} strokeWidth={4} />
          <rect x={300} y={400} width={70} height={40} rx={18} fill={T.kaca} />
          <rect x={520} y={450} width={110} height={98} rx={10} fill={T.monitor} />
          <circle cx={575} cy={480} r={14} fill={p.aksen3} />
          {[p.aksen, p.aksen2, p.aksen3].map((c, i) => (
            <rect key={i} x={720 + i * 50} y={512} width={34} height={36} rx={6} fill={c} />
          ))}
          <rect x={1300} y={260} width={240} height={440} rx={16} fill="#E8ECF1" stroke={T.bingkai} strokeWidth={6} />
          <path d="M 1300 420 L 1540 420" stroke={T.bingkai} strokeWidth={6} />
          <rect x={1500} y={300} width={12} height={90} rx={6} fill={T.logam} />
          <rect x={1500} y={450} width={12} height={140} rx={6} fill={T.logam} />
          <Jendela id="a" x={1600} y={110} w={260} h={300} t={t} />
          <Tanaman x={1720} y={700} s={0.9} />
        </>
      );
    case 'ruang-manajer':
      return (
        <>
          <Ruang p={p} dinding="#E4E8EE" />
          <Jendela id="a" x={1180} y={90} w={640} h={420} t={t} />
          <Rak x={110} y={230} p={p} w={330} tingkat={4} />
          <Bingkai x={560} y={140} w={180} h={130} isi={p.aksen2} />
          <Bingkai x={780} y={140} w={180} h={130} isi={p.aksen} />
          <Kursi x={930} y={560} warna="#2E2A33" />
          <Monitor cx={780} y={560} />
          <rect x={620} y={560} width={620} height={26} rx={6} fill={p.kayuGelap} />
          <rect x={640} y={586} width={580} height={114} fill={p.kayu} />
          <rect x={1080} y={530} width={90} height={30} rx={4} fill={T.putih} />
          <Tanaman x={1300} y={700} s={0.85} />
        </>
      );
    case 'ruang-pelatihan':
      return (
        <>
          <Ruang p={p} />
          <rect x={360} y={100} width={1200} height={360} rx={10} fill={T.putih} stroke={T.bingkai} strokeWidth={10} />
          <path d="M 440 200 Q 560 150 680 210 T 920 200" fill="none" stroke={p.aksen} strokeWidth={8} strokeLinecap="round" />
          <rect x={440} y={260} width={380} height={16} rx={8} fill={T.abu} />
          <rect x={440} y={300} width={300} height={16} rx={8} fill={T.abu} />
          <circle cx={1180} cy={270} r={90} fill="none" stroke={p.aksen3} strokeWidth={10} />
          <path d="M 1180 270 L 1180 180 A 90 90 0 0 1 1265 300 Z" fill={p.aksen2} />
          <rect x={360} y={460} width={1200} height={14} fill={T.bingkai} />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={150 + i * 430} y={600} width={340} height={20} rx={5} fill={p.kayu} />
              <rect x={165 + i * 430} y={620} width={12} height={80} fill={p.kayuGelap} />
              <rect x={463 + i * 430} y={620} width={12} height={80} fill={p.kayuGelap} />
              <rect x={210 + i * 430} y={570} width={70} height={30} rx={4} fill={T.monitor} />
            </g>
          ))}
          <Jendela id="a" x={40} y={110} w={260} h={330} t={t} />
          <Jendela id="b" x={1620} y={110} w={260} h={330} t={t + 30} />
        </>
      );
    case 'lorong':
      return (
        <>
          <rect width={1920} height={1080} fill={p.dinding} />
          <path d="M 0 0 L 760 300 L 760 640 L 0 1080 Z" fill={p.dinding2} />
          <path d="M 1920 0 L 1160 300 L 1160 640 L 1920 1080 Z" fill={p.dinding2} />
          <path d="M 0 1080 L 760 640 L 1160 640 L 1920 1080 Z" fill={p.lantai} />
          <path d="M 0 0 L 760 300 L 1160 300 L 1920 0 Z" fill="#F4F6F9" />
          <rect x={860} y={120} width={200} height={18} rx={9} fill={T.putih} />
          <rect x={890} y={220} width={140} height={14} rx={7} fill={T.putih} />
          <path d="M 120 160 L 330 250 L 330 790 L 120 900 Z" fill={p.kayu} />
          <path d="M 470 290 L 600 340 L 600 690 L 470 740 Z" fill={p.kayu} />
          <path d="M 1800 160 L 1590 250 L 1590 790 L 1800 900 Z" fill={p.kayu} />
          <path d="M 1450 290 L 1320 340 L 1320 690 L 1450 740 Z" fill={p.kayu} />
          <rect x={860} y={340} width={200} height={300} fill={T.kaca} stroke={T.bingkai} strokeWidth={8} />
          <path d="M 960 340 L 960 640" stroke={T.bingkai} strokeWidth={6} />
          <Tanaman x={700} y={700} s={0.7} />
          <Tanaman x={1220} y={700} s={0.7} />
        </>
      );
    case 'ruang-arsip':
      return (
        <>
          <Ruang p={p} dinding="#E6EAF0" />
          {[0, 1, 2, 3, 4].map((i) => (
            <Lemari key={i} x={60 + i * 230} y={250} w={200} h={450} />
          ))}
          <Rak x={1250} y={300} p={p} w={300} tingkat={4} />
          <Rak x={1580} y={300} p={p} w={300} tingkat={4} />
          <Jam cx={1030} cy={140} />
        </>
      );
    case 'area-santai':
      return (
        <>
          <Ruang p={p} dinding="#EEF2EA" />
          <rect x={540} y={60} width={840} height={616} fill={p.aksen} opacity={0.15} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx={620 + i * 140} cy={180 + (i % 2) * 70} r={36} fill={[p.aksen, p.aksen2, p.aksen3][i % 3]} opacity={0.6} />
          ))}
          <Jendela id="a" x={60} y={110} w={420} h={400} t={t} />
          <Jendela id="b" x={1440} y={110} w={420} h={400} t={t + 30} />
          <Sofa x={640} y={700} w={640} warna="#6B8E7F" />
          <ellipse cx={240} cy={660} rx={120} ry={60} fill={p.aksen2} />
          <ellipse cx={240} cy={620} rx={90} ry={50} fill={p.aksen2} opacity={0.85} />
          <ellipse cx={1680} cy={660} rx={120} ry={60} fill={p.aksen3} />
          <ellipse cx={1680} cy={620} rx={90} ry={50} fill={p.aksen3} opacity={0.85} />
          <Tanaman x={520} y={700} />
          <Tanaman x={1400} y={700} s={1.1} />
        </>
      );
  }
};

export const LatarKantor: React.FC<{varian?: VarianKantor; palet?: Partial<PaletKantor>}> = ({varian = 'ruang-kerja', palet}) => {
  const {t} = useT();
  const p = {...BAWAAN, ...palet};
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <Isi v={varian} p={p} t={t} />
      </svg>
    </AbsoluteFill>
  );
};
