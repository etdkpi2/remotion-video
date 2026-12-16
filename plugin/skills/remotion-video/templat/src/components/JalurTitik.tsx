// Titik yang berjalan dari A ke B melewati beberapa perhentian, untuk menjelaskan PROSES atau alur.
// Garis tergambar di belakang titik; label tiap perhentian muncul saat titik tiba (`at` = detik tiba, pada kata kuncinya).
// Contoh: <JalurTitik name="Alur retur" titik={[{x: 260, y: 540, label: 'Barang datang', at: 0.8},
//           {x: 760, y: 420, label: 'Dicek', at: 2.4}, {x: 1260, y: 600, label: 'Dicatat', at: 4.0}, {x: 1660, y: 480, label: 'Dikirim', at: 5.6}]} />
// Maksimal 6 titik. Titik pertama muncul pada `at`-nya, perjalanan ke titik berikut 0,9 detik sebelum `at` titik itu.
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {pop, ramp} from '../anim';
import {C, FONT_SUB} from '../theme';
import {KotakEdit, angka} from './KotakEdit';
import {tampil} from './infoDasar';
import {denganMiring} from './miring';

export type Perhentian = {x: number; y: number; label?: string; at: number};

export type JalurTitikProps = {
  titik: Perhentian[];
  warna?: string; // titik berjalan
  warnaGaris?: string;
  warnaTeks?: string;
  ukuran?: number; // huruf label
  /** Label di atas (default) atau di bawah titik. */
  labelBawah?: boolean;
  masuk?: number;
  keluar?: number | null;
  style?: React.CSSProperties;
};

const JALAN = 0.9;

const Gambar: React.FC<JalurTitikProps> = ({titik, warna = C.accent, warnaGaris = C.ink, warnaTeks = C.ink, ukuran = 30, labelBawah = false, masuk, keluar}) => {
  const {t} = useT();
  const vis = tampil(t, masuk ?? titik[0]?.at ?? 0, keluar, 0.4);
  if (vis <= 0.001 || titik.length === 0) return null;
  // posisi titik berjalan
  let px = titik[0].x;
  let py = titik[0].y;
  let laju = 0;
  const garis: string[] = [`M ${titik[0].x} ${titik[0].y}`];
  for (let i = 1; i < titik.length; i++) {
    const a = titik[i - 1];
    const b = titik[i];
    const k = ramp(t, b.at - JALAN, b.at);
    if (k <= 0) break;
    px = a.x + (b.x - a.x) * k;
    py = a.y + (b.y - a.y) * k;
    garis.push(`L ${px} ${py}`);
    if (k < 1) {
      // kecepatan kira-kira (untuk ekor kabur gerak)
      const k2 = ramp(t - 1 / 60, b.at - JALAN, b.at);
      laju = Math.hypot((b.x - a.x) * (k - k2), (b.y - a.y) * (k - k2));
      break;
    }
  }
  const p0 = pop(t, titik[0].at, 14);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: vis, overflow: 'visible'}}>
      {/* jalur rencana, tipis putus-putus */}
      <path d={titik.map((p, i) => `${i ? 'L' : 'M'} ${p.x} ${p.y}`).join(' ')} fill="none" stroke={warnaGaris} strokeOpacity={0.18} strokeWidth={3} strokeDasharray="4 12" strokeLinecap="round" />
      <path d={garis.join(' ')} fill="none" stroke={warnaGaris} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      {titik.map((p, i) => {
        const k = pop(t, p.at, 13);
        if (t < p.at - 0.05) return <circle key={i} cx={p.x} cy={p.y} r={7} fill={warnaGaris} opacity={0.25} />;
        return (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r={10 + 4 * Math.min(1, k)} fill={C.white} stroke={warnaGaris} strokeWidth={4} />
            {p.label && (
              <text x={p.x} y={labelBawah ? p.y + 30 + ukuran : p.y - 34} textAnchor="middle" fontFamily={FONT_SUB} fontWeight={600} fontSize={ukuran} fill={warnaTeks} opacity={Math.min(1, Math.max(0, k))}>
                {denganMiring(p.label)}
              </text>
            )}
          </g>
        );
      })}
      {/* ekor kabur gerak pendek */}
      {laju > 2 &&
        [3, 2, 1].map((j) => {
          const a = titik.find((p) => p.at > t) ?? titik[titik.length - 1];
          const dx = a.x - px;
          const dy = a.y - py;
          const L = Math.hypot(dx, dy) || 1;
          return <circle key={j} cx={px - (dx / L) * laju * j * 1.2} cy={py - (dy / L) * laju * j * 1.2} r={15 - j * 2} fill={warna} opacity={0.12 * (4 - j)} />;
        })}
      <circle cx={px} cy={py} r={16 * Math.min(1, p0)} fill={warna} />
    </svg>
  );
};

const Inner = forwardRef<HTMLDivElement, JalurTitikProps>(({style, ...p}, ref) => {
  const xs = p.titik.map((q) => q.x);
  const ys = p.titik.map((q) => q.y);
  const left = Math.min(...xs) - 60;
  const top = Math.min(...ys) - 80;
  return (
    <KotakEdit ref={ref} kotak={{left, top, width: Math.max(...xs) + 60 - left, height: Math.max(...ys) + 80 - top}} style={style}>
      <Gambar {...p} />
    </KotakEdit>
  );
});
Inner.displayName = 'JalurTitik';

export const JalurTitik = Interactive.create({
  Component: Inner,
  componentName: 'JalurTitik',
  schema: {
    ukuran: angka(30, 'Ukuran label (px)', 1, 18, 56),
    masuk: angka(null, 'Detik muncul (kosong = titik pertama)', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
