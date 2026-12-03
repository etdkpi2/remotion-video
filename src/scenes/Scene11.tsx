// Scene 11 (Inti pesan): Mikir Solusi, Bukan Alasan.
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
    <Latar mood="biru" sunX={960} sunY={640} />
    <KarakterVektor name="Host" x={960} y={930} tinggi={640} rambut="pendek" warna={HOST} hadap="kanan" pose={[{at: -10, pose: 'turun'}, {at: 1.8, pose: 'menjelaskan'}, {at: 5.4, pose: 'setuju'}, {at: 8.4, pose: 'menjelaskan'}]} mode={[{at: -1, mode: 'goyang'}]} masuk={0.2} garis seed="host" />
    <Teks name="Judul Mikir Solusi" teks="MIKIR SOLUSI, BUKAN ALASAN" x={392} y={60} lebar={1400} ukuran={96} warna="#FFF1D6" latar="#F28A2E" putar={-3} rata="center" padding={22} bayangan masuk={0.6} animasi="pop" />
    <Ikon name="Kaca pembesar siapa yang salah" jenis="kacaPembesar" x={420} y={540} ukuran={240} abu masuk={2.4} keluar={5.0} />
    <Ikon name="Silang membuktikan salah" jenis="silang" x={420} y={540} ukuran={240} masuk={4.0} keluar={5.0} />
    <Ikon name="Lampu langkah perbaikan" jenis="lampu" x={1500} y={540} ukuran={240} masuk={5.4} />
    <Ikon name="Jabat tangan merangkul tim" jenis="jabat" x={420} y={540} ukuran={240} masuk={6.6} />
    <Ikon name="Cetak biru perbaikan ke depan" jenis="blueprint" x={1500} y={800} ukuran={230} masuk={8.8} />
  </AbsoluteFill>
);

export const Scene11 = defineScene(10, Content);
