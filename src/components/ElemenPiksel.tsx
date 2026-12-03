// Elemen piksel buatan kode untuk video ini. Semuanya bisa dipilih dan digeser sendiri di Studio.
// Papan (kotak dialog gim), RodaKonflik (lingkaran lima bagian), Pohon, Akar, Dinding, BilahNyawa, PanahPiksel.
import React, {forwardRef, useMemo} from 'react';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {clamp01, keys, pop, ramp} from '../anim';
import {C} from '../theme';
import {KotakEdit, angka} from './KotakEdit';
import {PETA} from './petaIkon';
import {PetaPiksel, SelPiksel, tangga} from './piksel';

const muncul = (t: number, masuk: number, keluar?: number | null) => {
  const k = t < masuk ? 0 : Math.min(1, pop(t, masuk, 13));
  const o = keluar != null ? 1 - ramp(t, keluar, keluar + 0.35) : 1;
  return {k, o};
};

// ---------------------------------------------------------------- Papan dialog
export type PapanProps = {x: number; y: number; lebar: number; tinggi: number; masuk?: number; keluar?: number | null; warna?: string; tepi?: string};

const PapanGambar: React.FC<PapanProps> = ({x, y, lebar, tinggi, masuk = 0, keluar, warna = C.ink, tepi = C.cream}) => {
  const {t} = useT();
  const {o} = muncul(t, masuk, keluar);
  if (t < masuk || o <= 0) return null;
  // membuka bertangga dari tengah, seperti kotak dialog gim
  const buka = Math.ceil(clamp01((t - masuk) / 0.3) * 6) / 6;
  const w = tangga(lebar * buka, 12);
  const S = 6;
  return (
    <svg
      width={lebar}
      height={tinggi}
      shapeRendering="crispEdges"
      style={{position: 'absolute', left: x, top: y, opacity: o, overflow: 'visible'}}
    >
      <g transform={`translate(${(lebar - w) / 2},0)`}>
        <rect x={S * 2} y={S * 2} width={w} height={tinggi} fill="#000" opacity={0.3} />
        <rect x={S} y={0} width={Math.max(0, w - 2 * S)} height={tinggi} fill={tepi} />
        <rect x={0} y={S} width={w} height={tinggi - 2 * S} fill={tepi} />
        <rect x={S * 2} y={S} width={Math.max(0, w - 4 * S)} height={tinggi - 2 * S} fill={warna} />
        <rect x={S} y={S * 2} width={Math.max(0, w - 2 * S)} height={tinggi - 4 * S} fill={warna} />
      </g>
    </svg>
  );
};

const PapanInner = forwardRef<HTMLDivElement, PapanProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => (
  <KotakEdit ref={ref} kotak={{left: p.x, top: p.y, width: p.lebar, height: p.tinggi}} style={style}>
    <PapanGambar {...p} />
  </KotakEdit>
));
PapanInner.displayName = 'Papan';

