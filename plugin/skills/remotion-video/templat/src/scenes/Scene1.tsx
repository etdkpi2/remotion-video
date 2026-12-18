// CONTOH pola 1-scene utuh v2.2.3. Ganti seluruh isi file ini dengan visual gaya yang dipilih.
// Aturan wajib: 1 scene utuh, 3 zona ketat (Judul y 70-210, Panggung y 230-860, Subtitle y >= 900),
// kotak di zona judul tidak melewati x 1580 (zona logo x > 1580, y < 165): mis. x 340 + lebar 1240,
// jeda keluar->masuk >= 0,5 detik agar nol bertumpuk, poin singkat 2-5 kata, dan bungkus tiap babak/elemen
// dengan <Klip name="..." dari={...} sampai={...}> agar timeline bawah Remotion Studio rapi berdurasi.
import React from 'react';
import {Elemen} from '../components/Elemen';
import {Babak} from '../components/Babak';
import {rencanakan} from '../components/pilihan';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C, FONT_DISPLAY, FONT_ISI} from '../theme';
import {Klip} from '../components/Klip';
import {TeksturLatar} from '../components/TeksturLatar';
import {TeksGrafis} from '../components/TeksGrafis';
import {Teks} from '../components/Teks';
import {KotakSejajar} from '../components/KotakSejajar';

const efek = rencanakan('contoh-01',['grafis']);
const Content: React.FC = () => (
  <AbsoluteFill style={{background: `linear-gradient(160deg, ${C.bg}, ${C.bg2})`}}>
    <Elemen name="Tekstur awal" x={0} y={0} lebar={1920} tinggi={1080}>
      <TeksturLatar jenis="grid" warna={C.white} opasitas={0.07} ukuran={56} />
    </Elemen>

    {/* Babak 1 (0,0 - 6,4 dtk) — otomatis hilang dari timeline setelah detik 6,9 */}
    <Klip name="Babak 1: Fokus Satu Pesan" dari={0} sampai={6.4}>
      <TeksGrafis
        name="Judul Babak 1"
        teks="FOKUS SATU PESAN"
        subteks="Tanpa Bertumpuk"
        gaya="bayangan3d"
        font={FONT_DISPLAY}
        rata="center"
        x={340}
        y={96}
        lebar={1240}
        ukuran={74}
        warna={C.white}
        warnaAksen={C.yellow}
        masuk={0.1}
        keluar={6.4}
      />
      <Klip name="Poin Babak 1" dari={0.5} sampai={6.4}>
        <Teks
          name="Poin Babak 1"
          teks="Poin singkat 2-5 kata per elemen"
          font={FONT_ISI}
          rata="center"
          x={260}
          y={460}
          lebar={1400}
          ukuran={44}
          tebal={700}
          latar={C.accent}
          masuk={0.5}
          keluar={6.4}
          animasi="pop"
        />
      </Klip>
    </Klip>

    <Babak name="Transisi langkah" mulai={6.45} otomatis={efek[0]} durasi={0.55}>
      <Elemen name="Latar langkah" x={0} y={0} lebar={1920} tinggi={1080}>
        <AbsoluteFill style={{background:C.bg2}}>
          <TeksturLatar jenis="halftone" warna={C.white} opasitas={0.05} ukuran={48} />
        </AbsoluteFill>
      </Elemen>
    </Babak>
    {/* Babak 2 (7,0 - akhir, jeda bersih 0,6 dtk setelah Babak 1) */}
    <Klip name="Babak 2: Tiga Langkah Inti" dari={7.0}>
      <Teks
        name="Judul Babak 2"
        teks="TIGA LANGKAH INTI"
        font={FONT_DISPLAY}
        rata="center"
        x={340}
        y={110}
        lebar={1240}
        ukuran={64}
        tebal={800}
        garisBawah={C.yellow}
        masuk={7.0}
        animasi="pop"
      />
      <Klip name="Kartu Tiga Langkah" dari={7.3}>
        <KotakSejajar
          name="Kartu Tiga Langkah"
          susunan="baris"
          x={210}
          y={380}
          lebar={460}
          tinggiKotak={180}
          jarak={60}
          ukuran={36}
          latar={C.cream}
          warnaTeks={C.ink}
          font={FONT_ISI}
          masuk={7.3}
          butir={[
            {teks: '1. Rancang Fokus', sub: 'Satu tujuan jelas', at: 7.3},
            {teks: '2. Susun Rapi', sub: 'Tiga zona aman', at: 8.2},
            {teks: '3. Cek Frame', sub: 'Nol tumpang tindih', at: 9.1},
          ]}
        />
      </Klip>
    </Klip>
  </AbsoluteFill>
);

export const Scene1 = defineScene(0, Content);
