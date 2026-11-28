import manifestRaw from "./manifest.json";
import React from 'react';
import { Composition } from 'remotion';
import timeline from '../timeline.json';
import { MainMovie } from './MainMovie';
export const RemotionRoot: React.FC = () => {
  const fps = timeline.fps || 30;
  return (
    <>
      <Composition id="MainMovie" component={MainMovie} durationInFrames={((manifestRaw as any).total_frames || Math.round((Number(timeline.total_sec) || 60) * fps))} fps={fps} width={1920} height={1080} defaultProps={{ wide: true }} />
      <Composition id="Reel9x16" component={MainMovie} durationInFrames={(() => { const reelCap = (Number(timeline.reel_sec) || 35) * fps; return (manifestRaw as any).total_frames ? Math.min((manifestRaw as any).total_frames, reelCap) : reelCap; })()} fps={fps} width={1080} height={1920} defaultProps={{ wide: false }} />
    </>
  );
};
