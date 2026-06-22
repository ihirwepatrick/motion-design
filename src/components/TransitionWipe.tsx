import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../config/clips';

export const TransitionWipe: React.FC = () => {
  const frame = useCurrentFrame();
  const {width} = useVideoConfig();

  const progress = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const wipeX = interpolate(progress, [0, 1], [-width, width]);

  return (
    <AbsoluteFill style={{backgroundColor: BRAND.background}}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: wipeX,
          width: width * 0.35,
          height: '100%',
          background: `linear-gradient(90deg, transparent, ${BRAND.accent}, transparent)`,
          opacity: 0.9,
        }}
      />
    </AbsoluteFill>
  );
};
