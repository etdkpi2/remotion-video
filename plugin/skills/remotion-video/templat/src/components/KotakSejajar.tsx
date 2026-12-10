// Deretan kotak/poin yang SAMA BESAR, lurus (tidak miring), teks tepat di tengah, tersusun dalam grid rapi.
// Pakai ini untuk 2-6 poin yang setara (mis. "Menyerang / Mengungkit / Menghakimi", "Feedback / Feedforward"),
// bukan beberapa Teks berlatar yang ditaruh sendiri-sendiri (ukurannya jadi beda dan bisa bertumpuk).
// Contoh: <KotakSejajar name="Tiga reaksi" butir={[{teks: 'Menyerang', at: 0.8}, {teks: 'Mengungkit', at: 1.6},
//           {teks: 'Menghakimi', at: 2.4}]} susunan="kolom" x={140} y={220} lebar={520} tinggiKotak={130} />
// x, y = pojok kiri atas seluruh deretan. Butir boleh punya `sub` (baris kecil) dan `warna` (latar khusus, mis. untuk kontras).
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {pop} from '../anim';
import {C, FONT_JUDUL, FONT_SUB} from '../theme';
import {KotakEdit, angka, tulisan, warnaBidang} from './KotakEdit';
import {tampil} from './infoDasar';
import {denganMiring} from './miring';

export type ButirKotak = {teks: string; sub?: string; at: number; warna?: string; warnaTeks?: string};

export type KotakSejajarProps = {
  butir: ButirKotak[];
  /** 'baris' = berjajar ke samping, 'kolom' = bersusun ke bawah, 'grid' = beberapa kolom (lihat `kolom`). */
  susunan?: 'baris' | 'kolom' | 'grid';
  kolom?: number;
  x: number;
  y: number;
  /** Lebar SATU kotak (px). */
  lebar?: number;
  /** Tinggi SATU kotak (px). Semua kotak sama. */
  tinggiKotak?: number;
  jarak?: number;
  ukuran?: number;
  latar?: string;
  warnaTeks?: string;
  font?: string;
  radius?: number;
  masuk?: number;
  keluar?: number | null;
  teks1?: string;
  teks2?: string;
  teks3?: string;
  teks4?: string;
  style?: React.CSSProperties;
};

const ukuranSusunan = (p: KotakSejajarProps) => {
  const n = p.butir.length;
  const kol = p.susunan === 'kolom' ? 1 : p.susunan === 'grid' ? Math.max(1, p.kolom ?? 2) : n;
  const bar = Math.ceil(n / kol);
  const w = p.lebar ?? 420;
  const h = p.tinggiKotak ?? 140;
  const g = p.jarak ?? 28;
  return {kol, bar, w, h, g, total: {w: kol * w + (kol - 1) * g, h: bar * h + (bar - 1) * g}};
};

const Gambar: React.FC<KotakSejajarProps> = (p) => {
  const {butir, x, y, ukuran = 46, latar = '#FFF4DC', warnaTeks = C.ink, font = FONT_JUDUL, radius = 18, masuk, keluar, teks1, teks2, teks3, teks4} = p;
  const overrides = [teks1, teks2, teks3, teks4];
  const {t} = useT();
  const vis = tampil(t, masuk ?? butir[0]?.at ?? 0, keluar, 0.4);
  if (vis <= 0.001) return null;
  const {kol, w, h, g} = ukuranSusunan(p);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: vis}}>
      {butir.map((b, i) => {
        const k = pop(t, b.at, 15);
        const c = i % kol;
        const r = Math.floor(i / kol);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x + c * (w + g),
              top: y + r * (h + g),
              width: w,
              height: h,
              boxSizing: 'border-box',
              padding: '0 24px',
              background: b.warna ?? latar,
              borderRadius: radius,
              boxShadow: '0 10px 26px rgba(0,0,0,0.16)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              opacity: Math.min(1, Math.max(0, k)),
              transform: `translateY(${(1 - k) * 18}px) scale(${0.94 + 0.06 * k})`,
            }}
          >
            <div style={{fontFamily: font, fontWeight: 800, fontSize: ukuran, lineHeight: 1.12, color: b.warnaTeks ?? warnaTeks}}>{denganMiring(overrides[i] || b.teks)}</div>
            {b.sub && <div style={{fontFamily: FONT_SUB, fontWeight: 600, fontSize: Math.round(ukuran * 0.5), lineHeight: 1.2, color: b.warnaTeks ?? warnaTeks, opacity: 0.75, marginTop: 8}}>{denganMiring(b.sub)}</div>}
          </div>
        );
      })}
    </div>
  );
};

const Inner = forwardRef<HTMLDivElement, KotakSejajarProps>(({style, ...p}, ref) => {
  const {total} = ukuranSusunan(p);
  return (
    <KotakEdit ref={ref} kotak={{left: p.x, top: p.y, width: total.w, height: total.h}} style={style}>
      <Gambar {...p} />
    </KotakEdit>
  );
});
Inner.displayName = 'KotakSejajar';

export const KotakSejajar = Interactive.create({
  Component: Inner,
  componentName: 'KotakSejajar',
  schema: {
    x: angka(140, 'Kiri (x)'),
    y: angka(220, 'Atas (y)'),
    lebar: angka(420, 'Lebar satu kotak (px)', 1, 120, 1600),
    tinggiKotak: angka(140, 'Tinggi satu kotak (px)', 1, 60, 600),
    jarak: angka(28, 'Jarak antar kotak (px)', 1, 0, 200),
    ukuran: angka(46, 'Ukuran huruf (px)', 1, 18, 140),
    latar: warnaBidang('#FFF4DC', 'Latar kotak'),
    teks1: tulisan('', 'Ganti teks kotak 1'),
    teks2: tulisan('', 'Ganti teks kotak 2'),
    teks3: tulisan('', 'Ganti teks kotak 3'),
    teks4: tulisan('', 'Ganti teks kotak 4'),
    masuk: angka(null, 'Detik muncul (kosong = butir pertama)', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
