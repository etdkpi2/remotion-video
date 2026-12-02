// Scene 1 (Hook): ruang evaluasi. Atasan dan staf diganti simbol: meja, monitor laporan yang salah, balon obrolan.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene, useT} from '../sceneTime';
import {keys, ramp} from '../anim';
import {C} from '../theme';
import {Balon, Chip, Kamera, LatarKertas, Muncul, Papan} from '../components/kertas';
import {Meja, Monitor} from '../components/ikon';
import {Penunjuk} from '../components/Penunjuk';

const Content: React.FC = () => {
  const {t} = useT();
  const cam = keys(t, [0, 12], [1, 1.06]);
  const camX = keys(t, [0, 12], [0, 60]);
  const salah = ramp(t, 2.2, 2.8);
  return (
    <AbsoluteFill>
      <LatarKertas tema="pagi" camX={camX} />
      <Kamera s={cam} cy={600}>
        {/* judul kecil: panggilan ke ruangan */}
        <Muncul x={420} y={230} masuk={0.1} keluar={4.3} dari="atas">
          <Papan size={52}>Panggil tim ke ruangan</Papan>
        </Muncul>
        {/* meja dan monitor */}
        {/* monitor berdiri di atas meja: bawah monitor = permukaan meja (y 490) */}
        <Muncul x={960} y={650} masuk={0.0} goyang={0}>
          <Meja w={760} />
        </Muncul>
        <Muncul x={960} y={311} masuk={0.15} dari="atas" goyang={0} sorot={[6.9, 9.6]}>
          <Monitor w={420} salah={salah} />
        </Muncul>
        <Muncul x={1420} y={250} masuk={1.95} keluar={10.0} dari="pop" miring={3}>
          <Chip warna={C.accent} teks={C.white}>
            Evaluasi
          </Chip>
        </Muncul>
        {/* obrolan baik-baik dari sisi atasan */}
        <Muncul x={440} y={420} masuk={4.95} dari="kiri" miring={-2}>
          <Balon w={420} ekor="kanan" size={40}>
            Ngobrol baik-baik
          </Balon>
        </Muncul>
        {/* respons: tanda tanya, lalu alasan panjang */}
        <Muncul x={1480} y={420} masuk={8.6} keluar={10.1} dari="pop">
          <Balon w={170} ekor="kiri" size={80} warna={C.krem}>
            ?
          </Balon>
        </Muncul>
        {[0, 1, 2].map((i) => (
          <Muncul key={i} x={1470 + i * 26} y={300 + i * 150} masuk={10.2 + i * 0.12} dari="kanan" miring={i % 2 ? 2 : -2} fase={i}>
            <Balon w={360} ekor="kiri" size={34} warna={C.krem}>
              <svg width={280} height={40} viewBox="0 0 280 40">
                <path
                  d="M5 20 q15-16 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0"
                  stroke={C.abuTua}
                  strokeWidth={6}
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </Balon>
          </Muncul>
        ))}
        <Muncul x={1450} y={700} masuk={10.6} dari="pop" miring={-3}>
          <Chip warna={C.bata} teks={C.white} size={34}>
            Cari alasan
          </Chip>
        </Muncul>
        {/* penunjuk ke baris laporan yang salah */}
        <Penunjuk jenis="lingkaran" ke={{x: 1073, y: 263}} r={105} muncul={6.85} hilang={10.0} warna={C.bata} />
        <Penunjuk jenis="panah" dari={{x: 1330, y: 470}} ke={{x: 1150, y: 330}} muncul={7.1} hilang={10.0} warna={C.bata} lengkung={0.3} />
      </Kamera>
    </AbsoluteFill>
  );
};

export const Scene1 = defineScene(0, Content);
