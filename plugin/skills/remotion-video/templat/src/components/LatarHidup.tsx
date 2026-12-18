// LatarHidup (v2.3.0): latar yang terus bergerak pelan, berlapis, dan berganti warna per babak.
// Lapisan: gradasi dasar -> gumpalan cahaya jauh -> bentuk geometris tengah -> partikel dekat.
// Tiap lapisan bergeser beda kecepatan saat kamera Dunia meluncur (paralaks), jadi terasa satu ruang yang dalam.
// Semua dihitung dari detik dan benih acak Remotion: hasil render selalu sama, tanpa gambar raster.
// v2.4.0: prop `tenang` = rentang detik saat teks sedang dibaca. Di rentang itu gerak latar melambat dan bentuk/partikel
// meredup, supaya latar tetap hidup tetapi tidak mengalahkan poin utama. Pakai rentang yang sama untuk benda Ruangan.
import React from 'react';
import {AbsoluteFill, interpolateColors, random} from 'remotion';
import {useT} from '../sceneTime';
import {useKameraDunia} from './Dunia';
import {Tenang, kadarTenang, waktuTenang} from './Ruangan';

export type WarnaLatar = {
  /** Detik warna ini mulai dipakai (berganti halus selama 1 detik). Samakan dengan henti Dunia. */
  at: number;
  atas: string;
  bawah: string;
  /** Warna gumpalan cahaya dan bentuk. */
  aksen: string;
};

const W = 1920;
const H = 1080;
const mod = (a: number, m: number) => ((a % m) + m) % m;

const pilihWarna = (warna: WarnaLatar[], t: number) => {
  if (warna.length === 1) return warna[0];
  const masuk: number[] = [warna[0].at];
  const nilai: WarnaLatar[] = [warna[0]];
  for (let i = 1; i < warna.length; i++) {
    masuk.push(warna[i].at, warna[i].at + 1);
    nilai.push(warna[i - 1], warna[i]);
  }
  const c = (k: keyof Omit<WarnaLatar, 'at'>) => interpolateColors(t, masuk, nilai.map((w) => w[k]));
  return {at: t, atas: c('atas'), bawah: c('bawah'), aksen: c('aksen')};
};

export const LatarHidup: React.FC<{
  warna: WarnaLatar[];
  /** 0..1, banyaknya bentuk dan partikel. Bawaan 0,6. */
  kepadatan?: number;
  /** Kecepatan gerak umum. Bawaan 1. */
  kecepatan?: number;
  seed?: string;
  /** Rentang detik saat teks dibaca: latar mereda (gerak melambat ke 30%, bentuk dan partikel meredup). */
  tenang?: Tenang[];
}> = ({warna, kepadatan = 0.6, kecepatan = 1, seed = 'latar', tenang = []}) => {
  const {t: tScene} = useT();
  const kam = useKameraDunia();
  const t = waktuTenang(tScene, tenang) * kecepatan;
  const reda = 1 - 0.45 * kadarTenang(tScene, tenang);
  const w = pilihWarna(warna, tScene);
  const r = (i: number, k: string) => random(`${seed}-${k}-${i}`);

  const gumpal = Array.from({length: 5}, (_, i) => {
    const rad = 320 + r(i, 'gr') * 320;
    const x = mod(r(i, 'gx') * (W + 900) + Math.sin(t * 0.15 + i) * 80 - kam.x * 0.12, W + 900) - 450;
    const y = mod(r(i, 'gy') * (H + 600) + Math.cos(t * 0.12 + i * 2) * 60 - kam.y * 0.12, H + 600) - 300;
    return {x, y, rad};
  });

  const nBentuk = Math.round(8 + 18 * kepadatan);
  const bentuk = Array.from({length: nBentuk}, (_, i) => {
    const jenis = Math.floor(r(i, 'bj') * 4);
    const s = 14 + r(i, 'bs') * 34;
    const vx = (r(i, 'bv') - 0.5) * 18;
    const x = mod(r(i, 'bx') * (W + 200) + t * vx - kam.x * 0.35, W + 200) - 100;
    const y = mod(r(i, 'by') * (H + 200) + Math.sin(t * 0.5 + i) * 18 - kam.y * 0.35, H + 200) - 100;
    const putar = t * (r(i, 'br') - 0.5) * 30;
    const op = (0.12 + r(i, 'bo') * 0.18) * reda;
    return {jenis, s, x, y, putar, op};
  });

  const nPartikel = Math.round(20 + 40 * kepadatan);
  const partikel = Array.from({length: nPartikel}, (_, i) => {
    const x = mod(r(i, 'px') * W + Math.sin(t * 0.7 + i) * 10 - kam.x * 0.7, W);
    const y = mod(r(i, 'py') * H - t * (8 + r(i, 'pv') * 22) - kam.y * 0.7, H);
    return {x, y, rad: 1.5 + r(i, 'pr') * 2.5, op: (0.2 + r(i, 'po') * 0.4) * reda};
  });

  return (
    <AbsoluteFill style={{pointerEvents: 'none', background: `linear-gradient(165deg, ${w.atas}, ${w.bawah})`}}>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <defs>
          <radialGradient id={`${seed}-g`}>
            <stop offset="0%" stopColor={w.aksen} stopOpacity={0.35} />
            <stop offset="100%" stopColor={w.aksen} stopOpacity={0} />
          </radialGradient>
        </defs>
        {gumpal.map((g, i) => (
          <circle key={`g${i}`} cx={g.x} cy={g.y} r={g.rad} fill={`url(#${seed}-g)`} />
        ))}
        {bentuk.map((b, i) => (
          <g key={`b${i}`} transform={`translate(${b.x} ${b.y}) rotate(${b.putar})`} opacity={b.op} stroke="#FFFFFF" strokeWidth={3} fill="none" strokeLinecap="round">
            {b.jenis === 0 && <circle r={b.s / 2} />}
            {b.jenis === 1 && <path d={`M ${-b.s / 2} 0 H ${b.s / 2} M 0 ${-b.s / 2} V ${b.s / 2}`} />}
            {b.jenis === 2 && <path d={`M 0 ${-b.s / 2} L ${b.s / 2} ${b.s / 2.5} L ${-b.s / 2} ${b.s / 2.5} Z`} />}
            {b.jenis === 3 && <rect x={-b.s / 2} y={-b.s / 2} width={b.s} height={b.s} rx={b.s / 5} />}
          </g>
        ))}
        {partikel.map((p, i) => (
          <circle key={`p${i}`} cx={p.x} cy={p.y} r={p.rad} fill="#FFFFFF" opacity={p.op} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
