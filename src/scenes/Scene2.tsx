import React from 'react';
import {defineScene, useT} from '../sceneTime';
import {C} from '../theme';
import {Kamera, Lapisan} from '../components/Kamera';
import {LatarKantor} from '../components/LatarKantor';
import {KarakterVektor} from '../components/KarakterVektor';
import {JalurTitik} from '../components/JalurTitik';
import {Teks} from '../components/Teks';

const Content: React.FC = () => {
  const {t} = useT();

  return (
    <Kamera dorong={0.04} pusatX={1020} pusatY={500} fokus="masuk">
      <Lapisan kedalaman={0.7}>
        <LatarKantor
          varian="ruang-pelatihan"
          palet={{
            dinding: C.bg2,
            dinding2: C.navyMid,
            lantai: C.bg,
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
        name="Judul scene 2"
        teks="PART 1: TAKSONOMI BLOOM & BLUEPRINT"
        x={120}
        y={100}
        lebar={1180}
        ukuran={56}
        tebal={900}
        warna={C.cream}
        latar={C.accent}
        radius={12}
        padding={14}
        putar={0}
        masuk={0.15}
        animasi="geser"
      />

      <JalurTitik
        name="Jalur Part 1"
        titik={[
          {x: 680, y: 360, label: 'Taksonomi Bloom', at: 0.6},
          {x: 1080, y: 360, label: 'Blueprint Training', at: 4.5},
          {x: 1480, y: 360, label: 'Apa yang diajarkan', at: 9.2},
        ]}
        warna={C.yellow}
        warnaGaris={C.cream}
        warnaTeks={C.white}
        ukuran={30}
        labelBawah
        masuk={0.4}
      />

      <Teks
        name="Catatan inti Part 1"
        teks="Menjawab: apa yang perlu diajarkan kepada peserta"
        x={660}
        y={470}
        lebar={860}
        ukuran={34}
        tebal={700}
        warna={C.ink}
        latar={C.cream}
        radius={12}
        padding={16}
        putar={0}
        masuk={9.0}
        animasi="pudar"
      />

      <KarakterVektor
        name="Wanita kantor"
        x={360}
        y={910}
        tinggi={740}
        rambut="cepol"
        seragam="blazer"
        masuk={0.3}
        bicara={[]}
        ekspresi={[{at: 0, ekspresi: 'netral'}]}
        pose={[{at: 0, pose: 'menjelaskan'}]}
        mode={[{at: 0, mode: 'goyang'}]}
        garis
        seed="wanita-kantor-part2"
      />
    </Kamera>
  );
};

export const Scene2 = defineScene(1, Content);
