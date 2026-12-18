// CONTOH Gaya DH Dunia Hidup (2.5.0-rc.2): "satu baris blueprint menjadi bahan video".
// Salin ke src/scenes/Scene1.tsx dan assets/gaya-dunia-hidup/video-contoh.json ke src/data/video.json, lalu ganti isinya.
//
// Benang merah: SATU baris blueprint (C.benang) dari dicentang sampai menjadi bingkai storyboard di monitor.
// Sebab-akibat yang terlihat tanpa suara:
//   0,0-3,0  baris terakhir dicentang (aksi mencentang) -> bahu turun lega (postur lega) -> mata ke monitor kosong (tatap)
//   3,4-6,4  tangan hendak mengetik lalu berhenti (aksi mengetikRagu) -> mundur sedikit (postur mundur) -> mata kembali ke dokumen, "?"
//   6,8-10,2 berbalik ke blueprint, menunjuk baris itu (aksi menunjukKe) -> kamera mendekat ke BARIS (fokus benda, kembali: false)
//   10,2-16  baris itu melebar menjadi bingkai storyboard di monitor (Jembatan) -> kamera mundur -> karakter mulai mengetik
// Kamera hanya bergerak saat perhatian pindah (monitor, lalu baris, lalu kembali ke ruang); diam selama teks dibaca.
// SUARA_KARAKTER = 'narator': mulut karakter diam.
import React from 'react';
import {defineScene, useT} from '../sceneTime';
import {C, FONT_DISPLAY, FONT_ISI} from '../theme';
import {Klip} from '../components/Klip';
import {Teks} from '../components/Teks';
import {Elemen} from '../components/Elemen';
import {KarakterVektor} from '../components/KarakterVektor';
import {Area, Dunia, atasKepala, titikDunia} from '../components/Dunia';
import {TandaEmosi} from '../components/TandaEmosi';
import {LatarHidup} from '../components/LatarHidup';
import {LapisanDepan} from '../components/LapisanDepan';
import {Jendela, Ruangan, Tenang} from '../components/Ruangan';
import {Jembatan} from '../components/Jembatan';
import {pop, ramp} from '../anim';

const LEBAR = 1920;
const TINGGI = 1080;

// Rentang baca: latar mereda di sini.
const TENANG: Tenang[] = [
  {dari: 0.3, sampai: 2.4},
  {dari: 7.8, sampai: 10.2},
  {dari: 12.4, sampai: 16.0},
];

/** Papan blueprint (kertas biru bergaris kisi). Isi barisnya Teks terpisah supaya bisa diedit. Lokal 0,0 = pojok kiri atas. */
const KertasBlueprint: React.FC<{lebar: number; tinggi: number}> = ({lebar, tinggi}) => {
  const {t} = useT();
  const k = Math.min(1, pop(t, 0.0));
  return (
    <svg width={lebar} height={tinggi + 80} style={{position: 'absolute', left: 0, top: 0, opacity: k}}>
      <rect x={lebar / 2 - 8} y={tinggi - 10} width={16} height={90} fill="#5B6478" />
      <rect x={0} y={0} width={lebar} height={tinggi} rx={16} fill="#1E4F8F" />
      {Array.from({length: Math.floor(lebar / 40)}, (_, i) => (
        <line key={`v${i}`} x1={i * 40} y1={0} x2={i * 40} y2={tinggi} stroke="#FFFFFF" strokeOpacity={0.07} strokeWidth={2} />
      ))}
      {Array.from({length: Math.floor(tinggi / 40)}, (_, i) => (
        <line key={`h${i}`} x1={0} y1={i * 40} x2={lebar} y2={i * 40} stroke="#FFFFFF" strokeOpacity={0.07} strokeWidth={2} />
      ))}
      <rect x={20} y={20} width={lebar - 40} height={tinggi - 40} rx={10} fill="none" stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={3} />
    </svg>
  );
};

/** Bilah sorot baris benang merah: muncul bersama papan, hilang saat Jembatan mengambil alih (10,3). */
const SorotBaris: React.FC = () => {
  const {t} = useT();
  const k = Math.min(1, pop(t, 0.15)) * (t < 10.3 ? 1 : 0);
  return <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', borderRadius: 10, background: C.benang, opacity: k}} />;
};

/** Tanda centang yang tergambar (stroke) pada detik `at`. */
const Centang: React.FC<{at: number; warna?: string}> = ({at, warna = '#3DDC84'}) => {
  const {t} = useT();
  const k = ramp(t, at, at + 0.25);
  if (k <= 0) return null;
  return (
    <svg width={40} height={40} style={{position: 'absolute', left: 0, top: 0}}>
      <path d="M 6 21 L 16 31 L 34 9" fill="none" stroke={warna} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={50} strokeDashoffset={50 * (1 - k)} />
    </svg>
  );
};

