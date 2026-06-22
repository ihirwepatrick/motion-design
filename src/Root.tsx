import {Composition} from 'remotion';
import {IdentiqPromo} from './IdentiqPromo';
import {secToFrames, TIMING} from './config/clips';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="IdentiqPromo"
        component={IdentiqPromo}
        durationInFrames={secToFrames(TIMING.totalSeconds)}
        fps={TIMING.fps}
        width={1920}
        height={1080}
      />
    </>
  );
};
