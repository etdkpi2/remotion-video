// Ikon dan benda kertas digambar dengan kode (SVG). Tidak ada gambar orang.
import React from 'react';
import {C, FONT_ISI, FONT_JUDUL} from '../theme';

type W = {w: number};

export const Meja: React.FC<W> = ({w}) => (
  <svg width={w} height={w * 0.42} viewBox="0 0 600 252">
    <rect x={0} y={0} width={600} height={46} rx={10} fill={C.coklat} />
    <rect x={40} y={46} width={30} height={206} fill="#6E4630" />
    <rect x={530} y={46} width={30} height={206} fill="#6E4630" />
    <rect x={380} y={46} width={150} height={110} rx={6} fill="#A46B47" />
    <rect x={430} y={92} width={50} height={10} rx={5} fill={C.krem} />
  </svg>
);

/** Monitor; `salah` 0..1 menampilkan tanda silang merah di laporan. */
export const Monitor: React.FC<W & {salah?: number}> = ({w, salah = 0}) => (
  <svg width={w} height={w * 0.86} viewBox="0 0 500 430">
    <rect x={0} y={0} width={500} height={320} rx={22} fill={C.ink} />
    <rect x={20} y={20} width={460} height={280} rx={10} fill={C.white} />
    <rect x={210} y={320} width={80} height={70} fill="#44445A" />
    <rect x={130} y={390} width={240} height={40} rx={12} fill={C.ink} />
    {/* baris laporan */}
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}>
        <rect x={50} y={52 + i * 48} width={260} height={20} rx={8} fill={C.abuMuda} />
        <rect x={330} y={52 + i * 48} width={110} height={20} rx={8} fill={i === 1 || i === 3 ? C.bata : C.hijauMuda} opacity={i === 1 || i === 3 ? 0.25 + 0.75 * salah : 1} />
      </g>
    ))}
    {salah > 0 &&
      [1, 3].map((i) => (
        <g key={i} transform={`translate(455 ${62 + i * 48}) scale(${salah})`}>
          <path d="M-12 -12 L12 12 M12 -12 L-12 12" stroke={C.bata} strokeWidth={7} strokeLinecap="round" />
        </g>
      ))}
  </svg>
);

/** Laporan kertas dengan grafik batang; satu batang selisih merah. */
export const Laporan: React.FC<W & {merah?: number}> = ({w, merah = 1}) => (
  <svg width={w} height={w * 1.25} viewBox="0 0 400 500">
    <rect x={0} y={0} width={400} height={500} rx={14} fill={C.white} />
    <rect x={40} y={40} width={220} height={26} rx={10} fill={C.ink} />
    <rect x={40} y={84} width={150} height={16} rx={8} fill={C.abuMuda} />
    <line x1={50} y1={400} x2={360} y2={400} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
    <rect x={70} y={250} width={50} height={150} rx={6} fill={C.bg2} />
    <rect x={150} y={200} width={50} height={200} rx={6} fill={C.bg2} />
    <rect x={230} y={290} width={50} height={110} rx={6} fill={C.bg2} />
    <rect x={310} y={160} width={50} height={240} rx={6} fill={C.bata} opacity={0.3 + 0.7 * merah} />
    <rect x={40} y={430} width={320} height={16} rx={8} fill={C.abuMuda} />
  </svg>
);

/** Siluet kepala menghadap kiri. Kotak gambar 600 x 760. */
export const Kepala: React.FC<W & {warna?: string}> = ({w, warna = C.krem}) => (
  <svg width={w} height={w * (760 / 600)} viewBox="820 220 600 760">
    <path
      d="M1030 980 V840 q-120-20-130-120 q-10-40-50-60 q30-20 40-60 q-20-30 10-60 q-20-180 160-250 q200-60 340 80 q110 120 60 300 q-20 80-80 120 V980z"
      fill={warna}
    />
  </svg>
);

