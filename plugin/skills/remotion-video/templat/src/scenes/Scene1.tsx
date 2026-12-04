// CONTOH pola scene. Ganti seluruh isi file scene dengan visual gaya yang dipilih.
// Aturan: semua teks di layar lewat <Teks>, setiap elemen terpisah dan diberi `name` yang jelas
// supaya bisa dipilih, digeser, dan diedit sendiri di Remotion Studio.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {defineScene} from '../sceneTime';
import {C} from '../theme';
import {Teks} from '../components/Teks';

const Content: React.FC = () => (
  <AbsoluteFill style={{background: `linear-gradient(${C.bg}, ${C.bg2})`}}>
    <Teks name="Judul scene 1" teks="CONTOH SCENE 1" x={160} y={380} lebar={1400} ukuran={96} tebal={900} latar={C.accent} putar={-3} masuk={0.1} animasi="pop" />
    <Teks name="Subjudul scene 1" teks="Teks ini bisa diedit di Studio" x={170} y={600} lebar={1400} ukuran={44} tebal={700} masuk={0.6} />
  </AbsoluteFill>
);

export const Scene1 = defineScene(0, Content);
