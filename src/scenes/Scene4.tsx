// Scene 4 (Mode Defensif): lanjutan scene 3, tiga serangan datang lalu pagar menutup.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {Latar} from '../components/Latar';
import {Ikon} from '../components/Ikon';
import {KarakterVektor} from '../components/KarakterVektor';
import {Teks} from '../components/Teks';
import {HOST, SATPAM} from './umum';

const Content: React.FC = () => (
  <AbsoluteFill>
    <Latar mood="biru" sunX={1330} sunY={600} />
    <KarakterVektor name="Host" x={470} y={930} tinggi={780} rambut="pendek" warna={HOST} hadap="kanan" pose={[{at: -10, pose: 'menjelaskan'}, {at: 5.0, pose: 'menunjuk'}, {at: 9.3, pose: 'setuju'}]} mode={[{at: -1, mode: 'goyang'}]} masuk={-3} garis seed="host" />
    <Ikon name="Siluet kepala" jenis="siluet" x={1330} y={600} ukuran={740} masuk={-3} warna="#0B1E4A" />
    <Ikon name="Pintu citra diri" jenis="pintu" x={1330} y={745} ukuran={340} masuk={-3} />
    <Teks name="Label pintu" teks={'CITRA\nDIRI'} x={1284} y={650} lebar={220} ukuran={44} warna="#FFF1D6" rata="center" masuk={-3} />
    <KarakterVektor name="Satpam Ego" x={1140} y={905} tinggi={400} rambut="pendek" warna={SATPAM} hadap="kanan" pose={[{at: -10, pose: 'setuju'}, {at: 6.7, pose: 'menunjuk'}]} mode={[{at: -1, mode: 'goyang'}, {at: 6.7, mode: 'diam'}]} masuk={-3} bicara={false} garis seed="satpam" />
    <Ikon name="Panah serangan 1" jenis="panahSerang" x={880} y={430} ukuran={170} masuk={1.4} keluar={6.2} />
    <Teks name="Label serangan 1" teks="MENYERANG" x={730} y={330} lebar={330} ukuran={36} warna="#FFF1D6" latar="#E5484D" rata="center" padding={10} masuk={1.5} keluar={6.2} />
    <Ikon name="Panah serangan 2" jenis="panahSerang" x={880} y={600} ukuran={170} masuk={3.0} keluar={6.2} />
    <Teks name="Label serangan 2" teks="MENGHAKIMI" x={730} y={500} lebar={330} ukuran={36} warna="#FFF1D6" latar="#E5484D" rata="center" padding={10} masuk={3.1} keluar={6.2} />
    <Ikon name="Panah serangan 3" jenis="panahSerang" x={880} y={770} ukuran={170} masuk={4.6} keluar={6.2} />
    <Teks name="Label serangan 3" teks="MENGUNGKIT KESALAHAN" x={680} y={670} lebar={430} ukuran={32} warna="#FFF1D6" latar="#E5484D" rata="center" padding={10} masuk={4.7} keluar={6.2} />
    <Ikon name="Pagar menutup" jenis="pagar" x={1330} y={780} ukuran={420} masuk={6.3} aksi={6.5} />
    <Teks name="Pita Mode Defensif" teks="MODE DEFENSIF" x={800} y={60} lebar={760} ukuran={80} warna="#FFF1D6" latar="#F28A2E" putar={-3} rata="center" padding={20} bayangan masuk={9.3} animasi="pop" />
    <Ikon name="Perisai defensif" jenis="perisai" x={1650} y={330} ukuran={170} masuk={10.0} />
  </AbsoluteFill>
);

export const Scene4 = defineScene(3, Content);
