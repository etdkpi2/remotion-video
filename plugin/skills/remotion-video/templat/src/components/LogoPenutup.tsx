// LogoPenutup (v2.4.0): layar memudar ke gelap lalu logo tampil di tengah, untuk video yang logonya HANYA di akhir
// (atas permintaan pengguna). Taruh di LUAR <Dunia> supaya tidak ikut kamera.
// Pengaman logo: ENABLE_LOGO = false hanya boleh bila komponen ini dipakai (diperiksa scripts/cek_semua.py).
import React from 'react';
import {angka} from './KotakEdit';
import {Img, staticFile, Interactive} from 'remotion';
import {useT} from '../sceneTime';
import {ramp, rampOut} from '../anim';
import {LOGO_FILE} from '../flags';

type Props = {
  style?: React.CSSProperties;
  /** Detik layar mulai memudar ke gelap. */
  pudar: number;
  /** Detik logo mulai muncul (minimal 0,5 detik setelah pudar). Logo tampil minimal 2 detik. */
  logo: number;
  tinggiLogo?: number;
  warnaLatar?: string;
};
const Logo = React.forwardRef<HTMLDivElement, Props>(({pudar, logo, tinggiLogo = 200, warnaLatar = '11,18,48', style},ref) => {
  const {t} = useT();
  const gelap = ramp(t, pudar, pudar + 0.7);
  const k = rampOut(t, logo, logo + 0.6);
  if (gelap <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, background: `rgba(${warnaLatar},${gelap})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      {k > 0 && <div ref={ref} style={{display:'flex',...style}}><Img src={staticFile(LOGO_FILE)} style={{height: tinggiLogo, opacity: k, transform: `scale(${0.92 + 0.08 * k})`}} /></div>}
    </div>
  );
});
Logo.displayName = 'LogoPenutup';
export const LogoPenutup = Interactive.create({
  Component: Logo, componentName: 'LogoPenutup',
  schema: {
    tinggiLogo: angka(200,'Tinggi logo',1,40,700),
    pudar: angka(0,'Awal redup',.05),
    logo: angka(.7,'Awal logo',.05),
  },
});
