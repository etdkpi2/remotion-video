// SATU balon untuk percakapan: posisinya tetap, isinya berganti cepat mengikuti kalimat, dan ekornya pindah ke
// karakter yang sedang bicara. Pakai ini untuk dialog (2 tokoh atau lebih), BUKAN beberapa Balon sekaligus.
// Bentuk balon mengikuti gaya terpilih (`bentuk`, lihat references/panduan-gerak.md bagian Balon per gaya).
//
// Contoh:
//   <BalonDialog name="Dialog evaluasi" x={510} y={60} lebar={900} bentuk="bulat" kalimat={[
//     {teks: 'Ini kenapa selisih stoknya?', at: 0.3, ke: {x: 430, y: 250}},
//     {teks: 'Kemarin situasinya begini, Pak.', at: 2.4, ke: {x: 1490, y: 250}},
//   ]} />
// `ke` = titik di atas kepala pembicara (x tokoh, y puncak kepala - 10). `at` = detik kalimat itu mulai diucapkan.
// Samakan dengan `bicara={[[at, akhir]]}` pada KarakterVektor pembicaranya.
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {ramp, rampOut} from '../anim';
import {C, FONT_JUDUL} from '../theme';
import {KotakEdit, angka, warnaBidang} from './KotakEdit';
import {denganMiring} from './miring';
import {Titik} from '../gambar';

export type BentukBalon = 'bulat' | 'pil' | 'kotak' | 'komik' | 'awan' | 'catatan' | 'kaca';
export type KalimatDialog = {teks: string; at: number; ke: Titik};

export type BalonDialogProps = {
  kalimat: KalimatDialog[];
  /** Pojok kiri atas badan balon. */
  x: number;
  y: number;
  lebar?: number;
  /** Tinggi badan balon tetap (px), supaya tidak berubah ukuran saat isi berganti. */
  tinggi?: number;
  ukuran?: number;
  bentuk?: BentukBalon;
  latar?: string;
  warna?: string;
  garis?: string;
  masuk?: number;
  keluar?: number | null;
  style?: React.CSSProperties;
};

/** Gaya isi per bentuk: tebal garis, sudut, bayangan. Bentuk 'awan' memakai tonjolan bulat di tepi atas dan bawah. */
const GAYA: Record<BentukBalon, {sw: number; rx: (h: number) => number; bayang?: string; opasitas?: number}> = {
  bulat: {sw: 5, rx: () => 30},
  pil: {sw: 5, rx: (h) => h / 2},
  kotak: {sw: 5, rx: () => 6},
  komik: {sw: 7, rx: () => 14, bayang: '#111111'},
  awan: {sw: 5, rx: (h) => h / 2},
  catatan: {sw: 0, rx: () => 4, bayang: 'rgba(0,0,0,0.18)'},
  kaca: {sw: 2, rx: () => 26, opasitas: 0.86},
};

/** Bentuk badan + ekor sebagai elemen SVG (dipakai dua kali: lapisan garis lalu lapisan isi, supaya menyatu). */
const Bentuk: React.FC<{b: BentukBalon; x: number; y: number; w: number; h: number; ekor: string; isi: string; garis?: number; dx?: number; dy?: number}> = ({b, x, y, w, h, ekor, isi, garis = 0, dx = 0, dy = 0}) => {
  const rx = GAYA[b].rx(h);
  const tonjol =
    b === 'awan'
      ? Array.from({length: Math.max(3, Math.round(w / 90))}, (_, i) => i).map((i, _j, arr) => {
          const cx = x + h / 2 + ((w - h) * (i + 0.5)) / arr.length;
          return (
            <g key={i}>
              <circle cx={cx} cy={y + 6} r={h * 0.32} />
              <circle cx={cx + 20} cy={y + h - 6} r={h * 0.3} />
            </g>
          );
        })
      : null;
  return (
    <g transform={`translate(${dx} ${dy})`} fill={isi} stroke={garis ? isi : 'none'} strokeWidth={garis * 2} strokeLinejoin="round">
      <rect x={x} y={y} width={w} height={h} rx={rx} />
      {tonjol}
      <path d={ekor} />
    </g>
  );
};

