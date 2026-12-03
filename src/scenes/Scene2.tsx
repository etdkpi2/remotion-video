// Scene 2 - SAPAAN DAN EMPATI (10,4-27,9 s). Dua rekan berhenti berdebat dan saling menatap, suasana menghangat,
// kaca pembesar muncul di antara mereka: "Lihat akarnya".
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C, FONT_PIKSEL} from '../theme';
import {Teks} from '../components/Teks';
import {KarakterVektor} from '../components/KarakterVektor';
import {Ikon} from '../components/Ikon';
import {Papan} from '../components/ElemenPiksel';
import {LatarPiksel} from '../components/Latar';

const Content: React.FC = () => (
  <AbsoluteFill>
    <LatarPiksel jenis="kantor" hangat={[6.9, 9.5]} />
    <KarakterVektor name="Rekan pria" ekspresi={[{at: -10, ekspresi: 'senyum'}, {at: 2.1, ekspresi: 'bingung'}, {at: 6.9, ekspresi: 'senyum'}]} x={640} y={930} tinggi={760} rambut="pendek" warna={{baju: '#8C5BD6', celana: '#2B1B4F', aksen: '#FFC20E', kulit: '#E8B691', rambut: '#2A1A14'}} pose={[{at: -10, pose: 'melambai'}, {at: 2.1, pose: 'berpikir'}, {at: 10.6, pose: 'setuju'}]} hadap="kanan" bicara={false} seed="pria" garis masuk={-0.3} />
    <KarakterVektor name="Rekan wanita" ekspresi={[{at: -10, ekspresi: 'senyum'}, {at: 2.1, ekspresi: 'bingung'}, {at: 6.9, ekspresi: 'senyum'}]} x={1280} y={930} tinggi={760} rambut="panjang" warna={{baju: '#22A6B3', celana: '#1A1030', aksen: '#FFF6E0', kulit: '#F1C7A0', rambut: '#5A3A2A'}} pose={[{at: -10, pose: 'melambai'}, {at: 2.1, pose: 'berpikir'}, {at: 10.6, pose: 'setuju'}]} hadap="kiri" bicara={false} seed="wanita" garis masuk={-0.1} />
    <Papan name="Papan tahan dulu" x={408} y={54} lebar={1104} tinggi={120} masuk={3.7} keluar={12.3} />
    <Teks name="Tahan dulu: siapa yang salah?" teks="Tahan dulu: siapa yang salah?" x={450} y={84} lebar={1040} ukuran={54} tebal={800} warna={C.cream} masuk={3.85} keluar={12.3} />
    <Ikon name="Tanda tanya kecil" jenis="tanya" x={1440} y={250} ukuran={84} masuk={5.0} keluar={6.8} />
    <Ikon name="Hati" jenis="hati" x={960} y={330} ukuran={110} masuk={7.4} keluar={12.4} />
    <Ikon name="Kilau kiri" jenis="kilau" x={850} y={250} ukuran={60} masuk={8.5} keluar={12.4} />
    <Ikon name="Kilau kanan" jenis="kilau" x={1075} y={420} ukuran={50} masuk={9.3} keluar={12.4} />
    <Ikon name="Kaca pembesar" jenis="lup" x={960} y={500} ukuran={230} masuk={12.6} sorot={[15.4, 17.4]} />
    <Papan name="Papan lihat akarnya" x={612} y={54} lebar={696} tinggi={120} masuk={15.0} />
    <Teks name="Lihat akarnya" teks="Lihat akarnya" x={674} y={92} lebar={640} ukuran={44} tebal={400} font={FONT_PIKSEL} warna={C.accent} masuk={15.15} animasi="pop" />
  </AbsoluteFill>
);

export const Scene2 = defineScene(1, Content);
