// Gerak kamera HALUS untuk seluruh isi scene (latar dan elemen). Logo dan subtitle tidak ikut (Overlay di luar scene).
// Bungkus isi scene: <Kamera dorong={0.05}> ...isi... </Kamera>. Paling banyak SATU gerak utama per scene
// (dorong, geser, atau miring) ditambah fokus/datang/tembus bila perlu. Nilai dibatasi supaya tidak berlebihan.
//
// Contoh:
//   <Kamera dorong={0.05} pusatX={1200} pusatY={500} mulai={1.0} selesai={6.0} fokus="masuk">...</Kamera>
//   <Kamera miring={7} miringX={-4}>  kartu bertumpuk tampak 3D, perlahan lurus  </Kamera>
//   <Kamera tembus={{at: 7.2, x: 960, y: 540}}>...</Kamera>   lalu scene berikut kind "cut" dengan <Kamera datang>
// Lapisan paralaks di dalam Kamera: <Lapisan kedalaman={0.6}> latar jauh </Lapisan>, <Lapisan kedalaman={1.3}> benda dekat </Lapisan>.
//
// Titik kunci (sejak 1.7.0, terutama mode video host dan grafis penuh yang berpindah dari elemen ke elemen):
//   <Kamera kunci={[{at: 0, x: 960, y: 540, skala: 1}, {at: 2.4, x: 1300, y: 480, skala: 1.15}, {at: 5.0, x: 700, y: 600, skala: 1.1, kabur: 0}]}>
//   x, y = titik kanvas yang dibawa ke tengah layar; skala 1 = normal (maks 1,6); putar derajat (maks ±4); kabur px (pindah fokus 8 -> 0).
//   Di antara titik bergerak halus (ease in-out). Jarak antartitik minimal 0,35 detik. Bila `kunci` diisi, dorong/geser/miring diabaikan;
//   fokus dan datang tetap berlaku;
//   jangan memakai tembus bersama kunci (untuk transisi tembus, pakai mode dorong/geser).
import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {useT} from '../sceneTime';
import {lerp, ramp, rampOut} from '../anim';
import {C} from '../theme';

export type TitikKamera = {at: number; x?: number; y?: number; skala?: number; putar?: number; kabur?: number};

const easeKunci = Easing.inOut(Easing.cubic);

const nilaiDi = (t: number, kunci: TitikKamera[], ambil: (k: TitikKamera) => number | undefined, bawaan: number): number => {
  const ada = kunci.filter((k) => ambil(k) !== undefined);
  if (ada.length === 0) return bawaan;
  if (t <= ada[0].at) return ambil(ada[0]) as number;
  for (let i = 0; i < ada.length - 1; i++) {
    const a = ada[i];
    const b = ada[i + 1];
    if (t <= b.at) {
      const k = easeKunci(Math.min(1, Math.max(0, (t - a.at) / Math.max(0.001, b.at - a.at))));
      return lerp(ambil(a) as number, ambil(b) as number, k);
    }
  }
  return ambil(ada[ada.length - 1]) as number;
};

export type KameraProps = {
  children?: React.ReactNode;
  /** Dorong pelan: skala naik 1 → 1 + dorong selama [mulai, selesai]. Wajar 0,03-0,08; maksimal 0,12. */
  dorong?: number;
  /** Titik yang didekati saat dorong (piksel kanvas). Default tengah. */
  pusatX?: number;
  pusatY?: number;
  /** Geser (pan) total dalam piksel selama [mulai, selesai]. Maksimal ±120. */
  geserX?: number;
  geserY?: number;
  /** Miring 3D (derajat) di awal, perlahan lurus kembali. Putar sumbu Y (kiri-kanan) maksimal ±10, sumbu X maksimal ±8. */
  miring?: number;
  miringX?: number;
  /** Detik mulai dan selesai gerak (default: awal narasi sampai akhir scene). */
  mulai?: number;
  selesai?: number;
  /** Fokus kabur: 'masuk' = kabur ke tajam di awal (0,6 s), 'keluar' = tajam ke kabur di akhir, 'keduanya'. */
  fokus?: 'masuk' | 'keluar' | 'keduanya';
  /** Datang: scene dibuka dari dekat (skala 1,25) lalu mundur ke 1 dalam 0,8 s. Pasangan `tembus` scene sebelumnya. */
  datang?: boolean;
  /** Tembus: pada detik `at` kamera masuk menembus titik (x, y) selama 0,7 s dan layar tertutup warna. Untuk transisi kind "cut". */
  tembus?: {at: number; x: number; y: number; warna?: string};
  /** Titik kunci kamera [{at, x, y, skala, putar, kabur}] dalam detik scene. Menggantikan dorong/geser/miring. */
  kunci?: TitikKamera[];
};

