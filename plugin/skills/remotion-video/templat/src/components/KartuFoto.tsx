// Kartu foto untuk JPG (atau PNG berlatar): bingkai putih, sudut membulat, bayangan lembut, keterangan di bawah.
import React from 'react';
import {Img} from 'remotion';
import {useT} from '../sceneTime';
import {ramp, rampOut} from '../anim';
import {infoGambar, srcGambar} from '../gambar';
import {FONT_SUB} from '../theme';

export type UkuranKartu = 'kecil' | 'sedang' | 'besar';
const UKURAN: Record<UkuranKartu, {lebar: number; maxTinggi: number; font: number; pad: number}> = {
  kecil: {lebar: 480, maxTinggi: 340, font: 24, pad: 14},
  sedang: {lebar: 760, maxTinggi: 460, font: 28, pad: 18},
  besar: {lebar: 1100, maxTinggi: 540, font: 32, pad: 22},
};

export type KartuFotoProps = {
  file: string;
  /** Titik tengah kartu di kanvas. Pastikan keterangan tetap di atas y 760. */
  x: number;
  y: number;
  ukuran?: UkuranKartu;
  /** Maksimal 8 kata, diambil dari narasi atau teks di layar. */
  keterangan?: string;
  masuk?: number;
  keluar?: number;
  miring?: number;
  warnaTeks?: string;
};

export const KartuFoto: React.FC<KartuFotoProps> = ({file, x, y, ukuran = 'sedang', keterangan, masuk = 0, keluar, miring = 0, warnaTeks = '#1C2433'}) => {
  const {t} = useT();
  const g = infoGambar(file);
  const u = UKURAN[ukuran];
  const inK = rampOut(t, masuk, masuk + 0.7);
  const outK = keluar !== undefined ? ramp(t, keluar, keluar + 0.5) : 0;
  const vis = inK * (1 - outK);
  if (vis <= 0.001) return null;

  // ukuran gambar: lebar kartu, dibatasi tinggi maksimal
  let iw = u.lebar - u.pad * 2;
  let ih = (iw * g.h) / g.w;
  if (ih > u.maxTinggi) {
    ih = u.maxTinggi;
    iw = (ih * g.w) / g.h;
  }
  const cw = iw + u.pad * 2;
  const capH = keterangan ? u.font * 1.4 + u.pad : 0;
  const ch = ih + u.pad * 2 + capH;
  const ay = Math.sin((2 * Math.PI * (t - masuk)) / 6) * 3;

  return (
    <div
      style={{
        position: 'absolute',
        left: x - cw / 2,
        top: y - ch / 2,
        width: cw,
        height: ch,
        background: '#FFFFFF',
        borderRadius: 18,
        boxShadow: '0 14px 36px rgba(0,0,0,0.28)',
        opacity: vis,
        transform: `translateY(${(1 - inK) * 30 + ay}px) rotate(${miring}deg) scale(${0.94 + 0.06 * inK})`,
      }}
    >
      <Img src={srcGambar(file)} style={{position: 'absolute', left: u.pad, top: u.pad, width: iw, height: ih, borderRadius: 10, objectFit: 'cover'}} />
      {keterangan && (
        <div
          style={{
            position: 'absolute',
            left: u.pad,
            right: u.pad,
            top: u.pad + ih + u.pad * 0.6,
            textAlign: 'center',
            fontFamily: FONT_SUB,
            fontWeight: 600,
            fontSize: u.font,
            lineHeight: 1.2,
            color: warnaTeks,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {keterangan}
        </div>
      )}
    </div>
  );
};
