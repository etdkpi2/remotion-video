// Daftar langkah bernomor atau ceklis. Semua butir tampil redup saat masuk, lalu tiap butir menyala dan tercentang
// pada detiknya (`at`, pada kata kuncinya di SRT). Maksimal 5 butir.
// Contoh: <Ceklis name="Ceklis buka toko" butir={[{teks: 'Cek kebersihan', at: 1.0}, {teks: 'Nyalakan lampu', at: 2.6}]} x={160} y={260} masuk={0.4} />
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {pop, rampOut} from '../anim';
import {C, FONT_JUDUL, FONT_SUB} from '../theme';
import {KotakEdit, angka, tulisan} from './KotakEdit';
import {Centang, tampil} from './infoDasar';
import {denganMiring} from './miring';

export type ButirCeklis = {teks: string; at: number};

export type CeklisProps = {
  butir: ButirCeklis[];
  judul?: string;
  gaya?: 'centang' | 'nomor';
  x: number;
  y: number;
  lebar?: number;
  ukuran?: number;
  warna?: string; // aksen centang atau nomor
  latar?: string; // kartu; kosong = tanpa kartu
  warnaTeks?: string;
  masuk?: number;
  keluar?: number | null;
  teks1?: string;
  teks2?: string;
  teks3?: string;
  teks4?: string;
  teks5?: string;
  style?: React.CSSProperties;
};

const tinggiCeklis = (n: number, ukuran: number, judul?: string) => (judul ? ukuran * 2.2 : 0) + n * ukuran * 2.1 + 60;

const CeklisGambar: React.FC<CeklisProps> = ({butir, judul, gaya = 'centang', x, y, lebar = 760, ukuran = 40, warna = C.accent, latar = '#FFFFFF', warnaTeks = C.ink, masuk = 0, keluar, teks1, teks2, teks3, teks4, teks5}) => {
  const {t} = useT();
  const vis = tampil(t, masuk, keluar, 0.5);
  if (vis <= 0.001) return null;
  const overrides = [teks1, teks2, teks3, teks4, teks5];
  const baris = ukuran * 2.1;
  const atas = (judul ? ukuran * 2.2 : 0) + 30;
  const r = ukuran * 0.62;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: lebar, height: tinggiCeklis(butir.length, ukuran, judul), opacity: vis, transform: `translateY(${(1 - vis) * 24}px)`}}>
      {latar && <div style={{position: 'absolute', inset: 0, background: latar, borderRadius: 24, boxShadow: '0 12px 30px rgba(0,0,0,0.18)'}} />}
      {judul && <div style={{position: 'absolute', left: 36, top: 26, fontFamily: FONT_JUDUL, fontWeight: 900, fontSize: ukuran * 1.15, color: warnaTeks}}>{denganMiring(judul)}</div>}
      {butir.slice(0, 5).map((b, i) => {
        const aktif = rampOut(t, b.at, b.at + 0.4);
        const kc = Math.min(1, pop(t, b.at, 13));
        const cy = atas + baris * i + baris / 2;
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: cy - baris / 2, width: lebar, height: baris}}>
            <svg width={r * 2 + 80} height={baris} style={{position: 'absolute', left: 0, top: 0}}>
              {gaya === 'centang' ? (
                <>
                  <circle cx={36 + r} cy={baris / 2} r={r} fill="none" stroke={warnaTeks} strokeWidth={4} opacity={0.25 * (1 - aktif)} />
                  {t >= b.at && <g transform={`translate(${36 + r} ${baris / 2}) scale(${0.6 + 0.4 * kc}) translate(${-(36 + r)} ${-baris / 2})`}><Centang cx={36 + r} cy={baris / 2} r={r} warna={warna} k={aktif} /></g>}
                </>
              ) : (
                <>
                  <circle cx={36 + r} cy={baris / 2} r={r} fill={warna} opacity={0.3 + 0.7 * aktif} />
                  <text x={36 + r} y={baris / 2 + ukuran * 0.33} textAnchor="middle" fontFamily={FONT_JUDUL} fontWeight={900} fontSize={ukuran * 0.85} fill="#fff">
                    {i + 1}
                  </text>
                </>
              )}
            </svg>
            <div style={{position: 'absolute', left: 36 + r * 2 + 24, right: 30, top: 0, height: baris, display: 'flex', alignItems: 'center', fontFamily: FONT_SUB, fontWeight: 600, fontSize: ukuran, lineHeight: 1.15, color: warnaTeks, opacity: 0.4 + 0.6 * aktif, transform: `translateX(${aktif * 6}px)`}}>
              {denganMiring(overrides[i] || b.teks)}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const CeklisInner = forwardRef<HTMLDivElement, CeklisProps>(({style, ...p}, ref) => (
  <KotakEdit ref={ref} kotak={{left: p.x, top: p.y, width: p.lebar ?? 760, height: tinggiCeklis(p.butir.length, p.ukuran ?? 40, p.judul)}} style={style}>
    <CeklisGambar {...p} />
  </KotakEdit>
));
CeklisInner.displayName = 'Ceklis';

export const Ceklis = Interactive.create({
  Component: CeklisInner,
  componentName: 'Ceklis',
  schema: {
    judul: tulisan('', 'Judul daftar'),
    teks1: tulisan('', 'Ganti teks butir 1'),
    teks2: tulisan('', 'Ganti teks butir 2'),
    teks3: tulisan('', 'Ganti teks butir 3'),
    teks4: tulisan('', 'Ganti teks butir 4'),
    teks5: tulisan('', 'Ganti teks butir 5'),
    x: angka(160, 'Kiri (x)'),
    y: angka(260, 'Atas (y)'),
    lebar: angka(760, 'Lebar (px)', 1, 300, 1600),
    ukuran: angka(40, 'Ukuran huruf (px)', 1, 24, 72),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
