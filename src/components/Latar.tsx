// Lapisan latar gaya piksel (dekorasi, digabung satu komponen): langit senja berlapis, bintang, awan, gunung,
// rumput dan tanah, atau ruang kantor piksel. Kamera geser samping pelan lewat `kamera` (parallax).
// Juga: WipePiksel (transisi kotak-kotak) dan Geser (memindahkan sekelompok elemen pelan-pelan).
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {useT} from '../sceneTime';
import {ramp} from '../anim';
import {C} from '../theme';
import {tangga} from './piksel';

const LANGIT = ['#2B1B4F', '#3E2260', '#552969', '#6B2F6E', '#A2485A', '#E8743B'];

/** Profil bukit bertangga (kolom 24 px). */
const profil = (lebar: number, dasar: number, amp: number, seed: number, geser: number): string => {
  const kol = 24;
  let d = `M0,1080 `;
  for (let x = -kol; x <= lebar + kol; x += kol) {
    const u = (x + geser) / 1920;
    const hgt = amp * (0.55 * Math.sin(u * 7.1 + seed) + 0.3 * Math.sin(u * 15.3 + seed * 2) + 0.15 * Math.sin(u * 31 + seed * 3));
    const yy = tangga(dasar - hgt, 24);
    d += `L${x},${yy} L${x + kol},${yy} `;
  }
  return d + `L${lebar},1080 Z`;
};

const Bintang: React.FC<{t: number}> = ({t}) => (
  <>
    {new Array(26).fill(0).map((_, i) => {
      const x = tangga(random(`bx${i}`) * 1900, 12);
      const y = tangga(random(`by${i}`) * 300, 12);
      const kedip = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin((2 * Math.PI * t) / (4 + random(`bs${i}`) * 3) + i));
      const s = i % 3 === 0 ? 12 : 6;
      return <rect key={i} x={x} y={y} width={s} height={s} fill={C.cream} opacity={tangga(kedip * 10, 3) / 10} />;
    })}
  </>
);

const Awan: React.FC<{x: number; y: number; s: number; o?: number}> = ({x, y, s, o = 0.9}) => (
  <g transform={`translate(${tangga(x, 6)},${y}) scale(${s})`} opacity={o}>
    <rect x={24} y={0} width={72} height={24} fill={C.cream} />
    <rect x={0} y={24} width={168} height={24} fill={C.cream} />
    <rect x={96} y={-12} width={48} height={36} fill={C.cream} />
    <rect x={12} y={48} width={180} height={12} fill="#E9D3C9" />
  </g>
);

/** Matahari piksel bulat bertangga dengan cahaya lembut. */
const Matahari: React.FC<{x: number; y: number}> = ({x, y}) => {
  const R = 7;
  const baris: React.ReactNode[] = [];
  for (let j = -R; j < R; j++) {
    const w = Math.round(Math.sqrt(R * R - (j + 0.5) * (j + 0.5)));
    baris.push(<rect key={`h${j}`} x={x - (w + 2) * 12} y={y + j * 12} width={(w + 2) * 24} height={12} fill={C.matahari} opacity={0.25} />);
    baris.push(<rect key={`m${j}`} x={x - w * 12} y={y + j * 12} width={w * 24} height={12} fill={C.matahari} />);
  }
  return <g>{baris}</g>;
};

export type JenisLatar = 'senja' | 'kantor' | 'tanah';

