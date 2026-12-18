// Ruangan (v2.4.0): latar berupa RUANG SUNGGUHAN untuk gaya DH (Dunia Hidup), bukan bidang warna polos.
// Setiap Area di <Dunia> diberi satu <Ruangan> (dinding + lantai + plint + pola dinding) lalu diisi benda
// yang sesuai kegiatan ruang itu (Jendela, Meja, Kipas, PapanTempel, atau benda buatan sendiri).
// Benda latar bergerak pelan dari detik scene (useT) supaya ruang terasa hidup, dan ikut REDA lewat prop `tenang`
// (rentang detik saat teks sedang dibaca: geraknya melambat).
// Teks yang dibaca penonton TIDAK ditulis di sini: semua lewat <Teks>/<KotakSejajar> di scene supaya bisa diedit di Studio.
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {KotakEdit, angka, opsi, warnaBidang} from './KotakEdit';
import {useT} from '../sceneTime';
import {ramp} from '../anim';

/** Rentang detik scene saat teks sedang dibaca: latar dan benda latar mereda (gerak melambat). */
export type Tenang = {dari: number; sampai: number};

const RAMP_TENANG = 0.5;

/**
 * Waktu "efektif" untuk gerak latar: berjalan biasa, tetapi melambat ke `faktor` (bawaan 0,3) selama rentang `tenang`.
 * Hasilnya kontinu (tidak melompat) karena dihitung sebagai integral kecepatan.
 */
export const waktuTenang = (t: number, tenang: Tenang[] = [], faktor = 0.3): number => {
  let hilang = 0;
  for (const w of tenang) {
    const r = Math.min(RAMP_TENANG, (w.sampai - w.dari) / 2);
    if (r <= 0) continue;
    // integral bobot trapesium (naik a..a+r, penuh, turun b-r..b) dari -inf sampai t
    const a = w.dari;
    const b = w.sampai;
    const naik = (x: number) => (x <= a ? 0 : x >= a + r ? r / 2 + (x - a - r) : ((x - a) * (x - a)) / (2 * r));
    const isi = (x: number) => {
      if (x <= b - r) return naik(x);
      const sampaiTurun = naik(b - r);
      const d = Math.min(x, b) - (b - r);
      return sampaiTurun + d - (d * d) / (2 * r);
    };
    hilang += isi(t);
  }
  return t - (1 - faktor) * hilang;
};

/** 0..1, seberapa dalam latar sedang mereda pada detik t (untuk meredupkan partikel/benda latar). */
export const kadarTenang = (t: number, tenang: Tenang[] = []): number => {
  let k = 0;
  for (const w of tenang) {
    const r = Math.min(RAMP_TENANG, (w.sampai - w.dari) / 2);
    k = Math.max(k, ramp(t, w.dari, w.dari + r) * (1 - ramp(t, w.sampai - r, w.sampai)));
  }
  return k;
};

const tampil = (t: number, masuk: number, keluar?: number | null, lama = 0.6) =>
  ramp(t, masuk, masuk + lama) * (keluar != null ? 1 - ramp(t, keluar, keluar + lama) : 1);

/**
 * Dinding + lantai + plint satu ruang. Dibuat lebih lebar dan lebih tinggi dari area (tepi tidak terlihat saat kamera
 * meluncur atau zoom). `pola` memberi tekstur dinding: 'panel' (kantor), 'bata' (gudang/toko), 'garis' (studio), 'polos'.
 */
