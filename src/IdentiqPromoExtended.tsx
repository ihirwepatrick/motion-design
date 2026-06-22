import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import type {IdentiqPromoExtendedProps} from './config/audio';
import {VARIANTS} from './config/audio';
import {EXTENDED_TRANSITION_AFTER, SCENES_EXTENDED, TIMING_EXTENDED, secToFrames} from './config/clips';
import {ExtendedSceneClip} from './components/ExtendedSceneClip';
import {IntroExtended} from './components/IntroExtended';
import {OutroExtended} from './components/OutroExtended';
import {PromoAudio} from './components/PromoAudio';
import {TransitionSlide} from './components/TransitionSlide';

export const IdentiqPromoExtended: React.FC<IdentiqPromoExtendedProps> = (props) => {
  const audioProps = {...VARIANTS.berettaWithVoice, ...props};
  const premount = secToFrames(1, TIMING_EXTENDED.fps);
  const transitionAfter = new Set<number>(EXTENDED_TRANSITION_AFTER);

  const sceneSequences = SCENES_EXTENDED.flatMap((scene, index) => {
    const clip = (
      <Series.Sequence key={`scene-${index}`} durationInFrames={secToFrames(scene.durationSec, TIMING_EXTENDED.fps)} premountFor={premount}>
        <ExtendedSceneClip {...scene} />
      </Series.Sequence>
    );
    if (transitionAfter.has(index)) {
      return [
        clip,
        <Series.Sequence key={`transition-${index}`} durationInFrames={secToFrames(TIMING_EXTENDED.transitionSeconds, TIMING_EXTENDED.fps)}>
          <TransitionSlide />
        </Series.Sequence>,
      ];
    }
    return [clip];
  });

  return (
    <AbsoluteFill>
      <PromoAudio {...audioProps} />
      <Series>
        <Series.Sequence durationInFrames={secToFrames(TIMING_EXTENDED.introSeconds, TIMING_EXTENDED.fps)}>
          <IntroExtended />
        </Series.Sequence>
        {sceneSequences}
        <Series.Sequence durationInFrames={secToFrames(TIMING_EXTENDED.outroSeconds, TIMING_EXTENDED.fps)}>
          <OutroExtended />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};