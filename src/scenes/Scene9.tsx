// Scene 9 - AKSI (130,6-148,0 s). Kembali ke kantor (motif pembuka). Pertanyaan "Siapa yang salah?" diputar ulang
// lalu diganti kartu "Ini jenis yang mana?". Peta mini dengan dua bagian menyala, ikon jeda, kartu misi, sumber.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C, FONT_PIKSEL} from '../theme';
import {Teks} from '../components/Teks';
import {KarakterVektor} from '../components/KarakterVektor';
import {Ikon} from '../components/Ikon';
import {Papan, RodaKonflik} from '../components/ElemenPiksel';
import {LatarPiksel} from '../components/Latar';

const Content: React.FC = () => (
  <AbsoluteFill>
    <LatarPiksel jenis="kantor" />
    <KarakterVektor name="Rekan pria" ekspresi={[{at: -10, ekspresi: 'kesal'}]} x={1120} y={930} tinggi={620} rambut="pendek" warna={{baju: '#8C5BD6', celana: '#2B1B4F', aksen: '#FFC20E', kulit: '#E8B691', rambut: '#2A1A14'}} pose={[{at: -10, pose: 'menunjuk'}]} hadap="kanan" bicara={false} seed="pria" garis masuk={-0.3} keluar={9.5} mode={[{at: -1, mode: 'goyang'}, {at: 7.4, mode: 'diam'}]} />
    <KarakterVektor name="Rekan wanita" ekspresi={[{at: -10, ekspresi: 'kesal'}]} x={1740} y={930} tinggi={620} rambut="panjang" warna={{baju: '#22A6B3', celana: '#1A1030', aksen: '#FFF6E0', kulit: '#F1C7A0', rambut: '#5A3A2A'}} pose={[{at: -10, pose: 'menunjuk'}]} hadap="kiri" bicara={false} seed="wanita" garis masuk={-0.1} keluar={9.5} mode={[{at: -1, mode: 'goyang'}, {at: 7.4, mode: 'diam'}]} />
    <KarakterVektor name="Rekan pengamat" ekspresi={[{at: -10, ekspresi: 'bingung'}, {at: 7.3, ekspresi: 'senyum'}]} x={380} y={930} tinggi={620} rambut="pendek" warna={{baju: '#E8743B', celana: '#1F4E5F', aksen: '#FFF6E0', kulit: '#C98E6A', rambut: '#1A1030'}} pose={[{at: -10, pose: 'berpikir'}, {at: 7.3, pose: 'setuju'}, {at: 9.8, pose: 'melambai'}, {at: 13.1, pose: 'setuju'}]} hadap="kanan" seed="pemandu" garis masuk={0.1} />
    <Papan name="Papan siapa yang salah (ulang)" x={996} y={96} lebar={588} tinggi={114} masuk={1.0} keluar={3.0} />
    <Teks name="Siapa yang salah? (ulang)" teks="Siapa yang salah?" x={1032} y={124} lebar={540} ukuran={50} tebal={800} warna={C.cream} masuk={1.1} keluar={3.0} />
    <Papan name="Kartu pertanyaan" x={150} y={150} lebar={768} tinggi={132} masuk={3.1} keluar={9.5} />
    <Teks name="Ini jenis yang mana?" teks="Ini jenis yang mana?" x={190} y={184} lebar={700} ukuran={56} tebal={800} warna={C.accent} masuk={3.25} keluar={9.5} animasi="ketik" />
    <RodaKonflik name="Peta mini dua jenis" cx={1390} cy={190} r={110} masuk={4.8} sapu={0.5} keluar={9.5} cincin={false} aktif={[{at: 5.3, bagian: [0, 3]}]} />
    <Ikon name="Ikon jeda" jenis="jeda" x={1430} y={385} ukuran={100} masuk={7.4} keluar={9.5} />
    <Papan name="Kartu misi" x={600} y={330} lebar={1140} tinggi={336} masuk={9.7} />
    <Teks name="Misi 2" teks="MISI 2" x={648} y={384} lebar={600} ukuran={52} tebal={400} font={FONT_PIKSEL} warna={C.accent} masuk={9.9} animasi="pop" />
    <Teks name="Konflik Apa Ini Sebenarnya?" teks="Konflik Apa Ini Sebenarnya?" x={648} y={480} lebar={1060} ukuran={76} tebal={800} warna={C.cream} masuk={10.3} />
    <Ikon name="Buku sumber" jenis="buku" x={660} y={790} ukuran={84} masuk={13.8} />
    <Teks name="Sumber" teks="Moore (2014), *The Mediation Process*: *Circle of Conflict*" x={720} y={762} lebar={1020} ukuran={32} tebal={700} warna={C.cream} latar={C.ink} radius={0} masuk={13.9} />
  </AbsoluteFill>
);

export const Scene9 = defineScene(8, Content);
