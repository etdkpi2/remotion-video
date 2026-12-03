// Scene 8 (Detektif dan Arsitek): ikon detektif memudar jadi abu, berganti ikon arsitek.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {Latar} from '../components/Latar';
import {Ikon} from '../components/Ikon';
import {KarakterVektor} from '../components/KarakterVektor';
import {Teks} from '../components/Teks';
import {Balon} from '../components/Balon';
import {HOST} from './umum';

const Content: React.FC = () => (
  <AbsoluteFill>
    <Latar mood="biru" sunX={1330} sunY={600} />
    <KarakterVektor name="Host" x={470} y={930} tinggi={780} rambut="pendek" warna={HOST} hadap="kanan" pose={[{at: -10, pose: 'turun'}, {at: 0.8, pose: 'menjelaskan'}, {at: 5.0, pose: 'berpikir'}, {at: 13.6, pose: 'menunjuk'}, {at: 19.5, pose: 'menjelaskan'}]} mode={[{at: -1, mode: 'goyang'}]} masuk={0.1} garis seed="host" />
    <Ikon name="Tanda tanya manfaat" jenis="tanya" x={1330} y={470} ukuran={260} masuk={0.8} keluar={3.2} />
    <Ikon name="Cahaya lega" jenis="cahaya" x={1330} y={470} ukuran={260} masuk={3.4} keluar={4.9} />
    <Ikon name="Topi detektif" jenis="topiDetektif" x={1280} y={470} ukuran={400} masuk={5.0} keluar={10.9} />
    <Ikon name="Kaca pembesar detektif" jenis="kacaPembesar" x={1560} y={620} ukuran={300} masuk={5.3} keluar={10.9} />
    <Teks name="Pill Detektif" teks="DETEKTIF" x={1100} y={720} lebar={420} ukuran={56} warna="#FFF1D6" latar="#0B1E4A" rata="center" padding={14} bayangan masuk={5.4} animasi="pop" />
    <Ikon name="Topi detektif (abu)" jenis="topiDetektif" x={1280} y={470} ukuran={400} abu masuk={11.0} keluar={13.5} />
    <Ikon name="Kaca pembesar (abu)" jenis="kacaPembesar" x={1560} y={620} ukuran={300} abu masuk={11.0} keluar={13.5} />
    <Ikon name="Baterai lelah" jenis="baterai" x={1330} y={300} ukuran={200} masuk={11.2} keluar={13.5} warna="#E5484D" />
    <Ikon name="Cetak biru arsitek" jenis="blueprint" x={1250} y={470} ukuran={400} masuk={14.0} />
    <Ikon name="Penggaris arsitek" jenis="penggaris" x={1560} y={620} ukuran={300} masuk={14.5} />
    <Teks name="Pill Arsitek" teks="ARSITEK" x={1060} y={720} lebar={420} ukuran={56} warna="#7EE0A8" latar="#0B1E4A" rata="center" padding={14} bayangan masuk={16.2} animasi="pop" />
    <Ikon name="Jabat tangan bersama tim" jenis="jabat" x={1730} y={330} ukuran={200} masuk={17.4} />
    <Balon name="Balon Host" teks="Apa yang bisa kita lakukan beda besok?" jenis="ucapan" sisi="kanan" x={470} y={165} lebar={560} masuk={19.8} keluar={24.5} />
    <Ikon name="Target tercapai" jenis="target" x={1730} y={700} ukuran={200} masuk={22.6} />
    <Ikon name="Centang target capai" jenis="centang" x={1400} y={820} ukuran={130} masuk={23.6} />
  </AbsoluteFill>
);

export const Scene8 = defineScene(7, Content);
