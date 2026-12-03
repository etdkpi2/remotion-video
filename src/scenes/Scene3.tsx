// Scene 3 (Citra Diri): Host menjelaskan insting melindungi citra diri; siluet kepala, pintu, satpam ego.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {Latar} from '../components/Latar';
import {Ikon} from '../components/Ikon';
import {KarakterVektor} from '../components/KarakterVektor';
import {Teks} from '../components/Teks';
import {Penunjuk} from '../components/Penunjuk';
import {HOST, SATPAM} from './umum';

const Content: React.FC = () => (
  <AbsoluteFill>
    <Latar mood="biru" sunX={1330} sunY={600} />
    <KarakterVektor name="Host" x={470} y={930} tinggi={780} rambut="pendek" warna={HOST} hadap="kanan" pose={[{at: -10, pose: 'turun'}, {at: 1.0, pose: 'menjelaskan'}, {at: 9.0, pose: 'menunjuk'}, {at: 16.0, pose: 'setuju'}, {at: 23.8, pose: 'menjelaskan'}]} mode={[{at: -1, mode: 'goyang'}]} masuk={0.1} garis seed="host" />
    <Ikon name="Perisai refleks" jenis="perisai" x={1330} y={480} ukuran={380} masuk={0.8} keluar={3.7} />
    <Ikon name="Siluet kepala" jenis="siluet" x={1330} y={600} ukuran={740} masuk={3.9} warna="#0B1E4A" />
    <Penunjuk name="Sorot siluet" jenis="lingkaran" ke={{x: 1330, y: 560}} r={330} muncul={8.4} hilang={13.2} />
    <Teks name="Pita Citra Diri" teks="CITRA DIRI (SELF-IMAGE)" x={760} y={60} lebar={800} ukuran={76} warna="#FFF1D6" latar="#F28A2E" putar={-3} rata="center" padding={20} bayangan masuk={13.9} animasi="pop" />
    <Ikon name="Bintang kompeten" jenis="bintang" x={1000} y={330} ukuran={150} masuk={16.0} keluar={19.3} />
    <Ikon name="Pintu citra diri" jenis="pintu" x={1330} y={745} ukuran={340} masuk={19.7} />
    <Teks name="Label pintu" teks={'CITRA\nDIRI'} x={1284} y={650} lebar={220} ukuran={44} warna="#FFF1D6" rata="center" masuk={20.0} />
    <KarakterVektor name="Satpam Ego" x={1140} y={905} tinggi={400} rambut="pendek" warna={SATPAM} hadap="kanan" pose={[{at: -10, pose: 'turun'}, {at: 22.0, pose: 'setuju'}]} mode={[{at: -1, mode: 'goyang'}]} masuk={20.5} bicara={false} garis seed="satpam" />
    <Teks name="Pill Satpam Ego" teks="SATPAM EGO" x={950} y={420} lebar={340} ukuran={42} warna="#0B1E4A" latar="#FFF1D6" rata="center" padding={12} bayangan masuk={21.6} animasi="pop" />
    <Ikon name="Perisai ego kecil" jenis="perisai" x={1640} y={780} ukuran={130} masuk={25.2} />
  </AbsoluteFill>
);

export const Scene3 = defineScene(2, Content);
