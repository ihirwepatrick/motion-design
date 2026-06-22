import {Composition} from 'remotion';
import {IdentiqPromo} from './IdentiqPromo';
import {IdentiqPromoExtended} from './IdentiqPromoExtended';
import {VARIANTS} from './config/audio';
import {TIMING, TIMING_EXTENDED, secToFrames} from './config/clips';

const extendedDuration = secToFrames(TIMING_EXTENDED.totalSeconds, TIMING_EXTENDED.fps);
const extendedFps = TIMING_EXTENDED.fps;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="IdentiqPromo" component={IdentiqPromo} durationInFrames={secToFrames(TIMING.totalSeconds)} fps={TIMING.fps} width={1920} height={1080} />
      <Composition id="IdentiqPromo-Beretta-VO" component={IdentiqPromoExtended} durationInFrames={extendedDuration} fps={extendedFps} width={1920} height={1080} defaultProps={VARIANTS.berettaWithVoice} />
      <Composition id="IdentiqPromo-Titanium-VO" component={IdentiqPromoExtended} durationInFrames={extendedDuration} fps={extendedFps} width={1920} height={1080} defaultProps={VARIANTS.titaniumWithVoice} />
      <Composition id="IdentiqPromo-Beretta-Music" component={IdentiqPromoExtended} durationInFrames={extendedDuration} fps={extendedFps} width={1920} height={1080} defaultProps={VARIANTS.berettaMusicOnly} />
      <Composition id="IdentiqPromo-Titanium-Music" component={IdentiqPromoExtended} durationInFrames={extendedDuration} fps={extendedFps} width={1920} height={1080} defaultProps={VARIANTS.titaniumMusicOnly} />
    </>
  );
};