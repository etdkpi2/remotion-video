// Penunjuk dari karakter ke objek yang sedang dijelaskan: panah melengkung, lingkaran sorot, atau garis putus.
// Muncul 0-0,3 detik sebelum nama objek diucapkan; hilang setelah kalimat selesai.
import React, {forwardRef} from 'react';
import {KotakEdit, angka} from './KotakEdit';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {ramp, rampOut} from '../anim';
import {Titik} from '../gambar';
import {C} from '../theme';

export type JenisPenunjuk = 'panah' | 'lingkaran' | 'garis';

export type PenunjukProps = {
  jenis: JenisPenunjuk;
  /** Titik objek yang ditunjuk. */
  ke: Titik;
  /** Titik awal (tangan atau badan karakter). Wajib untuk panah dan garis. */
  dari?: Titik;
  /** Jari-jari lingkaran sorot (px). */
  r?: number;
  muncul: number;
  hilang?: number | null;
  warna?: string;
  tebal?: number;
  /** Lengkung panah: positif ke atas. Default 0,25. */
  lengkung?: number;
};

const PenunjukGambar: React.FC<PenunjukProps> = ({jenis, ke, dari, r = 90, muncul, hilang, warna = C.accent, tebal = 7, lengkung = 0.25}) => {
  const {t} = useT();
  const gambar = rampOut(t, muncul, muncul + 0.8); // garis "tergambar" pelan
  const outK = hilang != null ? ramp(t, hilang, hilang + 0.4) : 0;
  const vis = Math.min(1, gambar * 3) * (1 - outK);
  if (vis <= 0.001) return null;

  let isi: React.ReactNode = null;
  if (jenis === 'lingkaran') {
    const keliling = 2 * Math.PI * r;
    const denyut = 1 + 0.03 * Math.sin((2 * Math.PI * (t - muncul)) / 4);
    isi = (
      <circle
        cx={ke.x}
        cy={ke.y}
        r={r * denyut}
        fill="none"
        stroke={warna}
        strokeWidth={tebal}
        strokeLinecap="round"
        strokeDasharray={keliling}
        strokeDashoffset={keliling * (1 - gambar)}
        transform={`rotate(-90 ${ke.x} ${ke.y})`}
      />
    );
  } else if (dari) {
    const mx = (dari.x + ke.x) / 2;
    const my = (dari.y + ke.y) / 2;
    const dx = ke.x - dari.x;
    const dy = ke.y - dari.y;
    const pj = Math.hypot(dx, dy) || 1;
    const lk = jenis === 'panah' ? lengkung : 0;
    // titik kendali tegak lurus terhadap garis, dibelokkan ke atas
    let nx = -dy / pj;
    let ny = dx / pj;
    if (ny > 0) {
      nx = -nx;
      ny = -ny;
    }
    const qx = mx + nx * pj * lk;
    const qy = my + ny * pj * lk;
    const d = `M ${dari.x} ${dari.y} Q ${qx} ${qy} ${ke.x} ${ke.y}`;
    const panjang = pj * (1 + lk);
    // arah ujung panah dari titik kendali ke ujung
    const ang = Math.atan2(ke.y - qy, ke.x - qx);
    const kp = tebal * 3.2;
    const ujung = `M ${ke.x - kp * Math.cos(ang - 0.5)} ${ke.y - kp * Math.sin(ang - 0.5)} L ${ke.x} ${ke.y} L ${ke.x - kp * Math.cos(ang + 0.5)} ${ke.y - kp * Math.sin(ang + 0.5)}`;
    isi = (
      <>
        <path
          d={d}
          fill="none"
          stroke={warna}
          strokeWidth={tebal}
          strokeLinecap="round"
          strokeDasharray={jenis === 'garis' ? `${tebal * 2} ${tebal * 2.2}` : panjang}
          strokeDashoffset={jenis === 'garis' ? 0 : panjang * (1 - gambar)}
          opacity={jenis === 'garis' ? gambar : 1}
        />
        {jenis === 'panah' && gambar > 0.95 && (
          <path d={ujung} fill="none" stroke={warna} strokeWidth={tebal} strokeLinecap="round" strokeLinejoin="round" />
        )}
        {jenis === 'garis' && <circle cx={ke.x} cy={ke.y} r={tebal * 1.6 * gambar} fill={warna} />}
      </>
    );
  }

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: vis, overflow: 'visible'}}>
      {isi}
    </svg>
  );
};

const PenunjukInner = forwardRef<HTMLDivElement, PenunjukProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => {
  const r = p.r ?? 90;
  const xs = p.jenis === 'lingkaran' || !p.dari ? [p.ke.x - r, p.ke.x + r] : [p.dari.x, p.ke.x];
  const ys = p.jenis === 'lingkaran' || !p.dari ? [p.ke.y - r, p.ke.y + r] : [p.dari.y, p.ke.y];
  const pad = 30;
  const kotak = {
    left: Math.min(...xs) - pad,
    top: Math.min(...ys) - pad,
    width: Math.max(...xs) - Math.min(...xs) + pad * 2,
    height: Math.max(...ys) - Math.min(...ys) + pad * 2,
  };
  return (
    <KotakEdit ref={ref} kotak={kotak} style={style}>
      <PenunjukGambar {...p} />
    </KotakEdit>
  );
});
PenunjukInner.displayName = 'Penunjuk';

export const Penunjuk = Interactive.create({
  Component: PenunjukInner,
  componentName: 'Penunjuk',
  schema: {
    r: angka(90, 'Jari-jari lingkaran (px)', 1, 10, 600),
    tebal: angka(7, 'Tebal garis (px)', 1, 1, 30),
    muncul: angka(0, 'Detik muncul', 0.05),
    hilang: angka(null, 'Detik hilang (kosong = tetap)', 0.05),
  },
});