export const Papan = Interactive.create({
  Component: PapanInner,
  componentName: 'Papan',
  schema: {
    x: angka(100, 'Kiri (x)'),
    y: angka(100, 'Atas (y)'),
    lebar: angka(800, 'Lebar (px)', 6, 60, 1900),
    tinggi: angka(160, 'Tinggi (px)', 6, 30, 1000),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});

// ---------------------------------------------------------------- Roda konflik (Circle of Conflict)
/** Urutan bagian: 0 Data, 1 Relasi, 2 Nilai, 3 Kepentingan, 4 Struktural (searah jarum jam dari atas). */
export type KeadaanRoda = {at: number; bagian: number[]; warna?: string};
export type RodaProps = {
  cx: number;
  cy: number;
  /** Jari-jari luar (px). */
  r: number;
  /** Detik mulai terbentuk (menyapu searah jarum jam 1,2 detik). */
  masuk?: number;
  keluar?: number | null;
  /** Bagian yang menyala pada detik tertentu (yang terakhir berlaku). */
  aktif?: KeadaanRoda[];
  /** Cincin gigi luar yang berputar perlahan. */
  cincin?: boolean;
  /** Lama menyapu saat terbentuk (detik). */
  sapu?: number;
};

const SEL = 12;
const BASE = ['#FFF6E0', '#F0DDBE'];

type RunSel = {s: number; y: number; x: number; n: number; jenis: 'isi' | 'garis'};

const bentukRoda = (r: number): {runs: RunSel[]; n: number} => {
  const n = Math.ceil((2 * r) / SEL) + 2;
  const c = n / 2;
  const ri = r * 0.4;
  const runs: RunSel[] = [];
  for (let y = 0; y < n; y++) {
    let cur: RunSel | null = null;
    for (let x = 0; x < n; x++) {
      const dx = (x + 0.5 - c) * SEL;
      const dy = (y + 0.5 - c) * SEL;
      const d = Math.hypot(dx, dy);
      let item: {s: number; jenis: 'isi' | 'garis'} | null = null;
      if (d <= r && d >= ri - SEL) {
        let a = (Math.atan2(dx, -dy) * 180) / Math.PI;
        if (a < 0) a += 360;
        const s = Math.min(4, Math.floor(a / 72));
        const batas = Math.min(a % 72, 72 - (a % 72));
        const tepi = d > r - SEL || d < ri;
        const sekat = (batas * Math.PI * d) / 180 < SEL * 0.75;
        item = {s, jenis: tepi || sekat ? 'garis' : 'isi'};
      }
      if (cur && item && cur.s === item.s && cur.jenis === item.jenis) {
        cur.n++;
      } else {
        if (cur) runs.push(cur);
        cur = item ? {s: item.s, y, x, n: 1, jenis: item.jenis} : null;
      }
    }
    if (cur) runs.push(cur);
  }
  return {runs, n};
};

const RodaGambar: React.FC<RodaProps> = ({cx, cy, r, masuk = 0, keluar, aktif = [], cincin = true, sapu = 1.2}) => {
  const {t} = useT();
  const {runs, n} = useMemo(() => bentukRoda(r), [r]);
  const o = keluar != null ? 1 - ramp(t, keluar, keluar + 0.4) : 1;
  if (t < masuk || o <= 0) return null;
  const sudutSapu = Math.ceil(clamp01((t - masuk) / sapu) * 20) * 18;
  let nyala: KeadaanRoda | null = null;
  for (const a of aktif) if (t >= a.at) nyala = a;
  const kNyala = nyala ? Math.min(1, pop(t, nyala.at, 12)) : 0;
  const c = n / 2;
  const sisi = n * SEL;

  return (
    <div style={{position: 'absolute', left: cx - sisi / 2, top: cy - sisi / 2, width: sisi, height: sisi, opacity: o}}>
      {cincin && (
        <svg width={sisi + 120} height={sisi + 120} style={{position: 'absolute', left: -60, top: -60}} shapeRendering="crispEdges">
          <g transform={`rotate(${tangga(t * 5, 3)} ${(sisi + 120) / 2} ${(sisi + 120) / 2})`} opacity={clamp01((t - masuk - sapu * 0.6) / 0.4)}>
            {new Array(24).fill(0).map((_, i) => (
              <rect
                key={i}
                x={(sisi + 120) / 2 - 9}
                y={6}
                width={18}
                height={24}
                fill={i % 2 ? C.accent : C.cream}
                transform={`rotate(${i * 15} ${(sisi + 120) / 2} ${(sisi + 120) / 2})`}
              />
            ))}
          </g>
        </svg>
      )}
      {[0, 1, 2, 3, 4].map((s) => {
        const tengah = ((s * 72 + 36) * Math.PI) / 180;
        const lit = nyala && nyala.bagian.includes(s);
        const geser = lit ? tangga(14 * kNyala, 6) : 0;
        const tampil = sudutSapu >= s * 72 + 18;
        if (!tampil) return null;
        return (
          <svg
            key={s}
            width={sisi}
            height={sisi}
            viewBox={`0 0 ${n} ${n}`}
            shapeRendering="crispEdges"
            style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', transform: `translate(${Math.sin(tengah) * geser}px, ${-Math.cos(tengah) * geser}px)`}}
          >
            {runs
              .filter((u) => u.s === s)
              .map((u, i) => (
                <rect
                  key={i}
                  x={u.x}
                  y={u.y}
                  width={u.n}
                  height={1.02}
                  fill={u.jenis === 'garis' ? C.ink : lit ? nyala!.warna ?? C.accent : BASE[s % 2]}
                />
              ))}
          </svg>
        );
      })}
      <svg width={sisi} height={sisi} viewBox={`0 0 ${n} ${n}`} style={{position: 'absolute', left: 0, top: 0}} shapeRendering="crispEdges">
        <circle cx={c} cy={c} r={(r * 0.4 - SEL) / SEL} fill={C.ink} />
      </svg>
    </div>
  );
};

const RodaInner = forwardRef<HTMLDivElement, RodaProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => (
  <KotakEdit ref={ref} kotak={{left: p.cx - p.r, top: p.cy - p.r, width: p.r * 2, height: p.r * 2}} style={style}>
    <RodaGambar {...p} />
  </KotakEdit>
));
RodaInner.displayName = 'RodaKonflik';

