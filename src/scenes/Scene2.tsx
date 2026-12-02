// Scene 2 (Empati): niat evaluasi berubah jadi debat kusir; tiga balon pembelaan diri.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene, useT} from '../sceneTime';
import {keys, ramp} from '../anim';
import {C, FONT_JUDUL} from '../theme';
import {Balon, Chip, Kamera, LatarKertas, Mir, Muncul, Papan} from '../components/kertas';
import {AwanBadai, Percik, Tanda} from '../components/ikon';

const Content: React.FC = () => {
  const {t} = useT();
  const cam = keys(t, [0, 13.8, 18.9], [1, 1.02, 1.1]);
  const tabrak = keys(t, [7.6, 8.0], [160, 40]);
  return (
    <AbsoluteFill>
      <LatarKertas tema="senja" camX={t * 4} />
      <Kamera s={cam} cy={560}>
        {/* judul pop-up di tengah */}
        <Muncul x={960} y={260} masuk={0.0} dari="pop" goyang={0.4} sorot={[2.3, 4.2]}>
          <Papan size={78} pad="30px 56px">
            Niat Evaluasi{' '}
            <span style={{color: C.accent, opacity: ramp(t, 1.9, 2.1)}}>=</span>{' '}
            <span style={{color: C.bata, opacity: ramp(t, 2.3, 2.5)}}>Debat Kusir?</span>
          </Papan>
        </Muncul>

        {/* fase A: kesal, error, selisih data, adu argumen */}
        <Muncul x={430} y={500} masuk={4.4} keluar={9.1} goyang={1}>
          <AwanBadai w={300} />
        </Muncul>
        <Muncul x={330} y={690} masuk={6.25} keluar={9.15} dari="pop" miring={-3}>
          <Chip warna={C.bata} teks={C.white}>
            <Mir>Error</Mir>
          </Chip>
        </Muncul>
        <Muncul x={600} y={690} masuk={6.85} keluar={9.2} dari="pop" miring={2}>
          <Chip warna={C.white}>Selisih data</Chip>
        </Muncul>
        <Muncul x={1220 - tabrak} y={540} masuk={7.5} keluar={9.1} dari="kiri" miring={-3}>
          <Balon w={260} ekor="bawah" size={44} warna={C.white}>
            !!
          </Balon>
        </Muncul>
        <Muncul x={1560 + tabrak} y={540} masuk={7.5} keluar={9.1} dari="kanan" miring={3}>
          <Balon w={260} ekor="bawah" size={44} warna={C.krem}>
            !!
          </Balon>
        </Muncul>
        <Muncul x={1390} y={520} masuk={7.95} keluar={9.1} dari="pop" bayang={false}>
          <Percik w={130} />
        </Muncul>
        <Muncul x={1390} y={700} masuk={7.7} keluar={9.1} dari="bawah">
          <Chip warna={C.accent} teks={C.white} size={34}>
            Adu argumen
          </Chip>
        </Muncul>

        {/* fase B: yang kita mau vs yang keluar */}
        <Muncul x={590} y={560} masuk={9.4} keluar={13.8} miring={-2}>
          <Papan warna={C.hijauMuda} size={52} w={520} pad="34px 40px">
            <Tanda w={80} jenis="centang" g={ramp(t, 9.7, 10.2)} />
            <div>Kerjaan beres</div>
          </Papan>
        </Muncul>
        <Muncul x={1330} y={560} masuk={11.4} keluar={13.85} miring={2}>
          <Papan warna={C.bata} teks={C.white} size={52} w={520} pad="34px 40px">
            <svg width={80} height={80} viewBox="0 0 100 100">
              <path d="M50 8 L88 22 V50 Q88 82 50 94 Q12 82 12 50 V22 Z" fill={C.white} />
            </svg>
            <div>Pembelaan diri</div>
          </Papan>
        </Muncul>
        <Muncul x={960} y={560} masuk={11.6} keluar={13.8} dari="pop" bayang={false}>
          <div style={{fontFamily: FONT_JUDUL, fontWeight: 700, fontSize: 90, color: C.ink}}>vs</div>
        </Muncul>

        {/* fase C: tiga balon pembelaan */}
        <Muncul x={470} y={520} masuk={14.1} dari="pop" miring={-3} fase={0}>
          <Balon w={520} ekor="bawah" size={42} warna={C.white}>
            "Bukan salah saya, Pak."
          </Balon>
        </Muncul>
        <Muncul x={1060} y={640} masuk={15.55} dari="pop" miring={2} fase={1.5}>
          <Balon w={600} ekor="bawah" size={42} warna={C.krem}>
            "Kemarin situasinya begini, Bu."
          </Balon>
        </Muncul>
        <Muncul x={1450} y={430} masuk={17.35} dari="pop" miring={-2} fase={3}>
          <Balon w={480} ekor="bawah" size={42} warna={C.white}>
            "Situasinya begitu, Bu."
          </Balon>
        </Muncul>
      </Kamera>
    </AbsoluteFill>
  );
};

export const Scene2 = defineScene(1, Content);
