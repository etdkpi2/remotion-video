import {staticFile} from 'remotion';

// Font lokal (OFL) di public/fonts. Nama keluarga harus sama dengan yang dipakai mesin gambar.
const FONTS: {family: string; file: string; weight?: string; style?: string}[] = [
  {family: 'Poppins', file: 'poppins-latin-600-normal.woff2', weight: '600'},
  {family: 'Poppins', file: 'poppins-latin-600-italic.woff2', weight: '600', style: 'italic'},
  {family: 'Archivo Black', file: 'archivo-black-latin-400-normal.woff2'},
  {family: 'Kalam', file: 'kalam-latin-700-normal.woff2', weight: '700'},
  {family: 'Elite', file: 'special-elite-latin-400-normal.woff2'},
  {family: 'Space Grotesk', file: 'space-grotesk-latin-700-normal.woff2', weight: '700'},
];

let loading: Promise<void> | null = null;
export const loadFonts = (): Promise<void> => {
  if (loading) return loading;
  loading = Promise.all(
    FONTS.map(async (f) => {
      const face = new FontFace(f.family, `url(${staticFile('fonts/' + f.file)})`, {
        weight: f.weight ?? '400',
        style: f.style ?? 'normal',
      });
      await face.load();
      (document.fonts as unknown as {add: (f: FontFace) => void}).add(face);
    }),
  ).then(() => undefined);
  return loading;
};