const RuanganArt: React.FC<{
  warnaDinding: string;
  warnaLantai: string;
  /** Lebar celah horizontal dari tepi kanan area sebelumnya. Pakai saat kamera bergerak ke kanan pada lantai yang sama. */
  sambungKiri?: number;
  /** Garis lantai (y layar). Bawaan 860 supaya lantai berada di atas zona subtitle. */
  lantaiY?: number;
  pola?: 'panel' | 'bata' | 'garis' | 'polos';
  masuk?: number;
  keluar?: number | null;
}> = ({warnaDinding, warnaLantai, sambungKiri, lantaiY = 860, pola = 'panel', masuk = -1, keluar}) => {
  const {t} = useT();
  const k = tampil(t, masuk, keluar);
  if (k <= 0) return null;
  const L = 3200;
  const kiri = -640;
  const atas = -400;
  const tinggiDinding = lantaiY - atas;
  // 640 px overscan. Sisakan 16 px untuk pembulatan subpiksel.
  const gap = sambungKiri == null ? null : Math.max(0, Math.min(624, sambungKiri));
  const maskImage = gap == null ? undefined :
    'linear-gradient(to right,transparent '+(640-gap)+'px,black 640px)';
  return (
    <div style={{position: 'absolute', left: kiri, top: atas, width: L, height: 2000, maskImage, WebkitMaskImage: maskImage, opacity: k, pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: L, height: tinggiDinding, background: warnaDinding}} />
      <svg width={L} height={tinggiDinding} style={{position: 'absolute', left: 0, top: 0}}>
        {pola === 'panel' &&
          Array.from({length: Math.ceil(L / 320)}, (_, i) => (
            <rect key={i} x={i * 320 + 24} y={tinggiDinding - 360} width={272} height={300} rx={10} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={4} />
          ))}
        {pola === 'bata' &&
          Array.from({length: Math.ceil(tinggiDinding / 60)}, (_, r) =>
            Array.from({length: Math.ceil(L / 140) + 1}, (_, c) => (
              <rect key={`${r}-${c}`} x={c * 140 - (r % 2) * 70} y={r * 60} width={136} height={56} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={3} />
            )),
          )}
        {pola === 'garis' &&
          Array.from({length: Math.ceil(L / 90)}, (_, i) => <rect key={i} x={i * 90} y={0} width={40} height={tinggiDinding} fill="rgba(255,255,255,0.035)" />)}
      </svg>
      {/* lantai + plint */}
      <div style={{position: 'absolute', left: 0, top: tinggiDinding, width: L, height: 2000 - tinggiDinding, background: warnaLantai}} />
      <div style={{position: 'absolute', left: 0, top: tinggiDinding - 14, width: L, height: 14, background: 'rgba(255,255,255,0.16)'}} />
      <div style={{position: 'absolute', left: 0, top: tinggiDinding, width: L, height: 60, background: 'linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0))'}} />
    </div>
  );
};

/** Jendela bertirai yang bergoyang pelan (angin). */
const JendelaArt: React.FC<{x: number; y: number; tenang?: Tenang[]}> = ({x, y, tenang}) => {
  const {t} = useT();
  const tt = waktuTenang(t, tenang);
  const g = Math.sin(tt * 0.9) * 10;
  return (
    <svg width={260} height={300} viewBox="0 0 260 300" style={{position: 'absolute', left: x, top: y, pointerEvents: 'none'}}>
      <rect x={10} y={10} width={240} height={280} rx={12} fill="#BFE9F0" stroke="#E6F4F6" strokeWidth={10} />
      <rect x={40} y={170} width={60} height={110} fill="#8FC9D2" />
      <rect x={150} y={130} width={70} height={150} fill="#7DBAC4" />
      <path d={`M 10 10 L 110 10 Q ${80 + g} 150 ${60 + g * 1.4} 290 L 10 290 Z`} fill="#F2D6A8" opacity={0.95} />
      <path d={`M 250 10 L 170 10 Q ${190 + g * 0.6} 150 ${205 + g} 290 L 250 290 Z`} fill="#EBC98F" opacity={0.95} />
    </svg>
  );
};

/** Meja kerja sederhana. (x, y) = pojok kiri permukaan meja. Benda di atas meja berdiri tepat di y ini. */
const MejaArt: React.FC<{x: number; y: number; lebar: number; warna?: string; kaki?: string}> = ({x, y, lebar, warna = '#C9A27A', kaki = '#8C6440'}) => (
  <div style={{position: 'absolute', left: x, top: y, width: lebar, height: 200, pointerEvents: 'none'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: lebar, height: 26, borderRadius: 10, background: warna}} />
    <div style={{position: 'absolute', left: 30, top: 26, width: 22, height: 170, background: kaki}} />
    <div style={{position: 'absolute', right: 30, top: 26, width: 22, height: 170, background: kaki}} />
  </div>
);

