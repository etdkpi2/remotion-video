// Semua teks di layar (judul, pita, pill, kartu, label) WAJIB lewat komponen ini supaya isi teks, posisi,
// ukuran huruf, dan warna bisa diedit di Remotion Studio (panel kanan) dan tersimpan ke file scene.
// Subtitle TIDAK lewat sini (diatur Overlay dari src/data/video.json).
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {pop, ramp, rampOut} from '../anim';
import {C, FONT_JUDUL} from '../theme';
import {angka, tulisan, warnaBidang} from './KotakEdit';
import {denganMiring} from './miring';

export type MasukTeks = 'pudar' | 'geser' | 'pop' | 'ketik';

export type TeksProps = {
  /** Isi teks. Bisa diedit di Studio. Baris baru dengan \n, boleh ditulis langsung di atribut: teks="BARIS 1\nBARIS 2" (sejak 1.7.1). Istilah asing ditandai *kata* (dicetak miring). */
  teks: string;
  /** Pojok kiri atas kotak teks di kanvas. */
  x: number;
  y: number;
  /** Lebar maksimal kotak (px). Teks membungkus otomatis. */
  lebar?: number;
  ukuran?: number;
  warna?: string;
  tebal?: number;
  font?: string;
  rata?: 'left' | 'center' | 'right';
  miring?: boolean;
  /** Latar kotak (pita, pill, kartu). Kosong = tanpa latar. */
  latar?: string;
  radius?: number;
  padding?: number;
  bayangan?: boolean;
  /** Garis aksen di kiri kotak atau di bawah teks. */
  garisKiri?: string;
  garisBawah?: string;
  /** Putaran kotak (derajat). Bawaan 0. Kotak, kartu, dan pita TIDAK dimiringkan (keputusan pengguna 1.6.3). */
  putar?: number;
  /** Kotak selebar `lebar` persis (bukan menyesuaikan isi). Pakai untuk kotak yang sejajar supaya ukurannya sama. */
  lebarTetap?: boolean;
  /** Tinggi kotak tetap (px); teks di tengah tegak. Pakai bersama lebarTetap untuk deretan kotak yang sama besar. */
  tinggi?: number;
  masuk?: number;
  keluar?: number | null;
  animasi?: MasukTeks;
  /** Melayang pelan (siklus 5 detik, 3 px). */
  melayang?: boolean;
  style?: React.CSSProperties;
};

const TeksInner = forwardRef<HTMLDivElement, TeksProps>(
  (
    {
      teks,
      x,
      y,
      lebar = 800,
      ukuran = 48,
      warna = C.white,
      tebal = 800,
      font = FONT_JUDUL,
      rata = 'left',
      miring = false,
      latar,
      radius = 14,
      padding,
      bayangan = false,
      garisKiri,
      garisBawah,
      putar = 0,
      lebarTetap = false,
      tinggi,
      masuk = 0,
      keluar,
      animasi = 'geser',
      melayang = false,
      style,
    },
    ref,
  ) => {
    const {t} = useT();
    const inK = animasi === 'pop' ? Math.min(1, pop(t, masuk, 16)) : rampOut(t, masuk, masuk + 0.6);
    const outK = keluar != null ? ramp(t, keluar, keluar + 0.4) : 0;
    const vis = (animasi === 'ketik' ? (t >= masuk ? 1 : 0) : inK) * (1 - outK);
    const geser = animasi === 'geser' ? (1 - inK) * -40 : 0;
    const skala = animasi === 'pop' ? 0.7 + 0.3 * inK : 1;
    const ay = melayang ? Math.sin((2 * Math.PI * (t - masuk)) / 5) * 3 : 0;
    const polos = teks.replace(/\\n/g, '\n').replace(/\*/g, '');
    const tampil = animasi === 'ketik' ? polos.slice(0, Math.max(0, Math.round((t - masuk) * 28))) : denganMiring(teks);
    const pad = padding ?? (latar ? Math.round(ukuran * 0.45) : 0);
    const garis = garisBawah ? ramp(t, masuk + 0.3, masuk + 0.9) : 0;
    if (vis <= 0.001) return null;

    return (
      <div
        ref={ref}
        style={{
          position: 'absolute',
          left: x,
          top: y,
          maxWidth: lebar,
          width: lebarTetap || rata !== 'left' ? lebar : undefined,
          display: !lebarTetap && rata !== 'left' ? 'flex' : undefined,
          flexDirection: !lebarTetap && rata !== 'left' ? 'column' : undefined,
          alignItems: !lebarTetap && rata === 'center' ? 'center' : !lebarTetap && rata === 'right' ? 'flex-end' : undefined,
          opacity: vis,
          transform: `translate(${geser}px, ${ay}px) rotate(${putar}deg) scale(${skala})`,
          transformOrigin: rata === 'center' ? '50% 50%' : '0% 50%',
          ...style,
        }}
      >
        <div
          style={{
            maxWidth: '100%',
            boxSizing: 'border-box',
            fontFamily: font,
            fontWeight: tebal,
            fontSize: ukuran,
            lineHeight: 1.15,
            color: warna,
            textAlign: rata,
            fontStyle: miring ? 'italic' : 'normal',
            whiteSpace: 'pre-wrap',
            background: latar,
            borderRadius: latar ? radius : 0,
            padding: pad ? `${pad * 0.6}px ${pad}px` : 0,
            boxShadow: bayangan ? '0 10px 28px rgba(0,0,0,0.18)' : undefined,
            borderLeft: garisKiri ? `10px solid ${garisKiri}` : undefined,
            ...(tinggi
              ? {height: tinggi, boxSizing: 'border-box' as const, display: 'flex', alignItems: 'center', justifyContent: rata === 'center' ? 'center' : rata === 'right' ? 'flex-end' : 'flex-start'}
              : {}),
          }}
        >
          {tampil}
        </div>
        {garisBawah && <div style={{marginTop: Math.round(ukuran * 0.18), height: Math.max(4, Math.round(ukuran * 0.1)), width: 160 * garis, borderRadius: 4, background: garisBawah}} />}
      </div>
    );
  },
);
TeksInner.displayName = 'Teks';

export const Teks = Interactive.create({
  Component: TeksInner,
  componentName: 'Teks',
  schema: {
    teks: tulisan('Teks', 'Isi teks'),
    x: angka(160, 'Kiri (x)'),
    y: angka(160, 'Atas (y)'),
    lebar: angka(800, 'Lebar maksimal (px)', 1, 40, 1700),
    ukuran: angka(48, 'Ukuran huruf (px)', 1, 16, 220),
    warna: warnaBidang('#FFFFFF', 'Warna huruf'),
    putar: angka(0, 'Putar (derajat, sebaiknya 0)', 0.5, -45, 45),
    tinggi: angka(null, 'Tinggi kotak tetap (kosong = otomatis)', 1, 40, 900),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
