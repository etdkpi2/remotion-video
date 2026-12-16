// Karakter dari satu PNG utuh. Gerak LAMBAT dan kecil, tiga mode: diam, goyang, hadap.
// Lihat references/panduan-gerak.md. Lengan tidak bisa bergerak sendiri; "menunjukkan" dibuat dengan
// balik arah, geser mendekat, condong, dan sedikit membesar (tanpa lingkaran sorot atau panah).
import React, {forwardRef} from 'react';
import {KotakEdit, angka} from './KotakEdit';
import {Img, Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {ENABLE_KARAKTER} from '../flags';
import {clamp01, lerp, ramp} from '../anim';
import {Hadap, MAX_UPSCALE, Titik, infoGambar, srcGambar} from '../gambar';

export type ModeKarakter = 'diam' | 'goyang' | 'hadap';
export type ModeCue = {at: number; mode: ModeKarakter; /** wajib untuk mode hadap: titik objek di kanvas */ target?: Titik};
export type PoseCue = {at: number; file: string};

// Batas gerak (panduan-gerak.md)
const PERALIHAN = 1.0; // detik peralihan antar mode
const GESER = 45; // px mendekat ke objek (maks 60)
const CONDONG = 2.5; // derajat condong ke objek (maks 3)
const SKALA_BICARA = 1.03;
const SIKLUS_NAIK = 4.8; // detik per siklus naik-turun (>= 4)
const SIKLUS_PUTAR = 6.4; // detik per siklus putar (>= 4)
const AMP_NAIK = 5; // px
const AMP_PUTAR = 1.2; // derajat
const FADE = 0.5; // detik muncul dan hilang
const RISE = 20; // px naik saat muncul
const BALIK = 0.6; // detik meredup saat berbalik arah

export type KarakterProps = {
  /** Nama file di public/gambar/ (pose awal). */
  file: string;
  /** Pose lain dari tokoh yang sama (opsional): potong langsung, selang minimal 2 detik. */
  poses?: PoseCue[];
  /** Telapak kaki di kanvas: x = tengah kaki, y = ujung sepatu (<= 930). */
  x: number;
  y: number;
  /** Tinggi tampil (px). Disarankan 560-820. Otomatis dibatasi 1,2 x tinggi asli. */
  tinggi: number;
  /** Urutan mode. Default: goyang sepanjang scene. */
  mode?: ModeCue[];
  masuk?: number;
  keluar?: number | null;
  /** Arah hadap saat tidak dalam mode hadap. Default: arah bawaan gambar. */
  hadap?: 'kiri' | 'kanan';
  garis?: boolean;
  bayangan?: boolean;
};

type Keadaan = {dx: number; lean: number; s: number; sway: number};
const DIAM: Keadaan = {dx: 0, lean: 0, s: 1, sway: 0};
const GOYANG: Keadaan = {dx: 0, lean: 0, s: 1, sway: 1};

const arahKe = (x: number, c: ModeCue, bawaan: 'kiri' | 'kanan'): 'kiri' | 'kanan' => {
  if (c.mode !== 'hadap' || !c.target || Math.abs(c.target.x - x) < 1) return bawaan;
  return c.target.x > x ? 'kanan' : 'kiri';
};

const keadaanUntuk = (x: number, c: ModeCue): Keadaan => {
  if (c.mode === 'diam') return DIAM;
  if (c.mode === 'goyang') return GOYANG;
  const dir = c.target ? Math.sign(c.target.x - x) : 0;
  const jarak = c.target ? Math.abs(c.target.x - x) : 0;
  return {dx: dir * Math.min(GESER, jarak * 0.15), lean: dir * CONDONG, s: SKALA_BICARA, sway: 0.35};
};

const campur = (a: Keadaan, b: Keadaan, k: number): Keadaan => ({
  dx: lerp(a.dx, b.dx, k),
  lean: lerp(a.lean, b.lean, k),
  s: lerp(a.s, b.s, k),
  sway: lerp(a.sway, b.sway, k),
});

const KarakterGambar: React.FC<KarakterProps> = ({
  file,
  poses = [],
  x,
  y,
  tinggi,
  mode = [{at: -10, mode: 'goyang'}],
  masuk = 0,
  keluar,
  hadap,
  garis = false,
  bayangan = true,
}) => {
  const {t} = useT();

  // pose aktif (potong langsung)
  let fileAktif = file;
  for (const p of poses) if (t >= p.at) fileAktif = p.file;
  const g = infoGambar(fileAktif);
  const bawaanGambar: Hadap = g.hadap;
  const arahDefault: 'kiri' | 'kanan' = hadap ?? (bawaanGambar === 'kiri' ? 'kiri' : 'kanan');

  // keadaan gerak: dicampur berurutan dengan peralihan halus
  const urut = [...mode].sort((a, b) => a.at - b.at);
  let st: Keadaan = DIAM;
  let arah = arahDefault;
  let redup = 0;
  for (const c of urut) {
    const k = ramp(t, c.at, c.at + PERALIHAN);
    st = campur(st, keadaanUntuk(x, c), k);
    const arahBaru = arahKe(x, c, arahDefault);
    if (arahBaru !== arah) {
      // berbalik arah saat meredup sebentar, bukan membalik tiba-tiba
      const tengah = c.at + BALIK / 2;
      redup = Math.max(redup, 1 - clamp01(Math.abs(t - tengah) / (BALIK / 2)));
      if (t >= tengah) arah = arahBaru;
    } else if (t >= c.at) {
      arah = arahBaru;
    }
  }

  // muncul dan hilang halus
  const inK = ramp(t, masuk, masuk + FADE);
  const outK = keluar != null ? ramp(t, keluar, keluar + FADE) : 0;
  const vis = inK * (1 - outK) * (1 - 0.85 * redup);
  if (inK * (1 - outK) <= 0.001) return null;
  const naikMasuk = (1 - inK) * RISE + outK * RISE * 0.6;

  // goyang pelan (sinus, siklus >= 4 detik)
  const bob = Math.sin((2 * Math.PI * t) / SIKLUS_NAIK) * AMP_NAIK * st.sway;
  const putar = Math.sin((2 * Math.PI * t) / SIKLUS_PUTAR) * AMP_PUTAR * st.sway;

  // ukuran
  const tinggiEf = Math.min(tinggi, g.isi.h * MAX_UPSCALE);
  const k = tinggiEf / g.isi.h;
  const w = g.w * k;
  const h = g.h * k;
  const left = -g.kakiX * k;
  const top = -(g.isi.y + g.isi.h) * k;
  const cermin = (bawaanGambar === 'kiri' ? 'kiri' : 'kanan') !== arah;

  const o = garis ? 4 : 0;
  const outline = garis
    ? `drop-shadow(${o}px 0 0 #fff) drop-shadow(${-o}px 0 0 #fff) drop-shadow(0 ${o}px 0 #fff) drop-shadow(0 ${-o}px 0 #fff)`
    : undefined;

  return (
    <>
      {bayangan && (
        <div
          style={{
            position: 'absolute',
            left: x + st.dx - tinggiEf * 0.17,
            top: y - tinggiEf * 0.02,
            width: tinggiEf * 0.34,
            height: tinggiEf * 0.04,
            borderRadius: '50%',
            background: 'rgba(0,0,0,0.28)',
            filter: 'blur(6px)',
            opacity: vis,
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          left: x + st.dx,
          top: y,
          width: 0,
          height: 0,
          opacity: vis,
          transformOrigin: '0 0',
          transform: `translateY(${naikMasuk + bob}px) rotate(${st.lean + putar}deg) scale(${st.s})`,
        }}
      >
        <div style={{position: 'absolute', left: 0, top: 0, width: 0, height: 0, filter: outline, transform: `scale(${cermin ? -1 : 1}, 1)`}}>
          <Img src={srcGambar(fileAktif)} style={{position: 'absolute', left, top, width: w, height: h}} />
        </div>
      </div>
    </>
  );
};

// --- Versi yang bisa diedit di Studio: pilih di timeline, geser, atau ubah angka di panel kanan ---
const KarakterInner = forwardRef<HTMLDivElement, KarakterProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => {
  if (!ENABLE_KARAKTER) return null;
  const g = infoGambar(p.file);
  const k = Math.min(p.tinggi, g.isi.h * MAX_UPSCALE) / g.isi.h;
  const kotak = {left: p.x - g.kakiX * k, top: p.y - (g.isi.y + g.isi.h) * k, width: g.w * k, height: (g.isi.y + g.isi.h) * k};
  return (
    <KotakEdit ref={ref} kotak={kotak} style={style}>
      <KarakterGambar {...p} />
    </KotakEdit>
  );
});
KarakterInner.displayName = 'Karakter';

export const Karakter = Interactive.create({
  Component: KarakterInner,
  componentName: 'Karakter',
  schema: {
    x: angka(960, 'Tengah kaki (x)'),
    y: angka(930, 'Ujung sepatu (y, maks 930)'),
    tinggi: angka(760, 'Tinggi tampil (px)', 1, 200, 1000),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
