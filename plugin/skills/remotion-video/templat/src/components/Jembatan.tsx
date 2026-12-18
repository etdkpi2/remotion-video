// Jembatan (2.5.0-rc.2): transisi objek penghubung (match cut). Satu benda yang sedang diikuti mata penonton
// (mis. satu baris blueprint yang disorot) MEMBESAR dan berubah bentuk menjadi bingkai adegan berikutnya
// (mis. bingkai storyboard di monitor). Mata penonton tidak pernah kehilangan pegangan saat latar berganti.
//
// Pakai di LUAR <Babak> (di atas kedua lapisan), dengan waktu yang menutupi pergantian latar:
//   <Jembatan name="Baris ke bingkai" masuk={9.2} mulai={10.0} durasi={1.1}
//     dari={{x: 700, y: 520, lebar: 520, tinggi: 56}} ke={{x: 260, y: 230, lebar: 1400, tinggi: 620}}
//     warna="#FFC83D" radiusDari={10} radiusKe={24} lepas={11.4}>
//     <Teks ... />   // isi awal (memudar di 40% pertama gerak)
//   </Jembatan>
// Setelah `lepas`, bentuk memudar (0,4 detik) dan adegan baru yang sudah ada di bawahnya terlihat utuh.
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {lerp, ramp} from '../anim';
import {KotakEdit, angka, warnaBidang} from './KotakEdit';

export type Kotak4 = {x: number; y: number; lebar: number; tinggi: number};

type Props = {
  /** Detik benda mulai tampil di posisi `dari` (boleh lebih awal dari `mulai`, mis. saat baris disorot). */
  masuk?: number;
  /** Detik benda mulai membesar. */
  mulai: number;
  /** Lama berubah bentuk (detik). Bawaan 1,0. */
  durasi?: number;
  dari: Kotak4;
  ke: Kotak4;
  warna?: string;
  radiusDari?: number;
  radiusKe?: number;
  /** Detik bentuk mulai memudar setelah tiba. Bawaan mulai + durasi + 0,3. */
  lepas?: number;
  /** Isi akhir (opsional), muncul di 40% terakhir gerak, ikut memudar saat `lepas`. */
  isiAkhir?: React.ReactNode;
  children?: React.ReactNode;
  style?: React.CSSProperties;
};

const JembatanInner = forwardRef<HTMLDivElement, Props>(
  ({masuk, mulai, durasi = 1, dari, ke, warna = '#FFC83D', radiusDari = 10, radiusKe = 24, lepas, isiAkhir, children, style}, ref) => {
    const {t} = useT();
    const awal = masuk ?? mulai;
    const akhirLepas = lepas ?? mulai + durasi + 0.3;
    if (t < awal || t > akhirLepas + 0.45) return null;
    const k = ramp(t, mulai, mulai + durasi);
    const muncul = ramp(t, awal, awal + 0.3);
    const pudar = 1 - ramp(t, akhirLepas, akhirLepas + 0.4);
    const r: Kotak4 = {x: lerp(dari.x, ke.x, k), y: lerp(dari.y, ke.y, k), lebar: lerp(dari.lebar, ke.lebar, k), tinggi: lerp(dari.tinggi, ke.tinggi, k)};
    const isiAwal = 1 - ramp(k, 0, 0.4);
    const isiBaru = ramp(k, 0.6, 1);
    return (
      <KotakEdit ref={ref} kotak={{left: r.x, top: r.y, width: r.lebar, height: r.tinggi}} style={style}>
        <div style={{position: 'absolute', left: r.x, top: r.y, width: r.lebar, height: r.tinggi, opacity: muncul * pudar}}>
          <div style={{position: 'absolute', inset: 0, background: warna, borderRadius: lerp(radiusDari, radiusKe, k), boxShadow: `0 ${8 + 16 * k}px ${20 + 30 * k}px rgba(0,0,0,${0.18 + 0.12 * k})`}} />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: muncul * pudar * isiAwal}}>{children}</div>
        {isiAkhir && <div style={{position: 'absolute', inset: 0, opacity: pudar * isiBaru}}>{isiAkhir}</div>}
      </KotakEdit>
    );
  },
);
JembatanInner.displayName = 'Jembatan';

export const Jembatan = Interactive.create({
  Component: JembatanInner,
  componentName: 'Jembatan',
  schema: {
    mulai: angka(0, 'Detik mulai membesar', 0.05),
    durasi: angka(1, 'Lama berubah bentuk (detik)', 0.05, 0.4, 2),
    warna: warnaBidang('#FFC83D', 'Warna benda penghubung'),
  },
});
