import React from 'react';

/** Teks dengan penanda *istilah asing* dicetak miring (penanda bintang tidak tampil).
 *  Sejak 1.7.1 tulisan `\n` di atribut biasa (teks="BARIS 1\nBARIS 2") juga menjadi baris baru, sama seperti teks={'...\n...'}. */
export const denganMiring = (teks: React.ReactNode): React.ReactNode =>
  typeof teks !== 'string'
    ? teks
    : teks.replace(/\\n/g, '\n').split(/(\*[^*]+\*)/g).map((p, i) =>
    p.startsWith('*') && p.endsWith('*') && p.length > 2 ? (
      <em key={i} style={{fontStyle: 'italic'}}>
        {p.slice(1, -1)}
      </em>
    ) : (
      <React.Fragment key={i}>{p}</React.Fragment>
    ),
  );
