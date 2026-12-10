import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene, useT} from '../sceneTime';
import {C} from '../theme';
import {Kamera} from '../components/Kamera';
import {KotakSejajar} from '../components/KotakSejajar';
import {Ceklis} from '../components/Ceklis';
import {Teks} from '../components/Teks';

const Content: React.FC = () => {
  const {t} = useT();

  return (
    <AbsoluteFill style={{background: `linear-gradient(135deg, ${C.bg} 0%, ${C.bg2} 60%, ${C.navyMid} 100%)`}}>
      <Kamera dorong={0.04} pusatX={960} pusatY={520} fokus="masuk">
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}
        >
          <rect x={120} y={80} width={1680} height={920} rx={28} fill="none" stroke={C.cream} strokeWidth={2} opacity={0.14} />
          <circle cx={1720} cy={880} r={220} fill={C.accent} opacity={0.14} />
        </svg>

        <Teks
          name="Judul empat misi"
          teks="EMPAT MISI TRAINING DESIGN PART 2"
          x={160}
          y={105}
          lebar={1280}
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
          name="Daftar empat misi"
          susunan="baris"
          kolom={4}
          x={160}
          y={220}
          lebar={360}
          tinggiKotak={140}
          jarak={24}
          ukuran={30}
          latar={C.cream}
          warnaTeks={C.ink}
          radius={14}
          butir={[
            {teks: 'Misi 1', sub: 'Microlearning & Bloom', at: 0.4, warna: C.yellow, warnaTeks: C.ink},
            {teks: 'Misi 2', sub: 'Naskah & Script', at: 17.0, warna: C.cream, warnaTeks: C.ink},
            {teks: 'Misi 3', sub: 'Alur s.d. Render', at: 25.0, warna: C.cream, warnaTeks: C.ink},
            {teks: 'Misi 4', sub: 'Praktik s.d. Editing', at: 31.0, warna: C.cream, warnaTeks: C.ink},
          ]}
          masuk={0.3}
        />

        <Ceklis
          name="Fokus Misi 1"
          judul="Misi 1: Microlearning & Matriks Taksonomi Bloom"
          gaya="centang"
          x={160}
          y={415}
          lebar={1520}
          ukuran={30}
          warna={C.accent}
          latar={C.white}
          warnaTeks={C.ink}
          masuk={4.2}
          butir={[
            {teks: 'Durasi peserta e-learning memperhatikan materi', at: 5.5},
            {teks: 'Level Bloom menentukan jenis konten', at: 8.5},
            {teks: 'Cara menulis materi sesuai level Bloom', at: 10.5},
            {teks: 'Bentuk soal yang selaras dengan tujuan', at: 12.0},
          ]}
        />
      </Kamera>
    </AbsoluteFill>
  );
};

export const Scene4 = defineScene(3, Content);
