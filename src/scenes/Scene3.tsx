// Scene 3 (Citra Diri): siluet kepala, permata citra diri, pintu "Citra Diri" dan simbol Satpam Ego.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene, useT} from '../sceneTime';
import {keys, ramp} from '../anim';
import {C} from '../theme';
import {Chip, Kamera, LatarKertas, Mir, Muncul, Papan} from '../components/kertas';
import {Kepala, Permata, Pintu, Satpam, Tanda, Tanya} from '../components/ikon';
import {Penunjuk} from '../components/Penunjuk';

/** Tata letak dipakai juga oleh Scene 4 (match cut). */
export const KEPALA = {x: 1180, y: 470, w: 520};
export const PINTU = {x: 1310, y: 430, w: 170};
export const SATPAM = {x: 1120, y: 500, w: 150};

const Content: React.FC = () => {
  const {t} = useT();
  const camX = keys(t, [0, 30], [0, 80]);
  return (
    <AbsoluteFill>
      <LatarKertas tema="pagi" camX={camX} />
      <Kamera s={keys(t, [0, 30.8], [1, 1.04])} cx={1180} cy={480}>
        <Muncul x={KEPALA.x} y={KEPALA.y} masuk={0.0} goyang={0.3}>
          <Kepala w={KEPALA.w} />
        </Muncul>
        <Muncul x={1500} y={250} masuk={0.4} keluar={3.7} dari="pop" miring={8}>
          <Tanya w={110} />
        </Muncul>
        <Muncul x={430} y={300} masuk={0.2} keluar={3.7} dari="kiri">
          <Papan size={54}>Refleks membela diri?</Papan>
        </Muncul>

        {/* bukan karena sengaja ngeyel atau susah diatur */}
        <Muncul x={450} y={250} masuk={4.3} keluar={8.0} dari="atas">
          <Papan size={46}>Bukan karena...</Papan>
        </Muncul>
        <Muncul x={450} y={380} masuk={5.9} keluar={8.0} dari="kiri" miring={-2}>
          <Chip ikon={<Tanda w={56} jenis="silang" g={ramp(t, 6.3, 6.8)} />}>Sengaja ngeyel</Chip>
        </Muncul>
        <Muncul x={450} y={530} masuk={7.0} keluar={8.05} dari="kiri" miring={2}>
          <Chip ikon={<Tanda w={56} jenis="silang" g={ramp(t, 7.3, 7.8)} />}>Susah diatur</Chip>
        </Muncul>

        {/* insting alami untuk melindungi */}
        <Muncul x={450} y={400} masuk={8.2} keluar={12.8} dari="kiri" miring={-1.5}>
          <Papan size={48} warna={C.white}>
            Insting alami
          </Papan>
        </Muncul>
        <Muncul x={450} y={560} masuk={10.1} keluar={12.85} dari="pop" miring={2}>
          <Chip warna={C.biru} teks={C.white}>
            Melindungi
          </Chip>
        </Muncul>

        {/* hal paling berharga: permata */}
        <Muncul x={1220} y={400} masuk={12.9} keluar={22.0} dari="pop" goyang={2} sorot={[16.1, 18.0]}>
          <Permata w={170} kilau={ramp(t, 13.3, 13.8)} />
        </Muncul>
        <Muncul x={450} y={330} masuk={16.0} miring={-2}>
          <Papan size={64} teks={C.bata}>
            Citra Diri
            <div style={{fontSize: 38, color: C.ink}}>
              (<Mir>self-image</Mir>)
            </div>
          </Papan>
        </Muncul>
        <Muncul x={330} y={560} masuk={19.4} keluar={22.0} dari="pop" miring={-3}>
          <Chip warna={C.hijau} teks={C.white}>
            Kompeten
          </Chip>
        </Muncul>
        <Muncul x={600} y={560} masuk={20.4} keluar={22.05} dari="pop" miring={2}>
          <Chip warna={C.accent} teks={C.white}>
            Berharga
          </Chip>
        </Muncul>

        {/* pintu ego dan satpamnya */}
        <Muncul x={PINTU.x} y={PINTU.y} masuk={22.2} goyang={0.2}>
          <Pintu w={PINTU.w} label="Citra Diri" />
        </Muncul>
        <Muncul x={SATPAM.x} y={SATPAM.y} masuk={24.2} dari="pop" goyang={1.2} sorot={[28.3, 30.8]}>
          <Satpam w={SATPAM.w} />
        </Muncul>
        <Muncul x={450} y={560} masuk={24.4} miring={2}>
          <Papan warna={C.accent} teks={C.white} size={56}>
            Satpam Ego
          </Papan>
        </Muncul>
        <Muncul x={450} y={700} masuk={26.6} keluar={28.2} dari="pop">
          <Chip size={34}>Tugasnya cuma satu</Chip>
        </Muncul>
        <Muncul x={450} y={700} masuk={28.3} dari="pop">
          <Chip size={34} warna={C.hijauMuda} ikon={<Tanda w={44} jenis="centang" g={ramp(t, 28.6, 29.0)} />}>
            Harga diri tetap utuh
          </Chip>
        </Muncul>
        <Penunjuk jenis="lingkaran" ke={{x: 1220, y: 400}} r={130} muncul={14.6} hilang={17.5} warna={C.accent} />
        <Penunjuk jenis="panah" dari={{x: 720, y: 560}} ke={{x: 1030, y: 520}} muncul={24.6} hilang={27.0} warna={C.accent} lengkung={0.2} />
      </Kamera>
    </AbsoluteFill>
  );
};

export const Scene3 = defineScene(2, Content);
