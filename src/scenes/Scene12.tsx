// Scene 12 (Action): kantor dinamis, motif penutup (pintu satpam kini terbuka), layar menggelap, satu baris teks.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene, useT} from '../sceneTime';
import {Latar} from '../components/Latar';
import {Ikon} from '../components/Ikon';
import {KarakterVektor} from '../components/KarakterVektor';
import {Teks} from '../components/Teks';
import {ramp} from '../anim';
import {STAF, SATPAM} from './umum';

const Gelap: React.FC = () => {
  const {t} = useT();
  const o = ramp(t, 18.3, 19.2);
  if (o <= 0.001) return null;
  return <AbsoluteFill style={{background: '#050C24', opacity: o}} />;
};

const Content: React.FC = () => (
  <AbsoluteFill>
    <Latar mood="biru" sunX={960} sunY={600} />
    <KarakterVektor name="Staf menulis agenda" x={480} y={930} tinggi={740} rambut="panjang" warna={STAF} hadap="kanan" pose={[{at: -10, pose: 'turun'}, {at: 0.8, pose: 'menunjuk'}, {at: 6.0, pose: 'berpikir'}]} mode={[{at: -1, mode: 'goyang'}]} masuk={0.2} keluar={18.2} bicara={false} garis seed="staf" />
    <Ikon name="Agenda kerja" jenis="agenda" x={820} y={600} ukuran={230} masuk={0.6} keluar={8.0} />
    <Ikon name="Jam cepat (timelapse)" jenis="jam" x={1400} y={330} ukuran={250} masuk={1.2} keluar={8.0} aksi={1.2} />
    <Ikon name="Kalender kantor" jenis="kalender" x={1620} y={640} ukuran={230} masuk={2.2} keluar={8.0} />
    <Ikon name="Topi detektif (ditinggalkan)" jenis="topiDetektif" x={1200} y={560} ukuran={220} abu masuk={3.6} keluar={5.9} />
    <Ikon name="Cetak biru arsitek" jenis="blueprint" x={1200} y={560} ukuran={260} masuk={6.0} keluar={8.0} />
    <Ikon name="Pintu terbuka (motif penutup)" jenis="pintu" x={1450} y={700} ukuran={420} masuk={8.3} keluar={18.2} aksi={11.2} />
    <KarakterVektor name="Satpam Ego" x={1180} y={905} tinggi={400} rambut="pendek" warna={SATPAM} hadap="kanan" pose={[{at: -10, pose: 'turun'}, {at: 11.6, pose: 'melambai'}]} mode={[{at: -1, mode: 'goyang'}]} masuk={8.8} keluar={18.2} bicara={false} garis seed="satpam" />
    <Ikon name="Tanda tanya langkah selanjutnya" jenis="tanya" x={500} y={420} ukuran={260} masuk={14.8} keluar={18.2} />
    <Gelap />
    <Teks name="Baris penutup" teks="BERHENTI BERDEBAT. MULAI MENDESAIN." x={225} y={440} lebar={1600} ukuran={100} warna="#FFFFFF" rata="center" masuk={19.4} animasi="pop" />
  </AbsoluteFill>
);

export const Scene12 = defineScene(11, Content);
