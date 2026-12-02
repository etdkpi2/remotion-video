// Scene 7 (Masa lalu vs masa depan): lanjutan layar terbelah (cut dengan animasi), pertanyaan feedback vs feedforward,
// lalu kesalahan kemarin masuk lewat "pintu" menjadi rancangan perbaikan.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene, useT} from '../sceneTime';
import {keys, ramp} from '../anim';
import {C} from '../theme';
import {Chip, Mir, Muncul, Papan} from '../components/kertas';
import {Ambang, Gembok, Kalender, PanahBlok, Setir, Tanda} from '../components/ikon';
import {JudulBelah, LatarBelah} from './Scene6';

const Content: React.FC = () => {
  const {t} = useT();
  const camX = 115 + t * 4;
  const geserKiri = 30 * ramp(t, 4.6, 5.6) * Math.sin((t - 4.6) * 1.2);
  const geserKanan = 30 * ramp(t, 11.8, 12.8) * Math.sin((t - 11.8) * 1.2);
  const buka = ramp(t, 22.3, 23.0);
  const jalan = keys(t, [22.6, 23.7], [0, 1]);
  return (
    <AbsoluteFill>
      <LatarBelah k={1} camX={camX} />
      <JudulBelah masukKiri={-2} masukKanan={-2} />

      {/* sisa scene 6 keluar (cut dibuat sebagai animasi) */}
      <Muncul x={340} y={490} masuk={-2} keluar={0.0}>
        <Kalender w={230} label="Kemarin" warna={C.abuTua} />
      </Muncul>
      <Muncul x={630} y={500} masuk={-2} keluar={0.05}>
        <Gembok w={120} />
      </Muncul>
      <Muncul x={1290} y={490} masuk={-2} keluar={0.1}>
        <Kalender w={230} label="Besok" warna={C.hijau} />
      </Muncul>
      <Muncul x={1580} y={500} masuk={-2} keluar={0.15}>
        <Setir w={150} />
      </Muncul>
      <Muncul x={480} y={690} masuk={-2} keluar={0.1} miring={-1.5}>
        <Chip warna={C.abuTua} teks={C.white} size={34} ikon={<Tanda w={44} jenis="silang" g={1} warna={C.white} />}>
          Bahas kesalahan kemarin
        </Chip>
      </Muncul>
      <Muncul x={1440} y={690} masuk={-2} keluar={0.15} miring={1.5}>
        <Chip warna={C.kuning} teks={C.ink} size={34}>
          Fokus 100% esok hari
        </Chip>
      </Muncul>

      <Muncul x={960} y={470} masuk={0.4} keluar={2.0} dari="pop">
        <Chip warna={C.white}>Halus tapi terasa</Chip>
      </Muncul>

      {/* kiri: pertanyaan feedback, panah ke belakang */}
      <Muncul x={480} y={440} masuk={2.1} keluar={16.9} dari="kiri" miring={-1.5} sorot={[2.4, 4.4]}>
        <Papan w={720} font="isi" size={46} warna={C.white} teks={C.abuTua} pad="34px 40px">
          "Kenapa kemarin bisa begini?"
        </Papan>
      </Muncul>
      <Muncul x={200 - geserKiri} y={640} masuk={4.5} keluar={16.95} dari="kanan">
        <PanahBlok w={170} arah="kiri" warna={C.abuTua} />
      </Muncul>
      <Muncul x={590} y={640} masuk={5.2} keluar={17.0} dari="pop" sorot={[6.8, 8.6]}>
        <Chip warna={C.abuTua} teks={C.white} size={32}>
          Masa lalu, nggak bisa diubah
        </Chip>
      </Muncul>

      {/* kanan: pertanyaan feedforward, panah ke depan */}
      <Muncul x={1440} y={440} masuk={9.4} keluar={16.9} dari="kanan" miring={1.5} sorot={[9.8, 12.0]}>
        <Papan w={720} font="isi" size={46} warna={C.white} teks={C.hijau} pad="34px 40px">
          "Besok kita bisa ngapain biar hasilnya beda?"
        </Papan>
      </Muncul>
      <Muncul x={1720 + geserKanan} y={640} masuk={11.8} keluar={16.95} dari="kiri">
        <PanahBlok w={170} arah="kanan" warna={C.kuning} />
      </Muncul>
      <Muncul x={1330} y={640} masuk={13.0} keluar={17.0} dari="pop" sorot={[14.6, 16.4]}>
        <Chip warna={C.white} teks={C.hijau} size={32}>
          Masa depan, bisa kita atur
        </Chip>
      </Muncul>

      {/* kesalahan kemarin jadi pemicu obrolan, masuk lewat pintu menjadi perbaikan */}
      <Muncul x={960} y={500} masuk={17.2} goyang={0.2} sorot={[22.3, 23.3]}>
        <Ambang w={160} buka={buka} />
      </Muncul>
      <Muncul x={480 + 400 * jalan} y={430} masuk={17.3} keluar={23.6} dari="kiri" skala={1 - 0.4 * jalan}>
        <Chip warna={C.bata} teks={C.white}>
          Kesalahan kemarin
        </Chip>
      </Muncul>
      <Muncul x={480} y={590} masuk={17.7} keluar={19.6} dari="pop" miring={-2}>
        <Chip warna={C.white} teks={C.abuTua} size={34}>
          Bukan dibiarkan
        </Chip>
      </Muncul>
      <Muncul x={480} y={590} masuk={19.8} keluar={26.2} dari="pop" miring={2} sorot={[20.8, 22.1]}>
        <Chip warna={C.kuning} teks={C.ink} size={34}>
          Pemicu obrolan
        </Chip>
      </Muncul>
      <Muncul x={1440} y={430} masuk={23.65} dari="kiri" sorot={[24.5, 26.0]}>
        <Papan warna={C.white} teks={C.hijau} size={54}>
          Rancang perbaikan
        </Papan>
      </Muncul>
      <Muncul x={480} y={590} masuk={26.5} dari="pop" miring={-2}>
        <Chip warna={C.abuTua} teks={C.white} size={34} ikon={<Tanda w={44} jenis="silang" g={ramp(t, 26.9, 27.4)} warna={C.white} />}>
          Mencari siapa yang salah
        </Chip>
      </Muncul>
      <Muncul x={1440} y={600} masuk={24.3} dari="pop">
        <Tanda w={110} jenis="centang" g={ramp(t, 24.5, 25.0)} warna={C.white} />
      </Muncul>
    </AbsoluteFill>
  );
};

export const Scene7 = defineScene(6, Content);
