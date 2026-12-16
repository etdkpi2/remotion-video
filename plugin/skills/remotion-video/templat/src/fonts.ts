// Sistem 8 peran font standar v2.2.1.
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
/**
 * Font opsional (sejak 2.2.1). Setiap font yang dimuat diunduh dari Google saat Studio dan render dibuka.
 * Ubah menjadi false untuk font yang TIDAK dipakai gaya terpilih: Studio lebih cepat dan render tidak gagal
 * karena satu font tidak terunduh. Font yang false tetap bisa dipanggil, tetapi tampil dengan font cadangan
 * sistem; `scripts/cek_semua.py` menandai FONT_* yang dipakai di scene padahal false.
 * FONT_JUDUL, FONT_SERIF, dan FONT_SUB selalu dimuat karena dipakai bawaan komponen (Teks, TeksGrafis, subtitle).
 */
export const PAKAI_FONT = {DISPLAY: true, POSTER: true, ISI: true, MONO: true, TULISAN: true};

const syne = PAKAI_FONT.DISPLAY ? loadSyne('normal', {weights: ['700', '800'], subsets: ['latin']}) : {fontFamily: 'Syne, sans-serif'};
const bebas = PAKAI_FONT.POSTER ? loadBebasNeue('normal', {weights: ['400'], subsets: ['latin']}) : {fontFamily: 'Bebas Neue, sans-serif'};
const exo2 = PAKAI_FONT.ISI ? loadExo2('normal', {weights: ['600', '700'], subsets: ['latin']}) : {fontFamily: 'Exo 2, sans-serif'};
const mono = PAKAI_FONT.MONO ? loadSpaceMono('normal', {weights: ['700'], subsets: ['latin']}) : {fontFamily: 'Space Mono, monospace'};
const serif = loadInstrumentSerif('italic', {weights: ['400'], subsets: ['latin']});
const caveat = PAKAI_FONT.TULISAN ? loadCaveat('normal', {weights: ['700'], subsets: ['latin']}) : {fontFamily: 'Caveat, cursive'};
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
