import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene, useT} from '../sceneTime';
import {C} from '../theme';
import {Kamera} from '../components/Kamera';
import {JalurTitik} from '../components/JalurTitik';
import {KotakSejajar} from '../components/KotakSejajar';
import {Teks} from '../components/Teks';

const Content: React.FC = () => {
  const {t} = useT();

  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.bg2} 0%, ${C.bg} 100%)`}}>
      <Kamera
        kunci={[
          {at: 0, x: 960, y: 540, skala: 1.0, putar: 0, kabur: 0},
          {at: 8.0, x: 1000, y: 550, skala: 1.05, putar: 0, kabur: 0},
        ]}
      >
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}
        >
          <circle cx={280} cy={220} r={200} fill={C.yellow} opacity={0.12} />
          <circle cx={1660} cy={840} r={240} fill={C.accent} opacity={0.14} />
        </svg>

        <Teks
          name="Judul Misi 2 & Misi 3"
          teks="MISI 2 & MISI 3: DOKUMEN & ALUR PRODUKSI"
          x={160}
          y={100}
          lebar={1320}
          ukuran={52}
          tebal={900}
          warna={C.cream}
          latar={C.accent}
          radius={12}
          padding={14}
          putar={0}
          masuk={0.15}
          animasi="geser"
        />

        <Teks
          name="Subjudul Misi 2"
          teks="Misi 2: Dokumen Perantara"
          x={160}
          y={215}
          lebar={680}
          ukuran={34}
          tebal={800}
          warna={C.yellow}
          putar={0}
          masuk={0.4}
          animasi="pudar"
        />

        <KotakSejajar
          name="Perantara Misi 2"
          susunan="baris"
          kolom={3}
          x={160}
          y={275}
          lebar={480}
          tinggiKotak={135}
          jarak={24}
          ukuran={28}
          latar={C.cream}
          warnaTeks={C.ink}
          radius={14}
          butir={[
            {teks: 'Blueprint', sub: 'Titik awal', at: 0.6, warna: C.cream, warnaTeks: C.ink},
            {teks: 'Naskah Materi & Script', sub: 'Dokumen perantara', at: 1.8, warna: C.yellow, warnaTeks: C.ink},
            {teks: 'Konten Final', sub: 'Siap pakai', at: 4.5, warna: C.cream, warnaTeks: C.ink},
          ]}
          masuk={0.5}
        />

        <Teks
          name="Subjudul Misi 3"
          teks="Misi 3: Alur Produksi Video"
          x={160}
          y={475}
          lebar={680}
          ukuran={34}
          tebal={800}
          warna={C.yellow}
          putar={0}
          masuk={8.0}
          animasi="pudar"
        />

        <JalurTitik
          name="Jalur produksi Misi 3"
          titik={[
            {x: 340, y: 660, label: 'Script', at: 8.5},
            {x: 960, y: 660, label: 'Produksi Video', at: 10.2},
            {x: 1580, y: 660, label: 'Render', at: 12.2},
          ]}
          warna={C.accent}
          warnaGaris={C.cream}
          warnaTeks={C.white}
          ukuran={32}
          labelBawah
          masuk={8.2}
        />
      </Kamera>
    </AbsoluteFill>
  );
};

export const Scene5 = defineScene(4, Content);
