// Judul paduan editorial: bagian tegas (sans tebal) + bagian serif miring, dengan stabilo blok yang tergambar SEKALI
// di belakang satu kata kunci. Contoh: "Harga dihitung, *bukan ditebak.*"
// <JudulEditorial name="Judul harga" tegas="Harga dihitung," miring="bukan ditebak." stabilo="ditebak" stabiloAt={1.6} x={960} y={300} />
// x = tengah (rata tengah) atau kiri (rata="left"). Teks diambil dari script.
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {rampOut} from '../anim';
import {C, FONT_JUDUL, FONT_SERIF} from '../theme';
import {KotakEdit, angka, tulisan, warnaBidang} from './KotakEdit';
import {tampil} from './infoDasar';

export type JudulEditorialProps = {
  tegas: string;
  miring?: string;
  /** Kata (di bagian tegas atau miring) yang diberi stabilo. */
  stabilo?: string;
  stabiloAt?: number;
  /** Bagian miring di baris baru (default satu baris). */
  baruBaris?: boolean;
  x: number;
  y: number;
  lebar?: number;
  ukuran?: number;
  rata?: 'left' | 'center';
  warna?: string;
  warnaStabilo?: string;
  masuk?: number;
  keluar?: number | null;
  style?: React.CSSProperties;
};

const Kata: React.FC<{teks: string; stabilo?: string; k: number; warnaStabilo: string}> = ({teks, stabilo, k, warnaStabilo}) => {
  if (!stabilo || !teks.includes(stabilo)) return <>{teks}</>;
  const i = teks.indexOf(stabilo);
  return (
    <>
      {teks.slice(0, i)}
      <span style={{position: 'relative', display: 'inline-block'}}>
        <span style={{position: 'absolute', left: '-0.08em', right: '-0.08em', top: '0.18em', bottom: '0.02em', background: warnaStabilo, transformOrigin: 'left center', transform: `scaleX(${k})`, zIndex: 0}} />
        <span style={{position: 'relative'}}>{stabilo}</span>
      </span>
      {teks.slice(i + stabilo.length)}
    </>
  );
};

const Gambar: React.FC<JudulEditorialProps> = ({tegas, miring, stabilo, stabiloAt, baruBaris = false, x, y, lebar = 1400, ukuran = 72, rata = 'center', warna = C.ink, warnaStabilo = C.yellow, masuk = 0, keluar}) => {
  const {t} = useT();
  const v1 = tampil(t, masuk, keluar, 0.5);
  const v2 = miring ? tampil(t, masuk + 0.35, keluar, 0.6) : 0;
  if (v1 <= 0.001) return null;
  const ks = stabiloAt !== undefined ? rampOut(t, stabiloAt, stabiloAt + 0.45) : 0;
  return (
    <div style={{position: 'absolute', left: rata === 'center' ? x - lebar / 2 : x, top: y, width: lebar, textAlign: rata, color: warna, lineHeight: 1.15}}>
      <span style={{fontFamily: FONT_JUDUL, fontWeight: 800, fontSize: ukuran, opacity: v1, display: 'inline-block', transform: `translateY(${(1 - v1) * 16}px)`}}>
        <Kata teks={tegas} stabilo={stabilo} k={ks} warnaStabilo={warnaStabilo} />
      </span>
      {miring && (
        <>
          {baruBaris ? <br /> : null}
          <span style={{fontFamily: FONT_SERIF, fontStyle: 'italic', fontWeight: 400, fontSize: ukuran * 1.08, opacity: v2, display: 'inline-block', marginLeft: baruBaris ? 0 : '0.28em', transform: `translateY(${(1 - v2) * 16}px)`}}>
            <Kata teks={miring} stabilo={stabilo} k={ks} warnaStabilo={warnaStabilo} />
          </span>
        </>
      )}
    </div>
  );
};

const Inner = forwardRef<HTMLDivElement, JudulEditorialProps>(({style, ...p}, ref) => {
  const lebar = p.lebar ?? 1400;
  const u = p.ukuran ?? 72;
  return (
    <KotakEdit ref={ref} kotak={{left: (p.rata ?? 'center') === 'center' ? p.x - lebar / 2 : p.x, top: p.y, width: lebar, height: u * (p.baruBaris ? 2.5 : 1.3)}} style={style}>
      <Gambar {...p} />
    </KotakEdit>
  );
});
Inner.displayName = 'JudulEditorial';

export const JudulEditorial = Interactive.create({
  Component: Inner,
  componentName: 'JudulEditorial',
  schema: {
    tegas: tulisan('Judul tegas', 'Bagian tegas'),
    miring: tulisan('', 'Bagian serif miring'),
    stabilo: tulisan('', 'Kata yang distabilo'),
    x: angka(960, 'x (tengah atau kiri)'),
    y: angka(300, 'Atas (y)'),
    ukuran: angka(72, 'Ukuran (px)', 1, 32, 160),
    warna: warnaBidang('#090F2D', 'Warna teks'),
    warnaStabilo: warnaBidang('#FFC900', 'Warna stabilo'),
    stabiloAt: angka(1, 'Detik stabilo', 0.05),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
