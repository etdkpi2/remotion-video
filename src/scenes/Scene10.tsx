// Scene 10 (Skenario Feedforward): tim di papan tulis, kilas balik ke masa Clerk/Junior, lalu jeda refleksi.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {Latar, LapisMood} from '../components/Latar';
import {Ikon} from '../components/Ikon';
import {KarakterVektor} from '../components/KarakterVektor';
import {Teks} from '../components/Teks';
import {FONT_SUB} from '../theme';
import {ATASAN, STAF, STAF2} from './umum';

const Content: React.FC = () => (
  <AbsoluteFill>
    <Latar mood="biru" sunX={960} sunY={560} />
    <LapisMood mood="malam" dari={15.0} selesai={28.5} sampai={0.8} />
    <LapisMood mood="malam" dari={30.9} sampai={1.0} />
    {/* Bagian 1: tim di papan tulis (0 s/d 15 s) */}
    <Ikon name="Papan tulis" jenis="papanTulis" x={960} y={560} ukuran={620} masuk={0.3} keluar={14.8} />
    <KarakterVektor name="Atasan" x={330} y={930} tinggi={700} rambut="pendek" warna={ATASAN} hadap="kanan" pose={[{at: -10, pose: 'turun'}, {at: 1.8, pose: 'menunjuk'}, {at: 5.4, pose: 'menjelaskan'}, {at: 14.4, pose: 'setuju'}]} mode={[{at: -1, mode: 'goyang'}]} masuk={0.8} keluar={14.9} garis seed="atasan" />
    <KarakterVektor name="Staf 1" x={1500} y={930} tinggi={680} rambut="panjang" warna={STAF} hadap="kiri" pose={[{at: -10, pose: 'turun'}, {at: 3.6, pose: 'menjelaskan'}, {at: 8.8, pose: 'menunjuk'}, {at: 14.4, pose: 'setuju'}]} mode={[{at: -1, mode: 'goyang'}]} masuk={1.2} keluar={14.9} bicara={false} garis seed="staf1" />
    <KarakterVektor name="Staf 2" x={1720} y={930} tinggi={640} rambut="pendek" warna={STAF2} hadap="kiri" pose={[{at: -10, pose: 'turun'}, {at: 5.0, pose: 'menunjuk'}, {at: 11.0, pose: 'menjelaskan'}]} mode={[{at: -1, mode: 'goyang'}]} masuk={1.6} keluar={14.9} bicara={false} garis seed="staf2" />
    <Ikon name="Sticky note 1" jenis="sticky" x={830} y={470} ukuran={130} masuk={3.6} keluar={14.8} miring={-6} />
    <Ikon name="Sticky note 2" jenis="sticky" x={970} y={520} ukuran={130} masuk={5.6} keluar={14.8} miring={5} />
    <Ikon name="Sticky note 3" jenis="sticky" x={1090} y={470} ukuran={130} masuk={8.5} keluar={14.8} miring={-3} />
    <Teks name="Kalimat feedforward" teks="Supaya besok pas closing selisih ini nggak kejadian lagi, apa yang bisa kita perbaiki di proses *input*nya?" x={330} y={60} lebar={1230} ukuran={40} warna="#0B1E4A" font={FONT_SUB} tebal={600} latar="#FFF1D6" garisKiri="#3DBE7A" padding={22} bayangan masuk={7.9} keluar={14.2} />
    <Ikon name="Sticky note 4" jenis="sticky" x={900} y={640} ukuran={120} masuk={11.0} keluar={14.8} miring={4} />
    {/* Bagian 2: kilas balik Clerk/Junior (15 s/d 28.5 s) */}
    <KarakterVektor name="Junior" x={640} y={930} tinggi={640} rambut="pendek" warna={STAF2} hadap="kanan" pose={[{at: -10, pose: 'turun'}, {at: 24.0, pose: 'setuju'}]} mode={[{at: -1, mode: 'goyang'}]} masuk={20.7} keluar={28.6} bicara={false} garis seed="junior" />
    <Ikon name="Gemetar bersiap disidang" jenis="peringatan" x={640} y={200} ukuran={150} masuk={21.2} keluar={23.8} />
    <KarakterVektor name="Leader dulu" x={1260} y={930} tinggi={760} rambut="pendek" warna={ATASAN} hadap="kiri" pose={[{at: -10, pose: 'turun'}, {at: 23.2, pose: 'menjelaskan'}, {at: 26.0, pose: 'menunjuk'}]} mode={[{at: -1, mode: 'goyang'}]} masuk={22.4} keluar={28.6} garis seed="leader" />
    <Ikon name="Jabat tangan merangkul" jenis="jabat" x={950} y={340} ukuran={220} masuk={24.0} keluar={26.0} />
    <Ikon name="Panah fokus ke depan" jenis="panahKanan" x={950} y={500} ukuran={200} masuk={26.2} keluar={28.4} />
    <Ikon name="Bintang leader idaman" jenis="bintang" x={960} y={480} ukuran={340} masuk={28.7} keluar={30.8} />
    {/* Jeda refleksi: hening visual, satu kalimat */}
    <Teks name="Kalimat refleksi" teks="Kenapa bukan kita yang menjadi sosok itu?" x={305} y={450} lebar={1400} ukuran={80} warna="#FFF1D6" rata="center" masuk={32.5} animasi="pudar" />
  </AbsoluteFill>
);

export const Scene10 = defineScene(9, Content);