export const RodaKonflik = Interactive.create({
  Component: RodaInner,
  componentName: 'RodaKonflik',
  schema: {
    cx: angka(960, 'Tengah (x)'),
    cy: angka(540, 'Tengah (y)'),
    r: angka(330, 'Jari-jari (px)', 6, 60, 520),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});

// ---------------------------------------------------------------- Pohon
export type PohonProps = {x: number; y: number; masuk?: number; keluar?: number | null; sel?: number};

const bentukPohon = (): {sel: [number, number, string][]; w: number; h: number} => {
  const w = 44;
  const h = 40;
  const g: (string | null)[][] = Array.from({length: h}, () => new Array(w).fill(null));
  const daun = [
    [22, 10, 10],
    [13, 15, 8],
    [31, 15, 8],
    [17, 7, 7],
    [27, 7, 7],
    [22, 17, 8],
  ];
  for (let y = 0; y < 26; y++)
    for (let x = 0; x < w; x++)
      for (const [cx, cy, r] of daun) {
        const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy);
        if (d <= r) g[y][x] = (x + 0.5 - cx) + (y + 0.5 - cy) > r * 0.45 ? 'G' : (x + 0.5 - cx) + (y + 0.5 - cy) < -r * 0.7 ? 'L' : 'g';
      }
  for (let y = 20; y < h; y++) for (let x = 19; x < 25; x++) g[y][x] = x > 22 ? 'B' : 'b';
  g[h - 1][17] = 'b';
  g[h - 1][18] = 'b';
  g[h - 1][25] = 'B';
  g[h - 1][26] = 'B';
  g[h - 2][18] = 'b';
  g[h - 2][25] = 'B';
  const out: [number, number, string][] = [];
  const warna: Record<string, string> = {g: C.rumput, G: C.rumputGelap, L: '#7BD67E', b: C.tanah, B: C.tanahGelap};
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      if (g[y][x]) out.push([x + 1, y + 1, warna[g[y][x]!]]);
      else if ([[0, 1], [1, 0], [0, -1], [-1, 0]].some(([dx, dy]) => g[y + dy]?.[x + dx])) out.push([x + 1, y + 1, C.ink]);
    }
  return {sel: out, w: w + 2, h: h + 1};
};

const PohonGambar: React.FC<PohonProps> = ({x, y, masuk = 0, keluar, sel = 12}) => {
  const {t} = useT();
  const bentuk = useMemo(() => bentukPohon(), []);
  const {k, o} = muncul(t, masuk, keluar);
  if (k <= 0 || o <= 0) return null;
  const skala = Math.round((0.4 + 0.6 * k) * 10) / 10;
  const goyang = tangga(Math.sin((2 * Math.PI * t) / 5) * 4, 2);
  return (
    <div
      style={{
        position: 'absolute',
        left: x - (bentuk.w * sel) / 2,
        top: y - bentuk.h * sel,
        opacity: o,
        transformOrigin: '50% 100%',
        transform: `scale(${skala}) skewX(${goyang * 0.3}deg)`,
      }}
    >
      <SelPiksel sel={bentuk.sel} ukuran={sel} lebar={bentuk.w} tinggi={bentuk.h} />
    </div>
  );
};