type Gerak = {x: number; y: number; s: number};
const KameraCtx = createContext<Gerak>({x: 0, y: 0, s: 0});

const batas = (v: number, m: number) => Math.max(-m, Math.min(m, v));

export const Kamera: React.FC<KameraProps> = ({
  children,
  dorong = 0,
  pusatX = 960,
  pusatY = 540,
  geserX = 0,
  geserY = 0,
  miring = 0,
  miringX = 0,
  mulai,
  selesai,
  fokus,
  datang,
  tembus,
  kunci,
}) => {
  const {t, d, t0} = useT();
  const a = mulai ?? 0;
  const b = selesai ?? Math.max(a + 1, d);
  const k = ramp(t, a, b);
  const dr = Math.min(0.12, Math.max(0, dorong));
  const gx = batas(geserX, 120);
  const gy = batas(geserY, 120);
  const ry = batas(miring, 10) * (1 - k);
  const rx = batas(miringX, 8) * (1 - k);

  let s = 1 + dr * k;
  let ox = pusatX;
  let oy = pusatY;
  let tx = -gx * k;
  let ty = -gy * k;
  let putar = 0;
  let kaburKunci = 0;
  const pakaiKunci = !!kunci && kunci.length > 0;
  if (kunci && pakaiKunci) {
    const kx = nilaiDi(t, kunci, (q) => q.x, 960);
    const ky = nilaiDi(t, kunci, (q) => q.y, 540);
    s = Math.min(1.6, Math.max(1, nilaiDi(t, kunci, (q) => q.skala, 1)));
    putar = batas(nilaiDi(t, kunci, (q) => q.putar, 0), 4);
    kaburKunci = Math.max(0, nilaiDi(t, kunci, (q) => q.kabur, 0));
    // titik (kx, ky) dibawa ke tengah layar, diperbesar dari tengah
    ox = 960;
    oy = 540;
    tx = 960 - kx;
    ty = 540 - ky;
  }
  if (datang) s *= 1 + 0.25 * (1 - rampOut(t, t0, t0 + 0.8));
  let tutup = 0;
  if (tembus) {
    const kt = ramp(t, tembus.at, tembus.at + 0.7);
    s *= Math.pow(9, kt);
    ox = tembus.x;
    oy = tembus.y;
    tutup = ramp(t, tembus.at + 0.35, tembus.at + 0.7);
  }

  let blur = kaburKunci;
  if (fokus === 'masuk' || fokus === 'keduanya') blur = Math.max(blur, 14 * (1 - ramp(t, t0, t0 + 0.6)));
  if (fokus === 'keluar' || fokus === 'keduanya') blur = Math.max(blur, 14 * ramp(t, d - 0.5, d));

  const gerak: Gerak = {x: tx, y: ty, s: s - 1};
  const ryAkhir = pakaiKunci ? 0 : ry;
  const rxAkhir = pakaiKunci ? 0 : rx;
  return (
    <KameraCtx.Provider value={gerak}>
      <AbsoluteFill style={{perspective: 2400, overflow: 'hidden'}}>
        <AbsoluteFill
          style={{
            transformOrigin: `${ox}px ${oy}px`,
            transform: pakaiKunci
              ? `scale(${s}) rotate(${putar}deg) translate(${tx}px, ${ty}px)`
              : `translate(${gerak.x}px, ${gerak.y}px) scale(${s}) rotateY(${ryAkhir}deg) rotateX(${rxAkhir}deg)`,
            filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined,
          }}
        >
          {children}
        </AbsoluteFill>
        {tutup > 0 && <AbsoluteFill style={{background: tembus?.warna ?? C.bg, opacity: tutup}} />}
      </AbsoluteFill>
    </KameraCtx.Provider>
  );
};

/**
 * Lapisan paralaks di dalam Kamera. kedalaman 1 = ikut kamera biasa; < 1 = jauh (bergerak lebih sedikit);
 * > 1 = dekat (bergerak lebih banyak). Wajar 0,5-1,5.
 */
export const Lapisan: React.FC<{kedalaman: number; children?: React.ReactNode}> = ({kedalaman, children}) => {
  const g = useContext(KameraCtx);
  const f = Math.max(0.3, Math.min(1.8, kedalaman)) - 1;
  return (
    <AbsoluteFill style={{transform: `translate(${g.x * f}px, ${g.y * f}px) scale(${1 + g.s * f})`}}>{children}</AbsoluteFill>
  );
};
