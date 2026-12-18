// Dunia (v2.3.0): semua babak ditata di SATU kanvas lebar, kamera meluncur dari area ke area saat ganti babak.
// Selama babak berjalan kamera diam (teks tetap mudah dibaca); geraknya hanya di jendela `lama` setiap henti.
// Pakai <Area x y> untuk menaruh isi babak: di dalam Area, koordinat sama seperti layar biasa 1920x1080.
// Contoh:
//   <Dunia lebar={6400} tinggi={1700} henti={[{at: 0, x: 0, y: 0}, {at: 5.9, x: 2200, y: 260, lama: 1}]}
//          latar={<LatarHidup warna={[...]} />}>
//     <Area x={0} y={0}>…babak 1…</Area>
//     <Area x={2200} y={260}>…babak 2…</Area>
//   </Dunia>
// Zoom ke karakter (momen bingung, bertanya, kaget): fokus={[{at: 3.0, ...wajahDunia(0, 0, 1360, 900, 600), skala: 1.5}]}
// Kamera mendekat ke wajah, tahan, lalu kembali. Pasangkan dengan <TandaEmosi> di dekat kepala.
// v2.4.0: prop `depan` untuk lapisan paralaks depan (<LapisanDepan>), digambar di atas isi dunia.
// Tiap <Area> berisi ruang sungguhan (<Ruangan> + benda kegiatan) dan karakter yang beraksi; area tanpa karakter
// wajib diberi alasan lewat prop `tanpaKarakter` (diperiksa scripts/cek_semua.py).
import React, {createContext, useContext} from 'react';
import {AbsoluteFill} from 'remotion';
import {useT} from '../sceneTime';
import {lerp, monotone, ramp} from '../anim';

export type Henti = {
  /** Detik kamera MULAI bergerak ke area ini (detik scene). Henti pertama = posisi awal. */
  at: number;
  /** Pojok kiri atas area yang dituju (koordinat dunia). */
  x: number;
  y: number;
  /** Lama luncuran (detik). Bawaan 1,0. Jangan lebih dari 1,4 supaya tidak memakan waktu baca. */
  lama?: number;
};

export type Fokus = {
  /** Detik mulai mendekat (detik scene). */
  at: number;
  /** Titik dunia yang dibawa ke tengah layar (mis. wajah karakter, pakai wajahDunia). */
  x: number;
  y: number;
  /** Perbesaran 1,3-1,7. Bawaan 1,5. */
  skala?: number;
  /** Lama mendekat dan kembali (detik). Bawaan 0,5. */
  lama?: number;
  /** Lama ditahan dekat (detik). Bawaan 1,8. */
  tahan?: number;
  /**
   * 2.5.0-rc.2. false = kamera TIDAK kembali setelah mendekat; tetap dekat sampai henti berikutnya (dipakai saat
   * fokus cerita memang pindah ke benda itu, mis. dari wajah ke baris dokumen). Bawaan true.
   */
  kembali?: boolean;
};

/** Titik lintasan: posisi dunia pada detik scene tertentu. Dipakai bersama oleh benda yang bergerak dan kamera `ikut`. */
export type TitikLintasan = {at: number; x: number; y: number};

/** Posisi pada lintasan (kurva halus tanpa melenceng) pada detik t. Pakai fungsi yang sama untuk benda dan kamera. */
export const posisiLintasan = (titik: TitikLintasan[], t: number): {x: number; y: number} => {
  const fx = monotone(titik.map((p) => [p.at, p.x] as [number, number]));
  const fy = monotone(titik.map((p) => [p.at, p.y] as [number, number]));
  return {x: fx(t), y: fy(t)};
};

/**
 * 2.5.0-rc.2. Kamera MENGIKUTI benda yang bergerak (mata penonton ikut benda itu). Selama [dari, sampai] titik tengah
 * layar dibawa ke posisi lintasan, masuk dan lepas halus 0,4 detik. `skala` opsional (1 = tanpa zoom).
 */
export type Ikut = {dari: number; sampai: number; titik: TitikLintasan[]; skala?: number; geserX?: number; geserY?: number};

type Kam = {x: number; y: number; laju: number; skala: number};
const KameraCtx = createContext<Kam>({x: 0, y: 0, laju: 0, skala: 1});

/** Titik wajah KarakterVektor di koordinat dunia: area (ax, ay) + posisi kaki (x, y) + tinggi karakter. */
export const wajahDunia = (ax: number, ay: number, x: number, y: number, tinggi: number): {x: number; y: number} => ({
  x: ax + x,
  y: ay + y - tinggi * 0.84,
});

