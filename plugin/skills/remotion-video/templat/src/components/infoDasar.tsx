// Bahan bersama untuk komponen lapisan informatif (Angka, Grafik, LabelPenunjuk, Bandingkan, Ceklis, Linimasa, BarisanIkon).
import React from 'react';
import {ramp, rampOut} from '../anim';

/** Tingkat tampil 0..1: masuk halus, keluar halus. */
export const tampil = (t: number, masuk: number, keluar?: number | null, lama = 0.6): number =>
  rampOut(t, masuk, masuk + lama) * (keluar != null ? 1 - ramp(t, keluar, keluar + 0.4) : 1);

/** Format angka Indonesia: titik ribuan, koma desimal. */
export const formatAngka = (n: number, desimal = 0): string => {
  const [bulat, pecahan] = Math.abs(n).toFixed(desimal).split('.');
  const ribuan = bulat.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (n < 0 ? '-' : '') + ribuan + (pecahan ? ',' + pecahan : '');
};

export type JenisIkon = 'orang' | 'toko' | 'keranjang' | 'kotak' | 'koin' | 'jam';

/** Ikon sederhana 100x100 (digambar dengan kode, tanpa glyph). */
export const Ikon: React.FC<{jenis: JenisIkon; warna: string; x?: number; y?: number; ukuran?: number}> = ({jenis, warna, x = 0, y = 0, ukuran = 100}) => {
  const k = ukuran / 100;
  let isi: React.ReactNode;
  switch (jenis) {
    case 'orang':
      isi = (
        <>
          <circle cx={50} cy={20} r={15} fill={warna} />
          <rect x={30} y={38} width={40} height={36} rx={16} fill={warna} />
          <rect x={32} y={66} width={15} height={32} rx={7} fill={warna} />
          <rect x={53} y={66} width={15} height={32} rx={7} fill={warna} />
        </>
      );
      break;
    case 'toko':
      isi = (
        <>
          <path d="M10 38 L20 12 H80 L90 38 Z" fill={warna} />
          <rect x={16} y={42} width={68} height={50} rx={4} fill={warna} />
          <rect x={40} y={60} width={20} height={32} fill="#fff" opacity={0.85} />
        </>
      );
      break;
    case 'keranjang':
      isi = (
        <>
          <path d="M8 34 H92 L82 88 H18 Z" fill={warna} />
          <path d="M28 34 L42 10 M72 34 L58 10" stroke={warna} strokeWidth={8} strokeLinecap="round" />
        </>
      );
      break;
    case 'koin':
      isi = (
        <>
          <circle cx={50} cy={50} r={42} fill={warna} />
          <circle cx={50} cy={50} r={28} fill="none" stroke="#fff" strokeWidth={6} opacity={0.8} />
        </>
      );
      break;
    case 'jam':
      isi = (
        <>
          <circle cx={50} cy={50} r={42} fill={warna} />
          <path d="M50 50 V24 M50 50 L68 62" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
        </>
      );
      break;
    default:
      isi = (
        <>
          <rect x={12} y={22} width={76} height={66} rx={6} fill={warna} />
          <path d="M12 40 H88 M50 22 V40" stroke="#fff" strokeWidth={5} opacity={0.8} />
        </>
      );
  }
  return <g transform={`translate(${x} ${y}) scale(${k})`}>{isi}</g>;
};

/** Centang dalam lingkaran, tergambar sesuai k (0..1). */
export const Centang: React.FC<{cx: number; cy: number; r: number; warna: string; k: number; isi?: boolean}> = ({cx, cy, r, warna, k, isi = true}) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill={isi ? warna : 'none'} stroke={warna} strokeWidth={r * 0.16} />
    <path
      d={`M ${cx - r * 0.45} ${cy + r * 0.02} L ${cx - r * 0.1} ${cy + r * 0.38} L ${cx + r * 0.5} ${cy - r * 0.35}`}
      fill="none"
      stroke={isi ? '#fff' : warna}
      strokeWidth={r * 0.22}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={r * 2}
      strokeDashoffset={r * 2 * (1 - k)}
    />
  </g>
);

/** Silang dalam lingkaran. */
export const Silang: React.FC<{cx: number; cy: number; r: number; warna: string; k: number}> = ({cx, cy, r, warna, k}) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill={warna} />
    <path
      d={`M ${cx - r * 0.38} ${cy - r * 0.38} L ${cx + r * 0.38} ${cy + r * 0.38} M ${cx + r * 0.38} ${cy - r * 0.38} L ${cx - r * 0.38} ${cy + r * 0.38}`}
      stroke="#fff"
      strokeWidth={r * 0.22}
      strokeLinecap="round"
      opacity={k}
    />
  </g>
);
