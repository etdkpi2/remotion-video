// Scene 7 (Masa lalu vs masa depan): dua pertanyaan, panah mundur dan maju. Lanjutan layar terbelah.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {Latar, Belah} from '../components/Latar';
import {Ikon} from '../components/Ikon';
import {KarakterVektor} from '../components/KarakterVektor';
import {Teks} from '../components/Teks';
import {FONT_SUB} from '../theme';
import {HOST} from './umum';

const Content: React.FC = () => (
  <AbsoluteFill>
    <Latar mood="biru" sunX={960} sunY={600} />
    <Belah masuk={-3} />
    <KarakterVektor name="Host" x={960} y={930} tinggi={640} rambut="pendek" warna={HOST} hadap="kanan" pose={[{at: -10, pose: 'menjelaskan'}, {at: 2.0, pose: 'turun'}, {at: 8.2, pose: 'menunjuk'}, {at: 15.0, pose: 'setuju'}, {at: 20.2, pose: 'menjelaskan'}]} mode={[{at: -1, mode: 'goyang'}]} masuk={-3} garis seed="host" />
    <Teks name="Judul FEEDBACK" teks="FEEDBACK" x={345} y={170} lebar={780} ukuran={72} warna="#C9CFDB" rata="center" masuk={-3} />
    <Teks name="Judul FEEDFORWARD" teks="FEEDFORWARD" x={1275} y={170} lebar={800} ukuran={72} warna="#FFFFFF" rata="center" masuk={-3} />
    <Teks name="Pertanyaan masa lalu" teks="Kenapa kemarin bisa begini?" x={90} y={300} lebar={660} ukuran={50} warna="#2A303F" font={FONT_SUB} tebal={600} latar="#C9CFDB" garisKiri="#4A5368" padding={24} bayangan masuk={2.0} />
    <Ikon name="Panah mundur" jenis="panahKiri" x={420} y={560} ukuran={200} abu masuk={3.2} />
    <Ikon name="Jam masa lalu" jenis="jam" x={420} y={760} ukuran={190} abu masuk={5.2} aksi={5.2} keluar={14.8} />
    <Teks name="Pertanyaan masa depan" teks="Besok kita bisa ngapain biar hasilnya beda?" x={1140} y={300} lebar={700} ukuran={50} warna="#0B1E4A" font={FONT_SUB} tebal={600} latar="#FFF1D6" garisKiri="#3DBE7A" padding={24} bayangan masuk={9.0} />
    <Ikon name="Panah maju" jenis="panahKanan" x={1500} y={560} ukuran={200} masuk={10.2} keluar={12.0} />
    <Ikon name="Setir bisa kita atur" jenis="setir" x={1500} y={560} ukuran={210} masuk={12.1} keluar={17.9} aksi={12.1} />
    <Ikon name="Peringatan kesalahan tetap dibahas" jenis="peringatan" x={420} y={740} ukuran={190} masuk={15.0} keluar={20.0} />
    <Ikon name="Api pemicu obrolan" jenis="api" x={1500} y={560} ukuran={210} masuk={18.0} keluar={20.9} />
    <Ikon name="Cetak biru perbaikan" jenis="blueprint" x={1500} y={560} ukuran={250} masuk={21.0} />
    <Ikon name="Kaca pembesar siapa yang salah" jenis="kacaPembesar" x={420} y={740} ukuran={190} abu masuk={22.8} keluar={24.1} />
    <Ikon name="Silang bukan mencari yang salah" jenis="silang" x={420} y={740} ukuran={190} masuk={24.2} />
  </AbsoluteFill>
);

export const Scene7 = defineScene(6, Content);