const Gambar: React.FC<BalonDialogProps> = ({kalimat, x, y, lebar = 900, tinggi = 130, ukuran = 42, bentuk = 'bulat', latar = '#FFFFFF', warna = C.ink, garis = '#1B2430', masuk, keluar}) => {
  const {t} = useT();
  const urut = [...kalimat].sort((a, b) => a.at - b.at);
  const mulai = masuk ?? (urut[0]?.at ?? 0) - 0.1;
  const inK = rampOut(t, mulai, mulai + 0.25);
  const outK = keluar != null ? ramp(t, keluar, keluar + 0.25) : 0;
  const vis = inK * (1 - outK);
  if (vis <= 0.001 || urut.length === 0) return null;
  // kalimat aktif dan kalimat sebelumnya (untuk peralihan cepat)
  let i = 0;
  urut.forEach((k, j) => {
    if (t >= k.at - 0.05) i = j;
  });
  const now = urut[i];
  const prev = urut[Math.max(0, i - 1)];
  const kGanti = i === 0 ? 1 : rampOut(t, now.at - 0.05, now.at + 0.12);
  const kEkor = i === 0 ? 1 : ramp(t, now.at - 0.05, now.at + 0.2);
  const tip = {x: prev.ke.x + (now.ke.x - prev.ke.x) * kEkor, y: prev.ke.y + (now.ke.y - prev.ke.y) * kEkor};
  const g = GAYA[bentuk];
  // pangkal ekor di tepi bawah badan, sedekat mungkin ke arah pembicara
  const pangkal = Math.max(x + 70, Math.min(x + lebar - 70, x + lebar / 2 + (tip.x - (x + lebar / 2)) * 0.6));
  const bawah = y + tinggi - 4;
  const ekor = `M ${pangkal - 28} ${bawah} L ${tip.x} ${tip.y} L ${pangkal + 28} ${bawah} Z`;
  const teksTampil = kGanti < 0.5 && i > 0 ? prev.teks : now.teks;
  const kTeks = i === 0 ? 1 : Math.abs(kGanti - 0.5) * 2;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: vis * (g.opasitas ?? 1)}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {g.bayang && <Bentuk b={bentuk} x={x} y={y} w={lebar} h={tinggi} ekor={ekor} isi={g.bayang} garis={g.sw} dx={bentuk === 'komik' ? 8 : 0} dy={bentuk === 'komik' ? 8 : 10} />}
        {g.sw > 0 && <Bentuk b={bentuk} x={x} y={y} w={lebar} h={tinggi} ekor={ekor} isi={garis} garis={g.sw} />}
        <Bentuk b={bentuk} x={x} y={y} w={lebar} h={tinggi} ekor={ekor} isi={latar} />
      </svg>
      <div
        style={{
          position: 'absolute',
          left: x + 30,
          top: y,
          width: lebar - 60,
          height: tinggi,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          fontFamily: FONT_JUDUL,
          fontWeight: 700,
          fontSize: ukuran,
          lineHeight: 1.2,
          color: warna,
          opacity: kTeks,
          transform: `scale(${0.96 + 0.04 * kTeks})`,
        }}
      >
        <span>{denganMiring(teksTampil)}</span>
      </div>
    </div>
  );
};

const Inner = forwardRef<HTMLDivElement, BalonDialogProps>(({style, ...p}, ref) => (
  <KotakEdit ref={ref} kotak={{left: p.x, top: p.y, width: p.lebar ?? 900, height: p.tinggi ?? 130}} style={style}>
    <Gambar {...p} />
  </KotakEdit>
));
Inner.displayName = 'BalonDialog';

export const BalonDialog = Interactive.create({
  Component: Inner,
  componentName: 'BalonDialog',
  schema: {
    x: angka(510, 'Kiri balon (x)'),
    y: angka(60, 'Atas balon (y)'),
    lebar: angka(900, 'Lebar balon (px)', 1, 300, 1600),
    tinggi: angka(130, 'Tinggi balon (px)', 1, 70, 400),
    ukuran: angka(42, 'Ukuran huruf (px)', 1, 20, 90),
    latar: warnaBidang('#FFFFFF', 'Warna balon'),
    garis: warnaBidang('#1B2430', 'Warna garis'),
    masuk: angka(null, 'Detik muncul (kosong = kalimat pertama)', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
