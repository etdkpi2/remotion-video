// Scene 5 (Kebiasaan di lapangan): teguran terdengar seperti tuduhan, alibi, debat, waktu terbuang.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {Latar} from '../components/Latar';
import {Ikon} from '../components/Ikon';
import {KarakterVektor} from '../components/KarakterVektor';
import {Teks} from '../components/Teks';
import {Balon} from '../components/Balon';
import {FONT_SUB} from '../theme';
import {ATASAN, STAF, SATPAM} from './umum';

const Content: React.FC = () => (
  <AbsoluteFill>
    <Latar mood="biru" sunX={1250} sunY={620} />
    <KarakterVektor name="Atasan" x={330} y={930} tinggi={720} rambut="pendek" warna={ATASAN} hadap="kanan" pose={[{at: -10, pose: 'turun'}, {at: 2.4, pose: 'menjelaskan'}, {at: 5.0, pose: 'menunjuk'}, {at: 19.0, pose: 'turun'}]} mode={[{at: -1, mode: 'goyang'}]} masuk={0.2} garis seed="atasan" />
    <KarakterVektor name="Staf admin" x={1000} y={930} tinggi={720} rambut="panjang" warna={STAF} hadap="kiri" pose={[{at: -10, pose: 'turun'}, {at: 2.8, pose: 'setuju'}, {at: 26.5, pose: 'menjelaskan'}, {at: 31.2, pose: 'menjelaskan'}]} mode={[{at: -1, mode: 'goyang'}]} masuk={0.6} bicara={false} garis seed="staf" />
    <Ikon name="Laporan di meja" jenis="laporan" x={665} y={640} ukuran={230} masuk={4.9} keluar={44.0} />
    <Teks name="Kutipan teguran" teks={'"Ini kenapa selisih stoknya banyak banget minggu lalu?"'} x={140} y={90} lebar={1080} ukuran={38} warna="#0B1E4A" font={FONT_SUB} tebal={600} latar="#FFF1D6" garisKiri="#F28A2E" padding={22} bayangan masuk={6.4} keluar={16.8} />
    <Teks name="Kutipan tuduhan" teks={'Terdengar seperti: "Kamu kerja becus nggak sih?"'} x={140} y={90} lebar={1080} ukuran={40} warna="#FFFFFF" font={FONT_SUB} tebal={600} latar="#E5484D" garisKiri="#FFF1D6" padding={22} bayangan masuk={17.2} keluar={26.2} />
    <KarakterVektor name="Satpam Ego" x={1740} y={905} tinggi={400} rambut="pendek" warna={SATPAM} hadap="kiri" pose={[{at: -10, pose: 'turun'}, {at: 20.6, pose: 'menunjuk'}, {at: 28.0, pose: 'turun'}]} mode={[{at: -1, mode: 'goyang'}]} masuk={20.3} keluar={40.9} bicara={false} garis seed="satpam" />
    <Ikon name="Perisai satpam" jenis="perisai" x={1560} y={800} ukuran={130} masuk={21.0} keluar={40.9} />
    <Ikon name="Panah lempar kesalahan" jenis="panahSerang" x={1520} y={540} ukuran={170} miring={180} masuk={22.4} keluar={26.2} />
    <Teks name="Label lempar kesalahan" teks="LEMPAR KESALAHAN" x={1330} y={440} lebar={420} ukuran={32} warna="#FFF1D6" latar="#E5484D" rata="center" padding={10} masuk={22.5} keluar={26.2} />
    <Balon name="Balon alibi 1" teks="Shift sebelumnya nggak *handover*, Pak." jenis="ucapan" sisi="kanan" x={1000} y={215} lebar={470} masuk={26.9} keluar={31.3} />
    <Balon name="Balon alibi 2" teks="Tokonya rame banget, Bu." jenis="ucapan" sisi="kanan" x={1000} y={215} lebar={470} masuk={31.5} keluar={34.8} />
    <Teks name="Debat" teks="DEBAT." x={1380} y={170} lebar={480} ukuran={66} warna="#FFF1D6" latar="#0B1E4A" padding={14} bayangan masuk={34.95} animasi="pop" />
    <Teks name="Alibi" teks="ALIBI." x={1380} y={250} lebar={480} ukuran={66} warna="#FFF1D6" latar="#0B1E4A" padding={14} bayangan masuk={35.95} animasi="pop" />
    <Teks name="Waktu terbuang" teks="WAKTU TERBUANG." x={1380} y={330} lebar={500} ukuran={56} warna="#FFB24D" latar="#0B1E4A" padding={14} bayangan masuk={37.3} animasi="pop" />
    <Ikon name="Jam berdetak" jenis="jam" x={1560} y={600} ukuran={240} masuk={37.4} keluar={40.8} aksi={37.4} />
    <Ikon name="Silang masalah tidak selesai" jenis="silang" x={665} y={640} ukuran={170} masuk={39.7} keluar={43.9} />
    <Ikon name="Kertas alasan" jenis="kertasAlasan" x={1450} y={640} ukuran={260} masuk={41.2} keluar={46.2} />
    <Ikon name="Cetak biru proses (diabaikan)" jenis="blueprint" x={1720} y={640} ukuran={230} abu masuk={44.3} keluar={46.2} />
    <Ikon name="Peringatan berisiko" jenis="peringatan" x={1450} y={600} ukuran={240} masuk={46.6} />
    <Ikon name="Gembok mengakui salah" jenis="gembok" x={1720} y={620} ukuran={220} masuk={48.2} />
  </AbsoluteFill>
);

export const Scene5 = defineScene(4, Content);
