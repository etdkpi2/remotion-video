// Dua kolom berdampingan: benar dan salah, atau sebelum dan sesudah. Maksimal 3 poin per kolom.
// Contoh: <Bandingkan name="Banding cara tata rak" jenis="benarSalah" kiri={{judul: 'Salah', poin: ['Produk baru di depan']}}
//           kanan={{judul: 'Benar', poin: ['Produk lama di depan']}} x={200} y={220} masuk={0.8} masukKanan={3.2} />
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {rampOut} from '../anim';
import {C, FONT_JUDUL, FONT_SUB} from '../theme';
import {KotakEdit, angka} from './KotakEdit';
import {Centang, Silang, tampil} from './infoDasar';
import {denganMiring} from './miring';

export type KolomBanding = {judul: string; poin: string[]};

const tinggiOtomatis = (kiri: KolomBanding, kanan: KolomBanding, ukuran: number) =>
  Math.round(150 + Math.min(3, Math.max(kiri.poin.length, kanan.poin.length, 1)) * ukuran * 2.3 + 30);

export type BandingkanProps = {
  jenis?: 'benarSalah' | 'sebelumSesudah';
  /** Kolom kiri = salah atau sebelum. Kolom kanan = benar atau sesudah. */
  kiri: KolomBanding;
  kanan: KolomBanding;
  x: number;
  y: number;
  lebar?: number;
  /** Tinggi kartu (px). Kosong = mengikuti jumlah poin. */
  tinggi?: number;
  warnaKiri?: string;
  warnaKanan?: string;
  latar?: string;
  warnaTeks?: string;
  ukuran?: number;
  masuk?: number;
  /** Detik kolom kanan masuk (default masuk + 1,2). Atur pada kata kuncinya di SRT. */
  masukKanan?: number;
  keluar?: number | null;
  style?: React.CSSProperties;
};

const Kolom: React.FC<{k: KolomBanding; kiriKolom: boolean; jenis: string; left: number; w: number; h: number; warna: string; latar: string; warnaTeks: string; ukuran: number; mulai: number; t: number}> = ({
  k, kiriKolom, jenis, left, w, h, warna, latar, warnaTeks, ukuran, mulai, t,
}) => {
  const kk = rampOut(t, mulai, mulai + 0.6);
  const tanda = rampOut(t, mulai + 0.3, mulai + 0.9);
  return (
    <div style={{position: 'absolute', left, top: 0, width: w, height: h, opacity: kk, transform: `translateY(${(1 - kk) * 30}px)`}}>
      <div style={{position: 'absolute', inset: 0, background: latar, borderRadius: 24, borderTop: `14px solid ${warna}`, boxShadow: '0 12px 30px rgba(0,0,0,0.18)'}} />
      <svg width={w} height={130} style={{position: 'absolute', left: 0, top: 0}}>
        {jenis === 'benarSalah' ? (
          kiriKolom ? <Silang cx={70} cy={74} r={34} warna={warna} k={tanda} /> : <Centang cx={70} cy={74} r={34} warna={warna} k={tanda} />
        ) : (
          <g>
            <circle cx={70} cy={74} r={34} fill={warna} />
            <text x={70} y={86} textAnchor="middle" fontFamily={FONT_JUDUL} fontWeight={900} fontSize={34} fill="#fff">
              {kiriKolom ? '1' : '2'}
            </text>
          </g>
        )}
      </svg>
      <div style={{position: 'absolute', left: 124, top: 44, right: 30, fontFamily: FONT_JUDUL, fontWeight: 900, fontSize: ukuran * 1.25, lineHeight: 1.1, color: warna}}>{denganMiring(k.judul)}</div>
      {k.poin.slice(0, 3).map((p, i) => {
        const kp = rampOut(t, mulai + 0.5 + i * 0.25, mulai + 1.0 + i * 0.25);
        return (
          <div key={i} style={{position: 'absolute', left: 40, right: 34, top: 150 + i * (ukuran * 2.3), display: 'flex', gap: 16, opacity: kp, transform: `translateX(${(1 - kp) * -16}px)`}}>
            <div style={{width: 14, height: 14, borderRadius: 7, background: warna, marginTop: ukuran * 0.42, flex: 'none'}} />
            <div style={{fontFamily: FONT_SUB, fontWeight: 600, fontSize: ukuran, lineHeight: 1.2, color: warnaTeks}}>{denganMiring(p)}</div>
          </div>
        );
      })}
    </div>
  );
};

const BandingkanGambar: React.FC<BandingkanProps> = ({
  jenis = 'benarSalah', kiri, kanan, x, y, lebar = 1400, tinggi: tinggiProp, warnaKiri, warnaKanan, latar = '#FFFFFF', warnaTeks = C.ink, ukuran = 36, masuk = 0, masukKanan, keluar,
}) => {
  const {t} = useT();
  const tinggi = tinggiProp ?? tinggiOtomatis(kiri, kanan, ukuran);
  const vis = tampil(t, masuk, keluar, 0.01);
  if (vis <= 0.001) return null;
  const celah = 60;
  const w = (lebar - celah) / 2;
  const wk = warnaKiri ?? (jenis === 'benarSalah' ? '#D8343A' : '#8A94A6');
  const wn = warnaKanan ?? (jenis === 'benarSalah' ? '#2E9A5B' : C.accent);
  const mk = masukKanan ?? masuk + 1.2;
  const panah = rampOut(t, mk - 0.2, mk + 0.3);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: lebar, height: tinggi, opacity: vis}}>
      <Kolom k={kiri} kiriKolom jenis={jenis} left={0} w={w} h={tinggi} warna={wk} latar={latar} warnaTeks={warnaTeks} ukuran={ukuran} mulai={masuk} t={t} />
      <Kolom k={kanan} kiriKolom={false} jenis={jenis} left={w + celah} w={w} h={tinggi} warna={wn} latar={latar} warnaTeks={warnaTeks} ukuran={ukuran} mulai={mk} t={t} />
      {jenis === 'sebelumSesudah' && (
        <svg width={celah + 40} height={80} style={{position: 'absolute', left: w - 20, top: tinggi / 2 - 40, opacity: panah}}>
          <path d="M 14 40 H 70 M 52 20 L 74 40 L 52 60" fill="none" stroke={wn} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
};

const BandingkanInner = forwardRef<HTMLDivElement, BandingkanProps>(({style, ...p}, ref) => (
  <KotakEdit ref={ref} kotak={{left: p.x, top: p.y, width: p.lebar ?? 1400, height: p.tinggi ?? tinggiOtomatis(p.kiri, p.kanan, p.ukuran ?? 36)}} style={style}>
    <BandingkanGambar {...p} />
  </KotakEdit>
));
BandingkanInner.displayName = 'Bandingkan';

export const Bandingkan = Interactive.create({
  Component: BandingkanInner,
  componentName: 'Bandingkan',
  schema: {
    x: angka(260, 'Kiri (x)'),
    y: angka(220, 'Atas (y)'),
    lebar: angka(1400, 'Lebar total (px)', 1, 600, 1800),
    tinggi: angka(null, 'Tinggi (px, kosong = otomatis)', 1, 240, 760),
    ukuran: angka(36, 'Ukuran huruf poin (px)', 1, 24, 64),
    masuk: angka(0, 'Detik kolom kiri muncul', 0.05),
    masukKanan: angka(1.2, 'Detik kolom kanan muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
