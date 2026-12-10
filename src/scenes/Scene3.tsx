import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene, useT} from '../sceneTime';
import {C} from '../theme';
import {Kamera} from '../components/Kamera';
import {BentukBerubah} from '../components/BentukBerubah';
import {KotakSejajar} from '../components/KotakSejajar';
import {JudulEditorial} from '../components/JudulEditorial';
import {Teks} from '../components/Teks';

const Content: React.FC = () => {
  const {t} = useT();

  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 65% 40%, ${C.navyMid} 0%, ${C.bg} 55%, ${C.ink} 100%)`}}>
      <Kamera
        kunci={[
          {at: 0, x: 960, y: 540, skala: 1.0, putar: 0, kabur: 4},
          {at: 1.2, x: 960, y: 540, skala: 1.04, putar: 0, kabur: 0},
          {at: 6.5, x: 1020, y: 550, skala: 1.06, putar: 0, kabur: 0},
        ]}
      >
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}
        >
          <circle cx={1540} cy={260} r={240} fill={C.accent} opacity={0.16} />
          <circle cx={340} cy={820} r={280} fill={C.yellow} opacity={0.11} />
          <line x1={760} y1={520} x2={1760} y2={520} stroke={C.cream} strokeWidth={3} strokeDasharray="10 10" opacity={0.45} />
        </svg>

        <Teks
          name="Label Part 2"
          teks="TRAINING DESIGN PART DUA"
          x={140}
          y={100}
          lebar={760}
          ukuran={28}
          tebal={800}
          warna={C.ink}
          latar={C.yellow}
          radius={10}
          padding={10}
          putar={0}
          masuk={0.1}
          animasi="geser"
        />

        <JudulEditorial
          name="Judul fokus Part 2"
          tegas="BAGAIMANA BLUEPRINT MENJADI"
          miring="konten yang fokus"
          stabilo="fokus"
          stabiloAt={3.8}
          x={140}
          y={170}
          lebar={1160}
          ukuran={60}
          warna={C.white}
          warnaStabilo={C.yellow}
          masuk={0.2}
        />

        <BentukBerubah
          name="Transformasi blueprint"
          bentuk="kotak"
          at={4.2}
          label={['Blueprint']}
          x={420}
          y={540}
          ukuran={210}
          warna={C.accent}
          warnaLabel={C.white}
          cincin
          masuk={0.5}
        />

        <KotakSejajar
          name="Tiga kualitas konten"
          susunan="baris"
          kolom={3}
          x={760}
          y={465}
          lebar={310}
          tinggiKotak={150}
          jarak={28}
          ukuran={30}
          latar={C.cream}
          warnaTeks={C.ink}
          radius={14}
          butir={[
            {teks: 'Fokus', sub: 'Terarah', at: 3.8, warna: C.cream, warnaTeks: C.ink},
            {teks: 'Tepat Produksi', sub: 'Standar jelas', at: 5.5, warna: C.cream, warnaTeks: C.ink},
            {teks: 'Mudah Diingat', sub: 'Peserta fokus', at: 7.5, warna: C.yellow, warnaTeks: C.ink},
          ]}
          masuk={3.6}
        />
      </Kamera>
    </AbsoluteFill>
  );
};

export const Scene3 = defineScene(2, Content);