/** Pintu melengkung dengan papan nama. buka 0..1 = daun pintu terbuka. */
export const Pintu: React.FC<W & {label?: string; buka?: number; cahaya?: string}> = ({w, label, buka = 0, cahaya = C.kuning}) => (
  <svg width={w} height={w * 1.9} viewBox="0 0 240 456" style={{overflow: 'visible'}}>
    {label && (
      <g>
        <rect x={-20} y={0} width={280} height={70} rx={12} fill={C.white} />
        <text x={120} y={47} textAnchor="middle" fontFamily={FONT_JUDUL} fontWeight={700} fontSize={36} fill={C.ink}>
          {label}
        </text>
      </g>
    )}
    <path d="M10 456 V196 a110 110 0 0 1 220 0 V456 Z" fill={cahaya} />
    <g transform={`translate(10 0) scale(${1 - 0.75 * buka} 1)`}>
      <path d="M0 456 V196 a110 110 0 0 1 220 0 V456 Z" fill={C.coklat} />
      <circle cx={180} cy={320} r={11} fill={C.krem} />
    </g>
  </svg>
);

/** Simbol satpam: topi satpam di atas perisai berbintang (bukan gambar orang). */
export const Satpam: React.FC<W & {merah?: number}> = ({w, merah = 0}) => {
  const perisai = merah > 0.5 ? C.bata : C.biru;
  return (
    <svg width={w} height={w * 1.2} viewBox="0 0 300 360">
      {/* perisai */}
      <path d="M150 110 L270 150 V230 Q270 320 150 358 Q30 320 30 230 V150 Z" fill={perisai} />
      <path d="M150 140 L240 170 V230 Q240 296 150 326 Q60 296 60 230 V170 Z" fill="rgba(255,255,255,0.18)" />
      <path
        d="M150 180 l17 34 37 5 -27 26 7 37 -34-18 -34 18 7-37 -27-26 37-5 Z"
        fill={C.kuning}
      />
      {/* topi */}
      <path d="M40 92 Q150 -10 260 92 Z" fill="#26407A" />
      <rect x={20} y={86} width={260} height={30} rx={15} fill={C.ink} />
      <path d="M60 116 Q150 150 240 116 Z" fill={C.ink} />
      <circle cx={150} cy={62} r={16} fill={C.kuning} />
    </svg>
  );
};

/** Pagar dua daun. tutup 0..1 (0 = terbuka ke samping). Lebar total = w. */
export const Pagar: React.FC<W & {tutup: number; warna?: string}> = ({w, tutup, warna = C.abuTua}) => {
  const geser = (1 - tutup) * 170;
  const daun = (sisi: -1 | 1) => (
    <g transform={`translate(${sisi * geser} 0)`}>
      <rect x={sisi < 0 ? 20 : 200} y={40} width={180} height={18} rx={6} fill={warna} />
      <rect x={sisi < 0 ? 20 : 200} y={250} width={180} height={18} rx={6} fill={warna} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={(sisi < 0 ? 28 : 208) + i * 38} y={20} width={16} height={270} rx={6} fill={warna} />
      ))}
    </g>
  );
  return (
    <svg width={w} height={w * 0.8} viewBox="0 0 420 320" style={{overflow: 'visible'}}>
      <rect x={0} y={0} width={20} height={320} rx={6} fill={C.coklat} />
      <rect x={400} y={0} width={20} height={320} rx={6} fill={C.coklat} />
      {daun(-1)}
      {daun(1)}
    </svg>
  );
};

/** Jam dinding; t = detik (jarum berdetak). */
export const Jam: React.FC<W & {t: number; warna?: string}> = ({w, t, warna = C.white}) => {
  const detik = Math.floor(t * 2) * 30;
  return (
    <svg width={w} height={w} viewBox="0 0 200 200">
      <circle cx={100} cy={100} r={94} fill={C.bata} />
      <circle cx={100} cy={100} r={76} fill={warna} />
      {Array.from({length: 12}).map((_, i) => (
        <rect key={i} x={97} y={30} width={6} height={14} rx={3} fill={C.ink} transform={`rotate(${i * 30} 100 100)`} />
      ))}
      <rect x={96} y={56} width={8} height={48} rx={4} fill={C.ink} transform={`rotate(${t * 6} 100 100)`} />
      <rect x={98} y={40} width={4} height={64} rx={2} fill={C.bata} transform={`rotate(${detik} 100 100)`} />
      <circle cx={100} cy={100} r={9} fill={C.ink} />
    </svg>
  );
};

