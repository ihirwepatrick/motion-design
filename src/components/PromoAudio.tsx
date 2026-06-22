import {Audio, Sequence, staticFile} from 'remotion';
import type {IdentiqPromoExtendedProps} from '../config/audio';
import {AUDIO, VOLUMES} from '../config/audio';
import {getExtendedTransitionFrames} from '../config/clips';

export const PromoAudio: React.FC<IdentiqPromoExtendedProps> = ({
  bgMusic,
  voiceover,
  bgMusicVolume,
  voiceoverVolume,
}) => {
  const transitionFrames = getExtendedTransitionFrames();

  return (
    <>
      <Audio src={staticFile(bgMusic)} volume={bgMusicVolume} loop />
      {voiceover ? (
        <Audio src={staticFile(voiceover)} volume={voiceoverVolume} />
      ) : null}
      {transitionFrames.map((from, i) => (
        <Sequence key={`sfx-${i}`} from={from} durationInFrames={24}>
          <Audio
            src={staticFile(i % 2 === 0 ? AUDIO.sfxWhoosh : AUDIO.sfxPop)}
            volume={VOLUMES.sfx}
          />
        </Sequence>
      ))}
    </>
  );
};