export const LatarPiksel: React.FC<{
  jenis: JenisLatar;
  /** Posisi kamera samping (px). Beda per scene agar terasa pindah "level". */
  kamera?: number;
  /** Kecepatan geser kamera pelan (px per detik). */
  laju?: number;
  /** Tanah menjadi tembus pandang selama [dari, sampai] detik (jenis 'tanah'). */
  tembus?: [number, number];
  /** Langit menghangat (lebih jingga) selama [dari, sampai] detik. */
  hangat?: [number, number];
  /** Latar meredup tenang selama [dari, sampai] detik (jeda refleksi). */
  tenang?: [number, number];
  /** Garis horizon (y) untuk jenis senja dan tanah. */
  horizon?: number;
  /** Posisi matahari (x). */
  matahariX?: number;
}> = ({jenis, kamera = 0, laju = 6, tembus, hangat, tenang, horizon = 840, matahariX = 1700}) => {
  const {t} = useT();
  const cam = tangga(kamera + t * laju, 6);
  const kHangat = hangat ? ramp(t, hangat[0], hangat[1]) : 0;
  const kTenang = tenang ? ramp(t, tenang[0], tenang[1]) : 0;

  if (jenis === 'kantor') {
    return (
      <AbsoluteFill>
        <svg width={1920} height={1080} shapeRendering="crispEdges" style={{position: 'absolute'}}>
          <rect width={1920} height={1080} fill="#3E2C6B" />
          {new Array(20).fill(0).map((_, i) => (
            <rect key={`p${i}`} x={i * 96} y={0} width={48} height={820} fill="#45317A" />
          ))}
          {/* jendela besar dengan pemandangan senja */}
          <g>
            <rect x={156} y={96} width={1608} height={516} fill={C.ink} />
            {LANGIT.map((c, i) => (
              <rect key={c} x={168} y={108 + i * 82} width={1584} height={84} fill={c} />
            ))}
            <rect x={tangga(1180 - cam * 0.1, 6)} y={300} width={108} height={108} fill={C.matahari} />
            <Awan x={300 - cam * 0.3 + t * 4} y={170} s={1} />
            <Awan x={1300 - cam * 0.3 + t * 4} y={230} s={0.8} />
            {new Array(17).fill(0).map((_, i) => {
              const h = 72 + ((i * 53) % 7) * 36;
              const x = 168 + i * 96;
              return (
                <g key={`g${i}`}>
                  <rect x={x} y={600 - h} width={84} height={h} fill={i % 2 ? '#1F4E5F' : '#173C49'} />
                  {new Array(Math.floor(h / 48)).fill(0).map((__, j) => (
                    <rect key={j} x={x + 18 + (j % 2) * 30} y={612 - h + j * 48} width={18} height={18} fill={C.accent} opacity={(i + j) % 3 === 0 ? 0.85 : 0.25} />
                  ))}
                </g>
              );
            })}
            <rect x={156} y={348} width={1608} height={12} fill={C.ink} />
            <rect x={954} y={96} width={12} height={516} fill={C.ink} />
            <rect x={144} y={612} width={1632} height={24} fill="#6A3FB0" />
          </g>
          {/* lampu gantung */}
          <rect x={474} y={0} width={12} height={48} fill={C.ink} />
          <rect x={444} y={48} width={72} height={24} fill={C.accent} />
          <rect x={1434} y={0} width={12} height={48} fill={C.ink} />
          <rect x={1404} y={48} width={72} height={24} fill={C.accent} />
          {/* lantai papan */}
          <rect x={0} y={780} width={1920} height={300} fill={C.tanah} />
          <rect x={0} y={780} width={1920} height={24} fill="#A86E4A" />
          {new Array(9).fill(0).map((_, j) => (
            <g key={`l${j}`}>
              <rect x={0} y={828 + j * 36} width={1920} height={6} fill={C.tanahGelap} />
              {new Array(9).fill(0).map((__, i) => (
                <rect key={i} x={((i * 240 + j * 120) % 2160) - 120} y={804 + j * 36} width={6} height={24} fill={C.tanahGelap} />
              ))}
            </g>
          ))}
          {/* tanaman pot di tepi */}
          {[60, 1788].map((x) => (
            <g key={`t${x}`}>
              <rect x={x + 12} y={696} width={48} height={84} fill={C.senja} />
              <rect x={x} y={684} width={72} height={24} fill="#B65A2A" />
              <rect x={x + 12} y={588} width={24} height={96} fill={C.rumput} />
              <rect x={x + 36} y={612} width={24} height={72} fill={C.rumputGelap} />
              <rect x={x - 12} y={624} width={24} height={36} fill={C.rumput} />
              <rect x={x + 60} y={636} width={24} height={36} fill={C.rumputGelap} />
            </g>
          ))}
        </svg>
        <AbsoluteFill style={{background: C.senja, opacity: 0.2 * kHangat}} />
        <AbsoluteFill style={{background: C.ink, opacity: 0.45 * kTenang}} />
      </AbsoluteFill>
    );
  }

  const garisTanah = horizon;
  const kTembus = tembus ? ramp(t, tembus[0], tembus[1]) : 0;
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} shapeRendering="crispEdges" style={{position: 'absolute'}}>
        {LANGIT.map((c, i) => (
          <rect key={c} x={0} y={i * 180} width={1920} height={182} fill={c} />
        ))}
        <rect width={1920} height={1080} fill={C.senja} opacity={0.25 * kHangat} />
        <Bintang t={t} />
        <Matahari x={tangga(matahariX - cam * 0.01, 6)} y={tangga(garisTanah - 210 - 40 * kHangat, 6)} />
        <Awan x={((200 - cam * 0.25 + t * 5) % 2300) - 200} y={150} s={1.2} />
        <Awan x={((1100 - cam * 0.25 + t * 5) % 2300) - 200} y={250} s={0.8} o={0.7} />
        <Awan x={((1800 - cam * 0.25 + t * 5) % 2300) - 200} y={110} s={0.9} o={0.6} />
        <path d={profil(1920, garisTanah - 160, 170, 1.3, cam * 0.4)} fill={C.gunungJauh} />
        <path d={profil(1920, garisTanah - 40, 110, 4.1, cam * 0.7)} fill={C.gunungDekat} />
        {/* rumput */}
        <rect x={0} y={garisTanah} width={1920} height={48} fill={C.rumput} />
        {new Array(40).fill(0).map((_, i) => (
          <rect key={`r${i}`} x={tangga(((i * 97 - cam) % 1968 + 1968) % 1968 - 24, 6)} y={garisTanah - 12} width={12} height={12} fill={C.rumput} />
        ))}
        <rect x={0} y={garisTanah + 36} width={1920} height={12} fill={C.rumputGelap} />
        {/* tanah (bisa tembus pandang) */}
        {jenis === 'tanah' && (
          <g>
            <rect x={0} y={garisTanah + 48} width={1920} height={1080} fill={C.ink} />
            {new Array(20).fill(0).map((_, i) => (
              <rect key={`gx${i}`} x={i * 96} y={garisTanah + 48} width={3} height={600} fill={C.teal} opacity={0.18 * kTembus} />
            ))}
            {new Array(7).fill(0).map((_, j) => (
              <rect key={`gy${j}`} x={0} y={garisTanah + 96 + j * 96} width={1920} height={3} fill={C.teal} opacity={0.18 * kTembus} />
            ))}
          </g>
        )}
        <g opacity={1 - 0.72 * kTembus}>
          <rect x={0} y={garisTanah + 48} width={1920} height={1080} fill={C.tanah} />
          {new Array(60).fill(0).map((_, i) => (
            <rect
              key={`b${i}`}
              x={tangga(random(`tx${i}`) * 1900, 12)}
              y={tangga(garisTanah + 72 + random(`ty${i}`) * 480, 12)}
              width={i % 4 === 0 ? 24 : 12}
              height={12}
              fill={i % 3 ? C.tanahGelap : '#A86E4A'}
            />
          ))}
        </g>
      </svg>
      <AbsoluteFill style={{background: C.ink, opacity: 0.45 * kTenang}} />
    </AbsoluteFill>
  );
};

