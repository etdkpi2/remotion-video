// Kartu-kartu kecil yang muncul satu per satu di sekitar kata kunci atau judul, lalu melayang sangat pelan.
// Semua kartu sama lebar dan lurus (tidak miring). Jarak antar kartu minimal 24 px; jangan menumpuk.
// Cocok untuk "hal-hal yang terkait dengan X" (tugas, dokumen, alat). Maksimal 6 kartu; jauhkan dari jalur subtitle (y < 900).
// Contoh: <KartuMelayang name="Tugas sekitar deadline" kartu={[{teks: 'Laporan stok', sub: 'Senin', x: 300, y: 220, at: 1.0},
//           {teks: 'Briefing pagi', x: 1420, y: 260, at: 1.4}]} masuk={0.8} />
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {pop} from '../anim';
import {C, FONT_SUB} from '../theme';
import {KotakEdit, angka} from './KotakEdit';
import {tampil} from './infoDasar';
import {denganMiring} from './miring';

export type KartuKecil = {teks: string; sub?: string; x: number; y: number; at: number};

export type KartuMelayangProps = {
  kartu: KartuKecil[];
  ukuran?: number;
  warna?: string; // titik aksen
  latar?: string;
  warnaTeks?: string;
  masuk?: number;
  keluar?: number | null;
  style?: React.CSSProperties;
};

const lebarKartu = (k: KartuKecil, u: number) => Math.max(k.teks.length * u * 0.56, (k.sub?.length ?? 0) * u * 0.42) + u * 2.4;

const Gambar: React.FC<KartuMelayangProps> = ({kartu, ukuran = 24, warna = C.accent, latar = '#FFFFFF', warnaTeks = C.ink, masuk = 0, keluar}) => {
  const {t} = useT();
  const vis = tampil(t, masuk, keluar, 0.4);
  if (vis <= 0.001) return null;
  // semua kartu sama lebar (selebar kartu terpanjang) dan lurus, supaya rapi sebagai satu set
  const lebarSama = Math.max(...kartu.map((k) => lebarKartu(k, ukuran)));
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: vis}}>
      {kartu.map((k, i) => {
        const p = pop(t, k.at, 15);
        const ay = Math.sin((t + i * 1.7) * ((2 * Math.PI) / 6)) * 5;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: k.x,
              top: k.y,
              width: lebarSama,
              padding: `${ukuran * 0.55}px ${ukuran * 0.7}px`,
              background: latar,
              borderRadius: 12,
              boxShadow: '0 10px 26px rgba(0,0,0,0.12)',
              opacity: Math.min(1, Math.max(0, p)),
              transform: `translateY(${ay + (1 - p) * 20}px) scale(${0.9 + 0.1 * p})`,
              display: 'flex',
              gap: ukuran * 0.5,
              alignItems: 'center',
            }}
          >
            <div style={{width: ukuran * 0.5, height: ukuran * 0.5, borderRadius: 4, background: warna, flex: 'none'}} />
            <div>
              <div style={{fontFamily: FONT_SUB, fontWeight: 600, fontSize: ukuran, color: warnaTeks, lineHeight: 1.1}}>{denganMiring(k.teks)}</div>
              {k.sub && <div style={{fontFamily: FONT_SUB, fontWeight: 600, fontSize: ukuran * 0.72, color: warnaTeks, opacity: 0.55, marginTop: 4}}>{denganMiring(k.sub)}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const Inner = forwardRef<HTMLDivElement, KartuMelayangProps>(({style, ...p}, ref) => {
  const u = p.ukuran ?? 24;
  const xs = p.kartu.map((k) => k.x);
  const ys = p.kartu.map((k) => k.y);
  const lebarSama = Math.max(...p.kartu.map((k) => lebarKartu(k, u)));
  const kanan = Math.max(...p.kartu.map((k) => k.x + lebarSama));
  const left = Math.min(...xs);
  const top = Math.min(...ys);
  return (
    <KotakEdit ref={ref} kotak={{left, top, width: kanan - left, height: Math.max(...ys) - top + u * 3}} style={style}>
      <Gambar {...p} />
    </KotakEdit>
  );
});
Inner.displayName = 'KartuMelayang';

export const KartuMelayang = Interactive.create({
  Component: Inner,
  componentName: 'KartuMelayang',
  schema: {
    ukuran: angka(24, 'Ukuran huruf (px)', 1, 16, 48),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
