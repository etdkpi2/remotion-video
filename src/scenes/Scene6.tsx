// Scene 6 (Feedforward): Marshall Goldsmith, konsep feedforward, lalu layar terbelah abu (kemarin) dan hijau (esok).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene, useT} from '../sceneTime';
import {ramp, rampOut} from '../anim';
import {C} from '../theme';
import {Chip, LatarKertas, Mir, Muncul, Papan} from '../components/kertas';
import {Bohlam, Gembok, Kalender, Putar180, Setir, Tanda} from '../components/ikon';

/** Latar terbelah: kiri abu, kanan hijau. k = 0..1 seberapa jauh panel sudah masuk. */
export const LatarBelah: React.FC<{k: number; camX?: number}> = ({k, camX = 0}) => (
  <AbsoluteFill>
    <AbsoluteFill style={{clipPath: `inset(0 ${100 - 50 * k}% 0 0)`}}>
      <LatarKertas tema="abu" camX={camX} />
    </AbsoluteFill>
    <AbsoluteFill style={{clipPath: `inset(0 0 0 ${100 - 50 * k}%)`}}>
      <LatarKertas tema="hijau" camX={camX} />
    </AbsoluteFill>
    {k > 0.98 && <div style={{position: 'absolute', left: 954, top: 0, width: 12, height: 1080, background: C.white, boxShadow: '0 0 0 3px rgba(0,0,0,0.08)'}} />}
  </AbsoluteFill>
);

export const JudulBelah: React.FC<{masukKiri: number; masukKanan: number}> = ({masukKiri, masukKanan}) => (
  <>
    <Muncul x={480} y={240} masuk={masukKiri} dari="atas" goyang={0.4}>
      <Papan warna={C.abuTua} teks={C.abuMuda} size={72}>
        <Mir>FEEDBACK</Mir>
      </Papan>
    </Muncul>
    <Muncul x={1400} y={240} masuk={masukKanan} dari="atas" goyang={0.4} fase={2}>
      <Papan warna={C.white} teks={C.hijau} size={72}>
        <Mir>FEEDFORWARD</Mir>
      </Papan>
    </Muncul>
  </>
);

const Content: React.FC = () => {
  const {t} = useT();
  const belah = rampOut(t, 13.9, 14.6);
  return (
    <AbsoluteFill>
      <LatarKertas tema="pagi" camX={t * 4} />
      <LatarBelah k={belah} camX={t * 4} />

      {/* bagian 1: Marshall Goldsmith dan konsep sederhana */}
      <Muncul x={960} y={210} masuk={0.2} keluar={8.8} dari="atas">
        <Chip warna={C.accent} teks={C.white}>
          Pakar kepemimpinan kelas dunia
        </Chip>
      </Muncul>
      <Muncul x={960} y={360} masuk={2.3} keluar={8.85} sorot={[2.8, 3.8]}>
        <Papan size={80}>Marshall Goldsmith</Papan>
      </Muncul>
      <Muncul x={560} y={590} masuk={3.7} keluar={8.9} goyang={1.5}>
        <Bohlam w={150} nyala={ramp(t, 4.0, 4.6)} />
      </Muncul>
      <Muncul x={1060} y={560} masuk={5.4} keluar={8.9} dari="pop" miring={-2}>
        <Chip warna={C.hijauMuda}>Sederhana</Chip>
      </Muncul>
      <Muncul x={1140} y={680} masuk={7.1} keluar={8.95} dari="pop" miring={2}>
        <Chip warna={C.kuning}>
          Luar biasa <Mir>impactful</Mir>
        </Chip>
      </Muncul>

      {/* bagian 2: Feedforward membalik cara pandang 180 derajat */}
      <Muncul x={960} y={330} masuk={8.95} keluar={13.8} dari="pop" sorot={[10.4, 11.4]}>
        <Papan warna={C.hijau} teks={C.white} size={110} pad="30px 70px">
          <Mir>Feedforward</Mir>
        </Papan>
      </Muncul>
      <Muncul x={960} y={600} masuk={10.8} keluar={13.85} dari="pop" goyang={0} miring={180 * ramp(t, 11.2, 12.4)}>
        <Putar180 w={200} />
      </Muncul>

      {/* bagian 3: layar terbelah */}
      <JudulBelah masukKiri={14.3} masukKanan={14.5} />
      <Muncul x={960} y={520} masuk={15.2} keluar={16.8} dari="pop">
        <Chip warna={C.white} size={36}>
          Satu realita sederhana
        </Chip>
      </Muncul>
      <Muncul x={340} y={490} masuk={16.9}>
        <Kalender w={230} label="Kemarin" warna={C.abuTua} />
      </Muncul>
      <Muncul x={630} y={500} masuk={17.3} dari="pop">
        <Gembok w={120} />
      </Muncul>
      <Muncul x={480} y={690} masuk={17.6} keluar={21.9} dari="pop" miring={-1.5}>
        <Chip warna={C.white} teks={C.abuTua} size={34}>
          Tidak bisa dikontrol
        </Chip>
      </Muncul>
      <Muncul x={1290} y={490} masuk={19.2}>
        <Kalender w={230} label="Besok" warna={C.hijau} />
      </Muncul>
      <Muncul x={1580} y={500} masuk={19.5} dari="pop">
        <Setir w={150} putar={40 * Math.sin((t - 19.5) / 1.2)} />
      </Muncul>
      <Muncul x={1440} y={690} masuk={19.8} keluar={24.8} dari="pop" miring={1.5}>
        <Chip warna={C.white} teks={C.hijau} size={34}>
          Kendali penuh
        </Chip>
      </Muncul>
      <Muncul x={480} y={690} masuk={22.1} dari="pop" miring={-1.5}>
        <Chip warna={C.abuTua} teks={C.white} size={34} ikon={<Tanda w={44} jenis="silang" g={ramp(t, 22.5, 23.0)} warna={C.white} />}>
          Bahas kesalahan kemarin
        </Chip>
      </Muncul>
      <Muncul x={1440} y={690} masuk={24.95} dari="pop" miring={1.5} sorot={[26.0, 28.0]}>
        <Chip warna={C.kuning} teks={C.ink} size={34}>
          Fokus 100% esok hari
        </Chip>
      </Muncul>
    </AbsoluteFill>
  );
};

export const Scene6 = defineScene(5, Content);
