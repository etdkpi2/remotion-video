// Linimasa mendatar: garis tumbuh dari titik ke titik, tiap titik muncul pada detiknya (`at`). Maksimal 6 titik.
// Titik yang sedang dibahas membesar dan berwarna aksen; titik yang sudah lewat tetap tampil.
// Contoh: <Linimasa name="Linimasa program" titik={[{label: 'Minggu 1', sub: 'Orientasi', at: 0.8}, {label: 'Minggu 2', sub: 'Praktik', at: 2.4}]}
//           x={160} y={520} lebar={1600} masuk={0.4} />
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {pop, rampOut} from '../anim';
import {C, FONT_JUDUL, FONT_SUB} from '../theme';
import {KotakEdit, angka, tulisan} from './KotakEdit';
import {tampil} from './infoDasar';
import {denganMiring} from './miring';

export type TitikLinimasa = {label: string; sub?: string; at: number};

export type LinimasaProps = {
  titik: TitikLinimasa[];
  /** Kiri garis dan tinggi garis (y). Label di atas garis, sub di bawah. */
  x: number;
  y: number;
  lebar?: number;
  ukuran?: number;
  warna?: string; // aksen titik aktif
  warnaGaris?: string;
  warnaTeks?: string;
  masuk?: number;
  keluar?: number | null;
  teks1?: string;
  teks2?: string;
  teks3?: string;
  teks4?: string;
  style?: React.CSSProperties;
};

const LinimasaGambar: React.FC<LinimasaProps> = ({titik, x, y, lebar = 1600, ukuran = 34, warna = C.accent, warnaGaris = C.white, warnaTeks = C.white, masuk = 0, keluar, teks1, teks2, teks3, teks4}) => {
  const {t} = useT();
  const overrides = [teks1, teks2, teks3, teks4];
  const vis = tampil(t, masuk, keluar, 0.4);
  if (vis <= 0.001) return null;
  const n = Math.min(6, titik.length);
  const jarak = n > 1 ? (lebar - 120) / (n - 1) : 0;
  const px = (i: number) => 60 + i * jarak;
  // garis tumbuh sampai titik terakhir yang sudah muncul
  let ujung = rampOut(t, masuk, masuk + 0.6) * 60;
  for (let i = 0; i < n; i++) {
    const k = rampOut(t, titik[i].at - 0.5, titik[i].at);
    if (k > 0) ujung = (i === 0 ? 0 : px(i - 1)) + (px(i) - (i === 0 ? 0 : px(i - 1))) * k;
  }
  const aktif = titik.slice(0, n).reduce((a, tt, i) => (t >= tt.at ? i : a), -1);
  return (
    <div style={{position: 'absolute', left: x, top: y - 160, width: lebar, height: 320, opacity: vis}}>
      <svg width={lebar} height={320} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <line x1={0} x2={lebar} y1={160} y2={160} stroke={warnaGaris} strokeWidth={6} strokeLinecap="round" opacity={0.2} />
        <line x1={0} x2={ujung} y1={160} y2={160} stroke={warnaGaris} strokeWidth={8} strokeLinecap="round" />
        {titik.slice(0, n).map((tt, i) => {
          const k = Math.min(1, pop(t, tt.at, 12));
          const ini = i === aktif;
          const r = (ini ? 26 : 18) * k;
          return <circle key={i} cx={px(i)} cy={160} r={r} fill={ini ? warna : warnaGaris} stroke={ini ? '#fff' : 'none'} strokeWidth={5} />;
        })}
      </svg>
      {titik.slice(0, n).map((tt, i) => {
        const k = rampOut(t, tt.at, tt.at + 0.5);
        const ini = i === aktif;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: px(i) - 160, width: 320, top: 160 - 50 - ukuran * 1.2, textAlign: 'center', fontFamily: FONT_JUDUL, fontWeight: 900, fontSize: ukuran * (ini ? 1.15 : 1), color: ini ? warna : warnaTeks, opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}>
              {denganMiring(overrides[i] || tt.label)}
            </div>
            {tt.sub && (
              <div style={{position: 'absolute', left: px(i) - 160, width: 320, top: 160 + 46, textAlign: 'center', fontFamily: FONT_SUB, fontWeight: 600, fontSize: ukuran * 0.85, lineHeight: 1.2, color: warnaTeks, opacity: k * (ini ? 1 : 0.75)}}>
                {denganMiring(tt.sub)}
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

const LinimasaInner = forwardRef<HTMLDivElement, LinimasaProps>(({style, ...p}, ref) => (
  <KotakEdit ref={ref} kotak={{left: p.x - 100, top: p.y - 160, width: (p.lebar ?? 1600) + 200, height: 320}} style={style}>
    <LinimasaGambar {...p} />
  </KotakEdit>
));
LinimasaInner.displayName = 'Linimasa';

export const Linimasa = Interactive.create({
  Component: LinimasaInner,
  componentName: 'Linimasa',
  schema: {
    x: angka(160, 'Kiri garis (x)'),
    y: angka(520, 'Tinggi garis (y)'),
    lebar: angka(1600, 'Panjang garis (px)', 1, 400, 1800),
    ukuran: angka(34, 'Ukuran huruf (px)', 1, 22, 64),
    teks1: tulisan('', 'Ganti label titik 1'),
    teks2: tulisan('', 'Ganti label titik 2'),
    teks3: tulisan('', 'Ganti label titik 3'),
    teks4: tulisan('', 'Ganti label titik 4'),
    masuk: angka(0, 'Detik garis mulai', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
