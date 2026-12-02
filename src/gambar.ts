// Data gambar pengguna (src/data/gambar.json), diisi oleh scripts/data_gambar.py. File ada di public/gambar/.
import {staticFile} from 'remotion';
import data from './data/gambar.json';

export type Peran = 'karakter' | 'objek' | 'foto';
export type Hadap = 'kiri' | 'kanan' | 'depan';
export type InfoGambar = {
  w: number; // lebar asli (px)
  h: number; // tinggi asli (px)
  peran: Peran;
  transparan: boolean;
  isi: {x: number; y: number; w: number; h: number}; // kotak bagian tidak transparan (px)
  kakiX: number; // titik tengah kaki (px, koordinat gambar asli)
  hadap: Hadap; // arah hadap bawaan gambar
};
export type Titik = {x: number; y: number};

const DATA = data as unknown as Record<string, InfoGambar>;

/** Batas pembesaran: maksimal 1,2 x ukuran asli supaya tidak buram. */
export const MAX_UPSCALE = 1.2;

export const infoGambar = (file: string): InfoGambar => {
  const g = DATA[file];
  if (!g) throw new Error(`Gambar "${file}" tidak ada di src/data/gambar.json. Jalankan scripts/data_gambar.py.`);
  return g;
};

export const srcGambar = (file: string): string => staticFile(`gambar/${file}`);
