// Scene 8 - SALAH JENIS (111,3-130,6 s). Lingkaran penuh. Bagian yang salah disorot, panah penanganan melenceng,
// masalah berulang, bilah kepercayaan menurun. Lalu dua bagian menyala bersamaan. Jeda refleksi: semua keluar,
// tinggal ikon jeda dan "Berhenti sejenak". Masuk lewat wipe kotak piksel.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C, FONT_PIKSEL} from '../theme';
import {Teks} from '../components/Teks';
import {Ikon} from '../components/Ikon';
import {BilahNyawa, PanahPiksel, Papan, RodaKonflik} from '../components/ElemenPiksel';
import {LatarPiksel, WipePiksel} from '../components/Latar';

const Content: React.FC = () => (
  <AbsoluteFill>
    <LatarPiksel jenis="senja" kamera={6200} matahariX={220} tenang={[15.3, 16.5]} />
    <RodaKonflik
      name="Lingkaran konflik"
      cx={760}
      cy={500}
      r={300}
      masuk={0.1}
      sapu={0.8}
      keluar={15.2}
      aktif={[
        {at: 2.6, bagian: [1], warna: '#E8743B'},
        {at: 10.8, bagian: []},
        {at: 12.3, bagian: [0, 1]},
      ]}
    />
    <Teks name="Label Data" teks="Data" x={847} y={313} lebar={160} ukuran={30} tebal={800} warna={C.ink} masuk={0.6} keluar={15.2} />
    <Teks name="Label Relasi" teks="Relasi" x={913} y={547} lebar={160} ukuran={30} tebal={800} warna={C.ink} masuk={0.7} keluar={15.2} />
    <Teks name="Label Nilai" teks="Nilai" x={726} y={693} lebar={160} ukuran={30} tebal={800} warna={C.ink} masuk={0.8} keluar={15.2} />
    <Teks name="Label Kepentingan" teks="Kepentingan" x={488} y={551} lebar={200} ukuran={24} tebal={800} warna={C.ink} masuk={0.9} keluar={15.2} />
    <Teks name="Label Struktural" teks="Struktural" x={560} y={314} lebar={180} ukuran={28} tebal={800} warna={C.ink} masuk={1.0} keluar={15.2} />
    <PanahPiksel
      name="Panah penanganan melenceng"
      titik={[
        {x: 1620, y: 760},
        {x: 1180, y: 600},
        {x: 1068, y: 420},
        {x: 1180, y: 210},
      ]}
      mulai={3.4}
      lama={1.6}
      keluar={7.9}
    />
    <Teks name="Salah jenis, salah arah" teks="Salah jenis, salah arah" x={1250} y={380} lebar={560} ukuran={42} tebal={800} warna={C.ink} latar={C.accent} radius={0} masuk={3.6} keluar={10.7} />
    <Ikon name="Masalah berulang" jenis="ulang" x={1420} y={250} ukuran={150} masuk={6.3} keluar={10.7} />
    <BilahNyawa
      name="Bilah kepercayaan"
      x={1180}
      y={780}
      masuk={8.1}
      keluar={10.7}
      nilai={[
        {at: 8.6, isi: 10},
        {at: 10.4, isi: 3},
      ]}
    />
    <Papan name="Papan lebih dari satu jenis" x={1176} y={396} lebar={624} tinggi={204} masuk={12.4} keluar={15.2} />
    <Teks name="Satu konflik, bisa lebih dari satu jenis" teks="Satu konflik, bisa lebih dari satu jenis" x={1218} y={430} lebar={560} ukuran={46} tebal={800} warna={C.cream} masuk={12.5} keluar={15.2} />
    <Ikon name="Ikon jeda besar" jenis="jeda" x={960} y={420} ukuran={260} masuk={15.6} sorot={[17.6, 19.2]} />
    <Teks name="Berhenti sejenak" teks="Berhenti sejenak" x={512} y={640} lebar={1200} ukuran={56} tebal={400} font={FONT_PIKSEL} warna={C.cream} masuk={16.0} animasi="pop" />
    <WipePiksel buka={0} />
  </AbsoluteFill>
);

export const Scene8 = defineScene(7, Content);
