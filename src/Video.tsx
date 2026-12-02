import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {renderFrame, setup} from './engine/film';
import {loadFonts} from './fonts';
import subs from './engine/subs.json';

// Seluruh gambar (ilustrasi, logo, subtitle) digambar oleh mesin canvas di src/engine/film.js.
// Audio: VO + efek suara yang sudah dicampur dan dinormalisasi ke -16 LUFS.
export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [handle] = useState(() => delayRender('Memuat font, logo, dan tekstur'));

  useEffect(() => {
    loadFonts()
      .then(() => setup(staticFile('logo_223.png'), subs as [number, number, string][]))
      .then(() => setReady(true))
      .catch((e) => {
        console.error(e);
        continueRender(handle);
      });
  }, [handle]);

  useLayoutEffect(() => {
    if (!ready || !ref.current) return;
    const ctx = ref.current.getContext('2d');
    if (ctx) renderFrame(ctx, frame / fps);
  }, [frame, fps, ready]);

  useEffect(() => {
    if (ready) continueRender(handle);
  }, [ready, handle]);

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <canvas ref={ref} width={1920} height={1080} style={{width: '100%', height: '100%'}} />
      <Audio src={staticFile('audio_final.m4a')} />
    </AbsoluteFill>
  );
};