/** Transisi kotak-kotak piksel: `tutup` = kotak menutup layar mulai detik ini; `buka` = kotak membuka mulai detik ini. */
export const WipePiksel: React.FC<{buka?: number; tutup?: number; warna?: string}> = ({buka, tutup, warna = C.ink}) => {
  const {t} = useT();
  const KOL = 16;
  const BAR = 9;
  const S = 120;
  const LAMA = 0.45;
  const kotak: React.ReactNode[] = [];
  for (let j = 0; j < BAR; j++) {
    for (let i = 0; i < KOL; i++) {
      const urut = (i + j) / (KOL + BAR - 2);
      let k = 0;
      if (buka != null) k = Math.max(k, 1 - Math.min(1, Math.max(0, (t - buka - urut * LAMA) / 0.12)));
      if (tutup != null) k = Math.max(k, Math.min(1, Math.max(0, (t - tutup - urut * LAMA) / 0.12)));
      if (k <= 0) continue;
      const s = Math.ceil((S * k) / 24) * 24;
      kotak.push(<rect key={`${i}-${j}`} x={i * S + (S - s) / 2} y={j * S + (S - s) / 2} width={s} height={s} fill={(i + j) % 2 ? warna : '#24163F'} />);
    }
  }
  if (!kotak.length) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width={1920} height={1080} shapeRendering="crispEdges">
        {kotak}
      </svg>
    </AbsoluteFill>
  );
};

/** Memindahkan sekelompok elemen (mis. dinding beserta labelnya) dari posisi awal ke `ke` selama [mulai, selesai], bertangga. */
export const Geser: React.FC<{mulai: number; selesai: number; ke: {x: number; y: number}; children: React.ReactNode}> = ({mulai, selesai, ke, children}) => {
  const {t} = useT();
  const k = ramp(t, mulai, selesai);
  return <AbsoluteFill style={{transform: `translate(${tangga(ke.x * k, 6)}px, ${tangga(ke.y * k, 6)}px)`}}>{children}</AbsoluteFill>;
};
