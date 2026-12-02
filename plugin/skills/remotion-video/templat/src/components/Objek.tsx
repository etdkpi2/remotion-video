// Objek dari PNG pengguna (benda, ikon, ilustrasi transparan): masuk halus, melayang pelan, keluar.
import React from 'react';
import {Img} from 'remotion';
import {useT} from '../sceneTime';
import {ramp, rampOut} from '../anim';
import {MAX_UPSCALE, infoGambar, srcGambar} from '../gambar';

export type ObjekProps = {
  file: string;
  /** Titik tengah objek di kanvas. */
  x: number;
  y: number;
  /** Lebar tampil bagian isi (px). Otomatis dibatasi 1,2 x ukuran asli. */
  lebar: number;
  masuk?: number;
  keluar?: number;
  /** Melayang pelan (siklus 5 detik, 4 px). Default true. */
  melayang?: boolean;
  /** Sorot: membesar 8% selama [dari, sampai] detik. */
  sorot?: [number, number];
  garis?: boolean;
  miring?: number;
};

export const Objek: React.FC<ObjekProps> = ({file, x, y, lebar, masuk = 0, keluar, melayang = true, sorot, garis = false, miring = 0}) => {
  const {t} = useT();
  const g = infoGambar(file);
  const inK = rampOut(t, masuk, masuk + 0.7);
  const outK = keluar !== undefined ? ramp(t, keluar, keluar + 0.5) : 0;
  const vis = inK * (1 - outK);
  if (vis <= 0.001) return null;

  const k = Math.min(lebar, g.isi.w * MAX_UPSCALE) / g.isi.w;
  const sk = sorot ? 1 + 0.08 * ramp(t, sorot[0], sorot[0] + 0.5) * (1 - ramp(t, sorot[1], sorot[1] + 0.5)) : 1;
  const ay = melayang ? Math.sin((2 * Math.PI * (t - masuk)) / 5) * 4 : 0;
  const cx = (g.isi.x + g.isi.w / 2) * k;
  const cy = (g.isi.y + g.isi.h / 2) * k;
  const o = garis ? 4 : 0;
  const outline = garis
    ? `drop-shadow(${o}px 0 0 #fff) drop-shadow(${-o}px 0 0 #fff) drop-shadow(0 ${o}px 0 #fff) drop-shadow(0 ${-o}px 0 #fff)`
    : undefined;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: 0,
        height: 0,
        opacity: vis,
        transform: `translateY(${(1 - inK) * 24 + ay}px) scale(${(0.92 + 0.08 * inK) * sk}) rotate(${miring}deg)`,
        filter: outline,
      }}
    >
      <Img src={srcGambar(file)} style={{position: 'absolute', left: -cx, top: -cy, width: g.w * k, height: g.h * k}} />
    </div>
  );
};
