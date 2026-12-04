// Satu bentuk yang berubah halus (lingkaran → segitiga → bintang → kotak) pada detik-detiknya, dengan cincin titik opsional.
// Untuk konsep yang "berubah wujud" atau tahapan abstrak. Label opsional di bawah bentuk berganti bersama bentuk.
// Contoh: <BentukBerubah name="Tahap ide" bentuk={['lingkaran', 'segitiga', 'bintang']} at={[0.5, 2.0, 3.6]}
//           label={['Ide', 'Rencana', 'Hasil']} x={960} y={480} ukuran={220} cincin />
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {pop, ramp} from '../anim';
import {C, FONT_JUDUL} from '../theme';
import {KotakEdit, angka, warnaBidang} from './KotakEdit';
import {tampil} from './infoDasar';

export type JenisBentuk = 'lingkaran' | 'segitiga' | 'bintang' | 'kotak' | 'segienam';

export type BentukBerubahProps = {
  bentuk: JenisBentuk[];
  /** Detik tiap bentuk tercapai (panjang sama dengan bentuk). Perubahan berlangsung 0,5 detik sebelum detik itu. */
  at: number[];
  label?: string[];
  x: number;
  y: number;
  /** Jari-jari bentuk (px). */
  ukuran?: number;
  warna?: string;
  warnaLabel?: string;
  /** Cincin titik kecil yang berputar sangat pelan di sekeliling bentuk. */
  cincin?: boolean;
  keluar?: number | null;
  style?: React.CSSProperties;
};

const N = 144;

/** Titik sudut (sudut, jari-jari relatif) tiap bentuk, urut sudut naik dari -90 derajat. */
const sudut = (j: JenisBentuk): [number, number][] | null => {
  const reg = (n: number, mulai = -90) => Array.from({length: n}, (_, i) => [mulai + (360 / n) * i, 1] as [number, number]);
  if (j === 'segitiga') return reg(3);
  if (j === 'kotak') return reg(4, -135).map(([a]) => [a, 1]);
  if (j === 'segienam') return reg(6);
  if (j === 'bintang') return Array.from({length: 10}, (_, i) => [-90 + 36 * i, i % 2 ? 0.45 : 1] as [number, number]);
  return null;
};

/** Jari-jari tepi bentuk pada sudut θ (derajat): perpotongan sinar dari pusat dengan sisi poligon. */
const jari = (j: JenisBentuk, th: number): number => {
  const v = sudut(j);
  if (!v) return 0.86;
  const pts = v.map(([a, r]) => [Math.cos((a * Math.PI) / 180) * r, Math.sin((a * Math.PI) / 180) * r]);
  const dx = Math.cos((th * Math.PI) / 180);
  const dy = Math.sin((th * Math.PI) / 180);
  let best = 1;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % pts.length];
    const ex = x2 - x1;
    const ey = y2 - y1;
    const den = dx * ey - dy * ex;
    if (Math.abs(den) < 1e-9) continue;
    const s = (x1 * ey - y1 * ex) / den; // jarak sepanjang sinar
    const u = (x1 * dy - y1 * dx) / den; // posisi pada sisi
    if (s > 0 && u >= -1e-6 && u <= 1 + 1e-6) best = s;
  }
  return best;
};

const Gambar: React.FC<BentukBerubahProps> = ({bentuk, at, label, x, y, ukuran = 200, warna = C.accent, warnaLabel = C.ink, cincin = false, keluar}) => {
  const {t} = useT();
  const mulai = at[0] ?? 0;
  const vis = tampil(t, mulai - 0.4, keluar, 0.4);
  if (vis <= 0.001 || bentuk.length === 0) return null;
  // indeks bentuk saat ini dan kemajuan menuju bentuk berikut
  let i = 0;
  let k = 0;
  for (let j = 1; j < bentuk.length; j++) {
    const kj = ramp(t, at[j] - 0.5, at[j]);
    if (kj > 0) {
      i = j - 1;
      k = kj;
    }
    if (kj >= 1) {
      i = j;
      k = 0;
    }
  }
  const a = bentuk[i];
  const b = bentuk[Math.min(i + 1, bentuk.length - 1)];
  const putar = (i + k) * 30;
  const skala = Math.min(1, Math.max(0, pop(t, mulai - 0.4, 14)));
  const titik = Array.from({length: N}, (_, n) => {
    const th = -90 + (360 / N) * n;
    const r = (jari(a, th) * (1 - k) + jari(b, th) * k) * ukuran * skala;
    const tr = ((th + putar) * Math.PI) / 180;
    return `${(x + Math.cos(tr) * r).toFixed(1)},${(y + Math.sin(tr) * r).toFixed(1)}`;
  });
  const idxLabel = k > 0.5 ? Math.min(i + 1, bentuk.length - 1) : i;
  const tl = label?.[idxLabel];
  const kl = k > 0.5 ? (k - 0.5) * 2 : 1 - k * 2;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: vis}}>
      {cincin &&
        Array.from({length: 16}, (_, n) => {
          const th = ((n / 16) * 360 + t * 6) * (Math.PI / 180);
          const R = ukuran * 1.45;
          return <circle key={n} cx={x + Math.cos(th) * R} cy={y + Math.sin(th) * R} r={n % 4 === 0 ? 7 : 4} fill={warna} opacity={0.6 * skala} />;
        })}
      <polygon points={titik.join(' ')} fill={warna} />
      {tl && (
        <text x={x} y={y + ukuran * 1.45 + 70} textAnchor="middle" fontFamily={FONT_JUDUL} fontWeight={800} fontSize={Math.max(36, ukuran * 0.26)} fill={warnaLabel} opacity={kl}>
          {tl}
        </text>
      )}
    </svg>
  );
};

const Inner = forwardRef<HTMLDivElement, BentukBerubahProps>(({style, ...p}, ref) => {
  const R = (p.ukuran ?? 200) * 1.5;
  return (
    <KotakEdit ref={ref} kotak={{left: p.x - R, top: p.y - R, width: R * 2, height: R * 2 + 90}} style={style}>
      <Gambar {...p} />
    </KotakEdit>
  );
});
Inner.displayName = 'BentukBerubah';

export const BentukBerubah = Interactive.create({
  Component: Inner,
  componentName: 'BentukBerubah',
  schema: {
    x: angka(960, 'Tengah (x)'),
    y: angka(480, 'Tengah (y)'),
    ukuran: angka(200, 'Jari-jari (px)', 1, 60, 400),
    warna: warnaBidang('#D87554', 'Warna bentuk'),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
