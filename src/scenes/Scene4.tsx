// Scene 4 - PETA KONFLIK (49,5-66,3 s). Buku Moore, lalu lingkaran lima bagian terbentuk (Circle of Conflict),
// cincin luar berputar perlahan, lima label menyala berurutan saat disebut. Masuk lewat wipe kotak piksel.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C} from '../theme';
import {Teks} from '../components/Teks';
import {KarakterVektor} from '../components/KarakterVektor';
import {Ikon} from '../components/Ikon';
import {RodaKonflik} from '../components/ElemenPiksel';
import {LatarPiksel, WipePiksel} from '../components/Latar';

const RODA = {x: 1150, y: 520};

const Content: React.FC = () => (
  <AbsoluteFill>
    <LatarPiksel jenis="senja" kamera={1400} />
    <Ikon name="Buku" jenis="buku" x={330} y={400} ukuran={230} masuk={0.4} keluar={7.0} />
    <Teks name="Judul buku" teks="*The Mediation Process*" x={81} y={600} lebar={540} ukuran={40} tebal={800} warna={C.cream} latar={C.ink} radius={0} masuk={0.9} keluar={7.0} />
    <Teks name="Penulis buku" teks="Christopher W. Moore" x={155} y={690} lebar={420} ukuran={32} tebal={700} warna={C.accent} masuk={1.2} keluar={7.0} />
    <RodaKonflik
      name="Lingkaran konflik"
      cx={1150}
      cy={520}
      r={330}
      masuk={3.3}
      aktif={[
        {at: 9.95, bagian: [0]},
        {at: 10.5, bagian: [1]},
        {at: 11.15, bagian: [2]},
        {at: 11.85, bagian: [3]},
        {at: 12.85, bagian: [4]},
        {at: 13.7, bagian: []},
      ]}
    />
    <Teks name="Circle of Conflict (tengah)" teks={'*Circle of\nConflict*'} x={1077} y={478} lebar={220} ukuran={34} tebal={800} warna={C.accent} rata="center" masuk={5.6} animasi="pop" />
    <Teks name="Label Data" teks="Data" x={1247} y={315} lebar={160} ukuran={32} tebal={800} warna={C.ink} masuk={9.95} animasi="pop" />
    <Teks name="Label Relasi" teks="Relasi" x={1320} y={573} lebar={160} ukuran={32} tebal={800} warna={C.ink} masuk={10.5} animasi="pop" />
    <Teks name="Label Nilai" teks="Nilai" x={1114} y={732} lebar={160} ukuran={32} tebal={800} warna={C.ink} masuk={11.15} animasi="pop" />
    <Teks name="Label Kepentingan" teks="Kepentingan" x={845} y={576} lebar={200} ukuran={26} tebal={800} warna={C.ink} masuk={11.85} animasi="pop" />
    <Teks name="Label Struktural" teks="Struktural" x={932} y={316} lebar={180} ukuran={30} tebal={800} warna={C.ink} masuk={12.85} animasi="pop" />
    <KarakterVektor name="Rekan pemandu" x={400} y={930} tinggi={620} rambut="pendek" warna={{baju: '#E8743B', celana: '#1F4E5F', aksen: '#FFF6E0', kulit: '#C98E6A', rambut: '#1A1030'}} pose={[{at: -10, pose: 'menunjuk'}, {at: 13.75, pose: 'menjelaskan'}]} hadap="kanan" seed="pemandu" garis masuk={7.3} mode={[{at: 7.3, mode: 'goyang'}, {at: 8.6, mode: 'hadap', target: RODA}]} />
    <Ikon name="Kilau roda" jenis="kilau" x={1560} y={260} ukuran={60} masuk={15.0} />
    <WipePiksel buka={0} />
  </AbsoluteFill>
);

export const Scene4 = defineScene(3, Content);
