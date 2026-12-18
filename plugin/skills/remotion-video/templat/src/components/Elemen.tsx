import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {KotakEdit, angka} from './KotakEdit';

// Isi menggunakan koordinat lokal (0,0) di sudut kiri atas kotak.
type Props = {
  x: number; y: number; lebar: number; tinggi: number;
  children: React.ReactNode; style?: React.CSSProperties;
};
const Layer = forwardRef<HTMLDivElement, Props>(({x,y,lebar,tinggi,children,style}, ref) => (
  <KotakEdit ref={ref} style={{pointerEvents:'auto',...style}} kotak={{left:x,top:y,width:lebar,height:tinggi}}>
    <div style={{position:'absolute',left:x,top:y,width:lebar,height:tinggi}}>{children}</div>
  </KotakEdit>
));
Layer.displayName = 'Elemen';
export const Elemen = Interactive.create({
  Component: Layer, componentName: 'Elemen',
  schema: {
    x: angka(0,'Posisi X'), y: angka(0,'Posisi Y'),
    lebar: angka(200,'Lebar kotak',1,1,3840), tinggi: angka(200,'Tinggi kotak',1,1,2160),
  },
});
