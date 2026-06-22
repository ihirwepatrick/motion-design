import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../config/clips';

export const TransitionSlide: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const progress = interpolate(frame, [0, fps], [0, 1], {extrapolateRight: 'clamp'});
  const wipeX = interpolate(progress, [0, 1], [-width * 1.2, width * 1.2]);
  const flash = interpolate(frame, [fps * 0.35, fps * 0.5, fps * 0.65], [0, 0.35, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: BRAND.background}}>
      <AbsoluteFill style={{backgroundColor: `rgba(255,255,255,${flash})`}} />
      <div style={{position: 'absolute', top: 0, left: wipeX, width: width * 0.45, height, background: `linear-gradient(90deg, transparent, ${BRAND.accent}, #ffffff, ${BRAND.accent}, transparent)`, opacity: 0.85}} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: interpolate(frame, [fps * 0.4, fps * 0.7], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        <span style={{fontSize: 14, fontWeight: 700, letterSpacing: '0.2em', color: BRAND.accent, textTransform: 'uppercase'}}>Generate Everything On-brand</span>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};