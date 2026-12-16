// Objek dari PNG pengguna (benda, ikon, ilustrasi transparan): masuk halus, melayang pelan, keluar.
import React, {forwardRef} from 'react';
import {KotakEdit, angka} from './KotakEdit';
import {Img, Interactive} from 'remotion';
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
  keluar?: number | null;
  /** Melayang pelan (siklus 5 detik, 4 px). Default true. */
  melayang?: boolean;
  /** Fokus lewat gerak: membesar 5% pada [dari], kembali pada [sampai]. Jaga sampai - dari ≤ 1,5 detik. */
  sorot?: [number, number];
  garis?: boolean;
  miring?: number;
};

const ObjekGambar: React.FC<ObjekProps> = ({file, x, y, lebar, masuk = 0, keluar, melayang = true, sorot, garis = false, miring = 0}) => {
  const {t} = useT();
  const g = infoGambar(file);
  const inK = rampOut(t, masuk, masuk + 0.7);
  const outK = keluar != null ? ramp(t, keluar, keluar + 0.5) : 0;
  const vis = inK * (1 - outK);
  if (vis <= 0.001) return null;

  const k = Math.min(lebar, g.isi.w * MAX_UPSCALE) / g.isi.w;
  const sk = sorot ? 1 + 0.05 * ramp(t, sorot[0], sorot[0] + 0.4) * (1 - ramp(t, Math.min(sorot[1], sorot[0] + 1.5), Math.min(sorot[1], sorot[0] + 1.5) + 0.5)) : 1;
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

const ObjekInner = forwardRef<HTMLDivElement, ObjekProps & {style?: React.CSSProperties}>(({style, ...p}, ref) => {
  const g = infoGambar(p.file);
  const k = Math.min(p.lebar, g.isi.w * MAX_UPSCALE) / g.isi.w;
  const w = g.isi.w * k;
  const h = g.isi.h * k;
  return (
    <KotakEdit ref={ref} kotak={{left: p.x - w / 2, top: p.y - h / 2, width: w, height: h}} style={style}>
      <ObjekGambar {...p} />
    </KotakEdit>
  );
});
ObjekInner.displayName = 'Objek';

export const Objek = Interactive.create({
  Component: ObjekInner,
  componentName: 'Objek',
  schema: {
    x: angka(960, 'Titik tengah (x)'),
    y: angka(540, 'Titik tengah (y)'),
    lebar: angka(300, 'Lebar (px)', 1, 20, 1600),
    miring: angka(0, 'Miring (derajat)', 0.5, -45, 45),
    masuk: angka(0, 'Detik muncul', 0.05),
    keluar: angka(null, 'Detik keluar (kosong = tetap)', 0.05),
  },
});
