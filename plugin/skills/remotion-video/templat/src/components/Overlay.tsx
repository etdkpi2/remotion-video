import React from 'react';
import {AbsoluteFill, Img, getRemotionEnvironment, staticFile, useCurrentFrame} from 'remotion';
import {CUES} from '../subtitles';
import {META, SELARAS} from '../script';
import {ENABLE_SUBTITLE, PANDUAN_LAYOUT} from '../flags';
import {ENABLE_LOGO, FONT_SUB, LOGO_FILE} from '../theme';
import {clamp01} from '../anim';
import {FPS} from '../timing';

/** Lama pudar subtitle (frame) = 1/12 detik pada FPS berapa pun. */
const FADE_SUB = Math.max(1, Math.round(FPS / 12));

const esc = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const ISTILAH =
  META.istilahAsing.length > 0
    ? new RegExp(`\\b(${META.istilahAsing.map(esc).join('|')})\\b`, 'gi')
    : null;

/** Pecah teks menjadi bagian tegak dan bagian miring (istilah asing). */
const parts = (text: string): {t: string; it: boolean}[] => {
  if (!ISTILAH) return [{t: text, it: false}];
  const out: {t: string; it: boolean}[] = [];
  let last = 0;
  for (const m of text.matchAll(ISTILAH)) {
    const i = m.index ?? 0;
    if (i > last) out.push({t: text.slice(last, i), it: false});
    out.push({t: m[0], it: true});
    last = i + m[0].length;
  }
  if (last < text.length) out.push({t: text.slice(last), it: false});
  return out;
};

/** Garis bantu Studio (PANDUAN_LAYOUT): area aman 5%, batas bawah zona judul + jarak 80-100 px, zona subtitle, zona logo. */
const PanduanLayout: React.FC = () => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
    <rect x={96} y={54} width={1728} height={972} fill="none" stroke="#38E0C8" strokeWidth={2} strokeDasharray="12 8" />
    <rect x={0} y={210} width={1920} height={80} fill="rgba(255,201,0,0.14)" />
    <line x1={0} y1={210} x2={1920} y2={210} stroke="#FFC900" strokeWidth={2} />
    <line x1={0} y1={290} x2={1920} y2={290} stroke="#FFC900" strokeWidth={2} strokeDasharray="6 6" />
    <rect x={0} y={900} width={1920} height={180} fill="rgba(229,72,77,0.12)" />
    <rect x={1580} y={0} width={340} height={165} fill="rgba(229,72,77,0.18)" />
  </svg>
);

/**
 * Subtitle (putih, garis tepi hitam 3 px, tanpa kotak, satu baris, baseline y=1000) dan logo.
 * offset = frame awal sequence bila dipakai di komposisi per-scene.
 */
export const Overlay: React.FC<{offset?: number}> = ({offset = 0}) => {
  const abs = useCurrentFrame() + offset;
  const cue = ENABLE_SUBTITLE ? CUES.find((c) => abs >= c.from && abs < c.to) : undefined;
  const fade = cue ? clamp01(Math.min((abs - cue.from) / FADE_SUB + 0.3, (cue.to - abs) / FADE_SUB + 0.3)) : 0;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {PANDUAN_LAYOUT && getRemotionEnvironment().isStudio && <PanduanLayout />}
      {ENABLE_LOGO && (
        <Img
          src={staticFile(LOGO_FILE)}
          style={{position: 'absolute', right: 50, top: 50, height: 104, width: 'auto', maxWidth: 320, objectFit: 'contain', filter: 'drop-shadow(0 0 1.5px rgba(0,0,0,0.9)) drop-shadow(0 2px 4px rgba(0,0,0,0.45))'}}
        />
      )}
      {ENABLE_SUBTITLE && !SELARAS && getRemotionEnvironment().isStudio && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, padding: '10px 20px', background: '#C62828', color: '#fff', fontFamily: 'sans-serif', fontSize: 26, textAlign: 'center'}}>
          Waktu subtitle dan scene belum diselaraskan dengan suara VO. Jalankan: npm run srt
        </div>
      )}
      {cue && (
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: fade}}>
          <defs>
            <filter id="subShadow" x="-10%" y="-50%" width="120%" height="200%">
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000" floodOpacity="0.4" />
            </filter>
          </defs>
          <text
            x={960}
            y={1000}
            textAnchor="middle"
            fontFamily={FONT_SUB}
            fontWeight={600}
            fontSize={34}
            fill="#FFFFFF"
            stroke="#000000"
            strokeWidth={6}
            strokeLinejoin="round"
            paintOrder="stroke fill"
            filter="url(#subShadow)"
          >
            {parts(cue.text).map((p, i) => (
              <tspan key={i} fontStyle={p.it ? 'italic' : 'normal'}>
                {p.t}
              </tspan>
            ))}
          </text>
        </svg>
      )}
    </AbsoluteFill>
  );
};
