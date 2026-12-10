import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene, useT} from '../sceneTime';
import {C} from '../theme';
import {Kamera, Lapisan} from '../components/Kamera';
import {LatarKantor} from '../components/LatarKantor';
import {KarakterVektor} from '../components/KarakterVektor';
import {JudulEditorial} from '../components/JudulEditorial';
import {Teks} from '../components/Teks';

const Content: React.FC = () => {
  const {t} = useT();

  return (
    <Kamera dorong={0.05} pusatX={960} pusatY={480} fokus="masuk">
      <Lapisan kedalaman={0.7}>
        <LatarKantor
          varian="ruang-kerja"
          palet={{
            dinding: C.bg,
            dinding2: C.navyMid,
            lantai: C.bg2,
            lantai2: C.ink,
            kayu: C.navyFar,
            kayuGelap: C.ink,
            aksen: C.accent,
            aksen2: C.yellow,
            aksen3: C.cream,
          }}
        />
      </Lapisan>

      <Teks
        name="Pita bab 3"
        teks="BAB 3 • MULAI DARI MISI 1"
        x={140}
        y={100}
        lebar={540}
        ukuran={26}
        tebal={800}
        warna={C.ink}
        latar={C.yellow}
        radius={10}
        padding={10}
        putar={0}
        masuk={0.15}
        animasi="geser"
      />

      <JudulEditorial
        name="Pesan inti penutup"
        tegas="BERNILAI SAAT DIPRODUKSI"
        miring="dengan standar yang tepat"
        stabilo="tepat"
        stabiloAt={1.5}
        x={140}
        y={175}
        lebar={1160}
        ukuran={58}
        warna={C.white}
        warnaStabilo={C.yellow}
        masuk={0.25}
      />

      <Teks
        name="Ajakan mulai Misi 1"
        teks="Yuk kita mulai dari Misi 1 • Sampai jumpa"
        x={140}
        y={425}
        lebar={920}
        ukuran={36}
        tebal={800}
        warna={C.ink}
        latar={C.cream}
        radius={14}
        padding={16}
        putar={0}
        masuk={9.0}
        animasi="pop"
      />

      <KarakterVektor
        name="Pria kantor"
        x={1480}
        y={910}
        tinggi={740}
        rambut="pendek"
        seragam="sweater"
        masuk={0.4}
        bicara={[[0, 27.5]]}
        ekspresi={[{at: 0, ekspresi: 'senang'}]}
        pose={[
          {at: 0, pose: 'menjelaskan'},
          {at: 9.0, pose: 'melambai'},
        ]}
        mode={[{at: 0, mode: 'goyang'}]}
        garis
        seed="pria-kantor-part2"
      />
    </Kamera>
  );
};

export const Scene7 = defineScene(6, Content);
