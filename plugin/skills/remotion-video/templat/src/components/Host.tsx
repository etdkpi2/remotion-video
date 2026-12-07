// Host: video presenter (mode video host). public/host.mp4 dipotong sama persis dengan vo.mp3
// (scripts/potong_jeda.py), jadi waktu video = waktu komposisi. Diputar tanpa suara (suara dari vo.mp3).
//
// Standar: warna ASLI (tanpa filter). Bingkai dinamis lewat titik kunci `bingkai`:
//   x     = geser host (px). Negatif = host ke kiri (ruang grafis di kanan), positif = host ke kanan.
//   skala = perbesaran. Otomatis dinaikkan bila perlu supaya layar SELALU penuh (tidak ada area kosong).
//   abu   = true untuk hitam putih (penekanan sesaat).
//   lama  = lama peralihan ke titik ini (detik). Bawaan 0,6. Punch-in: 0,35-0,45 (cepat tapi halus), kembali: 0,6-0,8.
//           Saat memperbesar dipakai easing "keluar cepat lalu melambat" (ease-out), saat lain ease-in-out.
//   potong= true hanya bila memang ingin lompat seketika (jarang; terasa kasar). Jangan untuk punch-in.
// Contoh punch-in: bingkai={[{at: 0, x: 0, skala: 1}, {at: 3.2, x: -120, skala: 1.35, abu: true, lama: 0.4}, {at: 5.0, x: 0, skala: 1, lama: 0.7}]}
import React from 'react';
import {AbsoluteFill, Easing, OffthreadVideo, staticFile} from 'remotion';
import {useT} from '../sceneTime';
import {FPS, WIDTH, HEIGHT} from '../timing';
import {lerp, ramp} from '../anim';

export type BingkaiHost = {at: number; x?: number; y?: number; skala?: number; abu?: boolean; potong?: boolean; lama?: number};

export type HostProps = {
  bingkai?: BingkaiHost[];
  /** Detik ABSOLUT lompatan gambar di dalam klip yang sama (lompatan.json); ditutup gelap singkat. */
  tutup?: number[];
  /** Dorongan kamera pelan sepanjang scene (0,02 = 2%). */
  hanyut?: number;
  file?: string;
};

const easeHalus = Easing.inOut(Easing.cubic);
const easeMasuk = Easing.bezier(0.22, 1, 0.36, 1);

const keadaan = (t: number, b: BingkaiHost[]) => {
  const awal = {x: 0, y: 0, skala: 1, abu: 0};
  if (b.length === 0) return awal;
  let cur = {x: b[0].x ?? 0, y: b[0].y ?? 0, skala: b[0].skala ?? 1, abu: b[0].abu ? 1 : 0};
  for (let i = 1; i < b.length; i++) {
    const k = b[i];
    if (t < k.at) break;
    const tujuan = {x: k.x ?? cur.x, y: k.y ?? cur.y, skala: k.skala ?? cur.skala, abu: k.abu ? 1 : 0};
    const lama = Math.max(0.05, k.lama ?? 0.6);
    const mentah = Math.min(1, (t - k.at) / lama);
    const p = k.potong ? 1 : tujuan.skala > cur.skala ? easeMasuk(mentah) : easeHalus(mentah);
    cur = {x: lerp(cur.x, tujuan.x, p), y: lerp(cur.y, tujuan.y, p), skala: lerp(cur.skala, tujuan.skala, p), abu: k.potong ? tujuan.abu : lerp(cur.abu, tujuan.abu, p)};
  }
  return cur;
};

export const Host: React.FC<HostProps> = ({bingkai = [], tutup = [], hanyut = 0.02, file = 'host.mp4'}) => {
  const {f, t, u, slot} = useT();
  const abs = (slot.position + f) / FPS;
  const k = keadaan(t, bingkai);
  // skala minimum agar geseran tidak memperlihatkan tepi kosong
  const minimum = Math.max(1 + (2 * Math.abs(k.x)) / WIDTH, 1 + Math.abs(k.y) / (0.45 * HEIGHT));
  const s = Math.max(k.skala, minimum) * (1 + hanyut * u);
  let gelap = 0;
  for (const j of tutup) gelap = Math.max(gelap, ramp(abs, j - 0.35, j - 0.05) * (1 - ramp(abs, j + 0.25, j + 0.55)));
  return (
    <AbsoluteFill style={{backgroundColor: '#000', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translate(${k.x}px, ${k.y}px) scale(${s})`, transformOrigin: '50% 45%'}}>
        <OffthreadVideo
          src={staticFile(file)}
          trimBefore={slot.position}
          muted
          style={{width: '100%', height: '100%', objectFit: 'cover', filter: k.abu > 0.01 ? `grayscale(${k.abu})` : undefined}}
        />
      </AbsoluteFill>
      {gelap > 0 && <AbsoluteFill style={{backgroundColor: '#000', opacity: gelap}} />}
    </AbsoluteFill>
  );
};
