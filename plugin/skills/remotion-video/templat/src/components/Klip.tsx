// Pembungkus durasi timeline Remotion Studio (<Sequence layout="none">) untuk babak dan elemen.
// Membuat batang di timeline bawah Studio hanya muncul selama elemen/babak tampil (bukan 0 sampai akhir video),
// dan elemen yang sudah lewat otomatis dilepas (unmount) agar kanvas & timeline rapi saat diedit.
// Angka `dari` dan `sampai` SELALU dalam detik scene (sama dengan `masuk` dan `keluar`), termasuk saat bersarang!
import React, {createContext, useContext} from 'react';
import {Sequence} from 'remotion';
import {useT} from '../sceneTime';
import {FPS} from '../timing';

const IndukFrameCtx = createContext(0);

export type KlipProps = {
  /** Nama baris di timeline Remotion Studio (mis. "Babak 1: Blueprint Selesai" atau "Ceklis Blueprint"). */
  name: string;
  /** Detik mulai tampil di scene (samakan dengan `masuk` elemen, atau awal babak). */
  dari: number;
  /** Detik mulai keluar di scene (samakan dengan `keluar` elemen, atau akhir babak). Kosong = sampai akhir scene. */
  sampai?: number | null;
  /** Tambahan waktu setelah `sampai` (detik) agar animasi fade-out selesai sebelum unmount. Bawaan 0,5 detik. */
  ekor?: number;
  children: React.ReactNode;
};

export const Klip: React.FC<KlipProps> = ({name, dari, sampai, ekor = 0.5, children}) => {
  const {slot} = useT();
  const indukFrame = useContext(IndukFrameCtx);
  const mulaiAbs = Math.max(indukFrame, slot.lead + Math.round(dari * FPS));
  const akhirAbs =
    sampai != null
      ? Math.min(slot.length, slot.lead + Math.round((sampai + ekor) * FPS))
      : slot.length;
  const durasi = Math.max(1, akhirAbs - mulaiAbs);

  return (
    <Sequence name={name} from={mulaiAbs - indukFrame} durationInFrames={durasi} layout="none">
      <IndukFrameCtx.Provider value={mulaiAbs}>{children}</IndukFrameCtx.Provider>
    </Sequence>
  );
};
