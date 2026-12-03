// Scene 1 - HOOK (0,0-10,4 s). Dua rekan berselisih di kantor piksel, tanda tanya "Siapa yang salah?",
// tanda tanya berhenti dengan ikon jeda, lalu judul video. Teknik: tanam pertanyaan (diputar ulang di scene 9),
// motif ikon jeda (muncul lagi di scene 8 dan 9).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C, FONT_PIKSEL} from '../theme';
import {Teks} from '../components/Teks';
import {KarakterVektor} from '../components/KarakterVektor';
import {KartuFoto} from '../components/KartuFoto';
import {Ikon} from '../components/Ikon';
import {Papan} from '../components/ElemenPiksel';
import {LatarPiksel} from '../components/Latar';

const Content: React.FC = () => (
  <AbsoluteFill>
    <LatarPiksel jenis="kantor" />
    <KartuFoto name="Foto rekan berselisih" file="foto_rekan_berselisih.png" x={520} y={500} ukuran="sedang" keterangan="Dua rekan berselisih soal pekerjaan" masuk={0.1} keluar={8.0} miring={-2} />
    <KarakterVektor name="Rekan pria" ekspresi={[{at: -10, ekspresi: 'kesal'}]} x={1080} y={930} tinggi={700} rambut="pendek" warna={{baju: '#8C5BD6', celana: '#2B1B4F', aksen: '#FFC20E', kulit: '#E8B691', rambut: '#2A1A14'}} pose={[{at: -10, pose: 'menunjuk'}]} hadap="kanan" bicara={false} seed="pria" garis masuk={0.3} mode={[{at: 0, mode: 'goyang'}, {at: 7.9, mode: 'diam'}]} />
    <KarakterVektor name="Rekan wanita" ekspresi={[{at: -10, ekspresi: 'kesal'}]} x={1760} y={930} tinggi={700} rambut="panjang" warna={{baju: '#22A6B3', celana: '#1A1030', aksen: '#FFF6E0', kulit: '#F1C7A0', rambut: '#5A3A2A'}} pose={[{at: -10, pose: 'menunjuk'}]} hadap="kiri" bicara={false} seed="wanita" garis masuk={0.6} mode={[{at: 0, mode: 'goyang'}, {at: 7.9, mode: 'diam'}]} />
    <Ikon name="Balon tegang" jenis="balonTegang" x={1420} y={600} ukuran={190} masuk={3.6} keluar={7.8} />
    <Ikon name="Tanda tanya besar" jenis="tanya" x={1420} y={330} ukuran={130} masuk={2.0} keluar={7.85} />
    <Ikon name="Ikon jeda" jenis="jeda" x={1420} y={330} ukuran={150} masuk={7.9} melayang={false} />
    <Papan name="Papan siapa yang salah" x={108} y={66} lebar={744} tinggi={126} masuk={5.75} keluar={8.2} />
    <Teks name="Siapa yang salah?" teks="Siapa yang salah?" x={150} y={98} lebar={680} ukuran={58} tebal={800} warna={C.accent} masuk={5.85} keluar={8.2} animasi="ketik" />
    <Papan name="Papan judul" x={108} y={300} lebar={852} tinggi={348} masuk={8.5} />
    <Teks name="Judul baris 1" teks="Bukan Semua Konflik Itu Sama:" x={156} y={360} lebar={780} ukuran={74} tebal={800} warna={C.cream} masuk={8.65} animasi="pop" />
    <Teks name="Judul baris 2" teks="Kenali 5 Jenisnya" x={156} y={556} lebar={820} ukuran={44} tebal={400} font={FONT_PIKSEL} warna={C.accent} masuk={9.2} animasi="pop" />
  </AbsoluteFill>
);

export const Scene1 = defineScene(0, Content);
