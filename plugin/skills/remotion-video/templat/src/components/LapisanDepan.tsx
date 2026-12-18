// LapisanDepan (v2.4.0): benda lapisan paling depan (tanaman, tiang, lampu gantung, tepi meja) yang bergerak LEBIH CEPAT
// daripada isi ruang saat kamera <Dunia> meluncur (paralaks depan), sehingga ruang terasa dalam seperti film animasi.
// Pasang lewat prop `depan` pada <Dunia> (digambar di atas isi dunia, di bawah logo dan subtitle).
//
// Posisi tiap benda ditulis per area: saat kamera diam di area (ax, ay), benda tampil di layar pada (x, y) itu.
// Saat kamera meluncur, benda bergeser `kedalaman` kali lebih cepat dari isi ruang.
// Aturan: benda depan hanya di TEPI layar (x <= 260 atau x >= 1660) atau pita bawah (y >= 880, jenis 'mejaDepan'),
// gelap dan agak kabur, supaya tidak menutupi judul, label, wajah karakter, atau objek benang merah.
// Diperiksa oleh scripts/cek_tata_letak.py (DEPAN).
import React from 'react';
import {useKameraDunia} from './Dunia';

export type BendaDepan = {
  /** Pojok kiri atas area tempat benda ini berada (sama dengan <Area x y>). */
  ax: number;
  ay: number;
  /** Posisi di layar saat kamera diam di area itu: x = tengah benda, y = alas benda (atas benda untuk 'lampu').
   *  Bawaan y: 1080 (alas di tepi bawah layar); 'lampu' -40; 'mejaDepan' 1200 (hanya tepi meja yang tampil di pita bawah). */
  x: number;
  y?: number;
  jenis: 'tanaman' | 'tiang' | 'lampu' | 'mejaDepan' | 'rak';
  skala?: number;
};

const Bentuk: React.FC<{jenis: BendaDepan['jenis']; warna: string}> = ({jenis, warna}) => {
  if (jenis === 'tanaman')
    return (
      <svg width={260} height={420} viewBox="0 0 260 420" style={{overflow: 'visible'}}>
        <path d="M 80 300 L 180 300 L 165 420 L 95 420 Z" fill={warna} />
        {[-60, -30, 0, 25, 55].map((a, i) => (
          <ellipse key={i} cx={130} cy={170} rx={34} ry={130} fill={warna} transform={`rotate(${a} 130 300)`} />
        ))}
      </svg>
    );
  if (jenis === 'tiang')
    return (
      <svg width={180} height={1400} viewBox="0 0 180 1400">
        <rect x={20} y={0} width={140} height={1400} fill={warna} />
        <rect x={0} y={1300} width={180} height={100} fill={warna} />
      </svg>
    );
  if (jenis === 'lampu')
    return (
      <svg width={220} height={420} viewBox="0 0 220 420">
        <rect x={106} y={0} width={8} height={300} fill={warna} />
        <path d="M 30 380 Q 110 270 190 380 Z" fill={warna} />
      </svg>
    );
  if (jenis === 'rak')
    return (
      <svg width={300} height={760} viewBox="0 0 300 760">
        <rect x={0} y={0} width={300} height={760} rx={8} fill={warna} />
        {[160, 340, 520].map((y) => (
          <rect key={y} x={14} y={y} width={272} height={10} fill="rgba(255,255,255,0.06)" />
        ))}
      </svg>
    );
  // mejaDepan: tepi meja di pita bawah layar
  return (
    <svg width={1100} height={260} viewBox="0 0 1100 260">
      <rect x={0} y={0} width={1100} height={40} rx={14} fill={warna} />
      <rect x={0} y={40} width={1100} height={220} fill={warna} opacity={0.92} />
    </svg>
  );
};

const LEBAR: Record<BendaDepan['jenis'], number> = {tanaman: 260, tiang: 180, lampu: 220, mejaDepan: 1100, rak: 300};
const TINGGI: Record<BendaDepan['jenis'], number> = {tanaman: 420, tiang: 1400, lampu: 420, mejaDepan: 260, rak: 760};

export const LapisanDepan: React.FC<{
  benda: BendaDepan[];
  /** Kelipatan kecepatan terhadap isi ruang. 1,3-1,6. Bawaan 1,4. */
  kedalaman?: number;
  /** Warna siluet. Bawaan biru sangat gelap, agak transparan. */
  warna?: string;
  /** Kabur (px). Bawaan 3: benda depan di luar fokus. */
  kabur?: number;
}> = ({benda, kedalaman = 1.4, warna = 'rgba(6,10,26,0.88)', kabur = 3}) => {
  const kam = useKameraDunia();
  const zoom = Math.pow(kam.skala, 1.15);
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        transformOrigin: '960px 540px',
        transform: `scale(${zoom})`,
        filter: kabur > 0 ? `blur(${kabur}px)` : undefined,
      }}
    >
      {benda.map((b, i) => {
        const s = b.skala ?? 1;
        const w = LEBAR[b.jenis] * s;
        const h = TINGGI[b.jenis] * s;
        const sx = b.x + (b.ax - kam.x) * kedalaman;
        const syDasar = b.y ?? (b.jenis === 'lampu' ? -40 : b.jenis === 'mejaDepan' ? 1200 : 1080);
        const sy = syDasar + (b.ay - kam.y) * kedalaman;
        // di luar layar: lewati
        if (sx + w / 2 < -100 || sx - w / 2 > 2020) return null;
        const top = b.jenis === 'lampu' ? sy : sy - h;
        const left = sx - w / 2;
        return (
          <div key={i} style={{position: 'absolute', left, top, width: w, height: h}}>
            <div style={{transform: `scale(${s})`, transformOrigin: '0 0'}}>
              <Bentuk jenis={b.jenis} warna={warna} />
            </div>
          </div>
        );
      })}
    </div>
  );
};
