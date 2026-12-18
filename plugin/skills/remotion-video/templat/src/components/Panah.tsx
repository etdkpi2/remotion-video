// Panah (v2.4.0): panah alur yang menggambar dirinya dari objek asal ke objek tujuan.
// Aturan Panduan Revisi 01:
// - (x1, y1) dan (x2, y2) = TEPI objek asal dan tepi objek tujuan (bukan pusatnya). Panah memendek sendiri
//   sebesar `celah` di pangkal dan ujung (bawaan 30 px di 1080p; rentang aman 24-36 px), jadi tidak menyentuh objek.
// - Garis TIDAK digambar sama sekali selama panjangnya nol (ujung bulat tidak meninggalkan titik sebelum animasi).
// - Pusat visual objek satu alur disejajarkan (y1 = y2 untuk alur mendatar).
// Panah selalu berlabel lewat <Teks> di dekatnya (aturan-umum.md bagian 2).
import React from 'react';
import {useT} from '../sceneTime';
import {lerp, ramp, rampOut} from '../anim';

export const Panah: React.FC<{
  name?: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  /** Jarak bersih panah ke objek di pangkal dan ujung (px). Bawaan 30; rentang 24-36. */
  celah?: number;
  warna?: string;
  tebal?: number;
  /** Detik panah mulai digambar. */
  masuk: number;
  /** Lama menggambar (detik). Bawaan 0,8. */
  lama?: number;
  keluar?: number | null;
}> = ({x1, y1, x2, y2, celah = 30, warna = '#FFFFFF', tebal = 8, masuk, lama = 0.8, keluar}) => {
  const {t} = useT();
  const panjang = Math.hypot(x2 - x1, y2 - y1);
  const isi = panjang - 2 * celah;
  if (isi <= 0) return null;
  const ux = (x2 - x1) / panjang;
  const uy = (y2 - y1) / panjang;
  const ax = x1 + ux * celah;
  const ay = y1 + uy * celah;
  const bx = x2 - ux * celah;
  const by = y2 - uy * celah;
  const k = rampOut(t, masuk, masuk + lama);
  const op = keluar != null ? 1 - ramp(t, keluar, keluar + 0.4) : 1;
  // panjang garis yang sudah tergambar; di bawah 1 px garis tidak digambar (tanpa titik sisa ujung bulat)
  if (k * isi < 1 || op <= 0) return null;
  const ex = lerp(ax, bx, k);
  const ey = lerp(ay, by, k);
  const sudut = Math.atan2(uy, ux);
  const kepala = Math.min(26, k * isi * 0.6);
  const kiri = {x: ex - kepala * Math.cos(sudut - 0.5), y: ey - kepala * Math.sin(sudut - 0.5)};
  const kanan = {x: ex - kepala * Math.cos(sudut + 0.5), y: ey - kepala * Math.sin(sudut + 0.5)};
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: op, overflow: 'visible', pointerEvents: 'none'}}>
      <line x1={ax} y1={ay} x2={ex} y2={ey} stroke={warna} strokeWidth={tebal} strokeLinecap="round" />
      {kepala > 6 && (
        <path d={`M ${kiri.x} ${kiri.y} L ${ex} ${ey} L ${kanan.x} ${kanan.y}`} fill="none" stroke={warna} strokeWidth={tebal} strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
};
