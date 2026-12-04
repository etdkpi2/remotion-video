// Layar atau kotak nilai (mis. layar suhu chiller "6 °C", layar timbangan, papan harga): kotak dan teksnya digambar
// BERSAMA, jadi teks selalu tepat di tengah (mendatar dan tegak). Jangan menaruh Teks lepas di atas kotak gambar
// untuk nilai seperti ini: posisinya mudah condong ke satu sisi.
// Contoh: <LayarNilai name="Layar suhu chiller" teks="6 °C" x={1410} y={350} lebar={240} tinggi={70} masuk={0.4} />
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {FONT_JUDUL} from '../theme';
import {KotakEdit, angka, tulisan, warnaBidang} from './KotakEdit';
import {tampil} from './infoDasar';
import {denganMiring} from './miring';

export type LayarNilaiProps = {
  teks: string;
  /** Pojok kiri atas layar/kotak. */
  x: number;
  y: number;
  lebar: number;
  tinggi: number;
  /** Ukuran huruf; bawaan 55% tinggi kotak. */
  ukuran?: number;
  latar?: string;
  warna?: string;
  garis?: string;
  tebalGaris?: number;
  radius?: number;
  font?: string;
  masuk?: number;
  keluar?: number | null;
  style?: React.CSSProperties;
};

const Gambar: React.FC<LayarNilaiProps> = ({teks, x, y, lebar, tinggi, ukuran, latar = '#2B1D14', warna = '#FFD166', garis = 'transparent', tebalGaris = 0, radius = 14, font = FONT_JUDUL, masuk = 0, keluar}) => {
  const {t} = useT();
  const vis = tampil(t, masuk, keluar, 0.3);
  if (vis <= 0.001) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: lebar,
        height: tinggi,
        boxSizing: 'border-box',
        background: latar,
        border: tebalGaris > 0 ? `${tebalGaris}px solid ${garis}` : 'none',
        borderRadius: radius,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        opacity: vis,
        overflow: 'hidden',
      }}
    >
      <span style={{fontFamily: font, fontWeight: 800, fontSize: ukuran ?? Math.round(tinggi * 0.55), lineHeight: 1, color: warna, whiteSpace: 'nowrap'}}>
        {denganMiring(teks)}
      </span>
    </div>
  );
};

const Inner = forwardRef<HTMLDivElement, LayarNilaiProps>(({style, ...p}, ref) => (
  <KotakEdit ref={ref} kotak={{left: p.x, top: p.y, width: p.lebar, height: p.tinggi}} style={style}>
    <Gambar {...p} />
  </KotakEdit>
));
Inner.displayName = 'LayarNilai';

export const LayarNilai = Interactive.create({
  Component: Inner,
  componentName: 'LayarNilai',
  schema: {
    teks: tulisan('6 °C', 'Nilai di layar'),
    x: angka(800, 'Kiri layar (x)'),
    y: angka(400, 'Atas layar (y)'),
    lebar: angka(240, 'Lebar layar (px)', 1, 40, 1200),
    tinggi: angka(70, 'Tinggi layar (px)', 1, 20, 600),
    latar: warnaBidang('#2B1D14', 'Warna layar'),
    warna: warnaBidang('#FFD166', 'Warna teks'),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
