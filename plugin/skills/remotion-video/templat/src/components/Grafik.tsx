// Grafik batang, donat, atau garis di atas kartu. Data ditulis langsung di prop `data`.
// Aturan jujur: batang selalu mulai dari nol, skala tidak dipotong, label nilai selalu tampil.
// Contoh: <Grafik name="Grafik penjualan" jenis="batang" data={[{label: 'Jan', nilai: 120}, {label: 'Feb', nilai: 180, sorot: true}]}
//           satuan=" jt" x={980} y={240} lebar={780} tinggi={560} masuk={1.0} />
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {rampOut} from '../anim';
import {C, FONT_JUDUL, FONT_SUB} from '../theme';
import {KotakEdit, angka, tulisan, warnaBidang} from './KotakEdit';
import {formatAngka, tampil} from './infoDasar';
import {denganMiring} from './miring';

export type DataGrafik = {label: string; nilai: number; sorot?: boolean; warna?: string};

export type GrafikProps = {
  jenis: 'batang' | 'donat' | 'garis';
  data: DataGrafik[];
  /** Pojok kiri atas kartu. */
  x: number;
  y: number;
  lebar?: number;
  tinggi?: number;
  judul?: string;
  satuan?: string; // mis. "%", " jt"
  desimal?: number;
  warna?: string; // warna data biasa
  warnaSorot?: string; // warna data yang disorot
  latar?: string; // kartu
  warnaTeks?: string;
  /** Selisih masuk antar data (detik). */
  selisih?: number;
  masuk?: number;
  keluar?: number | null;
  style?: React.CSSProperties;
};

const PAD = 40;

