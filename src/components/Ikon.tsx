// Ikon piksel (tanda tanya, jeda, kaca pembesar, dokumen, kalender, hati, kompas, jam, dll).
// Masuk dengan "lompat" kecil bertangga, melayang pelan (siklus 4,5 detik), keluar memudar.
// Kompas dan jam punya jarum yang bisa berputar lewat prop `jarum`.
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {clamp01, keys, pop, ramp} from '../anim';
import {C} from '../theme';
import {KotakEdit, angka} from './KotakEdit';
import {PETA} from './petaIkon';
import {PetaPiksel, tangga} from './piksel';

export type JenisIkon = keyof typeof PETA;

export type IkonProps = {
  jenis: JenisIkon;
  /** Titik tengah ikon di kanvas. */
  x: number;
  y: number;
  /** Lebar tampil (px). */
  ukuran: number;
  masuk?: number;
  keluar?: number | null;
  /** Melayang naik-turun pelan. Default true. */
  melayang?: boolean;
  /** Membesar 8% selama [dari, sampai] detik. */
  sorot?: [number, number];
  /** Dicerminkan kiri-kanan (mis. tangan dari sisi kanan). */
  cermin?: boolean;
  /** Kompas/jam: sudut jarum (derajat, 0 = atas) pada detik tertentu, berpindah halus. */
  jarum?: {at: number; sudut: number}[];
  /** Jam: jarum panjang berputar terus (derajat per detik). */
  putarJarum?: number;
  /** Ganti warna huruf peta, mis. {y: '#22A6B3'}. */
  ganti?: Record<string, string>;
};

const IkonGambar: React.FC<IkonProps> = ({jenis, x, y, ukuran, masuk = 0, keluar, melayang = true, sorot, cermin = false, jarum, putarJarum, ganti}) => {
  const {t} = useT();
  const peta = PETA[jenis];
  const cols = peta[0].length;
  const rows = peta.length;
  const sel = ukuran / cols;
  const w = ukuran;
  const h = sel * rows;

  const k = Math.min(1, pop(t, masuk, 11));
  if (t < masuk) return null;
  const outK = keluar != null ? ramp(t, keluar, keluar + 0.35) : 0;
  if (outK >= 1) return null;
  const skalaMasuk = Math.round((0.55 + 0.45 * k) * 12) / 12;
  const lompat = tangga(Math.sin(clamp01((t - masuk) / 0.45) * Math.PI) * -24, 6);
  const bob = melayang ? tangga(Math.sin((2 * Math.PI * (t - masuk)) / 4.5) * 6, 3) : 0;
  const besar = sorot ? 1 + 0.08 * (ramp(t, sorot[0], sorot[0] + 0.3) - ramp(t, sorot[1], sorot[1] + 0.3)) : 1;
  const turun = outK * 18;

  let sudut = 0;
  if (jarum && jarum.length) sudut = keys(t, jarum.map((j) => j.at), jarum.map((j) => j.sudut));
  const sudutPanjang = putarJarum ? (t - masuk) * putarJarum : sudut;

  return (
    <div
      style={{
        position: 'absolute',
        left: x - w / 2,
        top: y - h / 2,
        width: w,
        height: h,
        opacity: 1 - outK,
        transform: `translateY(${lompat + bob + turun}px) scale(${skalaMasuk * besar}) scaleX(${cermin ? -1 : 1})`,
      }}
    >
      <PetaPiksel peta={peta} sel={sel} ganti={ganti} />
      {(jenis === 'kompas' || jenis === 'jam') && (
        <svg width={w} height={h} viewBox={`0 0 ${cols} ${rows}`} style={{position: 'absolute', left: 0, top: 0}} shapeRendering="crispEdges">
          {jenis === 'kompas' ? (
            <g transform={`rotate(${sudut} ${cols / 2} ${rows / 2})`}>
              <polygon points={`${cols / 2},${rows / 2 - 6} ${cols / 2 + 1.4},${rows / 2} ${cols / 2 - 1.4},${rows / 2}`} fill={C.red} />
              <polygon points={`${cols / 2},${rows / 2 + 6} ${cols / 2 + 1.4},${rows / 2} ${cols / 2 - 1.4},${rows / 2}`} fill={C.ink} />
            </g>
          ) : (
            <>
              <rect x={cols / 2 - 0.5} y={rows / 2 - 6} width={1} height={6} fill={C.ink} transform={`rotate(${sudutPanjang} ${cols / 2} ${rows / 2})`} />
              <rect x={cols / 2 - 0.5} y={rows / 2 - 4} width={1} height={4} fill={C.red} transform={`rotate(${sudutPanjang / 12 + 120} ${cols / 2} ${rows / 2})`} />
            </>
          )}
          <rect x={cols / 2 - 1} y={rows / 2 - 1} width={2} height={2} fill={C.ink} />
        </svg>
      )}
    </div>
  );
};

const IkonInner = forwardRef<HTMLDivElement, IkonProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => {
  const peta = PETA[p.jenis];
  const h = (p.ukuran / peta[0].length) * peta.length;
  return (
    <KotakEdit ref={ref} kotak={{left: p.x - p.ukuran / 2, top: p.y - h / 2, width: p.ukuran, height: h}} style={style}>
      <IkonGambar {...p} />
    </KotakEdit>
  );
});
IkonInner.displayName = 'Ikon';

export const Ikon = Interactive.create({
  Component: IkonInner,
  componentName: 'Ikon',
  schema: {
    x: angka(960, 'Tengah (x)'),
    y: angka(540, 'Tengah (y)'),
    ukuran: angka(160, 'Lebar (px)', 1, 20, 1200),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
