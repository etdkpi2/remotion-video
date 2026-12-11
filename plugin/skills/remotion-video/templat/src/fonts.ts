// Koleksi font variatif (Gaya Q & kreatif).
// FONT_SUB (Poppins SemiBold, normal + miring) dipakai subtitle dan TIDAK diganti.
import {loadFont as loadOrbitron} from '@remotion/google-fonts/Orbitron';
import {loadFont as loadSyne} from '@remotion/google-fonts/Syne';
import {loadFont as loadBebasNeue} from '@remotion/google-fonts/BebasNeue';
import {loadFont as loadExo2} from '@remotion/google-fonts/Exo2';
import {loadFont as loadSpaceMono} from '@remotion/google-fonts/SpaceMono';
import {loadFont as loadInstrumentSerif} from '@remotion/google-fonts/InstrumentSerif';
import {loadFont as loadCaveat} from '@remotion/google-fonts/Caveat';
import {loadFont as loadPoppins} from '@remotion/google-fonts/Poppins';

const orbitron = loadOrbitron('normal', {weights: ['700', '800', '900'], subsets: ['latin']});
const syne = loadSyne('normal', {weights: ['700', '800'], subsets: ['latin']});
const bebas = loadBebasNeue('normal', {weights: ['400'], subsets: ['latin']});
const exo2 = loadExo2('normal', {weights: ['600', '700'], subsets: ['latin']});
const mono = loadSpaceMono('normal', {weights: ['700'], subsets: ['latin']});
const serif = loadInstrumentSerif('italic', {weights: ['400'], subsets: ['latin']});
const caveat = loadCaveat('normal', {weights: ['700'], subsets: ['latin']});
const poppins = loadPoppins('normal', {weights: ['600'], subsets: ['latin']});
loadPoppins('italic', {weights: ['600'], subsets: ['latin']});

/** Judul utama tegas & futuristik. */
export const FONT_JUDUL = orbitron.fontFamily;
/** Judul display artistik & ekspresif. */
export const FONT_DISPLAY = syne.fontFamily;
/** Judul poster tinggi & padat. */
export const FONT_POSTER = bebas.fontFamily;
/** Teks isi modern & mudah dibaca. */
export const FONT_ISI = exo2.fontFamily;
/** Label teknis, kode misi, & HUD. */
export const FONT_MONO = mono.fontFamily;
/** Aksen editorial klasik miring. */
export const FONT_SERIF = serif.fontFamily;
/** Aksen tulisan tangan / catatan kreatif. */
export const FONT_TULISAN = caveat.fontFamily;
/** Subtitle wajib (jangan diganti). */
export const FONT_SUB = poppins.fontFamily;
