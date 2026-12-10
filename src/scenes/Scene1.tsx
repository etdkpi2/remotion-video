import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, FPS} from 'remotion';
import {defineScene, useT} from '../sceneTime';
import {C} from '../theme';
import {Kamera, Lapisan} from '../components/Kamera';
import {LatarKantor} from '../components/LatarKantor';
import {KarakterVektor} from '../components/KarakterVektor';
import {Teks} from '../components/Teks';
import {Balon} from '../components/Balon';

const Content: React.FC = () => {
  const {t} = useT();
  const frame = useCurrentFrame();
  const glowPulse = interpolate(Math.sin((frame / FPS) * Math.PI * 0.5), [-1, 1], [0.75, 1]);

  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.bg} 0%, ${C.bg2} 100%)`}}>
      <Kamera dorong={0.04} pusatX={1040} pusatY={520} fokus="masuk">
        <Lapisan kedalaman={0.65}>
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

        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}
        >
          <ellipse
            cx={1180}
            cy={460}
            rx={320}
            ry={180}
            fill={C.yellow}
            opacity={0.14 * glowPulse}
          />
          <rect
            x={950}
            y={310}
            width={460}
            height={300}
            rx={18}
            fill={C.cream}
            opacity={0.95}
          />
          <line x1={990} y1={365} x2={1370} y2={365} stroke={C.ink} strokeWidth={4} opacity={0.25} />
          <line x1={990} y1={415} x2={1320} y2={415} stroke={C.ink} strokeWidth={4} opacity={0.2} />
          <line x1={990} y1={465} x2={1350} y2={465} stroke={C.ink} strokeWidth={4} opacity={0.2} />
          <line x1={990} y1={515} x2={1260} y2={515} stroke={C.ink} strokeWidth={4} opacity={0.2} />
        </svg>

        <Teks
          name="Pita bab 1"
          teks="BAB 1 • DARI BLUEPRINT KE PART 2"
          x={120}
          y={90}
          lebar={560}
          ukuran={24}
          tebal={800}
          warna={C.ink}
          latar={C.yellow}
          radius={10}
          padding={10}
          putar={0}
          masuk={0.1}
          animasi="geser"
        />

        <Teks
          name="Judul scene 1"
          teks="BLUEPRINT SELESAI"
          x={120}
          y={165}
          lebar={760}
          ukuran={74}
          tebal={900}
          warna={C.cream}
          latar={C.accent}
          radius={14}
          padding={18}
          putar={0}
          masuk={0.2}
          animasi="pop"
        />

        <Teks
          name="Subjudul scene 1"
          teks="Siap bikin konten, tapi mulai dari mana?"
          x={120}
          y={315}
          lebar={760}
          ukuran={38}
          tebal={700}
          warna={C.white}
          latar={C.ink}
          radius={12}
          padding={14}
          putar={0}
          masuk={9.15}
          animasi="geser"
        />

        <KarakterVektor
          name="Pria kantor"
          x={520}
          y={910}
          tinggi={740}
          rambut="pendek"
          seragam="sweater"
          masuk={0.35}
          bicara={[[0, 15.8]]}
          ekspresi={[
            {at: 0, ekspresi: 'senang'},
            {at: 9.2, ekspresi: 'bingung'},
          ]}
          pose={[
            {at: 0, pose: 'menjelaskan'},
            {at: 9.2, pose: 'berpikir'},
          ]}
          mode={[{at: 0, mode: 'goyang'}]}
          garis
          seed="pria-kantor-part2"
        />

        <Balon
          name="Balon tanda tanya"
          teks="Mulai dari mana?"
          jenis="pikiran"
          bentuk="awan"
          sisi="kanan"
          x={530}
          y={155}
          lebar={360}
          ukuran={32}
          warna={C.ink}
          latar={C.cream}
          garis={C.ink}
          masuk={9.2}
          keluar={15.5}
        />
      </Kamera>
    </AbsoluteFill>
  );
};

export const Scene1 = defineScene(0, Content);
