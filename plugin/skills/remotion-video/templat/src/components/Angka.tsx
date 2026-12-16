// Angka besar yang berhitung naik saat diucapkan, dengan awalan/satuan dan keterangan.
// Contoh: <Angka name="Angka target" nilai={30} akhiran="%" keterangan="kenaikan penjualan" x={160} y={300} masuk={1.2} />
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {rampOut} from '../anim';
import {C, FONT_JUDUL, FONT_SUB} from '../theme';
import {angka, tulisan, warnaBidang} from './KotakEdit';
import {formatAngka, tampil} from './infoDasar';
import {denganMiring} from './miring';

export type AngkaProps = {
  nilai: number;
  /** Nilai awal hitungan (default 0). */
  dari?: number;
  awalan?: string; // mis. "Rp "
  akhiran?: string; // mis. "%", " menit"
  desimal?: number;
  keterangan?: string;
  x: number;
  y: number;
  ukuran?: number;
  warna?: string;
  warnaKeterangan?: string;
  /** Lama hitungan (detik). */
  lamaHitung?: number;
  /** Latar kartu di belakang angka. Kosong = tanpa kartu. */
  latar?: string;
  masuk?: number;
  keluar?: number | null;
  font?: string;
  style?: React.CSSProperties;
};

const AngkaInner = forwardRef<HTMLDivElement, AngkaProps>(
  (
    {nilai, dari = 0, awalan = '', akhiran = '', desimal = 0, keterangan, x, y, ukuran = 140, warna = C.accent, warnaKeterangan = C.white, lamaHitung = 1.2, latar, masuk = 0, keluar, font = FONT_JUDUL, style},
    ref,
  ) => {
    const {t} = useT();
    const vis = tampil(t, masuk, keluar, 0.4);
    const k = rampOut(t, masuk, masuk + lamaHitung);
    const sekarang = dari + (nilai - dari) * k;
    const akhir = formatAngka(nilai, desimal);
    return (
      <div
        ref={ref}
        style={{
          position: 'absolute',
          left: x,
          top: y,
          opacity: vis,
          transform: `translateY(${(1 - vis) * 20}px)`,
          background: latar,
          borderRadius: latar ? 22 : 0,
          padding: latar ? '18px 36px 24px' : 0,
          boxShadow: latar ? '0 10px 28px rgba(0,0,0,0.18)' : undefined,
          ...style,
        }}
      >
        <div style={{position: 'relative', fontFamily: font, fontWeight: 900, fontSize: ukuran, lineHeight: 1, color: warna, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums'}}>
          {/* lebar dikunci ke angka akhir supaya tidak bergoyang saat berhitung */}
          <span style={{visibility: 'hidden'}}>{awalan + akhir + akhiran}</span>
          <span style={{position: 'absolute', left: 0, top: 0}}>{awalan + formatAngka(sekarang, desimal) + akhiran}</span>
        </div>
        {keterangan && (
          <div style={{marginTop: Math.round(ukuran * 0.12), fontFamily: FONT_SUB, fontWeight: 600, fontSize: Math.max(30, Math.round(ukuran * 0.28)), color: warnaKeterangan, maxWidth: Math.max(420, ukuran * 4)}}>
            {denganMiring(keterangan)}
          </div>
        )}
      </div>
    );
  },
);
AngkaInner.displayName = 'Angka';

export const Angka = Interactive.create({
  Component: AngkaInner,
  componentName: 'Angka',
  schema: {
    nilai: angka(30, 'Nilai akhir', 0.1),
    keterangan: tulisan('', 'Keterangan di bawah angka'),
    x: angka(160, 'Kiri (x)'),
    y: angka(300, 'Atas (y)'),
    ukuran: angka(140, 'Ukuran angka (px)', 1, 40, 320),
    warna: warnaBidang('#FFC900', 'Warna angka'),
    masuk: angka(0, 'Detik mulai berhitung', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