/** Kipas angin berdiri yang berputar pelan (melambat saat `tenang`). */
const KipasArt: React.FC<{x: number; y: number; tenang?: Tenang[]}> = ({x, y, tenang}) => {
  const {t} = useT();
  const putar = waktuTenang(t, tenang) * 140;
  return (
    <svg width={160} height={230} viewBox="0 0 160 230" style={{position: 'absolute', left: x, top: y, opacity: 0.85, pointerEvents: 'none'}}>
      <rect x={74} y={92} width={12} height={110} fill="#9AA6C2" />
      <ellipse cx={80} cy={210} rx={46} ry={12} fill="#9AA6C2" />
      <circle cx={80} cy={80} r={68} fill="none" stroke="#C7D0E4" strokeWidth={5} />
      <g transform={`rotate(${putar} 80 80)`}>
        {[0, 120, 240].map((a) => (
          <ellipse key={a} cx={80} cy={46} rx={16} ry={32} fill="#DDE4F3" transform={`rotate(${a} 80 80)`} />
        ))}
      </g>
      <circle cx={80} cy={80} r={10} fill="#9AA6C2" />
    </svg>
  );
};

/** Papan tempel dengan kertas yang bergoyang sedikit. */
const PapanTempelArt: React.FC<{x: number; y: number; tenang?: Tenang[]}> = ({x, y, tenang}) => {
  const {t} = useT();
  const tt = waktuTenang(t, tenang);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 300, height: 190, borderRadius: 14, background: '#B98B5E', boxShadow: 'inset 0 0 0 10px #8C6440', pointerEvents: 'none'}}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: 26 + i * 88,
            top: 28 + (i % 2) * 16,
            width: 70,
            height: 92,
            background: i === 1 ? '#E9EEF8' : '#F7F4EC',
            transformOrigin: '50% 0%',
            transform: `rotate(${Math.sin(tt * 1.1 + i * 1.7) * 2.5 + (i - 1) * 4}deg)`,
            boxShadow: '0 6px 10px rgba(0,0,0,0.2)',
          }}
        />
      ))}
    </div>
  );
};

/** Jam dinding: jarum detik berjalan (melambat saat `tenang`). */
const JamDindingArt: React.FC<{x: number; y: number; ukuran?: number; tenang?: Tenang[]}> = ({x, y, ukuran = 120, tenang}) => {
  const {t} = useT();
  const tt = waktuTenang(t, tenang);
  const r = ukuran / 2;
  return (
    <svg width={ukuran} height={ukuran} style={{position: 'absolute', left: x, top: y, pointerEvents: 'none'}}>
      <circle cx={r} cy={r} r={r - 4} fill="#F7F4EC" stroke="#4A5268" strokeWidth={6} />
      <line x1={r} y1={r} x2={r} y2={r * 0.45} stroke="#1F2A4D" strokeWidth={6} strokeLinecap="round" transform={`rotate(${tt * 0.5} ${r} ${r})`} />
      <line x1={r} y1={r} x2={r} y2={r * 0.25} stroke="#E5484D" strokeWidth={3} strokeLinecap="round" transform={`rotate(${tt * 36} ${r} ${r})`} />
      <circle cx={r} cy={r} r={5} fill="#1F2A4D" />
    </svg>
  );
};

/** Menggeser isi dari (dariX, dariY) ke posisinya selama [mulai, selesai]. Dipakai untuk "karakter berjalan masuk". */
export const Geser: React.FC<{dariX?: number; dariY?: number; mulai: number; selesai: number; children: React.ReactNode}> = ({
  dariX = 0,
  dariY = 0,
  mulai,
  selesai,
  children,
}) => {
  const {t} = useT();
  const k = ramp(t, mulai, selesai);
  return <div style={{position: 'absolute', inset: 0, transform: `translate(${(1 - k) * dariX}px, ${(1 - k) * dariY}px)`}}>{children}</div>;
};

/** Lapisan redup (lebih lebar dari area supaya tepinya tidak terlihat saat zoom). Untuk suasana "hening/masalah". */
export const Redup: React.FC<{dari: number; sampai?: number; kuat?: number}> = ({dari, sampai, kuat = 0.4}) => {
  const {t} = useT();
  const k = ramp(t, dari, dari + 0.8) * (sampai != null ? 1 - ramp(t, sampai, sampai + 0.6) : 1);
  if (k <= 0) return null;
  return <div style={{position: 'absolute', inset: -2000, background: '#000', opacity: kuat * k, pointerEvents: 'none'}} />;
};