const PohonInner = forwardRef<HTMLDivElement, PohonProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => {
  const s = p.sel ?? 12;
  return (
    <KotakEdit ref={ref} kotak={{left: p.x - 23 * s, top: p.y - 41 * s, width: 46 * s, height: 41 * s}} style={style}>
      <PohonGambar {...p} />
    </KotakEdit>
  );
});
PohonInner.displayName = 'Pohon';

export const Pohon = Interactive.create({
  Component: PohonInner,
  componentName: 'Pohon',
  schema: {
    x: angka(960, 'Tengah batang (x)'),
    y: angka(560, 'Pangkal batang (y)'),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});

// ---------------------------------------------------------------- Akar
export type BentukAkar = 'cabang' | 'lurus' | 'zigzag' | 'ikal' | 'menjalar';
export type AkarProps = {
  /** Pangkal akar (px). */
  x: number;
  y: number;
  bentuk: BentukAkar;
  /** 1 = ke kanan, -1 = ke kiri. */
  arah?: 1 | -1;
  masuk?: number;
  /** Lama tumbuh (detik). */
  tumbuh?: number;
  keluar?: number | null;
  /** Menyala kuning selama [dari, sampai] detik. */
  sorot?: [number, number];
  warna?: string;
};

const LANGKAH: Record<BentukAkar, [number, number, number][]> = {
  lurus: [[0, 1, 6], [1, 1, 2], [0, 1, 8], [-1, 1, 1], [0, 1, 6]],
  cabang: [[0, 1, 5], [1, 1, 6], [0, 1, 4], [1, 1, 3], [1, 0, 3], [0, 1, 3]],
  zigzag: [[1, 1, 4], [-1, 1, 4], [1, 1, 4], [-1, 1, 4], [1, 1, 4]],
  ikal: [[1, 0, 2], [1, 1, 5], [0, 1, 5], [-1, 1, 3], [-1, 0, 3], [-1, -1, 2], [0, -1, 1], [1, -1, 1]],
  menjalar: [[1, 1, 2], [1, 0, 6], [1, 1, 2], [1, 0, 6], [1, 1, 3], [0, 1, 4]],
};

const jalurAkar = (bentuk: BentukAkar, arah: number): [number, number][] => {
  const out: [number, number][] = [[0, 0]];
  let x = 0;
  let y = 0;
  for (const [dx, dy, n] of LANGKAH[bentuk]) {
    for (let i = 0; i < n; i++) {
      x += dx * arah;
      y += dy;
      out.push([x, y]);
    }
  }
  return out;
};

const AkarGambar: React.FC<AkarProps> = ({x, y, bentuk, arah = 1, masuk = 0, tumbuh = 1.2, keluar, sorot, warna = '#E0A36F'}) => {
  const {t} = useT();
  const jalur = useMemo(() => jalurAkar(bentuk, arah), [bentuk, arah]);
  if (t < masuk) return null;
  const o = keluar != null ? 1 - ramp(t, keluar, keluar + 0.35) : 1;
  if (o <= 0) return null;
  const n = Math.ceil(clamp01((t - masuk) / tumbuh) * jalur.length);
  const k = sorot ? ramp(t, sorot[0], sorot[0] + 0.3) - ramp(t, sorot[1], sorot[1] + 0.3) : 0;
  const isiWarna = k > 0.5 ? C.accent : warna;
  const S = 12;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: o, overflow: 'visible'}} shapeRendering="crispEdges">
      {k > 0 &&
        jalur.slice(0, n).map(([cx, cy], i) => (
          <rect key={`c${i}`} x={x + cx * S - S * 1.5} y={y + cy * S - S * 1.5} width={S * 4} height={S * 4} fill={C.accent} opacity={0.22 * k} />
        ))}
      {jalur.slice(0, n).map(([cx, cy], i) => {
        const tebal = i < jalur.length * 0.4 ? 2 : 1;
        return <rect key={`o${i}`} x={x + cx * S - 6} y={y + cy * S - 6} width={S * tebal + 12} height={S * tebal + 12} fill={C.ink} />;
      })}
      {jalur.slice(0, n).map(([cx, cy], i) => {
        const tebal = i < jalur.length * 0.4 ? 2 : 1;
        return <rect key={`a${i}`} x={x + cx * S} y={y + cy * S} width={S * tebal} height={S * tebal} fill={isiWarna} />;
      })}
    </svg>
  );
};

