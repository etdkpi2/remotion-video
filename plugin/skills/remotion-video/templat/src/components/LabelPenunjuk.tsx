// Label yang menempel pada bagian benda: titik di benda, garis siku, lalu kotak label.
// Label selalu menempel pada bendanya: bila benda bergerak, titik ikut dipindah.
// Contoh: <LabelPenunjuk name="Label tanggal" titik={{x: 1240, y: 520}} label={{x: 1460, y: 380}} teks="Tanggal kedaluwarsa" masuk={2.1} />
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {pop, rampOut} from '../anim';
import {C, FONT_SUB} from '../theme';
import {KotakEdit, angka, tulisan, warnaBidang} from './KotakEdit';
import {tampil} from './infoDasar';
import {Titik} from '../gambar';

export type LabelPenunjukProps = {
  /** Titik pada benda yang dijelaskan. */
  titik: Titik;
  /** Pojok kiri atas kotak label (atau kanan atas bila rata="kanan"). */
  label: Titik;
  teks: string;
  subteks?: string;
  rata?: 'kiri' | 'kanan';
  lebar?: number;
  warna?: string; // garis dan titik
  latar?: string;
  warnaTeks?: string;
  ukuran?: number;
  masuk?: number;
  keluar?: number | null;
  style?: React.CSSProperties;
};

const LabelGambar: React.FC<LabelPenunjukProps> = ({titik, label, teks, subteks, rata = 'kiri', lebar = 480, warna = C.accent, latar = '#FFFFFF', warnaTeks = C.ink, ukuran = 34, masuk = 0, keluar}) => {
  const {t} = useT();
  const vis = tampil(t, masuk, keluar, 0.3);
  if (vis <= 0.001) return null;
  const kTitik = Math.min(1, pop(t, masuk, 14));
  const kGaris = rampOut(t, masuk + 0.15, masuk + 0.6);
  const kLabel = rampOut(t, masuk + 0.45, masuk + 0.9);
  const ujungY = label.y + ukuran * 0.85;
  const sikuX = titik.x + (label.x - titik.x) * 0.35;
  const d = `M ${titik.x} ${titik.y} L ${sikuX} ${ujungY} L ${label.x} ${ujungY}`;
  const panjang = Math.hypot(sikuX - titik.x, ujungY - titik.y) + Math.abs(label.x - sikuX);
  const denyut = 1 + 0.25 * ((t - masuk) % 2 < 1 ? (t - masuk) % 1 : 0);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: vis}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <circle cx={titik.x} cy={titik.y} r={14 * denyut} fill={warna} opacity={0.25 * kTitik} />
        <circle cx={titik.x} cy={titik.y} r={9 * kTitik} fill={warna} stroke="#fff" strokeWidth={3} />
        <path d={d} fill="none" stroke={warna} strokeWidth={4} strokeLinejoin="round" strokeDasharray={panjang} strokeDashoffset={panjang * (1 - kGaris)} />
      </svg>
      <div
        style={{
          position: 'absolute',
          left: rata === 'kiri' ? label.x : label.x - lebar,
          top: label.y,
          width: lebar,
          display: 'flex',
          justifyContent: rata === 'kiri' ? 'flex-start' : 'flex-end',
          opacity: kLabel,
          transform: `translateX(${(1 - kLabel) * (rata === 'kiri' ? -16 : 16)}px)`,
        }}
      >
        <div style={{background: latar, borderRadius: 12, padding: `${ukuran * 0.3}px ${ukuran * 0.55}px`, boxShadow: '0 8px 22px rgba(0,0,0,0.16)', borderLeft: rata === 'kiri' ? `8px solid ${warna}` : undefined, borderRight: rata === 'kanan' ? `8px solid ${warna}` : undefined}}>
          <div style={{fontFamily: FONT_SUB, fontWeight: 700, fontSize: ukuran, lineHeight: 1.15, color: warnaTeks}}>{teks}</div>
          {subteks && <div style={{fontFamily: FONT_SUB, fontWeight: 600, fontSize: Math.round(ukuran * 0.78), lineHeight: 1.2, color: warnaTeks, opacity: 0.75, marginTop: 4}}>{subteks}</div>}
        </div>
      </div>
    </div>
  );
};

const LabelPenunjukInner = forwardRef<HTMLDivElement, LabelPenunjukProps>(({style, ...p}, ref) => {
  const lebar = p.lebar ?? 480;
  const lx0 = p.rata === 'kanan' ? p.label.x - lebar : p.label.x;
  const left = Math.min(p.titik.x, lx0) - 20;
  const top = Math.min(p.titik.y, p.label.y) - 20;
  const right = Math.max(p.titik.x, lx0 + lebar) + 20;
  const bottom = Math.max(p.titik.y, p.label.y + (p.ukuran ?? 34) * 2.6) + 20;
  return (
    <KotakEdit ref={ref} kotak={{left, top, width: right - left, height: bottom - top}} style={style}>
      <LabelGambar {...p} />
    </KotakEdit>
  );
});
LabelPenunjukInner.displayName = 'LabelPenunjuk';

export const LabelPenunjuk = Interactive.create({
  Component: LabelPenunjukInner,
  componentName: 'LabelPenunjuk',
  schema: {
    teks: tulisan('Label', 'Isi label'),
    subteks: tulisan('', 'Keterangan kecil'),
    lebar: angka(480, 'Lebar kotak label (px)', 1, 120, 900),
    ukuran: angka(34, 'Ukuran huruf (px)', 1, 20, 80),
    warna: warnaBidang('#D87554', 'Warna titik dan garis'),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