/** Titik dunia sebuah benda: area (ax, ay) + titik di dalam area (x, y). Untuk `fokus` ke benda, bukan hanya wajah. */
export const titikDunia = (ax: number, ay: number, x: number, y: number): {x: number; y: number} => ({x: ax + x, y: ay + y});

/** Posisi kepala KarakterVektor di koordinat AREA (untuk menaruh TandaEmosi): sedikit di atas kepala. */
export const atasKepala = (x: number, y: number, tinggi: number, geser = 0): {x: number; y: number} => ({
  x: x + geser,
  y: y - tinggi * 1.02,
});

/** Posisi kamera dunia saat ini (pojok kiri atas layar) dan laju luncuran 0..1, untuk paralaks latar. */
export const useKameraDunia = (): Kam => useContext(KameraCtx);

export const posisiKamera = (henti: Henti[], t: number, fokus: Fokus[] = [], ikut: Ikut[] = []): Kam => {
  let x = henti[0].x;
  let y = henti[0].y;
  let laju = 0;
  for (let i = 1; i < henti.length; i++) {
    const h = henti[i];
    const lama = h.lama ?? 1;
    const k = ramp(t, h.at, h.at + lama);
    if (k > 0 && k < 1) laju = Math.sin(Math.PI * k);
    x = lerp(x, h.x, k);
    y = lerp(y, h.y, k);
  }
  // titik tengah layar dalam koordinat dunia, lalu dekati fokus
  let cx = x + 960;
  let cy = y + 540;
  let skala = 1;
  for (const g of ikut) {
    const k = ramp(t, g.dari, g.dari + 0.4) * (1 - ramp(t, g.sampai, g.sampai + 0.4));
    if (k <= 0) continue;
    const p = posisiLintasan(g.titik, Math.min(Math.max(t, g.dari), g.sampai));
    cx = lerp(cx, p.x + (g.geserX ?? 0), k);
    cy = lerp(cy, p.y + (g.geserY ?? 0), k);
    skala = lerp(skala, g.skala ?? 1, k);
  }
  // fokus yang tidak kembali bertahan sampai henti BERIKUTNYA mulai
  const hentiSesudah = (at: number): number => {
    const h = henti.find((q) => q.at > at);
    return h ? h.at : Number.POSITIVE_INFINITY;
  };
  for (const f of fokus) {
    const lama = f.lama ?? 0.5;
    const tahan = f.tahan ?? 1.8;
    const lepasMulai = f.kembali === false ? hentiSesudah(f.at) : f.at + lama + tahan;
    const k = ramp(t, f.at, f.at + lama) * (1 - ramp(t, lepasMulai, lepasMulai + lama));
    if (k <= 0) continue;
    cx = lerp(cx, f.x, k);
    cy = lerp(cy, f.y, k);
    skala = lerp(skala, f.skala ?? 1.5, k);
  }
  return {x: cx - 960, y: cy - 540, laju, skala};
};

export const Dunia: React.FC<{
  henti: Henti[];
  /** Zoom ke karakter/benda yang sedang menjadi fokus cerita (maks 1-2 per babak). */
  fokus?: Fokus[];
  /** 2.5.0-rc.2. Kamera mengikuti benda bergerak (lihat Ikut). */
  ikut?: Ikut[];
  lebar: number;
  tinggi: number;
  /** Latar hidup yang ikut kamera (paralaks). Digambar di belakang dunia. */
  latar?: React.ReactNode;
  /** Lapisan depan (paralaks lebih cepat dari isi), mis. <LapisanDepan benda={[...]} />. Digambar di atas dunia. */
  depan?: React.ReactNode;
  children: React.ReactNode;
}> = ({henti, fokus = [], ikut = [], lebar, tinggi, latar, depan, children}) => {
  const {t} = useT();
  const kam = posisiKamera(henti, t, fokus, ikut);
  return (
    <KameraCtx.Provider value={kam}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        {latar}
        <div style={{position: 'absolute', left: 0, top: 0, width: lebar, height: tinggi, transformOrigin: '0 0', transform: `translate(960px, 540px) scale(${kam.skala}) translate(${-(kam.x + 960)}px, ${-(kam.y + 540)}px)`}}>
          {children}
        </div>
        {depan}
      </AbsoluteFill>
    </KameraCtx.Provider>
  );
};

/** Satu area seukuran layar di dalam Dunia. Isinya memakai koordinat layar biasa (0..1920, 0..1080). */
export const Area: React.FC<{
  x: number;
  y: number;
  /** Alasan bila area ini sengaja tanpa karakter (mis. "peta denah dari atas"). Kosong = area wajib berisi karakter. */
  tanpaKarakter?: string;
  children: React.ReactNode;
}> = ({x, y, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 1920, height: 1080}}>{children}</div>
);