/** Meja kerja + monitor. Layar lokal: x 70-430, y 40-260 (lebar 360, tinggi 220) dari pojok Elemen. */
const MejaKerja: React.FC = () => {
  const {t} = useT();
  const kursor = Math.floor(t * 2) % 2 === 0 && t < 10.3 ? 1 : 0;
  return (
    <svg width={500} height={560} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={56} y={26} width={388} height={248} rx={16} fill="#20263A" />
      <rect x={70} y={40} width={360} height={220} rx={8} fill="#EEF2F8" />
      <rect x={96} y={66} width={4} height={30} fill="#20263A" opacity={kursor} />
      <rect x={226} y={274} width={48} height={60} fill="#3A4257" />
      <rect x={176} y={330} width={148} height={14} rx={7} fill="#3A4257" />
      <rect x={0} y={344} width={500} height={28} rx={10} fill="#B07A4C" />
      <rect x={30} y={372} width={22} height={188} fill="#8C5E38" />
      <rect x={448} y={372} width={22} height={188} fill="#8C5E38" />
      <rect x={150} y={326} width={150} height={16} rx={5} fill="#C9D1E0" />
    </svg>
  );
};

/** Satu panel storyboard kecil di layar monitor: bingkai + sketsa sederhana. */
const PanelStoryboard: React.FC<{at: number}> = ({at}) => {
  const {t} = useT();
  if (t < at) return null;
  const k = Math.min(1, pop(t, at));
  return (
    <svg width={100} height={150} style={{position: 'absolute', left: 0, top: 0, transform: `scale(${k})`, transformOrigin: '50% 50%'}}>
      <rect x={2} y={2} width={96} height={70} rx={6} fill="#FFFFFF" stroke={C.ink} strokeWidth={3} />
      <circle cx={34} cy={36} r={10} fill="#9AA3B5" />
      <rect x={52} y={26} width={34} height={8} rx={4} fill="#9AA3B5" />
      <rect x={52} y={42} width={24} height={8} rx={4} fill="#9AA3B5" />
      <rect x={8} y={84} width={84} height={8} rx={4} fill={C.ink} opacity={0.35} />
      <rect x={8} y={100} width={60} height={8} rx={4} fill={C.ink} opacity={0.35} />
    </svg>
  );
};

