// CONTOH pola scene dengan karakter: goyang pelan, lalu menghadap objek yang sedang dijelaskan.
// Ganti seluruh isi sesuai gaya terpilih. Nama file harus ada di src/data/gambar.json.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C} from '../theme';
import {Karakter} from '../components/Karakter';
import {Objek} from '../components/Objek';
import {Penunjuk} from '../components/Penunjuk';

const OBJ = {x: 1250, y: 470};

const Content: React.FC = () => (
  <AbsoluteFill style={{background: `linear-gradient(${C.bg}, ${C.bg2})`}}>
    <Objek file="contoh_objek.png" x={OBJ.x} y={OBJ.y} lebar={420} masuk={1.0} sorot={[2.2, 4.5]} garis />
    <Karakter
      file="contoh_karakter.png"
      x={520}
      y={930}
      tinggi={760}
      masuk={0.2}
      mode={[
        {at: 0, mode: 'goyang'},
        {at: 2.0, mode: 'hadap', target: OBJ}, // jatuh pada kata kuncinya di SRT
      ]}
      garis
    />
    <Penunjuk jenis="panah" dari={{x: 820, y: 390}} ke={{x: OBJ.x - 240, y: OBJ.y}} muncul={2.0} hilang={5.0} />
    <Penunjuk jenis="lingkaran" ke={OBJ} r={250} muncul={2.3} hilang={5.0} />
  </AbsoluteFill>
);

export const Scene2 = defineScene(1, Content);
