// Balon ucapan atau balon pikiran yang MENEMPEL ke tokoh: ujung ekor tepat di atas kepala tokoh.
// Bisa dipilih, digeser, dan diedit teksnya di Remotion Studio. Balon yang berubah isinya berganti di tempat yang sama.
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {pop, ramp} from '../anim';
import {C, FONT_JUDUL} from '../theme';
import {angka, tulisan, warnaBidang} from './KotakEdit';
import {denganMiring} from './miring';
import type {BentukBalon} from './BalonDialog';

/** Tampilan badan balon per bentuk (dipilih mengikuti gaya video, lihat panduan-gerak.md "Balon per gaya"). */
export const RUPA_BALON: Record<BentukBalon, {radius: number | string; garis: number; bayang: string; tembus?: number}> = {
  bulat: {radius: 28, garis: 5, bayang: '0 8px 20px rgba(0,0,0,0.15)'},
  pil: {radius: 999, garis: 5, bayang: '0 8px 20px rgba(0,0,0,0.15)'},
  kotak: {radius: 6, garis: 5, bayang: '0 6px 0 rgba(0,0,0,0.18)'},
  komik: {radius: 14, garis: 7, bayang: '8px 8px 0 #111111'},
  awan: {radius: 60, garis: 5, bayang: '0 8px 20px rgba(0,0,0,0.12)'},
  catatan: {radius: 4, garis: 0, bayang: '0 10px 24px rgba(0,0,0,0.18)'},
  kaca: {radius: 26, garis: 2, bayang: '0 12px 30px rgba(0,0,0,0.20)', tembus: 0.86},
};

export type BalonProps = {
  /** Isi balon (singkat, santai). Istilah asing ditandai *kata*. */
  teks: string;
  /** Ujung ekor balon: titik di atas kepala tokoh (px kanvas). */
  x: number;
  y: number;
  jenis?: 'ucapan' | 'pikiran';
  /** Bentuk badan balon, mengikuti gaya video. Default 'bulat'. */
  bentuk?: BentukBalon;
  /** Letak badan balon terhadap ujung ekor. */
  sisi?: 'kiri' | 'kanan' | 'tengah';
  lebar?: number;
  ukuran?: number;
  warna?: string;
  latar?: string;
  garis?: string;
  masuk?: number;
  keluar?: number | null;
  style?: React.CSSProperties;
};

const TINGGI_EKOR = 46;

const BalonInner = forwardRef<HTMLDivElement, BalonProps>(
  (
    {teks, x, y, jenis = 'ucapan', bentuk = 'bulat', sisi = 'kanan', lebar = 420, ukuran = 32, warna = C.ink, latar = '#FFFFFF', garis = '#1B2430', masuk = 0, keluar, style},
    ref,
  ) => {
    const {t} = useT();
    const inK = Math.min(1, pop(t, masuk, 15));
    const outK = keluar != null ? ramp(t, keluar, keluar + 0.3) : 0;
    const vis = Math.min(1, inK * 1.5) * (1 - outK);
    const ay = Math.sin((2 * Math.PI * (t - masuk)) / 5) * 3;
    // badan balon: geser horizontal relatif ujung ekor
    const geserX = sisi === 'kanan' ? -lebar * 0.22 : sisi === 'kiri' ? -lebar * 0.78 : -lebar / 2;
    const asalX = -geserX; // titik ekor di dalam kotak
    const rupa = RUPA_BALON[bentuk];
    const tebal = rupa.garis;
    return (
      <div
        ref={ref}
        style={{
          position: 'absolute',
          left: x + geserX,
          bottom: 1080 - y + TINGGI_EKOR,
          width: lebar,
          opacity: vis * (rupa.tembus ?? 1),
          transform: `translateY(${ay}px) scale(${0.6 + 0.4 * inK})`,
          transformOrigin: `${asalX}px calc(100% + ${TINGGI_EKOR}px)`,
          ...style,
        }}
      >
        <div
          style={{
            background: latar,
            border: tebal > 0 ? `${tebal}px solid ${garis}` : 'none',
            borderRadius: jenis === 'pikiran' ? Math.max(60, typeof rupa.radius === 'number' ? rupa.radius : 60) : rupa.radius,
            padding: `${Math.round(ukuran * 0.55)}px ${Math.round(ukuran * 0.75)}px`,
            fontFamily: FONT_JUDUL,
            fontWeight: 700,
            fontSize: ukuran,
            lineHeight: 1.25,
            color: warna,
            textAlign: 'center',
            boxShadow: rupa.bayang,
          }}
        >
          {denganMiring(teks)}
        </div>
        <svg width={120} height={TINGGI_EKOR + 10} style={{position: 'absolute', left: asalX - 60, top: '100%', overflow: 'visible'}}>
          {jenis === 'ucapan' ? (
            <path
              d={`M ${60 - 18} -6 L ${60} ${TINGGI_EKOR} L ${60 + 18} -6`}
              fill={latar}
              stroke={tebal > 0 ? garis : latar}
              strokeWidth={Math.max(tebal, 1)}
              strokeLinejoin="round"
            />
          ) : (
            <>
              <circle cx={60} cy={TINGGI_EKOR * 0.35} r={11} fill={latar} stroke={garis} strokeWidth={4} />
              <circle cx={60} cy={TINGGI_EKOR * 0.85} r={6} fill={latar} stroke={garis} strokeWidth={3} />
            </>
          )}
        </svg>
      </div>
    );
  },
);
BalonInner.displayName = 'Balon';

export const Balon = Interactive.create({
  Component: BalonInner,
  componentName: 'Balon',
  schema: {
    teks: tulisan('Teks balon', 'Isi balon'),
    x: angka(960, 'Ujung ekor (x), di atas kepala tokoh'),
    y: angka(300, 'Ujung ekor (y), di atas kepala tokoh'),
    lebar: angka(420, 'Lebar balon (px)', 1, 120, 900),
    ukuran: angka(32, 'Ukuran huruf (px)', 1, 16, 80),
    latar: warnaBidang('#FFFFFF', 'Warna balon'),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
