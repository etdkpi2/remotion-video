import React from 'react';
import {defineScene, useT} from '../sceneTime';
import {C} from '../theme';
import {Kamera, Lapisan} from '../components/Kamera';
import {LatarKantor} from '../components/LatarKantor';
import {KarakterVektor} from '../components/KarakterVektor';
import {KotakSejajar} from '../components/KotakSejajar';
import {Teks} from '../components/Teks';

const Content: React.FC = () => {
  const {t} = useT();

  return (
    <Kamera dorong={0.04} pusatX={1080} pusatY={500} fokus="masuk">
      <Lapisan kedalaman={0.7}>
        <LatarKantor
          varian="ruang-rapat"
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
        name="Judul Misi 4"
        teks="MISI 4: PRAKTIK BAHAN SAMPAI EDITING"
        x={120}
        y={95}
        lebar={1240}
        ukuran={54}
        tebal={900}
        warna={C.cream}
        latar={C.accent}
        radius={12}
        padding={14}
        putar={0}
        masuk={0.15}
        animasi="geser"
      />

      <KotakSejajar
        name="Bahan praktik Misi 4"
        susunan="baris"
        kolom={3}
        x={120}
        y={210}
        lebar={360}
        tinggiKotak={130}
        jarak={20}
        ukuran={28}
        latar={C.cream}
        warnaTeks={C.ink}
        radius={14}
        butir={[
          {teks: 'Adegan', sub: 'Struktur visual', at: 2.5, warna: C.cream, warnaTeks: C.ink},
          {teks: 'Motion Graphics', sub: 'Grafis bergerak', at: 4.5, warna: C.cream, warnaTeks: C.ink},
          {teks: 'Voice Over', sub: 'Narasi suara', at: 6.5, warna: C.cream, warnaTeks: C.ink},
        ]}
        masuk={2.2}
      />

      <Teks
        name="Ajakan satu baris blueprint"
        teks="Siapkan 1 baris blueprint sebagai bahan berpikir selama Part 2"
        x={120}
        y={380}
        lebar={1120}
        ukuran={34}
        tebal={800}
        warna={C.ink}
        latar={C.yellow}
        radius={12}
        padding={14}
        putar={0}
        masuk={11.0}
        animasi="pop"
      />

      <KarakterVektor
        name="Wanita kantor"
        x={380}
        y={910}
        tinggi={740}
        rambut="cepol"
        seragam="blazer"
        masuk={0.3}
        bicara={[]}
        ekspresi={[{at: 0, ekspresi: 'senang'}]}
        pose={[{at: 0, pose: 'menjelaskan'}]}
        mode={[{at: 0, mode: 'goyang'}]}
        garis
        seed="wanita-kantor-part2"
      />

      <KarakterVektor
        name="Pria kantor"
        x={1460}
        y={910}
        tinggi={740}
        rambut="pendek"
        seragam="sweater"
        masuk={0.5}
        bicara={[[0, 18.5]]}
        ekspresi={[{at: 0, ekspresi: 'senang'}]}
        pose={[{at: 0, pose: 'setuju'}]}
        mode={[{at: 0, mode: 'goyang'}]}
        garis
        seed="pria-kantor-part2"
      />
    </Kamera>
  );
};

export const Scene6 = defineScene(5, Content);
