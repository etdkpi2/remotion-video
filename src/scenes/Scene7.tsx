// Scene 7 - STRUKTURAL (99,2-111,3 s). Dua dinding bertuliskan Aturan dan Waktu bergerak mendekat dan
// menghimpit dua rekan. Jam berdetak dan tumpukan koin (sumber daya) menipis. Diakhiri wipe kotak piksel.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C, FONT_PIKSEL} from '../theme';
import {Teks} from '../components/Teks';
import {KarakterVektor} from '../components/KarakterVektor';
import {Ikon} from '../components/Ikon';
import {Dinding, Papan, RodaKonflik} from '../components/ElemenPiksel';
import {Geser, LatarPiksel, WipePiksel} from '../components/Latar';

const Content: React.FC = () => (
  <AbsoluteFill>
    <LatarPiksel jenis="senja" kamera={5000} horizon={864} />
    <RodaKonflik name="Peta mini" cx={210} cy={170} r={120} masuk={-0.5} sapu={0.4} cincin={false} aktif={[{at: -1, bagian: [4]}]} />
    <Papan name="Papan judul bagian" x={396} y={48} lebar={1164} tinggi={162} masuk={-0.4} />
    <Teks name="5. Struktural" teks="5. Struktural: aturan, wewenang, waktu, sumber daya terbatas" x={432} y={74} lebar={1100} ukuran={42} tebal={800} warna={C.cream} masuk={-0.2} />
    <Ikon name="Jam" jenis="jam" x={150} y={520} ukuran={170} masuk={3.3} putarJarum={90} />
    <Ikon name="Koin 1" jenis="koin" x={1770} y={790} ukuran={110} masuk={4.2} melayang={false} />
    <Ikon name="Koin 2" jenis="koin" x={1770} y={700} ukuran={110} masuk={4.35} keluar={8.3} melayang={false} />
    <Ikon name="Koin 3" jenis="koin" x={1770} y={610} ukuran={110} masuk={4.5} keluar={5.2} melayang={false} />
    <KarakterVektor name="Rekan pria (bingung)" ekspresi={[{at: -10, ekspresi: 'bingung'}]} x={820} y={930} tinggi={600} rambut="pendek" warna={{baju: '#8C5BD6', celana: '#2B1B4F', aksen: '#FFC20E', kulit: '#E8B691', rambut: '#2A1A14'}} pose={[{at: -10, pose: 'berpikir'}]} hadap="kanan" bicara={false} seed="pria" garis masuk={5.7} />
    <KarakterVektor name="Rekan wanita (berpikir)" ekspresi={[{at: -10, ekspresi: 'bingung'}]} x={1100} y={930} tinggi={600} rambut="panjang" warna={{baju: '#22A6B3', celana: '#1A1030', aksen: '#FFF6E0', kulit: '#F1C7A0', rambut: '#5A3A2A'}} pose={[{at: -10, pose: 'berpikir'}]} hadap="kiri" bicara={false} seed="wanita" garis masuk={6.0} />
    <Geser mulai={6.4} selesai={9.4} ke={{x: 168, y: 0}}>
      <Dinding name="Dinding aturan" x={264} y={300} lebar={264} tinggi={612} masuk={1.4} />
      <Teks name="Label Aturan" teks="ATURAN" x={278} y={336} lebar={250} ukuran={36} tebal={400} font={FONT_PIKSEL} warna={C.cream} latar={C.ink} radius={0} padding={10} rata="center" masuk={1.7} />
      <Ikon name="Tanda tanya aturan" jenis="tanya" x={396} y={540} ukuran={100} masuk={9.9} />
    </Geser>
    <Geser mulai={6.6} selesai={9.6} ke={{x: -168, y: 0}}>
      <Dinding name="Dinding waktu" x={1392} y={300} lebar={264} tinggi={612} masuk={3.2} />
      <Teks name="Label Waktu" teks="WAKTU" x={1424} y={336} lebar={250} ukuran={36} tebal={400} font={FONT_PIKSEL} warna={C.cream} latar={C.ink} radius={0} padding={10} rata="center" masuk={3.5} />
    </Geser>
    <WipePiksel tutup={11.65} />
  </AbsoluteFill>
);

export const Scene7 = defineScene(6, Content);
