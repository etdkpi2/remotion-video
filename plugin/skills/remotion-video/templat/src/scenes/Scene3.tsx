// CONTOH pola scene dengan kartu foto (JPG pengguna) berketerangan. Ganti seluruh isi sesuai gaya terpilih.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C} from '../theme';
import {KartuFoto} from '../components/KartuFoto';
import {Karakter} from '../components/Karakter';

const Content: React.FC = () => (
  <AbsoluteFill style={{background: `linear-gradient(${C.bg2}, ${C.bg})`}}>
    <KartuFoto name="Foto contoh kasus" file="contoh_foto.jpg" x={1180} y={420} ukuran="sedang" keterangan="Contoh kasus di toko" masuk={0.4} miring={-1.5} />
    <Karakter name="Karakter utama" file="contoh_karakter.png" x={420} y={930} tinggi={700} masuk={0} mode={[{at: 0, mode: 'diam'}]} hadap="kanan" />
  </AbsoluteFill>
);

export const Scene3 = defineScene(2, Content);