export const Permata: React.FC<W & {kilau?: number}> = ({w, kilau = 0}) => (
  <svg width={w} height={w * 0.86} viewBox="0 0 220 190" style={{overflow: 'visible'}}>
    <path d="M40 10 H180 L215 60 L110 185 L5 60 Z" fill="#E66A8D" />
    <path d="M40 10 L70 60 H150 L180 10 Z" fill="#F59AB3" />
    <path d="M5 60 H215 L110 185 Z" fill="#C94E72" opacity={0.6} />
    <path d="M70 60 L110 185 L150 60 Z" fill="#F07FA0" />
    {kilau > 0 &&
      [
        [-20, -10],
        [230, 0],
        [200, 150],
      ].map(([x, y], i) => (
        <path
          key={i}
          d="M0 -18 L5 -5 L18 0 L5 5 L0 18 L-5 5 L-18 0 L-5 -5 Z"
          fill={C.kuning}
          transform={`translate(${x} ${y}) scale(${kilau})`}
        />
      ))}
  </svg>
);

export const AwanBadai: React.FC<W> = ({w}) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 300 240">
    <path d="M30 140 q-10-70 70-70 q30-60 100-30 q70-10 70 60 q30 40-20 60 H50 q-40-0-20-20z" fill={C.abuTua} />
    <path d="M150 150 L120 210 H150 L135 240 L190 180 H160 L175 150 Z" fill={C.kuning} />
  </svg>
);

export const Bohlam: React.FC<W & {nyala?: number}> = ({w, nyala = 1}) => (
  <svg width={w} height={w * 1.3} viewBox="0 0 200 260" style={{overflow: 'visible'}}>
    {nyala > 0 &&
      [0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect
          key={i}
          x={96}
          y={-40}
          width={8}
          height={26 * nyala}
          rx={4}
          fill={C.accent}
          transform={`rotate(${-90 + i * 30} 100 95)`}
        />
      ))}
    <circle cx={100} cy={95} r={75} fill={C.kuning} />
    <rect x={65} y={160} width={70} height={30} rx={6} fill={C.abuMuda} />
    <rect x={70} y={190} width={60} height={24} rx={6} fill={C.abu} />
    <path d="M80 120 q20-40 40 0" stroke={C.accent} strokeWidth={8} fill="none" strokeLinecap="round" />
  </svg>
);

export const Kalender: React.FC<W & {label: string; warna: string}> = ({w, label, warna}) => (
  <svg width={w} height={w * 0.95} viewBox="0 0 300 285">
    <rect x={0} y={20} width={300} height={265} rx={20} fill={C.white} />
    <rect x={0} y={20} width={300} height={80} rx={20} fill={warna} />
    <rect x={0} y={70} width={300} height={30} fill={warna} />
    <rect x={60} y={0} width={22} height={50} rx={11} fill={C.ink} />
    <rect x={218} y={0} width={22} height={50} rx={11} fill={C.ink} />
    <text x={150} y={78} textAnchor="middle" fontFamily={FONT_JUDUL} fontWeight={700} fontSize={40} fill={C.white}>
      {label}
    </text>
    {[0, 1, 2].map((r) =>
      [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={36 + c * 62} y={124 + r * 52} width={44} height={34} rx={8} fill={C.abuMuda} />),
    )}
  </svg>
);

export const Gembok: React.FC<W & {warna?: string}> = ({w, warna = C.abuTua}) => (
  <svg width={w} height={w * 1.2} viewBox="0 0 200 240">
    <path d="M50 110 V70 a50 50 0 0 1 100 0 V110" stroke={warna} strokeWidth={22} fill="none" />
    <rect x={20} y={100} width={160} height={140} rx={22} fill={warna} />
    <circle cx={100} cy={160} r={18} fill={C.white} />
    <rect x={92} y={166} width={16} height={36} rx={6} fill={C.white} />
  </svg>
);

/** Setir kendali (simbol "bisa kita atur"). */
export const Setir: React.FC<W & {putar?: number}> = ({w, putar = 0}) => (
  <svg width={w} height={w} viewBox="0 0 200 200">
    <g transform={`rotate(${putar} 100 100)`}>
      <circle cx={100} cy={100} r={82} stroke={C.ink} strokeWidth={20} fill="none" />
      <circle cx={100} cy={100} r={24} fill={C.ink} />
      <rect x={92} y={100} width={16} height={80} fill={C.ink} />
      <rect x={20} y={92} width={80} height={16} fill={C.ink} />
      <rect x={100} y={92} width={80} height={16} fill={C.ink} />
    </g>
  </svg>
);

