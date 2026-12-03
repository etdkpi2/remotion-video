// Ikon vektor gaya Sunburst, editable di Studio (x, y, ukuran, miring, waktu masuk/keluar).
// `jenis` memilih gambar. `abu` = versi tanpa warna (masa lalu). `aksi` = detik untuk gerak khusus (pagar menutup, jam berdetak, dst).
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {KotakEdit, angka} from './KotakEdit';
import {useT} from '../sceneTime';
import {pop, ramp, rampOut, lerp} from '../anim';
import {C} from '../theme';

export type JenisIkon =
  | 'pintu' | 'siluet' | 'pagar' | 'perisai' | 'jam' | 'laporan' | 'monitor' | 'papanTulis' | 'sticky'
  | 'topiDetektif' | 'kacaPembesar' | 'blueprint' | 'penggaris' | 'panahKanan' | 'panahKiri' | 'centang'
  | 'silang' | 'bintang' | 'lampu' | 'baterai' | 'hati' | 'gembok' | 'setir' | 'api' | 'target'
  | 'kertasAlasan' | 'peringatan' | 'tanya' | 'agenda' | 'kalender' | 'panahSerang' | 'cahaya' | 'jabat';

export type IkonProps = {
  jenis: JenisIkon;
  x: number;
  y: number;
  ukuran?: number;
  warna?: string;
  warna2?: string;
  abu?: boolean;
  aksi?: number;
  masuk?: number;
  keluar?: number | null;
  miring?: number;
  melayang?: boolean;
  style?: React.CSSProperties;
};

const GR = '#8A93A6';
const GR2 = '#4A5368';

