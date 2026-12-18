// JalurDunia (v2.3.0): garis penuntun yang menggambar dirinya sendiri antar area di Dunia.
// Kamera Dunia meluncur bersamaan, jadi mata penonton "mengikuti" garis ke babak berikutnya.
// Koordinat titik = koordinat dunia. Segmen i digambar dari titik[i] ke titik[i+1] mulai `at` titik[i+1] selama `lama`.
import React from 'react';
import {useT} from '../sceneTime';
import {ramp} from '../anim';

export type TitikJalur = {x: number; y: number; at: number; lama?: number};

export const JalurDunia: React.FC<{
  titik: TitikJalur[];
  lebar: number;
  tinggi: number;
  warna?: string;
  tebal?: number;
  /** Detik setelah segmen sampai, garis memudar (supaya tidak mengganggu isi babak). null = tetap. Bawaan 1,0. */
  hilangSetelah?: number | null;
}> = ({titik, lebar, tinggi, warna = '#FFC900', tebal = 8, hilangSetelah = 1.0}) => {
  const {t} = useT();
  const seg = titik.slice(1).map((b, i) => {
    const a = titik[i];
    const k = ramp(t, b.at, b.at + (b.lama ?? 1));
    // lengkung halus melengkung ke bawah, menjauhi zona judul
    const cx = (a.x + b.x) / 2;
    const cy = Math.max(a.y, b.y) + 260;
    const akhir = b.at + (b.lama ?? 1);
    const op = hilangSetelah == null ? 1 : 1 - ramp(t, akhir + hilangSetelah, akhir + hilangSetelah + 0.5);
    const d = `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`;
    const ujungX = (1 - k) ** 2 * a.x + 2 * (1 - k) * k * cx + k ** 2 * b.x;
    const ujungY = (1 - k) ** 2 * a.y + 2 * (1 - k) * k * cy + k ** 2 * b.y;
    return {d, k, ujungX, ujungY, op};
  });
  return (
    <svg width={lebar} height={tinggi} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', overflow: 'visible'}}>
      {seg.map((s, i) =>
        s.k <= 0 || s.op <= 0 ? null : (
          <g key={i} opacity={s.op}>
            <path d={s.d} pathLength={1} fill="none" stroke={warna} strokeWidth={tebal} strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - s.k} />
            {s.k < 1 && <circle cx={s.ujungX} cy={s.ujungY} r={tebal * 1.8} fill={warna} />}
          </g>
        ),
      )}
    </svg>
  );
};
