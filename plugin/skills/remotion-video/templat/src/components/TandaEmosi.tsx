// TandaEmosi (v2.3.0): tanda kecil di atas kepala karakter yang menegaskan perasaan:
// '?' bingung/bertanya, '!' kaget/sadar, '...' hening/canggung, 'ide' bohlam, 'keringat' cemas.
// Muncul memantul, bergoyang pelan, lalu pudar. Hiasan saja: kalimat tetap lewat Teks/BalonDialog.
// Contoh: <TandaEmosi name="Bingung" jenis="?" {...atasKepala(1360, 900, 600, 60)} masuk={3.1} keluar={5.2} />
import React, {forwardRef} from 'react';
import {Interactive} from 'remotion';
import {KotakEdit, angka, opsi, warnaBidang} from './KotakEdit';
import {useT} from '../sceneTime';
import {pop, ramp} from '../anim';
import {C, FONT_DISPLAY} from '../theme';

export type JenisEmosi = '?' | '!' | '...' | 'ide' | 'keringat';

const TandaEmosiArt: React.FC<{
  jenis: JenisEmosi;
  /** Titik tengah tanda (koordinat layar/area), pakai atasKepala dari Dunia. */
  x: number;
  y: number;
  ukuran?: number;
  warna?: string;
  masuk: number;
  keluar?: number | null;
}> = ({jenis, x, y, ukuran = 90, warna = C.yellow, masuk, keluar}) => {
  const {t} = useT();
  const k = Math.max(0, pop(t, masuk, 9));
  const out = keluar != null ? ramp(t, keluar, keluar + 0.3) : 0;
  const vis = Math.min(1, k) * (1 - out);
  if (vis <= 0.001) return null;
  const goyang = Math.sin((t - masuk) * 5) * 8 * (1 - out);
  const s = ukuran;
  const titik = (i: number) => (Math.floor((t - masuk) * 3) % 4 > i ? 1 : 0.25);
  return (
    <svg width={s * 2} height={s * 2} style={{position: 'absolute', left: x - s, top: y - s, overflow: 'visible', opacity: vis, transform: `scale(${k}) rotate(${goyang}deg)`, pointerEvents: 'none'}}>
      {(jenis === '?' || jenis === '!') && (
        <text x={s} y={s * 1.35} textAnchor="middle" fontFamily={FONT_DISPLAY} fontWeight={800} fontSize={s * 1.5} fill={warna} stroke={C.ink} strokeWidth={s * 0.08} paintOrder="stroke">
          {jenis}
        </text>
      )}
      {jenis === '...' && [0, 1, 2].map((i) => <circle key={i} cx={s * (0.55 + i * 0.45)} cy={s} r={s * 0.14} fill={warna} stroke={C.ink} strokeWidth={s * 0.05} opacity={titik(i)} />)}
      {jenis === 'ide' && (
        <g stroke={C.ink} strokeWidth={s * 0.06} strokeLinejoin="round">
          <circle cx={s} cy={s * 0.85} r={s * 0.45} fill={warna} />
          <rect x={s * 0.78} y={s * 1.25} width={s * 0.44} height={s * 0.28} rx={s * 0.06} fill={C.cream} />
          {[-60, -20, 20, 60].map((a) => (
            <line key={a} x1={s} y1={s * 0.2} x2={s} y2={s * 0.02} transform={`rotate(${a} ${s} ${s * 0.85})`} stroke={warna} strokeWidth={s * 0.08} strokeLinecap="round" />
          ))}
        </g>
      )}
      {jenis === 'keringat' && (
        <path d={`M ${s} ${s * 0.4} Q ${s * 1.45} ${s * 1.05} ${s} ${s * 1.4} Q ${s * 0.55} ${s * 1.05} ${s} ${s * 0.4} Z`} fill="#7FD3FF" stroke={C.ink} strokeWidth={s * 0.06} />
      )}
    </svg>
  );
};

const TandaEmosiLayer = forwardRef<HTMLDivElement, React.ComponentProps<typeof TandaEmosiArt> & {style?: React.CSSProperties}>(
  ({style, ...p}, ref) => (
    <KotakEdit ref={ref} style={style} kotak={{left: p.x-(p.ukuran??90)/2, top: p.y-(p.ukuran??90)/2, width: p.ukuran??90, height: p.ukuran??90}}>
      <TandaEmosiArt {...p} />
    </KotakEdit>
  ),
);
TandaEmosiLayer.displayName = 'TandaEmosi';
export const TandaEmosi = Interactive.create({
  Component: TandaEmosiLayer, componentName: 'TandaEmosi',
  schema: {x: angka(0,'Posisi X'), y: angka(0,'Posisi Y'), jenis: opsi('?','Simbol',['?','!','...','ide','keringat']), ukuran: angka(90,'Ukuran',1,20,350),
    warna: warnaBidang('#ffda59','Warna'), masuk: angka(0,'Masuk',0.05), keluar: angka(null,'Keluar',0.05)},
});
