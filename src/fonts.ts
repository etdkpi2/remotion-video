// Font dimuat dari Google Fonts lewat paket @remotion/google-fonts.
// FONT_SUB (Poppins SemiBold, normal + miring) dipakai subtitle dan TIDAK diganti.
// Gaya Kertas Potong Berlapis: Fredoka (judul) dan Nunito (isi).
import {loadFont as loadFredoka} from '@remotion/google-fonts/Fredoka';
import {loadFont as loadNunito} from '@remotion/google-fonts/Nunito';
import {loadFont as loadPoppins} from '@remotion/google-fonts/Poppins';

const fr = loadFredoka('normal', {weights: ['600', '700'], subsets: ['latin']});
const nu = loadNunito('normal', {weights: ['700', '800'], subsets: ['latin']});
loadNunito('italic', {weights: ['700'], subsets: ['latin']});
const p = loadPoppins('normal', {weights: ['600'], subsets: ['latin']});
loadPoppins('italic', {weights: ['600'], subsets: ['latin']});

export const FONT_JUDUL = fr.fontFamily;
export const FONT_ISI = nu.fontFamily;
export const FONT_SUB = p.fontFamily;
