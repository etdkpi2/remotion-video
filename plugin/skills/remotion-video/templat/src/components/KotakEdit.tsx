// Pembungkus agar setiap elemen bisa dipilih dan digeser SENDIRI di Remotion Studio (Interactive.create).
// Kotak = batas elemen di kanvas. `style` dari Studio (translate, scale, rotate) dikenakan pada kotak ini saja,
// jadi elemen lain tidak ikut bergerak. Isi tetap digambar dalam koordinat kanvas 1920x1080.
import React, {forwardRef} from 'react';
import {WIDTH, HEIGHT} from '../timing';

export type Kotak = {left: number; top: number; width: number; height: number};

export const KotakEdit = forwardRef<HTMLDivElement, {kotak: Kotak; style?: React.CSSProperties; children?: React.ReactNode}>(
  ({kotak, style, children}, ref) => (
    <div
      ref={ref}
      style={{
        position: 'absolute',
        left: kotak.left,
        top: kotak.top,
        width: Math.max(1, kotak.width),
        height: Math.max(1, kotak.height),
        ...style,
      }}
    >
      <div style={{position: 'absolute', left: -kotak.left, top: -kotak.top, width: WIDTH, height: HEIGHT, pointerEvents: 'none'}}>
        {children}
      </div>
    </div>
  ),
);
KotakEdit.displayName = 'KotakEdit';

/** Bidang angka untuk skema Studio. */
export const angka = (def: number | null, description: string, step = 1, min?: number, max?: number) =>
  ({type: 'number', default: def, step, min, max, description, hiddenFromList: false, keyframable: false}) as const;
/** Bidang teks untuk skema Studio. */
export const tulisan = (def: string, description: string) => ({type: 'string', default: def, description}) as const;
/** Bidang warna untuk skema Studio. */
export const warnaBidang = (def: string, description: string) => ({type: 'color', default: def, description, keyframable: false}) as const;

export const opsi = (def: string, description: string, values: string[]) => ({
  type: 'enum', default: def, description, keyframable: false,
  variants: Object.fromEntries(values.map(value => [value, {}])),
} as const);