/** Timbangan; miring (derajat) positif = sisi kiri turun. */
export const Timbangan: React.FC<W & {miring: number; kiri: string; kanan: string}> = ({w, miring, kiri, kanan}) => {
  const r = (miring * Math.PI) / 180;
  const lx = 300 - 220 * Math.cos(r);
  const ly = 120 + 220 * Math.sin(r);
  const rx = 300 + 220 * Math.cos(r);
  const ry = 120 - 220 * Math.sin(r);
  const pan = (x: number, y: number, label: string, warna: string, lebar: number) => (
    <g>
      <line x1={x} y1={y} x2={x - 70} y2={y + 110} stroke={C.ink} strokeWidth={5} />
      <line x1={x} y1={y} x2={x + 70} y2={y + 110} stroke={C.ink} strokeWidth={5} />
      <path d={`M${x - 110} ${y + 110} H${x + 110} Q${x + 100} ${y + 160} ${x} ${y + 160} Q${x - 100} ${y + 160} ${x - 110} ${y + 110} Z`} fill={warna} />
      <rect x={x - lebar / 2} y={y + 175} width={lebar} height={62} rx={31} fill={C.white} />
      <text x={x} y={y + 218} textAnchor="middle" fontFamily={FONT_ISI} fontWeight={800} fontSize={30} fill={C.ink}>
        {label}
      </text>
    </g>
  );
  return (
    <svg width={w} height={w * 0.75} viewBox="0 0 600 450" style={{overflow: 'visible'}}>
      <path d="M270 440 L300 120 L330 440 Z" fill={C.coklat} />
      <rect x={200} y={420} width={200} height={28} rx={10} fill={C.coklat} />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
      <circle cx={300} cy={120} r={18} fill={C.accent} />
      {pan(lx, ly, kiri, C.bata, 300)}
      {pan(rx, ry, kanan, C.hijau, 320)}
    </svg>
  );
};

export const Peringatan: React.FC<W> = ({w}) => (
  <svg width={w} height={w * 0.9} viewBox="0 0 240 216">
    <path d="M120 8 L234 208 H6 Z" fill={C.kuning} stroke={C.ink} strokeWidth={10} strokeLinejoin="round" />
    <rect x={110} y={70} width={20} height={80} rx={10} fill={C.ink} />
    <circle cx={120} cy={178} r={12} fill={C.ink} />
  </svg>
);

/** Rak gudang kertas dengan kardus. */
export const Rak: React.FC<W> = ({w}) => (
  <svg width={w} height={w * 0.9} viewBox="0 0 400 360">
    <rect x={0} y={0} width={20} height={360} fill={C.coklat} />
    <rect x={380} y={0} width={20} height={360} fill={C.coklat} />
    {[110, 230, 345].map((y) => (
      <rect key={y} x={0} y={y} width={400} height={15} fill="#6E4630" />
    ))}
    {[
      [40, 30, 90, 80],
      [140, 50, 70, 60],
      [230, 20, 120, 90],
      [50, 150, 120, 80],
      [190, 170, 80, 60],
      [290, 140, 70, 90],
      [40, 275, 100, 70],
      [160, 290, 90, 55],
      [270, 265, 90, 80],
    ].map(([x, y, w2, h], i) => (
      <g key={i}>
        <rect x={x} y={y} width={w2} height={h} rx={4} fill={i % 3 === 0 ? '#D9A46A' : '#C98F55'} />
        <rect x={x + w2 / 2 - 8} y={y} width={16} height={h} fill="#E9C48F" />
      </g>
    ))}
  </svg>
);

/** Centang atau silang yang "tergambar" (g 0..1). */
export const Tanda: React.FC<W & {jenis: 'centang' | 'silang'; g: number; warna?: string}> = ({w, jenis, g, warna}) => {
  const col = warna ?? (jenis === 'centang' ? C.hijau : C.bata);
  const L = 200;
  return (
    <svg width={w} height={w} viewBox="0 0 100 100">
      {jenis === 'centang' ? (
        <path d="M18 54 L42 76 L84 26" stroke={col} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={L} strokeDashoffset={L * (1 - g)} />
      ) : (
        <>
          <path d="M22 22 L78 78" stroke={col} strokeWidth={14} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - Math.min(1, g * 2))} />
          <path d="M78 22 L22 78" stroke={col} strokeWidth={14} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - Math.max(0, g * 2 - 1))} />
        </>
      )}
    </svg>
  );
};

