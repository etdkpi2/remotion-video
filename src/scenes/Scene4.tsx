// Scene 4 (Mode Defensif): match cut dari scene 3, kamera mendekat; kata-kata menyerang, pagar menutup, satpam pasang badan.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene, useT} from '../sceneTime';
import {keys, ramp, rampOut} from '../anim';
import {C} from '../theme';
import {Chip, Kamera, LatarKertas, Muncul, Papan} from '../components/kertas';
import {Kepala, Pagar, Pintu, Satpam} from '../components/ikon';
import {Penunjuk} from '../components/Penunjuk';
import {KEPALA, PINTU, SATPAM} from './Scene3';

const KATA = [
  {teks: 'Menyerang', y: 300, at: 1.0},
  {teks: 'Menghakimi', y: 450, at: 1.8},
  {teks: 'Mengungkit kesalahan', y: 600, at: 2.8},
];

const Content: React.FC = () => {
  const {t} = useT();
  const zoom = keys(t, [0, 0.9], [1.04, 1.3]);
  const tutup = ramp(t, 7.0, 7.7);
  const pasang = rampOut(t, 8.2, 8.8);
  const pantul = ramp(t, 8.4, 9.0);
  const getar = t > 7.6 && t < 8.0 ? Math.sin(t * 60) * 4 * (1 - ramp(t, 7.6, 8.0)) : 0;
  return (
    <AbsoluteFill>
      <LatarKertas tema="pagi" camX={80 + t * 4} />
      <Kamera s={zoom} cx={1180} cy={480} x={getar}>
        <Muncul x={KEPALA.x} y={KEPALA.y} masuk={-2} goyang={0.3}>
          <Kepala w={KEPALA.w} warna={t > 9.9 ? '#F3D9C2' : C.krem} />
        </Muncul>
        <Muncul x={PINTU.x} y={PINTU.y} masuk={-2} goyang={0.2}>
          <Pintu w={PINTU.w} label="Citra Diri" />
        </Muncul>
        <Muncul x={PINTU.x} y={505} masuk={6.9} dari="atas" goyang={0.1} sorot={[7.6, 8.1]}>
          <Pagar w={250} tutup={tutup} />
        </Muncul>
        <Muncul
          x={SATPAM.x + pasang * 60}
          y={SATPAM.y + pasang * 30}
          masuk={-2}
          goyang={1.2}
          skala={1 + 0.35 * pasang}
          sorot={[6.0, 7.0]}
        >
          <Satpam w={SATPAM.w} merah={ramp(t, 8.2, 8.4)} />
        </Muncul>
      </Kamera>

      {/* kata-kata yang terasa menyerang terbang ke kepala, lalu terpental */}
      {KATA.map((k, i) => (
        <Muncul
          key={k.teks}
          x={430 + 140 * rampOut(t, k.at, k.at + 1.2) - 520 * pantul}
          y={k.y}
          masuk={k.at}
          keluar={8.7}
          dari="kiri"
          miring={i % 2 ? 3 : -3}
          fase={i}
        >
          <Chip warna={C.bata} teks={C.white}>
            {k.teks}
          </Chip>
        </Muncul>
      ))}
      <Penunjuk jenis="garis" dari={{x: 760, y: 450}} ke={{x: 1080, y: 450}} muncul={4.2} hilang={6.4} warna={C.bata} />
      <Muncul x={450} y={640} masuk={10.1} dari="pop" miring={-4} sorot={[10.6, 11.4]}>
        <Papan warna={C.bata} teks={C.white} size={80} pad="28px 60px">
          Mode Defensif
        </Papan>
      </Muncul>
    </AbsoluteFill>
  );
};

export const Scene4 = defineScene(3, Content);
