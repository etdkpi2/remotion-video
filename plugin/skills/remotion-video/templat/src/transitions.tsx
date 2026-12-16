import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {TransitionPresentation, TransitionPresentationComponentProps} from '@remotion/transitions';

type IrisProps = {color: string};

const Iris: React.FC<TransitionPresentationComponentProps<IrisProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  if (presentationDirection === 'exiting') return <AbsoluteFill>{children}</AbsoluteFill>;
  const maxR = Math.hypot(960, 540) + 20;
  const r = presentationProgress * maxR;
  const ring = 56;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{width: 2 * (r + ring), height: 2 * (r + ring), borderRadius: '50%', background: passedProps.color}} />
      </AbsoluteFill>
      <AbsoluteFill style={{clipPath: `circle(${r}px at 50% 50%)`}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Iris wipe: lingkaran berwarna `color` membuka scene baru dari tengah. */
export const irisWipe = (color: string): TransitionPresentation<IrisProps> => ({
  component: Iris,
  props: {color},
});

// ---------- Transisi tambahan (1.6.2) ----------
// Semua berdurasi TRANS (0,5 detik) lewat TransitionSeries; pilih lewat `kind` di video.json.

type WarnaProps = {color: string};

/** banjir: lingkaran warna tumbuh dari tengah sampai menutup layar, lalu scene baru muncul dari balik warna. */
const Banjir: React.FC<TransitionPresentationComponentProps<WarnaProps>> = ({children, presentationDirection, presentationProgress: p, passedProps}) => {
  if (presentationDirection === 'exiting') return <AbsoluteFill>{children}</AbsoluteFill>;
  const maxR = Math.hypot(960, 540) + 10;
  const tumbuh = Math.min(1, p / 0.55);
  const r = Math.max(6, tumbuh * tumbuh * maxR);
  const tutup = p < 0.55 ? 1 : 1 - (p - 0.55) / 0.45;
  return (
    <AbsoluteFill>
      {p >= 0.55 && <AbsoluteFill>{children}</AbsoluteFill>}
      <AbsoluteFill style={{opacity: tutup}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <circle cx={960} cy={540} r={p < 0.55 ? r : maxR} fill={passedProps.color} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
export const banjirWarna = (color: string): TransitionPresentation<WarnaProps> => ({component: Banjir, props: {color}});

/** tirai: blok-blok bertangga menutup scene lama dari kanan, lalu membuka scene baru. */
const Tirai: React.FC<TransitionPresentationComponentProps<WarnaProps>> = ({children, presentationDirection, presentationProgress: p, passedProps}) => {
  const KOL = 12;
  const BAR = 6;
  const w = 1920 / KOL;
  const h = 1080 / BAR;
  const blok = (tutup: number) => {
    const out: React.ReactNode[] = [];
    for (let i = 0; i < KOL; i++)
      for (let j = 0; j < BAR; j++) {
        // urutan tangga: kolom kanan dan baris atas lebih dulu
        const urut = ((KOL - 1 - i) + j * 0.9) / (KOL - 1 + (BAR - 1) * 0.9);
        // blok utuh (tegas, seperti tangga), bukan menyempit
        if (tutup >= 0.02 + urut * 0.96) out.push(<rect key={`${i}-${j}`} x={i * w} y={j * h} width={w + 1} height={h + 1} fill={passedProps.color} />);
      }
    return <svg width={1920} height={1080} style={{position: 'absolute'}}>{out}</svg>;
  };
  if (presentationDirection === 'exiting') {
    return (
      <AbsoluteFill>
        {children}
        {p < 0.5 && blok(p / 0.5)}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{opacity: p < 0.5 ? 0 : 1}}>
      {children}
      {p >= 0.5 ? blok(1 - (p - 0.5) / 0.5) : null}
    </AbsoluteFill>
  );
};
export const tiraiBlok = (color: string): TransitionPresentation<WarnaProps> => ({component: Tirai, props: {color}});

/** lesat: scene lama melesat ke kiri, scene baru masuk dari kanan, dengan kabur gerak singkat. */
const Lesat: React.FC<TransitionPresentationComponentProps<Record<string, never>>> = ({children, presentationDirection, presentationProgress: p}) => {
  const kabur = Math.sin(Math.PI * p) * 8;
  const x = presentationDirection === 'exiting' ? -p * 1920 : (1 - p) * 1920;
  return <AbsoluteFill style={{transform: `translateX(${x}px)`, filter: `blur(${kabur.toFixed(1)}px)`}}>{children}</AbsoluteFill>;
};
export const lesat = (): TransitionPresentation<Record<string, never>> => ({component: Lesat, props: {}});
