// Font dimuat dari Google Fonts lewat paket @remotion/google-fonts.
// FONT_SUB (Poppins SemiBold, normal + miring) dipakai subtitle dan TIDAK diganti.
// Gaya Dokumenter Gelap: Montserrat (judul tebal), Special Elite (mesin ketik), Playfair Display miring (pengantar).
import {loadFont as loadMontserrat} from '@remotion/google-fonts/Montserrat';
import {loadFont as loadPoppins} from '@remotion/google-fonts/Poppins';
import {loadFont as loadSpecialElite} from '@remotion/google-fonts/SpecialElite';
import {loadFont as loadPlayfair} from '@remotion/google-fonts/PlayfairDisplay';

const m = loadMontserrat('normal', {weights: ['700', '800', '900'], subsets: ['latin']});
const p = loadPoppins('normal', {weights: ['600'], subsets: ['latin']});
loadPoppins('italic', {weights: ['600'], subsets: ['latin']});
const k = loadSpecialElite('normal', {weights: ['400'], subsets: ['latin']});
const s = loadPlayfair('italic', {weights: ['500'], subsets: ['latin']});

export const FONT_JUDUL = m.fontFamily;
export const FONT_SUB = p.fontFamily;
export const FONT_KETIK = k.fontFamily;
export const FONT_SERIF = s.fontFamily;
