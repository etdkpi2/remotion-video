// Murni dan bebas urutan render. Seed plus maksud tiap batas babak menentukan pilihan.
const kelompok = {
  fokus: ['zoomIn','iris','lembut'],
  konteks: ['zoomOut','angkat','larut'],
  lokasi: ['angkat','samping','zoomOut'],
  tenang: ['larut','lembut','zoomOut'],
  grafis: ['iris','belah','angkat','samping'],
} as const;
export type Maksud = keyof typeof kelompok;
export type Efek = typeof kelompok[Maksud][number];

export const rencanakan = (seed: string, maksud: Maksud[]): Efek[] => {
  const hasil: Efek[] = [];
  maksud.forEach((tujuan,i) => {
    let h = 2166136261;
    for (const c of seed + '/' + i + '/' + tujuan) {
      h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    }
    const pool = kelompok[tujuan].filter(k => k !== hasil[i-1]);
    hasil.push(pool[(h >>> 0) % pool.length]);
  });
  return hasil;
};
