import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {ENABLE_TRANSISI} from '../flags';
import {useT} from '../sceneTime';
import {angka, opsi} from './KotakEdit';
import type {Efek} from './pilihan';

/** Titik layar (px, 1920x1080) tempat efek berangkat: benda yang sedang diikuti mata penonton. Bawaan tengah layar. */
export type Asal = {x: number; y: number};

type Props = {
  mulai: number; otomatis: Efek; jenis?: Efek | 'auto'; durasi?: number;
  /** 2.5.0-rc.2. Pusat efek zoomIn, zoomOut, iris, dan lembut. Isi dengan posisi objek penghubung di layar. */
  asal?: Asal;
  children: React.ReactNode; style?: React.CSSProperties;
};

const persen = (a?: Asal) => (a ? `${((a.x / 1920) * 100).toFixed(2)}% ${((a.y / 1080) * 100).toFixed(2)}%` : '50% 50%');

// Latar lama tetap opak di bawah babak masuk. VO dan subtitle ada di luar kedua lapisan.
// 2.5.0-rc.2: zoomIn dan iris dibedakan. iris = lingkaran membuka tanpa skala (grafis, tegas).
// zoomIn = kamera "masuk" ke benda: lapisan baru mengembang dari titik asal (skala 0,55 -> 1) dengan tepi membulat.
export function tampilan(jenis: Efek, p: number, asal?: Asal): React.CSSProperties {
  if (p >= 1) return {};
  const s = p*p*p*(p*(6*p-15)+10);
  const u = 1-s;
  const pusat = persen(asal);
  switch (jenis) {
    case 'zoomIn': return {transformOrigin: pusat, transform:'scale('+(0.55+0.45*s)+')', borderRadius: (u*48)+'px', overflow:'hidden', opacity:Math.min(1,4*s)};
    case 'zoomOut': return {transformOrigin: pusat, transform:'scale('+(1+.22*u)+')', opacity:s};
    case 'angkat': return {transform:'translateY('+(u*7)+'%)',opacity:s, maskImage:'linear-gradient(transparent '+(126*u-26)+'%,black '+126*u+'%)'};
    case 'samping': return {transform:'translateX('+(u*8)+'%)',opacity:s, maskImage:'linear-gradient(90deg,transparent '+(126*u-26)+'%,black '+126*u+'%)'};
    case 'iris': return {clipPath:'circle('+(110*s)+'% at '+pusat+')'};
    case 'belah': return {clipPath:'inset(0 '+50*u+'%)'};
    case 'lembut': return {transformOrigin: pusat, opacity:s,filter:'blur('+(12*u)+'px)',transform:'scale('+(1+.05*u)+')'};
    case 'larut': return {opacity:s};
  }
}

/**
 * 2.5.0-rc.2. Gerak lapisan LAMA (pasangan keluar). Lapisan lama bergerak berlawanan dengan lapisan baru,
 * sehingga perpindahan terasa dua arah (lama menjauh, baru datang).
 */
export function tampilanKeluar(jenis: Efek, p: number, asal?: Asal): React.CSSProperties {
  if (p <= 0) return {};
  if (p >= 1) return {opacity: 0};
  const s = p*p*p*(p*(6*p-15)+10);
  const pusat = persen(asal);
  switch (jenis) {
    case 'zoomIn': return {transformOrigin: pusat, transform: 'scale('+(1+0.6*s)+')', opacity: 1 - s};
    case 'zoomOut': return {transformOrigin: pusat, transform: 'scale('+(1-0.12*s)+')', opacity: 1 - 0.7*s};
    case 'angkat': return {transform: 'translateY('+(-5*s)+'%)'};
    case 'samping': return {transform: 'translateX('+(-6*s)+'%)'};
    case 'lembut': return {filter: 'blur('+(10*s)+'px)'};
    default: return {};
  }
}

/**
 * 2.5.0-rc.2 (opsional). Bungkus isi babak LAMA dengan <BabakKeluar> memakai mulai, durasi, jenis, dan asal yang SAMA
 * dengan <Babak> berikutnya. Tanpa ini lapisan lama diam di bawah seperti 2.5.0-rc.1.
 */
export const BabakKeluar: React.FC<{mulai: number; jenis: Efek; durasi?: number; asal?: Asal; children: React.ReactNode}> = ({mulai, jenis, durasi = .8, asal, children}) => {
  const {t} = useT();
  const p = ENABLE_TRANSISI ? Math.min(1, Math.max(0, (t - mulai) / Math.max(.4, Math.min(1.5, durasi)))) : (t >= mulai ? 1 : 0);
  return <div style={{position: 'absolute', inset: 0, ...tampilanKeluar(jenis, p, asal)}}>{children}</div>;
};

const Masuk = forwardRef<HTMLDivElement, Props>(({mulai,otomatis,jenis='auto',durasi=.8,asal,children,style},ref) => {
  const {t} = useT();
  if (t < mulai) return null;
  const p = ENABLE_TRANSISI ? Math.min(1,(t-mulai)/Math.max(.4,Math.min(1.5,durasi))) : 1;
  return <div ref={ref} style={{position:'absolute',inset:0,overflow:'hidden',...style}}>
    <div style={{position:'absolute',inset:0,...tampilan(jenis==='auto'?otomatis:jenis,p,asal)}}>{children}</div>
  </div>;
});
Masuk.displayName = 'Babak';
export const Babak = Interactive.create({
  Component: Masuk, componentName:'Babak',
  schema:{
    jenis: opsi('auto','Transisi masuk',['auto','zoomIn','zoomOut','angkat','samping','iris','belah','lembut','larut']),
    durasi: angka(.8,'Durasi (detik)',.05,.4,1.5),
  },
});
