// Scene 3 - AKAR BERBEDA (27,9-49,6 s). Pohon dengan dua rekan berselisih di dekat batangnya. Tanah menjadi
// tembus pandang dan memperlihatkan akar yang bentuknya berbeda-beda. Diakhiri wipe kotak piksel.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C} from '../theme';
import {Teks} from '../components/Teks';
import {KarakterVektor} from '../components/KarakterVektor';
import {Ikon} from '../components/Ikon';
import {Akar, Pohon} from '../components/ElemenPiksel';
import {LatarPiksel, WipePiksel} from '../components/Latar';

const Content: React.FC = () => (
  <AbsoluteFill>
    <LatarPiksel jenis="tanah" horizon={552} kamera={600} matahariX={240} tembus={[1.0, 2.4]} />
    <Pohon name="Pohon" x={960} y={576} masuk={-0.3} />
    <Akar name="Akar bercabang (informasi)" x={924} y={612} bentuk="cabang" arah={-1} masuk={2.5} tumbuh={1.4} sorot={[12.9, 15.9]} />
    <Akar name="Akar lurus" x={960} y={612} bentuk="lurus" arah={1} masuk={2.8} tumbuh={1.4} />
    <Akar name="Akar zigzag" x={984} y={612} bentuk="zigzag" arah={1} masuk={3.1} tumbuh={1.4} />
    <Akar name="Akar menjalar (aturan)" x={996} y={612} bentuk="menjalar" arah={1} masuk={3.4} tumbuh={1.4} sorot={[14.4, 15.9]} />
    <Akar name="Akar ikal" x={912} y={612} bentuk="ikal" arah={-1} masuk={3.7} tumbuh={1.2} />
    <KarakterVektor name="Rekan pria" ekspresi={[{at: -10, ekspresi: 'kesal'}, {at: 16.1, ekspresi: 'senyum'}, {at: 20.0, ekspresi: 'kesal'}]} x={600} y={570} tinggi={500} rambut="pendek" warna={{baju: '#8C5BD6', celana: '#2B1B4F', aksen: '#FFC20E', kulit: '#E8B691', rambut: '#2A1A14'}} pose={[{at: -10, pose: 'menunjuk'}, {at: 16.1, pose: 'turun'}, {at: 20.0, pose: 'menunjuk'}]} hadap="kanan" bicara={false} seed="pria" garis masuk={-0.2} mode={[{at: 0, mode: 'goyang'}, {at: 16.1, mode: 'diam'}, {at: 20.0, mode: 'goyang'}]} />
    <KarakterVektor name="Rekan wanita" ekspresi={[{at: -10, ekspresi: 'kesal'}, {at: 16.1, ekspresi: 'senyum'}, {at: 20.0, ekspresi: 'kesal'}]} x={1330} y={570} tinggi={500} rambut="panjang" warna={{baju: '#22A6B3', celana: '#1A1030', aksen: '#FFF6E0', kulit: '#F1C7A0', rambut: '#5A3A2A'}} pose={[{at: -10, pose: 'menunjuk'}, {at: 16.1, pose: 'turun'}, {at: 20.0, pose: 'menunjuk'}]} hadap="kiri" bicara={false} seed="wanita" garis masuk={0} />
    <Teks name="Akar konflik berbeda-beda" teks="Akar konflik berbeda-beda" x={60} y={650} lebar={640} ukuran={46} tebal={800} warna={C.accent} latar={C.ink} radius={0} masuk={2.45} keluar={10.7} />
    <Teks name="Tidak semuanya soal sikap orang" teks="Tidak semuanya soal sikap orang" x={60} y={756} lebar={640} ukuran={36} tebal={700} warna={C.cream} latar={C.ink} radius={0} masuk={4.3} keluar={10.7} />
    <Ikon name="Balon tegang" jenis="balonTegang" x={420} y={120} ukuran={170} masuk={7.4} keluar={10.7} />
    <Ikon name="Tanda seru" jenis="seru" x={1470} y={120} ukuran={56} masuk={9.4} keluar={10.7} />
    <Ikon name="Kaca pembesar ke akar" jenis="lup" x={560} y={690} ukuran={150} masuk={11.0} keluar={16.0} />
    <Teks name="Informasi tidak sampai" teks="Informasi tidak sampai" x={220} y={846} lebar={540} ukuran={38} tebal={800} warna={C.ink} latar={C.accent} radius={0} masuk={12.8} keluar={16.0} />
    <Teks name="Aturan tidak jelas" teks="Aturan tidak jelas" x={1290} y={700} lebar={520} ukuran={38} tebal={800} warna={C.ink} latar={C.accent} radius={0} masuk={14.3} keluar={16.0} />
    <Ikon name="Tangan menangani permukaan" jenis="tangan" x={330} y={200} ukuran={230} masuk={16.2} keluar={19.9} />
    <Ikon name="Kilau daun 1" jenis="kilau" x={760} y={150} ukuran={60} masuk={17.3} keluar={19.9} />
    <Ikon name="Kilau daun 2" jenis="kilau" x={1150} y={230} ukuran={50} masuk={18.3} keluar={19.9} />
    <Ikon name="Petir ketegangan" jenis="petir" x={960} y={150} ukuran={120} masuk={20.0} />
    <WipePiksel tutup={21.25} />
  </AbsoluteFill>
);

export const Scene3 = defineScene(2, Content);