/** Panah blok kertas. arah kiri/kanan. */
export const PanahBlok: React.FC<W & {arah: 'kiri' | 'kanan'; warna: string}> = ({w, arah, warna}) => (
  <svg width={w} height={w * 0.5} viewBox="0 0 300 150">
    <g transform={arah === 'kiri' ? 'translate(300 0) scale(-1 1)' : undefined}>
      <path d="M0 45 H190 V0 L300 75 L190 150 V105 H0 Z" fill={warna} />
    </g>
  </svg>
);

/** Panah melingkar 180 derajat. */
export const Putar180: React.FC<W & {warna?: string}> = ({w, warna = C.accent}) => (
  <svg width={w} height={w} viewBox="0 0 200 200">
    <path d="M40 100 a60 60 0 1 1 120 0" stroke={warna} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M130 100 L160 150 L190 100 Z" fill={warna} />
    <text x={100} y={175} textAnchor="middle" fontFamily={FONT_JUDUL} fontWeight={700} fontSize={44} fill={C.ink}>
      180°
    </text>
  </svg>
);

export const Tanya: React.FC<W & {warna?: string}> = ({w, warna = C.accent}) => (
  <svg width={w} height={w * 1.3} viewBox="0 0 160 208">
    <path d="M30 60 a50 50 0 1 1 80 40 q-30 20-30 50" stroke={warna} strokeWidth={30} fill="none" strokeLinecap="round" />
    <circle cx={80} cy={190} r={18} fill={warna} />
  </svg>
);

/** Bola kertas remuk (kesalahan dilempar). */
export const BolaKertas: React.FC<W & {label?: string}> = ({w, label}) => (
  <svg width={w} height={w} viewBox="0 0 200 200" style={{overflow: 'visible'}}>
    <path d="M100 10 L150 30 L190 80 L180 140 L140 185 L80 190 L30 160 L10 100 L35 40 Z" fill={C.white} />
    <path d="M60 60 L100 90 L150 60 M100 90 L90 150 M40 120 L90 150 L150 130" stroke={C.abu} strokeWidth={5} fill="none" />
    {label && (
      <text x={100} y={112} textAnchor="middle" fontFamily={FONT_JUDUL} fontWeight={700} fontSize={40} fill={C.bata}>
        {label}
      </text>
    )}
  </svg>
);

/** Map masalah dengan tanda tanya. */
export const MapMasalah: React.FC<W> = ({w}) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 300 240">
    <path d="M0 40 a14 14 0 0 1 14-14 H110 L135 50 H286 a14 14 0 0 1 14 14 V226 a14 14 0 0 1-14 14 H14 a14 14 0 0 1-14-14 Z" fill="#E8B04A" />
    <rect x={0} y={70} width={300} height={170} rx={14} fill={C.kuning} />
    <text x={150} y={200} textAnchor="middle" fontFamily={FONT_JUDUL} fontWeight={700} fontSize={120} fill={C.bata}>
      ?
    </text>
  </svg>
);

/** Percikan benturan (adu argumen). */
export const Percik: React.FC<W & {warna?: string}> = ({w, warna = C.kuning}) => (
  <svg width={w} height={w} viewBox="0 0 200 200">
    <path d="M100 0 L120 70 L195 50 L135 105 L190 165 L115 135 L100 200 L80 135 L10 165 L65 105 L5 50 L80 70 Z" fill={warna} />
  </svg>
);

/** Pintu masuk kecil (dipakai scene 7) dengan cahaya. */
export const Ambang: React.FC<W & {buka: number}> = ({w, buka}) => (
  <svg width={w} height={w * 1.6} viewBox="0 0 200 320">
    <rect x={0} y={0} width={200} height={320} rx={14} fill={C.coklat} />
    <rect x={20} y={20} width={160} height={300} fill={C.kuning} />
    <g transform={`translate(20 0) scale(${1 - 0.8 * buka} 1)`}>
      <rect x={0} y={20} width={160} height={300} fill="#A46B47" />
      <circle cx={135} cy={180} r={10} fill={C.krem} />
    </g>
  </svg>
);
