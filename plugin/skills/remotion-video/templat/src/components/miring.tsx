import React from 'react';

/** Teks dengan penanda *istilah asing* dicetak miring (penanda bintang tidak tampil). */
export const denganMiring = (teks: React.ReactNode): React.ReactNode =>
  typeof teks !== 'string'
    ? teks
    : teks.split(/(\*[^*]+\*)/g).map((p, i) =>
    p.startsWith('*') && p.endsWith('*') && p.length > 2 ? (
      <em key={i} style={{fontStyle: 'italic'}}>
        {p.slice(1, -1)}
      </em>
    ) : (
      <React.Fragment key={i}>{p}</React.Fragment>
    ),
  );
