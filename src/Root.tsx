import React from 'react';
import {Composition} from 'remotion';
import {Video} from './Video';
import {DURATION} from './engine/film';

export const FPS = 60;

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Main"
    component={Video}
    durationInFrames={Math.ceil(DURATION * FPS)}
    fps={FPS}
    width={1920}
    height={1080}
  />
);
