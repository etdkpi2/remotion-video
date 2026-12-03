// Font dimuat dari Google Fonts lewat paket @remotion/google-fonts.
// FONT_SUB (Poppins SemiBold, normal + miring) dipakai subtitle dan TIDAK diganti.
// Gaya Dunia Pixel Art: Rubik (judul dan isi, bawaan komponen Teks) + Press Start 2P (judul pendek piksel, maks 4 kata).
import {loadFont as loadRubik} from '@remotion/google-fonts/Rubik';
import {loadFont as loadPixel} from '@remotion/google-fonts/PressStart2P';
import {loadFont as loadPoppins} from '@remotion/google-fonts/Poppins';

const r = loadRubik('normal', {weights: ['500', '700', '800'], subsets: ['latin']});
loadRubik('italic', {weights: ['700', '800'], subsets: ['latin']});
const px = loadPixel('normal', {weights: ['400'], subsets: ['latin']});
const p = loadPoppins('normal', {weights: ['600'], subsets: ['latin']});
loadPoppins('italic', {weights: ['600'], subsets: ['latin']});

export const FONT_JUDUL = r.fontFamily;
export const FONT_PIKSEL = px.fontFamily;
export const FONT_SUB = p.fontFamily;
