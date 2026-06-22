import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {SCENES, TIMING, secToFrames} from './config/clips';
import {Intro} from './components/Intro';
import {Outro} from './components/Outro';
import {ScreenRecordingClip} from './components/ScreenRecordingClip';
import {TransitionWipe} from './components/TransitionWipe';

export const IdentiqPromo: React.FC = () => {
  const premount = secToFrames(1);

  const sceneSequences = SCENES.flatMap((scene, index) => {
    const clip = (
      <Series.Sequence
        key={`scene-${index}`}
        durationInFrames={secToFrames(scene.durationSec)}
        premountFor={premount}
      >
        <ScreenRecordingClip {...scene} />
      </Series.Sequence>
    );

    if (index === 3) {
      return [
        <Series.Sequence
          key="transition"
          durationInFrames={secToFrames(TIMING.transitionSeconds)}
        >
          <TransitionWipe />
        </Series.Sequence>,
        clip,
      ];
    }

    return [clip];
  });

  return (
    <AbsoluteFill>
      <Series>
        <Series.Sequence durationInFrames={secToFrames(TIMING.introSeconds)}>
          <Intro />
        </Series.Sequence>
        {sceneSequences}
        <Series.Sequence durationInFrames={secToFrames(TIMING.outroSeconds)}>
          <Outro />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};