const AkarInner = forwardRef<HTMLDivElement, AkarProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => {
  const jalur = jalurAkar(p.bentuk, p.arah ?? 1);
  const xs = jalur.map((j) => p.x + j[0] * 12);
  const ys = jalur.map((j) => p.y + j[1] * 12);
  return (
    <KotakEdit ref={ref} kotak={{left: Math.min(...xs) - 12, top: Math.min(...ys) - 12, width: Math.max(...xs) - Math.min(...xs) + 36, height: Math.max(...ys) - Math.min(...ys) + 36}} style={style}>
      <AkarGambar {...p} />
    </KotakEdit>
  );
});
AkarInner.displayName = 'Akar';

export const Akar = Interactive.create({
  Component: AkarInner,
  componentName: 'Akar',
  schema: {
    x: angka(960, 'Pangkal (x)'),
    y: angka(600, 'Pangkal (y)'),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});

// ---------------------------------------------------------------- Dinding bata
export type DindingProps = {x: number; y: number; lebar: number; tinggi: number; masuk?: number; keluar?: number | null; warna?: string};

const DindingGambar: React.FC<DindingProps> = ({x, y, lebar, tinggi, masuk = 0, keluar, warna = '#A2485A'}) => {
  const {t} = useT();
  const {o} = muncul(t, masuk, keluar);
  if (t < masuk || o <= 0) return null;
  const naik = Math.ceil(clamp01((t - masuk) / 0.5) * 8) / 8;
  const h = tangga(tinggi * naik, 12);
  const baris = Math.ceil(tinggi / 36);
  return (
    <svg width={lebar} height={tinggi} shapeRendering="crispEdges" style={{position: 'absolute', left: x, top: y, opacity: o, overflow: 'hidden'}}>
      <g transform={`translate(0,${tinggi - h})`}>
        <rect width={lebar} height={tinggi} fill={C.ink} />
        {new Array(baris).fill(0).map((_, j) =>
          new Array(Math.ceil(lebar / 72) + 1).fill(0).map((__, i) => (
            <rect key={`${i}-${j}`} x={i * 72 - (j % 2) * 36 + 6} y={j * 36 + 6} width={60} height={24} fill={(i + j) % 3 === 0 ? '#8B3A4E' : warna} />
          )),
        )}
        <rect width={lebar} height={12} fill={C.cream} opacity={0.35} />
      </g>
    </svg>
  );
};

const DindingInner = forwardRef<HTMLDivElement, DindingProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => (
  <KotakEdit ref={ref} kotak={{left: p.x, top: p.y, width: p.lebar, height: p.tinggi}} style={style}>
    <DindingGambar {...p} />
  </KotakEdit>
));
DindingInner.displayName = 'Dinding';

