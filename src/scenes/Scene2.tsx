// Scene 2 (Empati): atasan lelah, staf membela diri tanpa henti. Petunjuk satpam/pagar ditanam kecil di akhir.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {Latar} from '../components/Latar';
import {Ikon} from '../components/Ikon';
import {KarakterVektor} from '../components/KarakterVektor';
import {Teks} from '../components/Teks';
import {Balon} from '../components/Balon';
import {ATASAN, STAF} from './umum';

const Content: React.FC = () => (
  <AbsoluteFill>
    <Latar mood="biru" sunX={960} sunY={620} />
    <Teks name="Judul scene 2" teks="NIAT EVALUASI = DEBAT KUSIR?" x={415} y={105} lebar={1400} ukuran={86} warna="#FFF1D6" latar="#F28A2E" putar={-3} rata="center" padding={22} bayangan masuk={0.4} keluar={12.8} animasi="pop" />
    <KarakterVektor
      name="Atasan"
      x={440}
      y={930}
      tinggi={760}
      rambut="pendek"
      warna={ATASAN}
      hadap="kanan"
      pose={[{at: -10, pose: 'turun'}, {at: 0.6, pose: 'berpikir'}, {at: 9.5, pose: 'turun'}]}
      mode={[{at: -1, mode: 'diam'}]}
      masuk={0.1}
      bicara={false}
      garis
      seed="atasan"
    />
    <KarakterVektor
      name="Staf"
      x={1420}
      y={930}
      tinggi={760}
      rambut="panjang"
      warna={STAF}
      hadap="kiri"
      pose={[{at: -10, pose: 'turun'}, {at: 1.0, pose: 'menjelaskan'}, {at: 8.0, pose: 'setuju'}, {at: 13.8, pose: 'menjelaskan'}]}
      mode={[{at: -1, mode: 'goyang'}]}
      masuk={0.3}
      garis
      seed="staf"
    />
    <Ikon name="Peringatan kesal" jenis="peringatan" x={640} y={300} ukuran={170} masuk={3.4} keluar={6.0} />
    <Ikon name="Laporan error" jenis="laporan" x={960} y={560} ukuran={230} masuk={5.2} keluar={9.0} />
    <Ikon name="Tanda silang error" jenis="silang" x={1060} y={500} ukuran={110} masuk={6.3} keluar={9.0} />
    <Ikon name="Centang kerjaan beres" jenis="centang" x={720} y={430} ukuran={150} masuk={9.2} keluar={12.0} />
    <Ikon name="Perisai pembelaan diri" jenis="perisai" x={1090} y={420} ukuran={190} masuk={11.6} />
    <Ikon name="Pagar kecil (petunjuk satpam)" jenis="pagar" x={1010} y={790} ukuran={150} masuk={12.9} />
    <Ikon name="Pintu kecil (petunjuk citra diri)" jenis="pintu" x={1140} y={800} ukuran={150} masuk={13.3} />
    <Balon name="Balon alasan 1" teks="Bukan salah saya, Pak." jenis="ucapan" sisi="kiri" x={1420} y={215} lebar={420} masuk={14.1} keluar={15.6} />
    <Balon name="Balon alasan 2" teks="Kemarin situasinya begini, Bu." jenis="ucapan" sisi="kiri" x={1420} y={215} lebar={420} masuk={15.7} keluar={17.6} />
    <Balon name="Balon alasan 3" teks="Situasinya begitu, Bu." jenis="ucapan" sisi="kiri" x={1420} y={215} lebar={420} masuk={17.7} />
  </AbsoluteFill>
);

export const Scene2 = defineScene(1, Content);