const Gambar: React.FC<{jenis: JenisIkon; a: string; b: string; t: number; aksi: number}> = ({jenis, a, b, t, aksi}) => {
  const k = Math.max(0, t - aksi);
  switch (jenis) {
    case 'pintu': {
      const buka = aksi > 0 ? ramp(t, aksi, aksi + 0.9) : 0;
      return (
        <g>
          <rect x="30" y="10" width="140" height="185" rx="12" fill={C.cream} />
          <rect x="44" y="24" width="112" height="171" rx="8" fill={buka > 0 ? C.sun : b} />
          {buka > 0 && <rect x="44" y="24" width="112" height="171" rx="8" fill={C.yellow} opacity={0.55 * buka} />}
          <rect x="44" y="24" width={112 * (1 - 0.8 * buka)} height="171" rx="8" fill={b} />
          <circle cx={44 + 112 * (1 - 0.8 * buka) - 14} cy="115" r="8" fill={C.yellow} />
        </g>
      );
    }
    case 'siluet':
      return (
        <g fill={a}>
          <path d="M100,15 C58,15 36,48 38,86 C39,104 46,114 52,126 L52,152 C52,162 60,168 70,168 L130,168 C140,168 148,162 148,152 L148,126 C154,114 162,104 162,86 C164,48 142,15 100,15 Z" />
        </g>
      );
    case 'pagar': {
      const close = ramp(k, 0, 0.7);
      const w = lerp(8, 44, close);
      return (
        <g>
          <rect x="10" y="150" width="180" height="14" rx="5" fill={b} />
          <rect x="10" y="68" width="180" height="12" rx="5" fill={b} />
          <g fill={a}>
            <rect x={100 - w - 28} y="30" width="28" height="140" rx="8" transform={`translate(${-(1 - close) * 30} 0)`} />
            <rect x={100 + w} y="30" width="28" height="140" rx="8" transform={`translate(${(1 - close) * 30} 0)`} />
            <rect x={100 - w - 28 - 40} y="30" width="14" height="140" rx="6" opacity={0.9} />
            <rect x={100 + w + 28 + 26} y="30" width="14" height="140" rx="6" opacity={0.9} />
          </g>
        </g>
      );
    }
    case 'perisai':
      return (
        <g>
          <path d="M100,12 L172,38 C172,110 144,162 100,190 C56,162 28,110 28,38 Z" fill={a} />
          <path d="M100,30 L156,50 C156,106 134,146 100,170 Z" fill={b} opacity={0.55} />
        </g>
      );
    case 'jam': {
      const m = k * 360 * 0.6;
      return (
        <g>
          <circle cx="100" cy="106" r="78" fill={C.cream} stroke={a} strokeWidth="10" />
          <rect x="82" y="14" width="36" height="14" rx="5" fill={a} />
          {[0, 90, 180, 270].map((d) => (
            <rect key={d} x="97" y="40" width="6" height="14" fill={b} transform={`rotate(${d} 100 106)`} />
          ))}
          <rect x="97" y="52" width="6" height="56" rx="3" fill={b} transform={`rotate(${m} 100 106)`} />
          <rect x="97" y="68" width="6" height="40" rx="3" fill={a} transform={`rotate(${m / 12} 100 106)`} />
          <circle cx="100" cy="106" r="7" fill={b} />
        </g>
      );
    }
    case 'laporan':
      return (
        <g>
          <rect x="40" y="14" width="124" height="172" rx="10" fill={C.cream} stroke={b} strokeWidth="6" />
          {[48, 72, 96].map((y) => (
            <rect key={y} x="58" y={y} width="88" height="9" rx="4" fill={a} opacity={0.8} />
          ))}
          <rect x="58" y="124" width="30" height="44" fill={a} />
          <rect x="94" y="142" width="30" height="26" fill={b} />
          <rect x="130" y="130" width="22" height="38" fill={a} opacity={0.7} />
        </g>
      );
    case 'monitor':
      return (
        <g>
          <rect x="14" y="26" width="172" height="118" rx="12" fill={b} />
          <rect x="26" y="38" width="148" height="94" rx="6" fill={a} />
          <rect x="40" y="96" width="22" height="26" fill={C.cream} />
          <rect x="70" y="76" width="22" height="46" fill={C.cream} />
          <rect x="100" y="56" width="22" height="66" fill={C.cream} />
          <rect x="130" y="86" width="22" height="36" fill={C.cream} />
          <rect x="88" y="144" width="24" height="26" fill={b} />
          <rect x="56" y="168" width="88" height="14" rx="6" fill={b} />
        </g>
      );
    case 'papanTulis':
      return (
        <g>
          <rect x="6" y="20" width="188" height="130" rx="10" fill={C.cream} stroke={b} strokeWidth="10" />
          <rect x="30" y="150" width="14" height="40" fill={b} />
          <rect x="156" y="150" width="14" height="40" fill={b} />
          <path d="M30,60 L80,60 M30,86 L100,86 M30,112 L70,112" stroke={a} strokeWidth="8" strokeLinecap="round" />
        </g>
      );
    case 'sticky':
      return (
        <g>
          <rect x="30" y="30" width="140" height="140" fill={a} />
          <path d="M170,120 L170,170 L120,170 Z" fill={b} opacity={0.5} />
          <path d="M54,70 L146,70 M54,98 L130,98 M54,126 L100,126" stroke={b} strokeWidth="8" strokeLinecap="round" />
        </g>
      );
    case 'topiDetektif':
      return (
        <g>
          <path d="M20,138 Q100,110 180,138 L172,156 Q100,134 28,156 Z" fill={a} />
          <path d="M50,128 Q56,50 100,44 Q146,50 150,128 Q100,108 50,128 Z" fill={a} />
          <rect x="52" y="104" width="96" height="14" fill={b} />
        </g>
      );
    case 'kacaPembesar':
      return (
        <g>
          <circle cx="82" cy="82" r="56" fill={C.cream} fillOpacity="0.35" stroke={a} strokeWidth="14" />
          <path d="M124,124 L180,180" stroke={b} strokeWidth="22" strokeLinecap="round" />
        </g>
      );
    case 'blueprint':
      return (
        <g>
          <rect x="22" y="40" width="156" height="120" rx="8" fill={a} />
          <path d="M22,70 L178,70 M22,100 L178,100 M22,130 L178,130 M62,40 L62,160 M102,40 L102,160 M142,40 L142,160" stroke={C.cream} strokeWidth="2" opacity={0.5} />
          <rect x="52" y="82" width="56" height="50" fill="none" stroke={C.cream} strokeWidth="5" />
          <path d="M108,100 L150,100 L150,132 L108,132" fill="none" stroke={C.cream} strokeWidth="5" />
          <circle cx="40" cy="40" r="14" fill={b} />
          <circle cx="160" cy="160" r="14" fill={b} />
        </g>
      );
    case 'penggaris':
      return (
        <g transform="rotate(-35 100 100)">
          <rect x="10" y="78" width="180" height="44" rx="6" fill={C.yellow} />
          {[...Array(12)].map((_, i) => (
            <rect key={i} x={24 + i * 14} y="78" width="3" height={i % 2 ? 14 : 22} fill={b} />
          ))}
        </g>
      );
    case 'panahKanan':
      return <path d="M10,76 L116,76 L116,36 L192,100 L116,164 L116,124 L10,124 Z" fill={a} />;
    case 'panahKiri':
      return <path d="M190,76 L84,76 L84,36 L8,100 L84,164 L84,124 L190,124 Z" fill={a} />;
    case 'centang':
      return (
        <g>
          <circle cx="100" cy="100" r="86" fill={a} />
          <path d="M56,104 L88,136 L148,70" fill="none" stroke={C.white} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 'silang':
      return (
        <g>
          <circle cx="100" cy="100" r="86" fill={a} />
          <path d="M64,64 L136,136 M136,64 L64,136" stroke={C.white} strokeWidth="18" strokeLinecap="round" />
        </g>
      );
    case 'bintang': {
      const p: string[] = [];
      for (let i = 0; i < 10; i++) {
        const r = i % 2 ? 40 : 90;
        const an = (i * 36 - 90) * (Math.PI / 180);
        p.push(`${100 + r * Math.cos(an)},${106 + r * Math.sin(an)}`);
      }
      return <polygon points={p.join(' ')} fill={a} stroke={b} strokeWidth="6" strokeLinejoin="round" />;
    }
    case 'lampu':
      return (
        <g>
          <path d="M100,12 C56,12 34,46 40,84 C44,106 62,116 62,140 L138,140 C138,116 156,106 160,84 C166,46 144,12 100,12 Z" fill={a} />
          <rect x="68" y="146" width="64" height="14" rx="6" fill={b} />
          <rect x="76" y="166" width="48" height="14" rx="6" fill={b} />
        </g>
      );
    case 'baterai':
      return (
        <g>
          <rect x="14" y="52" width="150" height="96" rx="14" fill="none" stroke={b} strokeWidth="10" />
          <rect x="164" y="82" width="22" height="36" rx="6" fill={b} />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={28 + i * 44} y="66" width="36" height="68" rx="6" fill={a} opacity={Math.min(1, Math.max(0, k * 2.5 - i * 0.6))} />
          ))}
        </g>
      );
    case 'hati':
      return <path d="M100,176 C20,120 14,62 54,42 C78,30 96,46 100,60 C104,46 122,30 146,42 C186,62 180,120 100,176 Z" fill={a} />;
    case 'gembok':
      return (
        <g>
          <path d="M60,92 L60,64 C60,36 140,36 140,64 L140,92" fill="none" stroke={b} strokeWidth="16" />
          <rect x="34" y="88" width="132" height="94" rx="14" fill={a} />
          <circle cx="100" cy="128" r="12" fill={b} />
          <rect x="95" y="130" width="10" height="28" rx="4" fill={b} />
        </g>
      );
    case 'setir':
      return (
        <g transform={`rotate(${ramp(k, 0, 1) * 40} 100 100)`}>
          <circle cx="100" cy="100" r="76" fill="none" stroke={a} strokeWidth="18" />
          <circle cx="100" cy="100" r="16" fill={b} />
          <path d="M100,100 L100,24 M100,100 L34,138 M100,100 L166,138" stroke={a} strokeWidth="14" strokeLinecap="round" />
        </g>
      );
    case 'api':
      return (
        <g>
          <path d="M100,10 C120,52 168,76 160,128 C154,164 126,188 100,188 C68,188 40,164 42,124 C44,98 62,86 72,60 C84,76 86,92 94,98 C102,70 96,40 100,10 Z" fill={a} />
          <path d="M100,100 C112,124 134,134 128,156 C124,174 112,180 100,180 C84,180 70,168 72,150 C74,134 92,122 100,100 Z" fill={b} />
        </g>
      );
    case 'target':
      return (
        <g>
          <circle cx="100" cy="100" r="86" fill={C.cream} stroke={a} strokeWidth="6" />
          <circle cx="100" cy="100" r="60" fill={a} />
          <circle cx="100" cy="100" r="36" fill={C.cream} />
          <circle cx="100" cy="100" r="14" fill={b} />
          <path d="M100,100 L176,24" stroke={b} strokeWidth="8" strokeLinecap="round" />
        </g>
      );
    case 'kertasAlasan':
      return (
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`rotate(${(i - 1) * 10} 100 120) translate(${(i - 1) * 8} ${-i * 6})`}>
              <rect x="40" y="30" width="120" height="150" rx="8" fill={i === 2 ? C.cream : a} stroke={b} strokeWidth="4" />
            </g>
          ))}
          <path d="M66,70 L134,70 M66,96 L134,96 M66,122 L110,122" stroke={b} strokeWidth="7" strokeLinecap="round" />
        </g>
      );
    case 'peringatan':
      return (
        <g>
          <path d="M100,16 L186,176 L14,176 Z" fill={a} stroke={b} strokeWidth="8" strokeLinejoin="round" />
          <rect x="92" y="68" width="16" height="60" rx="6" fill={b} />
          <circle cx="100" cy="148" r="9" fill={b} />
        </g>
      );
    case 'tanya':
      return (
        <g>
          <circle cx="100" cy="100" r="86" fill={a} />
          <text x="100" y="146" textAnchor="middle" fontFamily="Anton" fontSize="140" fill={C.white}>?</text>
        </g>
      );
    case 'agenda':
      return (
        <g>
          <rect x="34" y="14" width="132" height="172" rx="10" fill={a} />
          <rect x="34" y="14" width="22" height="172" rx="6" fill={b} />
          <path d="M76,56 L148,56 M76,84 L148,84 M76,112 L128,112" stroke={C.cream} strokeWidth="8" strokeLinecap="round" />
        </g>
      );
    case 'kalender':
      return (
        <g>
          <rect x="22" y="34" width="156" height="144" rx="12" fill={C.cream} stroke={b} strokeWidth="6" />
          <rect x="22" y="34" width="156" height="40" rx="12" fill={a} />
          <rect x="56" y="14" width="12" height="36" rx="5" fill={b} />
          <rect x="132" y="14" width="12" height="36" rx="5" fill={b} />
          {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={38 + c * 34} y={90 + r * 28} width="22" height="16" rx="3" fill={b} opacity={0.5} />))}
        </g>
      );
    case 'panahSerang':
      return (
        <g>
          <path d="M8,84 L112,84 L112,48 L190,100 L112,152 L112,116 L8,116 Z" fill={a} />
        </g>
      );
    case 'cahaya': {
      const p: string[] = [];
      for (let i = 0; i < 12; i++) {
        const an = (i * 30 * Math.PI) / 180;
        p.push(`M${100 + 50 * Math.cos(an)},${100 + 50 * Math.sin(an)} L${100 + 96 * Math.cos(an)},${100 + 96 * Math.sin(an)}`);
      }
      return (
        <g>
          <circle cx="100" cy="100" r="38" fill={a} />
          <path d={p.join(' ')} stroke={a} strokeWidth="10" strokeLinecap="round" />
        </g>
      );
    }
    case 'jabat':
      return (
        <g>
          <path d="M10,92 L66,60 L112,78 L90,118 Z" fill={a} />
          <path d="M190,92 L134,60 L112,78 L136,122 Z" fill={b} />
          <path d="M70,118 L100,150 L132,122 L112,92 L84,100 Z" fill={C.cream} stroke={b} strokeWidth="5" />
        </g>
      );
    default:
      return null;
  }
};

