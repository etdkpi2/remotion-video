// Scene 5 - DATA DAN RELASI (66,3-82,3 s). Peta mini di kiri atas menandai bagian yang dibahas.
// Data: dua dokumen dengan angka berbeda, dua rekan memegang kabar tenggat yang tidak sama.
// Relasi: balon percakapan tegang dan hati retak.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C} from '../theme';
import {Teks} from '../components/Teks';
import {KarakterVektor} from '../components/KarakterVektor';
import {Ikon} from '../components/Ikon';
import {Penunjuk} from '../components/Penunjuk';
import {Papan, RodaKonflik} from '../components/ElemenPiksel';
import {LatarPiksel} from '../components/Latar';

const Content: React.FC = () => (
  <AbsoluteFill>
    <LatarPiksel jenis="senja" kamera={2600} horizon={864} />
    <RodaKonflik name="Peta mini" cx={210} cy={170} r={120} masuk={-0.5} sapu={0.4} cincin={false} aktif={[{at: -1, bagian: [0]}, {at: 10.7, bagian: [1]}]} />
    <Papan name="Papan judul bagian" x={396} y={60} lebar={1164} tinggi={120} masuk={-0.4} />
    <Teks name="1. Data" teks="1. Data: informasi kurang atau berbeda" x={432} y={90} lebar={1100} ukuran={44} tebal={800} warna={C.cream} masuk={-0.2} keluar={10.55} />
    <Teks name="2. Relasi" teks="2. Relasi: emosi, salah persepsi, komunikasi buruk" x={432} y={92} lebar={1100} ukuran={40} tebal={800} warna={C.cream} masuk={10.7} />
    <Ikon name="Dokumen A" jenis="dokumenA" x={760} y={540} ukuran={260} masuk={1.3} keluar={6.3} />
    <Ikon name="Dokumen B" jenis="dokumenB" x={1160} y={540} ukuran={260} masuk={1.5} keluar={6.3} />
    <Ikon name="Tanda tanya dokumen" jenis="tanya" x={960} y={420} ukuran={90} masuk={2.9} keluar={6.3} />
    <Penunjuk name="Sorot grafik A" jenis="lingkaran" ke={{x: 760, y: 590}} r={120} muncul={4.5} hilang={6.2} />
    <Penunjuk name="Sorot grafik B" jenis="lingkaran" ke={{x: 1160, y: 590}} r={120} muncul={4.7} hilang={6.2} />
    <KarakterVektor name="Rekan pria" ekspresi={[{at: -10, ekspresi: 'bingung'}, {at: 10.7, ekspresi: 'kesal'}]} x={640} y={930} tinggi={640} rambut="pendek" warna={{baju: '#8C5BD6', celana: '#2B1B4F', aksen: '#FFC20E', kulit: '#E8B691', rambut: '#2A1A14'}} pose={[{at: -10, pose: 'menjelaskan'}, {at: 10.7, pose: 'menunjuk'}]} hadap="kanan" bicara={false} seed="pria" garis masuk={6.5} />
    <KarakterVektor name="Rekan wanita" ekspresi={[{at: -10, ekspresi: 'bingung'}, {at: 10.7, ekspresi: 'kesal'}]} x={1300} y={930} tinggi={640} rambut="panjang" warna={{baju: '#22A6B3', celana: '#1A1030', aksen: '#FFF6E0', kulit: '#F1C7A0', rambut: '#5A3A2A'}} pose={[{at: -10, pose: 'menjelaskan'}, {at: 10.7, pose: 'menunjuk'}]} hadap="kiri" bicara={false} seed="wanita" garis masuk={6.8} />
    <Ikon name="Kalender A" jenis="kalenderA" x={850} y={380} ukuran={150} masuk={8.2} keluar={10.6} sorot={[9.8, 10.5]} />
    <Ikon name="Kalender B" jenis="kalenderB" x={1090} y={380} ukuran={150} masuk={8.6} keluar={10.6} sorot={[9.8, 10.5]} />
    <Ikon name="Balon tegang kiri" jenis="balonTegang" x={440} y={370} ukuran={190} masuk={11.6} />
    <Ikon name="Balon tegang kanan" jenis="balonTegang" x={1530} y={360} ukuran={190} masuk={12.0} cermin />
    <Ikon name="Hati retak" jenis="hatiRetak" x={970} y={330} ukuran={170} masuk={12.9} sorot={[14.3, 15.5]} />
  </AbsoluteFill>
);

export const Scene5 = defineScene(4, Content);
