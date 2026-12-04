// Meja depan dengan monitor yang BERDIRI DI ATAS permukaan meja (kaki monitor menempel ke meja).
// Pakai ini bila adegan butuh layar komputer di depan; JANGAN menaruh monitor sebagai objek terpisah yang melayang
// di depan atau di tengah meja. Isi layar: 'daftar', 'grafik', 'peringatan', 'centang', atau 'kosong'.
// Contoh: <MejaMonitor name="Meja laporan" x={960} y={700} layar="peringatan" masuk={0.5} />
// x = tengah meja, y = PERMUKAAN meja (atas daun meja). Meja setinggi ±230 px di bawah y; taruh y 640-720 supaya
// kaki meja di lantai dan tidak menutupi wajah karakter. Karakter berdiri di samping meja, bukan di belakangnya.
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {pop, rampOut} from '../anim';
import {KotakEdit, angka} from './KotakEdit';
import {tampil} from './infoDasar';

export type LayarMonitor = 'daftar' | 'grafik' | 'peringatan' | 'centang' | 'kosong';

export type MejaMonitorProps = {
  x: number;
  y: number;
  lebarMeja?: number;
  /** Lebar layar monitor (px). */
  lebarLayar?: number;
  layar?: LayarMonitor;
  /** Detik isi layar berganti/menyala (default sama dengan masuk). */
  layarAt?: number;
  warnaKayu?: string;
  warnaAksen?: string;
  masuk?: number;
  keluar?: number | null;
  style?: React.CSSProperties;
};

const ukuran = (p: MejaMonitorProps) => {
  const lm = p.lebarMeja ?? 520;
  const ll = p.lebarLayar ?? 260;
  const tl = ll * 0.62;
  return {lm, ll, tl, atas: p.y - tl - 60, bawah: p.y + 230};
};

const Gambar: React.FC<MejaMonitorProps> = (p) => {
  const {x, y, layar = 'daftar', layarAt, warnaKayu = '#B07A4C', warnaAksen = '#E4572E', masuk = 0, keluar} = p;
  const {t} = useT();
  const vis = tampil(t, masuk, keluar, 0.5);
  if (vis <= 0.001) return null;
  const {lm, ll, tl} = ukuran(p);
  const ka = layarAt ?? masuk + 0.3;
  const kl = rampOut(t, ka, ka + 0.5);
  const kp = Math.min(1, Math.max(0, pop(t, ka, 13)));
  // monitor: dasar kaki tepat di permukaan meja (y)
  const kakiT = 50;
  const lx = x - ll / 2;
  const ly = y - kakiT - tl;
  const isi = () => {
    const w = ll - 28;
    const h = tl - 28;
    const ox = lx + 14;
    const oy = ly + 14;
    if (layar === 'kosong') return null;
    if (layar === 'grafik')
      return [0.45, 0.7, 0.55, 0.9].map((v, i) => (
        <rect key={i} x={ox + 16 + i * (w / 4.4)} y={oy + h - 10 - v * (h - 30) * kl} width={w / 6} height={v * (h - 30) * kl} rx={3} fill={i === 3 ? warnaAksen : '#8FA3BF'} />
      ));
    const baris = [0.8, 0.6, 0.7].map((v, i) => <rect key={i} x={ox + 14} y={oy + 16 + i * (h / 3.4)} width={(w - 28) * v * (layar === 'daftar' ? kl : 0.7)} height={10} rx={5} fill="#8FA3BF" />);
    if (layar === 'daftar') return baris;
    const cx = ox + w - 40;
    const cy = oy + h / 2;
    return (
      <>
        {baris}
        <circle cx={cx} cy={cy} r={26 * kp} fill={layar === 'peringatan' ? warnaAksen : '#2E9E5B'} />
        {layar === 'peringatan' ? (
          <path d={`M ${cx - 10} ${cy - 10} L ${cx + 10} ${cy + 10} M ${cx + 10} ${cy - 10} L ${cx - 10} ${cy + 10}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={kp} />
        ) : (
          <path d={`M ${cx - 11} ${cy} L ${cx - 3} ${cy + 9} L ${cx + 12} ${cy - 9}`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={kp} />
        )}
      </>
    );
  };
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: vis}}>
      {/* monitor */}
      <rect x={x - 12} y={y - kakiT} width={24} height={kakiT} fill="#2B2F38" />
      <rect x={x - ll * 0.22} y={y - 10} width={ll * 0.44} height={10} rx={4} fill="#2B2F38" />
      <rect x={lx} y={ly} width={ll} height={tl} rx={12} fill="#2B2F38" />
      <rect x={lx + 10} y={ly + 10} width={ll - 20} height={tl - 20} rx={6} fill="#FFF7E8" />
      {isi()}
      {/* meja: daun meja tepat di y, badan meja di bawahnya */}
      <rect x={x - lm / 2} y={y} width={lm} height={26} rx={6} fill={warnaKayu} />
      <rect x={x - lm / 2 + 30} y={y + 26} width={lm - 60} height={204} fill={warnaKayu} opacity={0.85} />
      <rect x={x - lm / 2 + 30} y={y + 26} width={lm - 60} height={14} fill="#000" opacity={0.12} />
    </svg>
  );
};

const Inner = forwardRef<HTMLDivElement, MejaMonitorProps>(({style, ...p}, ref) => {
  const {lm, atas, bawah} = ukuran(p);
  return (
    <KotakEdit ref={ref} kotak={{left: p.x - lm / 2, top: atas, width: lm, height: bawah - atas}} style={style}>
      <Gambar {...p} />
    </KotakEdit>
  );
});
Inner.displayName = 'MejaMonitor';

export const MejaMonitor = Interactive.create({
  Component: Inner,
  componentName: 'MejaMonitor',
  schema: {
    x: angka(960, 'Tengah meja (x)'),
    y: angka(700, 'Permukaan meja (y)'),
    lebarMeja: angka(520, 'Lebar meja (px)', 1, 200, 1200),
    lebarLayar: angka(260, 'Lebar layar (px)', 1, 120, 600),
    layarAt: angka(null, 'Detik isi layar menyala', 0.05),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
