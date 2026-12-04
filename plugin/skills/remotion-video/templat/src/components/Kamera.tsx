// Gerak kamera HALUS untuk seluruh isi scene (latar dan elemen). Logo dan subtitle tidak ikut (Overlay di luar scene).
// Bungkus isi scene: <Kamera dorong={0.05}> ...isi... </Kamera>. Paling banyak SATU gerak utama per scene
// (dorong, geser, atau miring) ditambah fokus/datang/tembus bila perlu. Nilai dibatasi supaya tidak berlebihan.
//
// Contoh:
//   <Kamera dorong={0.05} pusatX={1200} pusatY={500} mulai={1.0} selesai={6.0} fokus="masuk">...</Kamera>
//   <Kamera miring={7} miringX={-4}>  kartu bertumpuk tampak 3D, perlahan lurus  </Kamera>
//   <Kamera tembus={{at: 7.2, x: 960, y: 540}}>...</Kamera>   lalu scene berikut kind "cut" dengan <Kamera datang>
// Lapisan paralaks di dalam Kamera: <Lapisan kedalaman={0.6}> latar jauh </Lapisan>, <Lapisan kedalaman={1.3}> benda dekat </Lapisan>.
import React, {createContext, useContext} from 'react';
import {AbsoluteFill} from 'remotion';
import {useT} from '../sceneTime';
import {ramp, rampOut} from '../anim';
import {C} from '../theme';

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
  if (datang) s *= 1 + 0.25 * (1 - rampOut(t, t0, t0 + 0.8));
  let ox = pusatX;
  let oy = pusatY;
  let tutup = 0;
  if (tembus) {
    const kt = ramp(t, tembus.at, tembus.at + 0.7);
    s *= Math.pow(9, kt);
    ox = tembus.x;
    oy = tembus.y;
    tutup = ramp(t, tembus.at + 0.35, tembus.at + 0.7);
  }

  let blur = 0;
  if (fokus === 'masuk' || fokus === 'keduanya') blur = Math.max(blur, 14 * (1 - ramp(t, t0, t0 + 0.6)));
  if (fokus === 'keluar' || fokus === 'keduanya') blur = Math.max(blur, 14 * ramp(t, d - 0.5, d));

  const gerak: Gerak = {x: -gx * k, y: -gy * k, s: s - 1};
  return (
    <KameraCtx.Provider value={gerak}>
      <AbsoluteFill style={{perspective: 2400, overflow: 'hidden'}}>
        <AbsoluteFill
          style={{
            transformOrigin: `${ox}px ${oy}px`,
            transform: `translate(${gerak.x}px, ${gerak.y}px) scale(${s}) rotateY(${ry}deg) rotateX(${rx}deg)`,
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
