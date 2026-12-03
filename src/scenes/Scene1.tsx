// Scene 1 (Hook): atasan menunjuk monitor, staf membuang muka dengan tangan menyilang.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {Latar} from '../components/Latar';
import {Ikon} from '../components/Ikon';
import {KarakterVektor} from '../components/KarakterVektor';
import {Penunjuk} from '../components/Penunjuk';
import {ATASAN, STAF} from './umum';

const MONITOR = {x: 960, y: 600};

const Content: React.FC = () => (
  <AbsoluteFill>
    <Latar mood="biru" sunX={960} sunY={600} />
    <Ikon name="Monitor laporan" jenis="monitor" x={960} y={620} ukuran={460} masuk={0.2} />
    <KarakterVektor
      name="Atasan"
      x={420}
      y={930}
      tinggi={780}
      rambut="pendek"
      warna={ATASAN}
      hadap="kanan"
      pose={[{at: -10, pose: 'turun'}, {at: 0.5, pose: 'menunjuk'}, {at: 9.3, pose: 'berpikir'}]}
      mode={[{at: -1, mode: 'goyang'}, {at: 0.6, mode: 'hadap', target: MONITOR}]}
      masuk={0.1}
      garis
      seed="atasan"
    />
    <KarakterVektor
      name="Staf"
      x={1500}
      y={930}
      tinggi={760}
      rambut="panjang"
      warna={STAF}
      hadap="kanan"
      pose={[{at: -10, pose: 'turun'}, {at: 0.9, pose: 'setuju'}, {at: 9.8, pose: 'menjelaskan'}]}
      mode={[{at: -1, mode: 'diam'}, {at: 9.8, mode: 'goyang'}]}
      masuk={0.5}
      garis
      seed="staf"
    />
    <Penunjuk name="Sorot monitor" jenis="lingkaran" ke={MONITOR} r={270} muncul={1.4} hilang={3.6} />
    <Ikon name="Jabat tangan (ngobrol baik-baik)" jenis="jabat" x={700} y={290} ukuran={200} masuk={3.9} keluar={5.6} />
    <Ikon name="Laporan kesalahan" jenis="laporan" x={960} y={250} ukuran={190} masuk={5.9} keluar={8.2} />
    <Ikon name="Tanda peringatan salah" jenis="peringatan" x={1180} y={270} ukuran={170} masuk={6.5} keluar={8.2} />
    <Ikon name="Tanda tanya respon" jenis="tanya" x={1500} y={190} ukuran={200} masuk={8.5} keluar={11.5} />
    <Ikon name="Kertas alasan" jenis="kertasAlasan" x={1180} y={250} ukuran={230} masuk={9.9} />
  </AbsoluteFill>
);

export const Scene1 = defineScene(0, Content);