const WARNA_AWAL: Record<string, [string, string]> = {
  pintu: [C.cream, '#0B1E4A'], siluet: ['#0B1E4A', '#0B1E4A'], pagar: [C.accent, '#B85E10'], perisai: [C.accent, '#B85E10'],
  jam: [C.accent, '#0B1E4A'], laporan: [C.accent, '#0B1E4A'], monitor: [C.accent, '#0B1E4A'], papanTulis: [C.accent, '#0B1E4A'],
  sticky: [C.yellow, '#0B1E4A'], topiDetektif: ['#4A3A2A', C.accent], kacaPembesar: [C.accent, '#0B1E4A'], blueprint: ['#2F6FD0', C.accent],
  penggaris: [C.yellow, '#0B1E4A'], panahKanan: [C.green, ''], panahKiri: [C.gray, ''], centang: [C.green, ''], silang: [C.red, ''],
  bintang: [C.yellow, C.accentDark], lampu: [C.yellow, C.accentDark], baterai: [C.green, C.cream], hati: [C.red, ''], gembok: [C.gray, C.grayDark],
  setir: [C.green, C.greenDark], api: [C.accent, C.yellow], target: [C.red, C.accentDark], kertasAlasan: [C.accent, '#0B1E4A'],
  peringatan: [C.yellow, '#0B1E4A'], tanya: [C.accent, ''], agenda: [C.accent, C.accentDark], kalender: [C.accent, '#0B1E4A'],
  panahSerang: [C.red, ''], cahaya: [C.yellow, ''], jabat: [C.green, C.greenDark],
};

