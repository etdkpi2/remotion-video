// Rumus dari kotak-kotak angka yang muncul satu per satu (pada kata kuncinya), lalu hasil yang berhitung naik.
// Contoh: <Rumus name="Rumus biaya" suku={[{nilai: '20', ket: 'karyawan', at: 1.0}, {nilai: 'Rp25rb', ket: 'per hari', at: 1.6},
//           {nilai: '22', ket: 'hari kerja', at: 2.2}]} operator={['×', '×']} hasil={11000000} awalan="Rp" hasilAt={3.0} x={960} y={420} />
// x = titik tengah baris rumus. Maksimal 5 suku. Angka hanya dari script.
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {pop, rampOut} from '../anim';
import {C, FONT_JUDUL, FONT_SUB} from '../theme';
import {KotakEdit, angka, tulisan} from './KotakEdit';
import {formatAngka, tampil} from './infoDasar';
import {denganMiring} from './miring';

export type SukuRumus = {nilai: string; ket?: string; at: number};

export type RumusProps = {
  suku: SukuRumus[];
  /** Operator di antara suku, panjang = suku - 1 (mis. ['×', '+']). */
  operator: string[];
  hasil?: number;
  awalan?: string;
  akhiran?: string;
  desimal?: number;
  /** Detik hasil mulai berhitung. */
  hasilAt?: number;
  ketHasil?: string;
  x: number;
  y: number;
  ukuran?: number;
  warna?: string; // aksen (garis bawah kotak, pil hasil)
  latar?: string; // kartu kotak
  warnaTeks?: string;
  masuk?: number;
  keluar?: number | null;
  style?: React.CSSProperties;
};

const ukurKotak = (s: SukuRumus, u: number) => Math.max(s.nilai.length * u * 0.62, (s.ket?.length ?? 0) * u * 0.3) + u * 1.2;

const lebarRumus = (p: RumusProps) => {
  const u = p.ukuran ?? 44;
  return p.suku.reduce((a, s) => a + ukurKotak(s, u), 0) + (p.suku.length - 1) * u * 1.3;
};

const RumusGambar: React.FC<RumusProps> = ({suku, operator, hasil, awalan = '', akhiran = '', desimal = 0, hasilAt, ketHasil, x, y, ukuran = 44, warna = C.accent, latar = '#FFFFFF', warnaTeks = C.ink, masuk = 0, keluar}) => {
  const {t} = useT();
  const vis = tampil(t, masuk, keluar, 0.4);
  if (vis <= 0.001) return null;
  const total = lebarRumus({suku, operator, x, y, ukuran});
  let kiri = x - total / 2;
  const tinggi = ukuran * 2.4;
  const isi: React.ReactNode[] = [];
  suku.forEach((s, i) => {
    const w = ukurKotak(s, ukuran);
    const k = pop(t, s.at, 14);
    const terang = Math.min(1, Math.max(0, k));
    isi.push(
      <div
        key={`s${i}`}
        style={{
          position: 'absolute',
          left: kiri,
          top: y,
          width: w,
          height: tinggi,
          background: latar,
          borderRadius: 14,
          boxShadow: '0 8px 22px rgba(0,0,0,0.10)',
          borderBottom: `5px solid ${warna}`,
          opacity: terang,
          transform: `translateY(${(1 - k) * 18}px) scale(${0.92 + 0.08 * k})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{fontFamily: FONT_JUDUL, fontWeight: 800, fontSize: ukuran, color: warnaTeks, lineHeight: 1}}>{s.nilai}</div>
        {s.ket && <div style={{fontFamily: FONT_SUB, fontWeight: 600, fontSize: Math.round(ukuran * 0.4), color: warnaTeks, opacity: 0.6, marginTop: 6}}>{denganMiring(s.ket)}</div>}
      </div>,
    );
    kiri += w;
    if (i < suku.length - 1) {
      const kop = rampOut(t, suku[i + 1].at - 0.15, suku[i + 1].at + 0.15);
      isi.push(
        <div key={`o${i}`} style={{position: 'absolute', left: kiri, top: y, width: ukuran * 1.3, height: tinggi, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_JUDUL, fontWeight: 800, fontSize: ukuran * 0.9, color: warna, opacity: kop}}>
          {operator[i] ?? '×'}
        </div>,
      );
      kiri += ukuran * 1.3;
    }
  });
  if (hasil !== undefined && hasilAt !== undefined) {
    const kh = rampOut(t, hasilAt, hasilAt + 1.2);
    const muncul = rampOut(t, hasilAt - 0.1, hasilAt + 0.3);
    const teks = awalan + formatAngka(hasil * kh, desimal) + akhiran;
    const akhir = awalan + formatAngka(hasil, desimal) + akhiran;
    isi.push(
      <div key="h" style={{position: 'absolute', left: x, top: y + tinggi + ukuran * 0.9, transform: `translateX(-50%) translateY(${(1 - muncul) * 16}px)`, opacity: muncul, textAlign: 'center'}}>
        <div style={{position: 'relative', background: C.ink, color: warna, borderRadius: 999, padding: `${ukuran * 0.3}px ${ukuran * 0.9}px`, fontFamily: FONT_JUDUL, fontWeight: 900, fontSize: ukuran * 1.1, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums'}}>
          <span style={{visibility: 'hidden'}}>{akhir}</span>
          <span style={{position: 'absolute', left: 0, right: 0, top: ukuran * 0.3, textAlign: 'center'}}>{teks}</span>
        </div>
        {ketHasil && <div style={{fontFamily: FONT_SUB, fontWeight: 600, fontSize: Math.round(ukuran * 0.45), color: warnaTeks, opacity: 0.7, marginTop: 10}}>{denganMiring(ketHasil)}</div>}
      </div>,
    );
  }
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: vis}}>{isi}</div>;
};

const RumusInner = forwardRef<HTMLDivElement, RumusProps>(({style, ...p}, ref) => {
  const w = lebarRumus(p);
  const u = p.ukuran ?? 44;
  return (
    <KotakEdit ref={ref} kotak={{left: p.x - w / 2, top: p.y, width: w, height: u * 2.4 + (p.hasil !== undefined ? u * 3.2 : 0)}} style={style}>
      <RumusGambar {...p} />
    </KotakEdit>
  );
});
RumusInner.displayName = 'Rumus';

export const Rumus = Interactive.create({
  Component: RumusInner,
  componentName: 'Rumus',
  schema: {
    ketHasil: tulisan('', 'Keterangan hasil'),
    x: angka(960, 'Tengah (x)'),
    y: angka(420, 'Atas (y)'),
    ukuran: angka(44, 'Ukuran angka (px)', 1, 24, 90),
    hasilAt: angka(3, 'Detik hasil berhitung', 0.05),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
