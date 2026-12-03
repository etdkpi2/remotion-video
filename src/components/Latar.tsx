// Latar gaya Sunburst Poster Retro: sinar memancar berputar sangat pelan, matahari, lantai, dan bintik halus.
// Tekstur hanya di lapisan latar. Mood: 'biru' (bawaan), 'abu' (masa lalu), 'hijau' (masa depan), 'malam' (hening/penutup).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT} from '../sceneTime';
import {C} from '../theme';
import {ramp} from '../anim';

const MOOD = {
  biru: {bg: C.bg, ray: C.ray, sun: C.accent, sun2: C.sun, floor: C.bg2, edge: C.accent},
  abu: {bg: '#3B4256', ray: '#4A5368', sun: '#7B8499', sun2: '#9AA2B5', floor: '#2A303F', edge: '#8A93A6'},
  hijau: {bg: '#0F5C4A', ray: '#17785F', sun: C.green, sun2: '#7EE0A8', floor: '#0A3F33', edge: C.yellow},
  malam: {bg: '#0B1E4A', ray: '#102A63', sun: '#27418A', sun2: '#3A59A8', floor: '#071438', edge: '#27418A'},
} as const;

export type MoodLatar = keyof typeof MOOD;

export const Rays: React.FC<{cx: number; cy: number; ray: string; rot: number; n?: number}> = ({cx, cy, ray, rot, n = 18}) => {
  const R = 2600;
  const paths: string[] = [];
  const step = 360 / n;
  for (let i = 0; i < n; i += 2) {
    const a0 = ((i * step + rot) * Math.PI) / 180;
    const a1 = (((i + 1) * step + rot) * Math.PI) / 180;
    paths.push(`M${cx},${cy} L${cx + R * Math.cos(a0)},${cy + R * Math.sin(a0)} L${cx + R * Math.cos(a1)},${cy + R * Math.sin(a1)} Z`);
  }
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <path d={paths.join(' ')} fill={ray} />
    </svg>
  );
};

export const Latar: React.FC<{mood?: MoodLatar; sunX?: number; sunY?: number; lantai?: boolean; matahari?: boolean}> = ({
  mood = 'biru',
  sunX = 1130,
  sunY = 640,
  lantai = true,
  matahari = true,
}) => {
  const {f} = useT();
  const m = MOOD[mood];
  const rot = (f / 60) * 1.2;
  return (
    <AbsoluteFill style={{background: m.bg}}>
      <Rays cx={sunX} cy={sunY} ray={m.ray} rot={rot} />
      {matahari && (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <circle cx={sunX} cy={sunY} r={430} fill={m.sun} opacity={0.95} />
          <circle cx={sunX} cy={sunY} r={335} fill={m.sun2} />
        </svg>
      )}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {[...Array(26)].map((_, i) => (
          <circle key={i} cx={(i * 397) % 1920} cy={(i * 211) % 800} r={2 + (i % 3)} fill="#fff" opacity={0.13} />
        ))}
      </svg>
      {lantai && (
        <>
          <div style={{position: 'absolute', left: 0, top: 930, width: 1920, height: 150, background: m.floor}} />
          <div style={{position: 'absolute', left: 0, top: 922, width: 1920, height: 12, background: m.edge}} />
        </>
      )}
    </AbsoluteFill>
  );
};

/** Lapisan mood yang memudar masuk di atas latar (mis. hening/kilas balik). */
export const LapisMood: React.FC<{mood: MoodLatar; dari: number; sampai?: number; selesai?: number; sunX?: number; sunY?: number}> = ({mood, dari, sampai = 0.8, selesai, sunX, sunY}) => {
  const {t} = useT();
  const o = ramp(t, dari, dari + sampai) * (selesai != null ? 1 - ramp(t, selesai, selesai + sampai) : 1);
  if (o <= 0.001) return null;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <Latar mood={mood} sunX={sunX} sunY={sunY} />
    </AbsoluteFill>
  );
};

/** Layar terbelah: kiri abu (masa lalu), kanan hijau (masa depan). Muncul dari tepi kiri dan kanan pada detik `masuk`. */
export const Belah: React.FC<{masuk: number}> = ({masuk}) => {
  const {t} = useT();
  const k = ramp(t, masuk, masuk + 0.9);
  if (k <= 0.001) return null;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{clipPath: `inset(0 ${100 - 50 * k}% 0 0)`}}>
        <Latar mood="abu" sunX={480} sunY={600} />
      </AbsoluteFill>
      <AbsoluteFill style={{clipPath: `inset(0 0 0 ${100 - 50 * k}%)`}}>
        <Latar mood="hijau" sunX={1440} sunY={600} />
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 954, top: 0, width: 12, height: 1080, background: C.cream, opacity: k, boxShadow: '0 0 24px rgba(255,241,214,.8)'}} />
    </AbsoluteFill>
  );
};
