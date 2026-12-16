// Jumlah ditampilkan sebagai barisan ikon (1 ikon = N). Ikon terisi bergantian, lalu sebagian berganti warna sorot
// pada detik `sorotDi`. Maksimal 60 ikon. Tulis skalanya di `keterangan` (mis. "1 ikon = 10 pelanggan").
// Contoh: <BarisanIkon name="Ikon pelanggan" jumlah={20} sorot={15} sorotDi={2.4} ikon="orang" kolom={10} keterangan="1 ikon = 10 pelanggan" x={900} y={300} masuk={0.6} />
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {pop, rampOut} from '../anim';
import {C, FONT_SUB} from '../theme';
import {KotakEdit, angka, tulisan, warnaBidang} from './KotakEdit';
import {Ikon, JenisIkon, tampil} from './infoDasar';
import {denganMiring} from './miring';

export type BarisanIkonProps = {
  jumlah: number;
  /** Banyak ikon (dari depan) yang berganti warna sorot. */
  sorot?: number;
  /** Detik ikon sorot berganti warna. */
  sorotDi?: number;
  ikon?: JenisIkon;
  kolom?: number;
  ukuran?: number; // ukuran satu ikon (px)
  x: number;
  y: number;
  warna?: string;
  warnaSorot?: string;
  keterangan?: string;
  warnaTeks?: string;
  /** Selang muncul antar ikon (detik). */
  selang?: number;
  masuk?: number;
  keluar?: number | null;
  style?: React.CSSProperties;
};

const ukuranBarisan = (p: BarisanIkonProps) => {
  const kolom = p.kolom ?? 10;
  const u = p.ukuran ?? 64;
  const n = Math.min(60, p.jumlah);
  const baris = Math.ceil(n / kolom);
  return {w: Math.min(n, kolom) * u * 1.2, h: baris * u * 1.25 + (p.keterangan ? 70 : 0)};
};

const BarisanGambar: React.FC<BarisanIkonProps> = (p) => {
  const {jumlah, sorot = 0, sorotDi, ikon = 'orang', kolom = 10, ukuran = 64, x, y, warna = C.white, warnaSorot = C.accent, keterangan, warnaTeks = C.white, selang = 0.03, masuk = 0, keluar} = p;
  const {t} = useT();
  const vis = tampil(t, masuk, keluar, 0.3);
  if (vis <= 0.001) return null;
  const n = Math.min(60, jumlah);
  const {w, h} = ukuranBarisan(p);
  const kSorot = sorotDi != null ? rampOut(t, sorotDi, sorotDi + 0.3) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: vis}}>
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {Array.from({length: n}).map((_, i) => {
          const k = Math.min(1, pop(t, masuk + i * selang, 14));
          const kol = i % kolom;
          const bar = Math.floor(i / kolom);
          const cx = kol * ukuran * 1.2 + ukuran / 2;
          const cy = bar * ukuran * 1.25 + ukuran / 2;
          const disorot = i < sorot;
          // ikon sorot berganti warna berurutan dengan jeda kecil
          const ks = disorot && sorotDi != null ? rampOut(t, sorotDi + i * 0.02, sorotDi + i * 0.02 + 0.25) : 0;
          return (
            <g key={i} transform={`translate(${cx} ${cy}) scale(${k * (1 + 0.12 * ks * (1 - kSorot * 0.5))}) translate(${-ukuran / 2} ${-ukuran / 2})`} opacity={disorot || sorotDi == null ? 1 : 1 - 0.45 * kSorot}>
              <Ikon jenis={ikon} warna={ks > 0.5 ? warnaSorot : warna} ukuran={ukuran} />
            </g>
          );
        })}
      </svg>
      {keterangan && (
        <div style={{position: 'absolute', left: 0, bottom: 0, fontFamily: FONT_SUB, fontWeight: 600, fontSize: 30, color: warnaTeks, border: `2px solid ${warnaTeks}`, borderRadius: 8, padding: '4px 14px', opacity: rampOut(t, masuk + 0.4, masuk + 0.9)}}>
          {denganMiring(keterangan)}
        </div>
      )}
    </div>
  );
};

const BarisanIkonInner = forwardRef<HTMLDivElement, BarisanIkonProps>(({style, ...p}, ref) => {
  const {w, h} = ukuranBarisan(p);
  return (
    <KotakEdit ref={ref} kotak={{left: p.x, top: p.y, width: w, height: h}} style={style}>
      <BarisanGambar {...p} />
    </KotakEdit>
  );
});
BarisanIkonInner.displayName = 'BarisanIkon';

export const BarisanIkon = Interactive.create({
  Component: BarisanIkonInner,
  componentName: 'BarisanIkon',
  schema: {
    jumlah: angka(20, 'Jumlah ikon (maks 60)', 1, 1, 60),
    sorot: angka(0, 'Ikon yang disorot', 1, 0, 60),
    keterangan: tulisan('', 'Skala, mis. 1 ikon = 10 orang'),
    x: angka(900, 'Kiri (x)'),
    y: angka(300, 'Atas (y)'),
    ukuran: angka(64, 'Ukuran ikon (px)', 1, 24, 160),
    warnaSorot: warnaBidang('#D87554', 'Warna ikon sorot'),
    masuk: angka(0, 'Detik muncul', 0.05),
    sorotDi: angka(null, 'Detik sorot (kosong = tanpa sorot)', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