const IkonGambar: React.FC<IkonProps> = ({jenis, x, y, ukuran = 200, warna, warna2, abu = false, aksi = 0, masuk = 0, keluar, miring = 0, melayang = true}) => {
  const {t} = useT();
  const inK = Math.min(1, pop(t, masuk, 14));
  const outK = keluar != null ? ramp(t, keluar, keluar + 0.4) : 0;
  const vis = Math.min(1, rampOut(t, masuk, masuk + 0.25)) * (1 - outK);
  if (vis <= 0.001) return null;
  const [a0, b0] = WARNA_AWAL[jenis];
  const a = abu ? GR : warna ?? a0;
  const b = abu ? GR2 : warna2 ?? b0;
  const ay = melayang ? Math.sin((2 * Math.PI * (t - masuk)) / 5) * 4 : 0;
  const s = ukuran / 200;
  return (
    <div style={{position: 'absolute', left: x - ukuran / 2, top: y - ukuran / 2 + ay, width: ukuran, height: ukuran, opacity: vis, transform: `scale(${(0.6 + 0.4 * inK)}) rotate(${miring}deg)`, filter: 'drop-shadow(0 6px 0 rgba(0,0,0,.22))'}}>
      <svg width={ukuran} height={ukuran} viewBox="0 0 200 200" style={{overflow: 'visible'}}>
        <Gambar jenis={jenis} a={a} b={b} t={t} aksi={aksi} />
      </svg>
      <span style={{display: 'none'}}>{s}</span>
    </div>
  );
};

const IkonInner = forwardRef<HTMLDivElement, IkonProps>(({style, ...p}, ref) => {
  const u = p.ukuran ?? 200;
  return (
    <KotakEdit ref={ref} kotak={{left: p.x - u / 2, top: p.y - u / 2, width: u, height: u}} style={style}>
      <IkonGambar {...p} />
    </KotakEdit>
  );
});
IkonInner.displayName = 'Ikon';

export const Ikon = Interactive.create({
  Component: IkonInner,
  componentName: 'Ikon',
  schema: {
    x: angka(960, 'Titik tengah (x)'),
    y: angka(540, 'Titik tengah (y)'),
    ukuran: angka(200, 'Ukuran (px)', 1, 20, 1200),
    miring: angka(0, 'Miring (derajat)', 0.5, -90, 90),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
