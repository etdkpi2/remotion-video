// Font Gaya Dokumenter Gelap (Mode B & studi kasus serius) — kompatibel penuh dengan templat v2.2.4.
// FONT_SUB (Poppins SemiBold, normal + miring) dipakai subtitle dan TIDAK diganti.
// Hanya 4 font khas DG yang diunduh dari Google; peran font templat lain dipetakan sebagai alias agar 0 error tsc dan unduhan tetap ringan.
import {loadFont as loadMontserrat} from '@remotion/google-fonts/Montserrat';
import {loadFont as loadPoppins} from '@remotion/google-fonts/Poppins';
import {loadFont as loadSpecialElite} from '@remotion/google-fonts/SpecialElite';
import {loadFont as loadPlayfair} from '@remotion/google-fonts/PlayfairDisplay';

export const PAKAI_FONT = {KETIK: true};

const m = loadMontserrat('normal', {weights: ['700', '800', '900'], subsets: ['latin']});
const p = loadPoppins('normal', {weights: ['600'], subsets: ['latin']});
loadPoppins('italic', {weights: ['600'], subsets: ['latin']});
const k = PAKAI_FONT.KETIK ? loadSpecialElite('normal', {weights: ['400'], subsets: ['latin']}) : {fontFamily: 'Special Elite, monospace'};
const s = loadPlayfair('italic', {weights: ['500'], subsets: ['latin']});

export const FONT_JUDUL = m.fontFamily;
export const FONT_SUB = p.fontFamily;
export const FONT_KETIK = k.fontFamily;
export const FONT_SERIF = s.fontFamily;

// Alias peran font templat v2.x agar komponen bawaan & scene tetap kompatibel tanpa mengunduh font tambahan
export const FONT_DISPLAY = m.fontFamily;
export const FONT_POSTER = m.fontFamily;
export const FONT_ISI = p.fontFamily;
export const FONT_MONO = k.fontFamily;
export const FONT_TULISAN = s.fontFamily;
