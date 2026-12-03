// Scene 9 (Manfaat Feedforward): tiga poin manfaat muncul satu per satu.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {Latar} from '../components/Latar';
import {Ikon} from '../components/Ikon';
import {KarakterVektor} from '../components/KarakterVektor';
import {Teks} from '../components/Teks';
import {HOST} from './umum';

const Content: React.FC = () => (
  <AbsoluteFill>
    <Latar mood="hijau" sunX={1330} sunY={560} />
    <KarakterVektor name="Host" x={440} y={930} tinggi={780} rambut="pendek" warna={HOST} hadap="kanan" pose={[{at: -10, pose: 'menunjuk'}, {at: 2.2, pose: 'menjelaskan'}, {at: 8.4, pose: 'setuju'}, {at: 12.0, pose: 'menunjuk'}]} mode={[{at: -1, mode: 'goyang'}]} masuk={-3} garis seed="host" />
    <Ikon name="Baterai hemat energi" jenis="baterai" x={940} y={260} ukuran={190} masuk={0.4} aksi={0.5} />
    <Teks name="Poin 1 Hemat energi" teks="HEMAT ENERGI" x={1060} y={210} lebar={760} ukuran={66} warna="#0B1E4A" latar="#FFF1D6" garisKiri="#F28A2E" padding={22} bayangan masuk={0.5} />
    <Ikon name="Silang berdebat" jenis="silang" x={1790} y={150} ukuran={110} masuk={2.5} keluar={4.4} />
    <Ikon name="Hati saling percaya" jenis="hati" x={940} y={500} ukuran={190} masuk={6.1} />
    <Teks name="Poin 2 Saling percaya" teks="SALING PERCAYA (*trust*)" x={1060} y={450} lebar={760} ukuran={66} warna="#0B1E4A" latar="#FFF1D6" garisKiri="#F28A2E" padding={22} bayangan masuk={6.2} />
    <Ikon name="Silang dihakimi" jenis="silang" x={1790} y={640} ukuran={110} masuk={8.6} keluar={10.5} />
    <Ikon name="Bintang didukung" jenis="bintang" x={1790} y={640} ukuran={120} masuk={10.7} />
    <Ikon name="Lampu solusi" jenis="lampu" x={940} y={740} ukuran={190} masuk={14.2} />
    <Teks name="Poin 3 Masalah dapat solusi" teks="MASALAH DAPAT SOLUSI" x={1060} y={690} lebar={760} ukuran={66} warna="#0B1E4A" latar="#FFF1D6" garisKiri="#F28A2E" padding={22} bayangan masuk={14.3} />
    <Ikon name="Centang efektif" jenis="centang" x={1790} y={420} ukuran={110} masuk={12.4} />
    <Ikon name="Centang solusi" jenis="centang" x={1790} y={800} ukuran={110} masuk={16.0} />
  </AbsoluteFill>
);

export const Scene9 = defineScene(8, Content);
