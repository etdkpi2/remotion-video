// Scene 6 (Feedforward): Marshall Goldsmith, layar terbelah FEEDBACK (abu) dan FEEDFORWARD (hijau).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {Latar, Belah} from '../components/Latar';
import {Ikon} from '../components/Ikon';
import {KarakterVektor} from '../components/KarakterVektor';
import {Teks} from '../components/Teks';
import {HOST} from './umum';

const Content: React.FC = () => (
  <AbsoluteFill>
    <Latar mood="biru" sunX={960} sunY={600} />
    <Belah masuk={7.4} />
    <Ikon name="Bintang pakar kelas dunia" jenis="bintang" x={1480} y={420} ukuran={230} masuk={1.4} keluar={7.2} />
    <Ikon name="Lampu konsep sederhana" jenis="lampu" x={440} y={470} ukuran={230} masuk={4.8} keluar={7.2} />
    <KarakterVektor name="Host" x={960} y={930} tinggi={700} rambut="pendek" warna={HOST} hadap="kanan" pose={[{at: -10, pose: 'turun'}, {at: 1.2, pose: 'menjelaskan'}, {at: 9.0, pose: 'menunjuk'}, {at: 14.0, pose: 'menjelaskan'}, {at: 21.5, pose: 'setuju'}]} mode={[{at: -1, mode: 'goyang'}]} masuk={0.2} garis seed="host" />
    <Teks name="Nama Marshall Goldsmith" teks="MARSHALL GOLDSMITH" x={698} y={120} lebar={800} ukuran={62} warna="#FFF1D6" latar="#F28A2E" putar={-2} rata="center" padding={16} bayangan masuk={3.0} keluar={7.2} animasi="pop" />
    <Teks name="Judul FEEDBACK" teks="FEEDBACK" x={305} y={170} lebar={780} ukuran={104} warna="#C9CFDB" rata="center" masuk={7.6} />
    <Teks name="Judul FEEDFORWARD" teks="FEEDFORWARD" x={1200} y={170} lebar={800} ukuran={104} warna="#FFFFFF" rata="center" masuk={8.0} animasi="pop" />
    <Ikon name="Panah ke belakang" jenis="panahKiri" x={480} y={700} ukuran={210} abu masuk={8.8} />
    <Teks name="Label kemarin" teks="KEMARIN" x={415} y={810} lebar={220} ukuran={44} warna="#C9CFDB" rata="center" masuk={8.9} />
    <Ikon name="Panah ke depan" jenis="panahKanan" x={1440} y={700} ukuran={210} masuk={9.3} />
    <Teks name="Label esok" teks="ESOK" x={1403} y={810} lebar={220} ukuran={44} warna="#FFFFFF" rata="center" masuk={9.4} />
    <Ikon name="Gembok kemarin tidak bisa dikontrol" jenis="gembok" x={480} y={440} ukuran={230} abu masuk={11.6} keluar={19.2} />
    <Ikon name="Setir kendali hari esok" jenis="setir" x={1440} y={440} ukuran={230} masuk={14.0} keluar={21.4} aksi={14.0} />
    <Ikon name="Silang berhenti membahas kemarin" jenis="silang" x={480} y={440} ukuran={230} masuk={19.3} />
    <Ikon name="Target fokus esok" jenis="target" x={1440} y={440} ukuran={230} masuk={21.6} />
  </AbsoluteFill>
);

export const Scene6 = defineScene(5, Content);
