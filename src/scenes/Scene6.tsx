// Scene 6 - NILAI DAN KEPENTINGAN (82,3-99,2 s). Nilai: dua kompas menunjuk arah berbeda, dua rekan sama-sama
// berniat baik. Kepentingan: dua tangan menjangkau satu benda yang sama dari sisi berbeda.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C} from '../theme';
import {Teks} from '../components/Teks';
import {KarakterVektor} from '../components/KarakterVektor';
import {Ikon} from '../components/Ikon';
import {Papan, RodaKonflik} from '../components/ElemenPiksel';
import {Geser, LatarPiksel} from '../components/Latar';

const Content: React.FC = () => (
  <AbsoluteFill>
    <LatarPiksel jenis="senja" kamera={3800} matahariX={1810} horizon={864} />
    <RodaKonflik name="Peta mini" cx={210} cy={170} r={120} masuk={-0.5} sapu={0.4} cincin={false} aktif={[{at: -1, bagian: [2]}, {at: 10.0, bagian: [3]}]} />
    <Papan name="Papan judul bagian" x={396} y={60} lebar={1164} tinggi={120} masuk={-0.4} />
    <Teks name="3. Nilai" teks="3. Nilai: prinsip atau keyakinan berbeda" x={432} y={90} lebar={1100} ukuran={44} tebal={800} warna={C.cream} masuk={-0.2} keluar={9.85} />
    <Teks name="4. Kepentingan" teks="4. Kepentingan: kebutuhan tampak bersaing" x={432} y={90} lebar={1100} ukuran={44} tebal={800} warna={C.cream} masuk={10.0} />
    <Ikon
      name="Kompas kiri"
      jenis="kompas"
      x={760}
      y={520}
      ukuran={230}
      masuk={0.9}
      keluar={9.9}
      sorot={[7.5, 9.6]}
      jarum={[
        {at: 2.6, sudut: 0},
        {at: 3.8, sudut: -60},
        {at: 7.6, sudut: -60},
        {at: 8.2, sudut: -85},
      ]}
    />
    <Ikon
      name="Kompas kanan"
      jenis="kompas"
      x={1160}
      y={520}
      ukuran={230}
      masuk={1.2}
      keluar={9.9}
      sorot={[7.5, 9.6]}
      jarum={[
        {at: 2.6, sudut: 0},
        {at: 3.8, sudut: 120},
        {at: 7.6, sudut: 120},
        {at: 8.2, sudut: 145},
      ]}
    />
    <KarakterVektor name="Rekan pria (niat baik)" x={420} y={930} tinggi={620} rambut="pendek" warna={{baju: '#8C5BD6', celana: '#2B1B4F', aksen: '#FFC20E', kulit: '#E8B691', rambut: '#2A1A14'}} pose={[{at: -10, pose: 'setuju'}]} hadap="kanan" bicara={false} seed="pria" garis masuk={5.1} keluar={9.9} />
    <KarakterVektor name="Rekan wanita (niat baik)" x={1500} y={930} tinggi={620} rambut="panjang" warna={{baju: '#22A6B3', celana: '#1A1030', aksen: '#FFF6E0', kulit: '#F1C7A0', rambut: '#5A3A2A'}} pose={[{at: -10, pose: 'setuju'}]} hadap="kiri" bicara={false} seed="wanita" garis masuk={5.4} keluar={9.9} />
    <Ikon name="Hati kiri" jenis="hati" x={420} y={250} ukuran={80} masuk={6.0} keluar={9.9} />
    <Ikon name="Hati kanan" jenis="hati" x={1500} y={250} ukuran={80} masuk={6.3} keluar={9.9} />
    <Ikon name="Piala (benda yang sama)" jenis="piala" x={960} y={540} ukuran={230} masuk={11.4} sorot={[14.3, 16.6]} />
    <Geser mulai={12.0} selesai={13.4} ke={{x: 96, y: 0}}>
      <Ikon name="Tangan kiri" jenis="tangan" x={500} y={600} ukuran={420} masuk={11.9} melayang={false} />
    </Geser>
    <Geser mulai={12.2} selesai={13.6} ke={{x: -96, y: 0}}>
      <Ikon name="Tangan kanan" jenis="tangan" x={1420} y={480} ukuran={420} masuk={12.1} melayang={false} cermin />
    </Geser>
    <Ikon name="Tanda tanya piala" jenis="tanya" x={960} y={320} ukuran={80} masuk={14.5} />
  </AbsoluteFill>
);

export const Scene6 = defineScene(5, Content);