const RuanganLayer = forwardRef<HTMLDivElement, React.ComponentProps<typeof RuanganArt> & {style?: React.CSSProperties}>(
  ({style, ...p}, ref) => (
    <KotakEdit ref={ref} style={style} kotak={{left: 2, top: 2, width: 1916, height: 1076}}>
      <RuanganArt {...p} />
    </KotakEdit>
  ),
);
RuanganLayer.displayName = 'Ruangan';
export const Ruangan = Interactive.create({
  Component: RuanganLayer, componentName: 'Ruangan',
  schema: {warnaDinding: warnaBidang('#243665','Dinding'), warnaLantai: warnaBidang('#15213d','Lantai'),
    lantaiY: angka(860,'Garis lantai',1,100,1080), pola: opsi('panel','Pola',['panel','bata','garis','polos'])},
});

const JendelaLayer = forwardRef<HTMLDivElement, React.ComponentProps<typeof JendelaArt> & {style?: React.CSSProperties}>(
  ({style, ...p}, ref) => (
    <KotakEdit ref={ref} style={style} kotak={{left: p.x, top: p.y, width: 260, height: 300}}>
      <JendelaArt {...p} />
    </KotakEdit>
  ),
);
JendelaLayer.displayName = 'Jendela';
export const Jendela = Interactive.create({
  Component: JendelaLayer, componentName: 'Jendela',
  schema: {x: angka(0,'Posisi X'), y: angka(0,'Posisi Y'), },
});

const KipasLayer = forwardRef<HTMLDivElement, React.ComponentProps<typeof KipasArt> & {style?: React.CSSProperties}>(
  ({style, ...p}, ref) => (
    <KotakEdit ref={ref} style={style} kotak={{left: p.x, top: p.y, width: 160, height: 230}}>
      <KipasArt {...p} />
    </KotakEdit>
  ),
);
KipasLayer.displayName = 'Kipas';
export const Kipas = Interactive.create({
  Component: KipasLayer, componentName: 'Kipas',
  schema: {x: angka(0,'Posisi X'), y: angka(0,'Posisi Y'), },
});

const PapanTempelLayer = forwardRef<HTMLDivElement, React.ComponentProps<typeof PapanTempelArt> & {style?: React.CSSProperties}>(
  ({style, ...p}, ref) => (
    <KotakEdit ref={ref} style={style} kotak={{left: p.x, top: p.y, width: 300, height: 190}}>
      <PapanTempelArt {...p} />
    </KotakEdit>
  ),
);
PapanTempelLayer.displayName = 'PapanTempel';
export const PapanTempel = Interactive.create({
  Component: PapanTempelLayer, componentName: 'PapanTempel',
  schema: {x: angka(0,'Posisi X'), y: angka(0,'Posisi Y'), },
});

const JamDindingLayer = forwardRef<HTMLDivElement, React.ComponentProps<typeof JamDindingArt> & {style?: React.CSSProperties}>(
  ({style, ...p}, ref) => (
    <KotakEdit ref={ref} style={style} kotak={{left: p.x, top: p.y, width: p.ukuran??120, height: p.ukuran??120}}>
      <JamDindingArt {...p} />
    </KotakEdit>
  ),
);
JamDindingLayer.displayName = 'JamDinding';
export const JamDinding = Interactive.create({
  Component: JamDindingLayer, componentName: 'JamDinding',
  schema: {x: angka(0,'Posisi X'), y: angka(0,'Posisi Y'), ukuran: angka(120,'Diameter',1,25,480)},
});

const MejaLayer = forwardRef<HTMLDivElement, React.ComponentProps<typeof MejaArt> & {style?: React.CSSProperties}>(
  ({style, ...p}, ref) => (
    <KotakEdit ref={ref} style={style} kotak={{left: p.x, top: p.y, width: p.lebar, height: 200}}>
      <MejaArt {...p} />
    </KotakEdit>
  ),
);
MejaLayer.displayName = 'Meja';
export const Meja = Interactive.create({
  Component: MejaLayer, componentName: 'Meja',
  schema: {x: angka(0,'Posisi X'), y: angka(0,'Posisi Y'), lebar: angka(500,'Lebar',1,50,1700)},
});
