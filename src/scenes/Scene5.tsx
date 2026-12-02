// Scene 5 (Kebiasaan di lapangan): teguran terdengar seperti tuduhan, alibi, waktu terbuang.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene, useT} from '../sceneTime';
import {keys, ramp, rampOut} from '../anim';
import {C} from '../theme';
import {Balon, Chip, LatarKertas, Mir, Muncul, Papan} from '../components/kertas';
import {BolaKertas, Jam, Kepala, Laporan, MapMasalah, Meja, Peringatan, Rak, Satpam, Tanda, Timbangan} from '../components/ikon';
import {Penunjuk} from '../components/Penunjuk';

const Content: React.FC = () => {
  const {t} = useT();
  const lempar = rampOut(t, 21.7, 23.0);
  const miring = keys(t, [45.6, 46.8], [0, 14]);
  return (
    <AbsoluteFill>
      <LatarKertas tema="senja" camX={t * 5} />

      {/* P1: di lapangan, admin dan tim gudang, laporan di meja */}
      <Muncul x={960} y={220} masuk={0.0} keluar={5.1} dari="atas">
        <Papan size={56}>Di lapangan</Papan>
      </Muncul>
      <Muncul x={330} y={480} masuk={0.15} keluar={5.15}>
        <Rak w={380} />
      </Muncul>
      <Muncul x={760} y={380} masuk={1.8} keluar={5.2} dari="pop" miring={-3}>
        <Chip warna={C.biru} teks={C.white}>
          Admin
        </Chip>
      </Muncul>
      <Muncul x={780} y={520} masuk={2.4} keluar={5.25} dari="pop" miring={2}>
        <Chip warna={C.accent} teks={C.white}>
          Tim gudang
        </Chip>
      </Muncul>
      <Muncul x={1320} y={660} masuk={0.3} keluar={10.9} goyang={0.2}>
        <Meja w={620} />
      </Muncul>
      <Muncul x={1320} y={450} masuk={3.8} keluar={10.95} goyang={1} sorot={[5.4, 7.6]}>
        <Laporan w={230} merah={ramp(t, 5.6, 6.2)} />
      </Muncul>
      <Penunjuk jenis="panah" dari={{x: 1660, y: 330}} ke={{x: 1460, y: 420}} muncul={3.9} hilang={7.8} warna={C.bata} lengkung={0.35} />

      {/* P2: teguran di kiri, lalu terdengar seperti tuduhan */}
      <Muncul x={520} y={330} masuk={5.35} keluar={17.7} dari="kiri" miring={-1.5}>
        <Papan size={46} w={760} font="isi" pad="34px 44px" warna={C.white} teks={C.biru}>
          "Ini kenapa selisih stoknya banyak banget minggu lalu?"
        </Papan>
      </Muncul>
      <Muncul x={520} y={560} masuk={8.0} keluar={17.7} dari="pop" miring={1.5} sorot={[9.6, 10.8]}>
        <Chip warna={C.hijauMuda} ikon={<Tanda w={48} jenis="centang" g={ramp(t, 8.3, 8.8)} />}>
          Bagi kita: pertanyaan evaluasi
        </Chip>
      </Muncul>
      <Muncul x={1360} y={430} masuk={11.0} keluar={25.7} goyang={0.3}>
        <Kepala w={400} />
      </Muncul>
      <Muncul x={1330} y={420} masuk={11.3} keluar={25.75} dari="pop" goyang={1.2} sorot={[19.7, 21.6]}>
        <Satpam w={150} merah={ramp(t, 19.7, 19.9)} />
      </Muncul>
      <Muncul x={1360} y={700} masuk={11.5} keluar={25.8} dari="pop">
        <Chip warna={C.accent} teks={C.white} size={34}>
          Satpam Ego
        </Chip>
      </Muncul>
      <Penunjuk jenis="panah" dari={{x: 920, y: 300}} ke={{x: 1200, y: 360}} muncul={14.0} hilang={19.5} warna={C.accent} lengkung={0.3} />
      <Penunjuk jenis="lingkaran" ke={{x: 1330, y: 420}} r={120} muncul={15.8} hilang={19.4} warna={C.bata} />
      <Muncul x={520} y={360} masuk={17.85} keluar={25.7} dari="pop" miring={-1.5}>
        <Papan size={52} w={760} font="isi" pad="30px 44px" warna={C.bata} teks={C.white}>
          <div style={{fontSize: 34, opacity: 0.9}}>Terdengar seperti:</div>
          "Kamu kerja becus nggak sih?"
        </Papan>
      </Muncul>
      <Muncul x={520} y={590} masuk={19.75} keluar={25.75} dari="pop" miring={2}>
        <Chip warna={C.white}>Citra diri diserang</Chip>
      </Muncul>
      {/* kesalahan dilempar ke luar */}
      <Muncul x={1330 + 420 * lempar} y={430 - 220 * Math.sin(Math.PI * lempar) + 160 * lempar} masuk={21.6} keluar={24.6} dari="pop" goyang={0} miring={lempar * 400}>
        <BolaKertas w={140} label="Salah" />
      </Muncul>

      {/* P3: dua jawaban pembelaan diri */}
      <Muncul x={960} y={210} masuk={25.85} keluar={34.9} dari="atas">
        <Papan size={50}>Keluarlah jawaban:</Papan>
      </Muncul>
      <Muncul x={560} y={460} masuk={27.1} keluar={34.9} dari="pop" miring={-2} fase={0.5} sorot={[29.0, 30.9]}>
        <Balon w={720} ekor="bawah" size={40} warna={C.white}>
          "Oh, itu karena <Mir>shift</Mir> sebelum saya nggak <Mir>handover</Mir> dengan jelas, Pak."
        </Balon>
      </Muncul>
      <Muncul x={1330} y={540} masuk={31.1} keluar={34.95} dari="pop" miring={2} fase={2} sorot={[33.0, 34.7]}>
        <Balon w={660} ekor="bawah" size={40} warna={C.krem}>
          "Kemarin tokonya rame banget, Bu, saya nggak kepegang."
        </Balon>
      </Muncul>

      {/* P4: debat, alibi, waktu terbuang, masalah tetap */}
      <Muncul x={420} y={300} masuk={35.05} keluar={43.5} dari="pop" miring={-3}>
        <Papan warna={C.bata} teks={C.white} size={64}>
          Debat.
        </Papan>
      </Muncul>
      <Muncul x={820} y={300} masuk={36.55} keluar={43.55} dari="pop" miring={2}>
        <Papan warna={C.accent} teks={C.white} size={64}>
          Alibi.
        </Papan>
      </Muncul>
      <Muncul x={1310} y={300} masuk={38.1} keluar={43.6} dari="pop" miring={-2}>
        <Papan warna={C.white} size={64}>
          Waktu terbuang.
        </Papan>
      </Muncul>
      <Muncul x={1310} y={560} masuk={38.3} keluar={43.6} dari="bawah" goyang={0.5}>
        <Jam w={220} t={t} />
      </Muncul>
      <Muncul x={600} y={570} masuk={39.8} keluar={43.6} goyang={1} sorot={[41.4, 43.0]}>
        <MapMasalah w={240} />
      </Muncul>
      <Muncul x={600} y={570} masuk={41.4} keluar={43.6} dari="pop" bayang={false}>
        <Tanda w={220} jenis="silang" g={ramp(t, 41.5, 42.1)} />
      </Muncul>
      <Muncul x={880} y={680} masuk={41.6} keluar={43.65} dari="pop" miring={2}>
        <Chip warna={C.ink} teks={C.white} size={34}>
          Tetap nggak selesai
        </Chip>
      </Muncul>

      {/* P5: lebih sibuk menyiapkan alasan, mengakui kesalahan terasa berisiko */}
      <Muncul x={960} y={200} masuk={43.75} keluar={48.9} dari="atas">
        <Papan size={50}>Kalau terjadi terus-menerus...</Papan>
      </Muncul>
      <Muncul x={960} y={470} masuk={45.4} keluar={48.95} goyang={0.2}>
        <Timbangan w={640} miring={miring} kiri="Menyiapkan alasan" kanan="Memperbaiki proses" />
      </Muncul>
      <Muncul x={960} y={380} masuk={49.1} dari="pop" goyang={1.5} sorot={[51.0, 53.0]}>
        <Peringatan w={240} />
      </Muncul>
      <Muncul x={960} y={630} masuk={49.4} miring={-1}>
        <Papan size={54} warna={C.white}>
          Mengakui kesalahan = <span style={{color: C.bata}}>berisiko</span>
        </Papan>
      </Muncul>
    </AbsoluteFill>
  );
};

export const Scene5 = defineScene(4, Content);