const Content: React.FC = () => (
  <Dunia
    lebar={LEBAR}
    tinggi={TINGGI}
    henti={[
      {at: 0, x: 0, y: 0},
      // henti di tempat yang sama: melepas fokus baris (kembali: false) dengan luncuran halus
      {at: 10.2, x: 0, y: 0, lama: 1.0},
    ]}
    fokus={[
      // mata penonton mengikuti pandangan karakter ke monitor yang masih kosong
      {at: 3.35, ...titikDunia(0, 0, 1490, 470), skala: 1.18, lama: 0.6, tahan: 1.5},
      // perhatian pindah ke BARIS blueprint dan bertahan di sana sampai baris itu menjadi bahan video
      {at: 7.2, ...titikDunia(0, 0, 600, 560), skala: 1.45, lama: 0.6, kembali: false},
    ]}
    latar={<LatarHidup tenang={TENANG} warna={[{at: 0, atas: '#1F2E63', bawah: '#111A3D', aksen: '#4F7BFF'}]} />}
    depan={<LapisanDepan benda={[{ax: 0, ay: 0, x: 1820, jenis: 'tanaman', skala: 1.1}]} />}
  >
    <Area x={0} y={0}>
      <Klip name="Babak 1: Ruang kerja" dari={0}>
        <Ruangan warnaDinding="#26346E" warnaLantai="#18214A" pola="panel" />
        <Jendela x={760} y={250} tenang={TENANG} />

        {/* Blueprint: papan + lima baris (baris ke-5 = benang merah) */}
        <Elemen name="Papan blueprint" x={150} y={250} lebar={500} tinggi={470}>
          <KertasBlueprint lebar={500} tinggi={470} />
        </Elemen>
        <Teks name="Judul blueprint" teks="BLUEPRINT" font={FONT_DISPLAY} rata="left" x={190} y={278} lebar={420} ukuran={30} tebal={800} warna={C.white} masuk={0.0} animasi="pop" />
        <Teks name="Baris 1" teks="Tujuan belajar" font={FONT_ISI} rata="left" x={240} y={340} lebar={370} ukuran={28} tebal={600} warna={C.white} masuk={0.05} animasi="pop" />
        <Teks name="Baris 2" teks="Profil peserta" font={FONT_ISI} rata="left" x={240} y={410} lebar={370} ukuran={28} tebal={600} warna={C.white} masuk={0.1} animasi="pop" />
        <Teks name="Baris 3" teks="Metode dan durasi" font={FONT_ISI} rata="left" x={240} y={480} lebar={370} ukuran={28} tebal={600} warna={C.white} masuk={0.1} animasi="pop" />
        <Teks name="Baris 4" teks="Cara evaluasi" font={FONT_ISI} rata="left" x={240} y={550} lebar={370} ukuran={28} tebal={600} warna={C.white} masuk={0.15} animasi="pop" />
        {/* Benda benang merah = bilah sorot (C.benang); teksnya tetap Teks netral di atasnya */}
        <Elemen name="Sorot baris benang merah" x={190} y={620} lebar={420} tinggi={52}>
          <SorotBaris />
        </Elemen>
        <Teks name="Baris benang merah" teks="Materi yang diajarkan" font={FONT_ISI} rata="left" x={240} y={628} lebar={320} ukuran={28} tebal={800} warna={C.ink} masuk={0.2} keluar={10.35} animasi="pop" />
        <Elemen name="Centang 1" x={192} y={336} lebar={40} tinggi={40}><Centang at={0.1} /></Elemen>
        <Elemen name="Centang 2" x={192} y={406} lebar={40} tinggi={40}><Centang at={0.15} /></Elemen>
        <Elemen name="Centang 3" x={192} y={476} lebar={40} tinggi={40}><Centang at={0.2} /></Elemen>
        <Elemen name="Centang 4" x={192} y={546} lebar={40} tinggi={40}><Centang at={0.25} /></Elemen>
        <Elemen name="Centang baris terakhir" x={560} y={626} lebar={40} tinggi={40}><Centang at={1.2} warna={C.ink} /></Elemen>

        {/* Meja dan monitor di kanan; layar dunia x 1310-1670, y 360-580 */}
        <Elemen name="Meja kerja" x={1240} y={320} lebar={500} tinggi={560}>
          <MejaKerja />
        </Elemen>
        <Elemen name="Panel storyboard 1" x={1330} y={400} lebar={100} tinggi={150}><PanelStoryboard at={11.3} /></Elemen>
        <Elemen name="Panel storyboard 2" x={1440} y={400} lebar={100} tinggi={150}><PanelStoryboard at={11.55} /></Elemen>
        <Elemen name="Panel storyboard 3" x={1550} y={400} lebar={100} tinggi={150}><PanelStoryboard at={11.8} /></Elemen>

        <KarakterVektor name="Perancang" x={1010} y={900} tinggi={600} hadap="kiri" seragam="blazer" rambut="panjang"
          pose={[{at: -1, pose: 'catat'}, {at: 2.4, pose: 'turun'}, {at: 10.9, pose: 'mengetik'}]}
          benda="pena"
          mode={[{at: -1, mode: 'diam'}, {at: 2.4, mode: 'hadap', target: {x: 1490, y: 470}}, {at: 6.5, mode: 'hadap', target: {x: 420, y: 646}}, {at: 10.5, mode: 'hadap', target: {x: 1490, y: 470}}]}
          aksi={[{at: 0.85, aksi: 'mencentang'}, {at: 3.6, aksi: 'mengetikRagu'}, {at: 6.9, aksi: 'menunjukKe', lama: 3.0}, {at: 11.6, aksi: 'mengetik', lama: 3.6}]}
          postur={[{at: 1.7, postur: 'lega'}, {at: 4.5, postur: 'mundur'}, {at: 6.6, postur: 'tegak'}, {at: 11.3, postur: 'condong'}]}
          tatap={[{at: 0.1, x: 580, y: 646}, {at: 2.5, x: 1490, y: 470}, {at: 5.0, x: 420, y: 646}, {at: 10.6, x: 1490, y: 470}]}
          ekspresi={[{at: 0, ekspresi: 'konsentrasiBacaKiri'}, {at: 1.8, ekspresi: 'puas'}, {at: 3.4, ekspresi: 'raguHalus'}, {at: 5.0, ekspresi: 'raguDalam'}, {at: 7.0, ekspresi: 'mulaiPaham'}, {at: 11.4, ekspresi: 'mantap'}]}
          masuk={0} seed="perancang" />
        <TandaEmosi name="Bingung mulai" jenis="?" {...atasKepala(1010, 900, 600, 40)} ukuran={80} masuk={4.7} keluar={6.5} />

        {/* Baris yang sama melebar menjadi bingkai storyboard di monitor */}
        <Jembatan name="Baris menjadi storyboard" masuk={10.0} mulai={10.3} durasi={1.0}
          dari={{x: 190, y: 620, lebar: 420, tinggi: 52}} ke={{x: 1310, y: 360, lebar: 360, tinggi: 220}}
          warna="#FFC900" radiusDari={10} radiusKe={8} lepas={11.2} />

        <Teks name="Label hasil" teks="Satu baris, satu adegan" font={FONT_DISPLAY} rata="center" x={310} y={96} lebar={1300} ukuran={56} tebal={800} warna={C.white} masuk={12.0} animasi="pop" />
      </Klip>
    </Area>
  </Dunia>
);

export const Scene1 = defineScene(0, Content);