const GrafikGambar: React.FC<GrafikProps> = ({
  jenis, data, x, y, lebar = 760, tinggi = 520, judul, satuan = '', desimal = 0, warna = '#9AA6B8', warnaSorot = C.accent, latar = '#FFFFFF', warnaTeks = C.ink, selisih = 0.15, masuk = 0, keluar,
}) => {
  const {t} = useT();
  const vis = tampil(t, masuk, keluar, 0.5);
  if (vis <= 0.001) return null;
  const atas = judul ? 96 : PAD;
  const w = lebar - PAD * 2;
  const h = tinggi - atas - PAD - 56; // ruang label bawah
  const maks = Math.max(...data.map((d) => d.nilai), 1);
  const warnaData = (d: DataGrafik) => d.warna ?? (d.sorot ? warnaSorot : warna);
  const label = (s: string, lx: number, ly: number, anchor: 'start' | 'middle' | 'end', size = 28, bold = 600, fill = warnaTeks) => (
    <text x={lx} y={ly} textAnchor={anchor} fontFamily={FONT_SUB} fontWeight={bold} fontSize={size} fill={fill}>
      {s}
    </text>
  );

  let isi: React.ReactNode = null;
  if (jenis === 'batang') {
    const slot = w / data.length;
    const bw = Math.min(140, slot * 0.62);
    isi = (
      <>
        <line x1={PAD} x2={PAD + w} y1={atas + h} y2={atas + h} stroke={warnaTeks} strokeWidth={3} opacity={0.5} />
        {data.map((d, i) => {
          const k = rampOut(t, masuk + 0.3 + i * selisih, masuk + 1.1 + i * selisih);
          const bh = (d.nilai / maks) * h * k;
          const cx = PAD + slot * (i + 0.5);
          return (
            <g key={i}>
              <rect x={cx - bw / 2} y={atas + h - bh} width={bw} height={bh} rx={8} fill={warnaData(d)} />
              <g opacity={k}>{label(formatAngka(d.nilai, desimal) + satuan, cx, atas + h - bh - 14, 'middle', 30, 800, d.sorot ? warnaSorot : warnaTeks)}</g>
              {label(d.label, cx, atas + h + 40, 'middle')}
            </g>
          );
        })}
      </>
    );
  } else if (jenis === 'garis') {
    const pts = data.map((d, i) => ({x: PAD + 30 + ((w - 60) * i) / Math.max(1, data.length - 1), y: atas + h - (d.nilai / maks) * h * 0.9, d}));
    const k = rampOut(t, masuk + 0.3, masuk + 0.3 + 0.35 * data.length);
    const panjang = pts.slice(1).reduce((s, p, i) => s + Math.hypot(p.x - pts[i].x, p.y - pts[i].y), 0);
    isi = (
      <>
        <line x1={PAD} x2={PAD + w} y1={atas + h} y2={atas + h} stroke={warnaTeks} strokeWidth={3} opacity={0.5} />
        <polyline points={pts.map((p) => `${p.x},${p.y}`).join(' ')} fill="none" stroke={warnaSorot} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={panjang} strokeDashoffset={panjang * (1 - k)} />
        {pts.map((p, i) => {
          const muncul = k >= i / Math.max(1, pts.length - 1) - 0.001 ? 1 : 0;
          return (
            <g key={i} opacity={muncul}>
              <circle cx={p.x} cy={p.y} r={p.d.sorot ? 14 : 10} fill={p.d.sorot ? warnaSorot : '#fff'} stroke={warnaSorot} strokeWidth={5} />
              {label(formatAngka(p.d.nilai, desimal) + satuan, p.x, p.y - 24, 'middle', 28, 800)}
              {label(p.d.label, p.x, atas + h + 40, 'middle')}
            </g>
          );
        })}
      </>
    );
  } else {
    const total = data.reduce((s, d) => s + d.nilai, 0) || 1;
    const r = Math.min(w * 0.3, h * 0.55);
    const cx = PAD + r + 10;
    const cy = atas + h / 2 + 20;
    const tebal = r * 0.42;
    const keliling = 2 * Math.PI * (r - tebal / 2);
    let mulai = 0;
    isi = (
      <>
        {data.map((d, i) => {
          const k = rampOut(t, masuk + 0.3 + i * selisih, masuk + 1.1 + i * selisih);
          const porsi = d.nilai / total;
          const seg = (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={r - tebal / 2}
              fill="none"
              stroke={warnaData(d)}
              strokeWidth={tebal}
              strokeDasharray={`${keliling * porsi * k} ${keliling}`}
              strokeDashoffset={-keliling * mulai}
              transform={`rotate(-90 ${cx} ${cy})`}
            />
          );
          mulai += porsi;
          return seg;
        })}
        {data.map((d, i) => {
          const ly = atas + 30 + i * 64;
          const k = rampOut(t, masuk + 0.3 + i * selisih, masuk + 0.9 + i * selisih);
          return (
            <g key={'l' + i} opacity={k}>
              <rect x={cx + r + 50} y={ly - 24} width={28} height={28} rx={6} fill={warnaData(d)} />
              {label(d.label, cx + r + 92, ly, 'start', 28, d.sorot ? 800 : 600)}
              {label(formatAngka((d.nilai / total) * 100, desimal) + '%', PAD + w, ly, 'end', 30, 800, d.sorot ? warnaSorot : warnaTeks)}
            </g>
          );
        })}
      </>
    );
  }

  return (
    <div style={{position: 'absolute', left: x, top: y, width: lebar, height: tinggi, opacity: vis, transform: `translateY(${(1 - vis) * 24}px)`}}>
      <div style={{position: 'absolute', inset: 0, background: latar, borderRadius: 24, boxShadow: '0 12px 32px rgba(0,0,0,0.18)'}} />
      {judul && (
        <div style={{position: 'absolute', left: PAD, top: 28, fontFamily: FONT_JUDUL, fontWeight: 800, fontSize: 40, color: warnaTeks}}>{denganMiring(judul)}</div>
      )}
      <svg width={lebar} height={tinggi} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {isi}
      </svg>
    </div>
  );
};

const GrafikInner = forwardRef<HTMLDivElement, GrafikProps>(({style, ...p}, ref) => (
  <KotakEdit ref={ref} kotak={{left: p.x, top: p.y, width: p.lebar ?? 760, height: p.tinggi ?? 520}} style={style}>
    <GrafikGambar {...p} />
  </KotakEdit>
));
GrafikInner.displayName = 'Grafik';

export const Grafik = Interactive.create({
  Component: GrafikInner,
  componentName: 'Grafik',
  schema: {
    judul: tulisan('', 'Judul grafik'),
    x: angka(980, 'Kiri (x)'),
    y: angka(240, 'Atas (y)'),
    lebar: angka(760, 'Lebar kartu (px)', 1, 300, 1700),
    tinggi: angka(520, 'Tinggi kartu (px)', 1, 240, 900),
    warnaSorot: warnaBidang('#D87554', 'Warna data yang disorot'),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