export const Dinding = Interactive.create({
  Component: DindingInner,
  componentName: 'Dinding',
  schema: {
    x: angka(0, 'Kiri (x)'),
    y: angka(200, 'Atas (y)'),
    lebar: angka(240, 'Lebar (px)', 12, 24, 1900),
    tinggi: angka(600, 'Tinggi (px)', 12, 24, 1080),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});

// ---------------------------------------------------------------- Bilah nyawa (gaya gim)
export type BilahProps = {x: number; y: number; masuk?: number; keluar?: number | null; nilai: {at: number; isi: number}[]; jumlah?: number};

const BilahGambar: React.FC<BilahProps> = ({x, y, masuk = 0, keluar, nilai, jumlah = 10}) => {
  const {t} = useT();
  const {k, o} = muncul(t, masuk, keluar);
  if (k <= 0 || o <= 0) return null;
  const isi = Math.round(keys(t, nilai.map((n) => n.at), nilai.map((n) => n.isi)));
  const W = 42;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${Math.round((0.6 + 0.4 * k) * 10) / 10})`, transformOrigin: '0 50%'}}>
      <PetaPiksel peta={PETA.hati} sel={7} style={{position: 'absolute', left: 0, top: 0}} />
      <svg width={jumlah * W + 24} height={72} style={{position: 'absolute', left: 104, top: 0}} shapeRendering="crispEdges">
        <rect width={jumlah * W + 24} height={72} fill={C.cream} />
        <rect x={6} y={6} width={jumlah * W + 12} height={60} fill={C.ink} />
        {new Array(jumlah).fill(0).map((_, i) => (
          <rect key={i} x={12 + i * W + 3} y={15} width={W - 6} height={42} fill={i < isi ? (isi <= 3 ? C.red : C.rumput) : '#3A2D55'} />
        ))}
      </svg>
    </div>
  );
};

const BilahInner = forwardRef<HTMLDivElement, BilahProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => (
  <KotakEdit ref={ref} kotak={{left: p.x, top: p.y, width: 104 + (p.jumlah ?? 10) * 42 + 24, height: 72}} style={style}>
    <BilahGambar {...p} />
  </KotakEdit>
));
BilahInner.displayName = 'BilahNyawa';

export const BilahNyawa = Interactive.create({
  Component: BilahInner,
  componentName: 'BilahNyawa',
  schema: {
    x: angka(100, 'Kiri (x)'),
    y: angka(100, 'Atas (y)'),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});

// ---------------------------------------------------------------- Panah piksel yang bergerak di sepanjang jalur
export type PanahProps = {titik: {x: number; y: number}[]; mulai: number; lama?: number; keluar?: number | null; warna?: string};

const PanahGambar: React.FC<PanahProps> = ({titik, mulai, lama = 1.2, keluar, warna = C.accent}) => {
  const {t} = useT();
  if (t < mulai || titik.length < 2) return null;
  const o = keluar != null ? 1 - ramp(t, keluar, keluar + 0.35) : 1;
  if (o <= 0) return null;
  const pj: number[] = [0];
  for (let i = 1; i < titik.length; i++) pj.push(pj[i - 1] + Math.hypot(titik[i].x - titik[i - 1].x, titik[i].y - titik[i - 1].y));
  const total = pj[pj.length - 1];
  const sampai = clamp01((t - mulai) / lama) * total;
  const titikPada = (s: number) => {
    let i = 1;
    while (i < pj.length - 1 && pj[i] < s) i++;
    const k = (s - pj[i - 1]) / Math.max(1, pj[i] - pj[i - 1]);
    return {x: titik[i - 1].x + (titik[i].x - titik[i - 1].x) * k, y: titik[i - 1].y + (titik[i].y - titik[i - 1].y) * k, a: Math.atan2(titik[i].y - titik[i - 1].y, titik[i].x - titik[i - 1].x)};
  };
  const jejak: React.ReactNode[] = [];
  for (let s = 0; s < sampai - 30; s += 36) {
    const p = titikPada(s);
    jejak.push(<rect key={s} x={tangga(p.x, 6) - 9} y={tangga(p.y, 6) - 9} width={18} height={18} fill={warna} stroke={C.ink} strokeWidth={5} />);
  }
  const ujung = titikPada(sampai);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: o}} shapeRendering="crispEdges">
      {jejak}
      <g transform={`translate(${tangga(ujung.x, 6)},${tangga(ujung.y, 6)}) rotate(${(ujung.a * 180) / Math.PI})`}>
        <polygon points="-30,-36 30,0 -30,36 -18,0" fill={warna} stroke={C.ink} strokeWidth={7} strokeLinejoin="miter" />
      </g>
    </svg>
  );
};

const PanahInner = forwardRef<HTMLDivElement, PanahProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => {
  const xs = p.titik.map((q) => q.x);
  const ys = p.titik.map((q) => q.y);
  return (
    <KotakEdit ref={ref} kotak={{left: Math.min(...xs) - 40, top: Math.min(...ys) - 40, width: Math.max(...xs) - Math.min(...xs) + 80, height: Math.max(...ys) - Math.min(...ys) + 80}} style={style}>
      <PanahGambar {...p} />
    </KotakEdit>
  );
});
PanahInner.displayName = 'PanahPiksel';

export const PanahPiksel = Interactive.create({
  Component: PanahInner,
  componentName: 'PanahPiksel',
  schema: {
    mulai: angka(0, 'Detik mulai', 0.05),
    lama: angka(1.2, 'Lama bergerak (detik)', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
