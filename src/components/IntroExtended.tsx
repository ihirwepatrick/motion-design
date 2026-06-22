import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../config/clips';
import {fontFamily} from '../fonts';

export const IntroExtended: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const logoScale = spring({frame, fps, config: {damping: 14, stiffness: 120}});

  return (
    <AbsoluteFill style={{backgroundColor: BRAND.background, justifyContent: 'center', alignItems: 'center', opacity: interpolate(frame, [durationInFrames - 12, durationInFrames], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24}}>
        <div style={{transform: `scale(${interpolate(logoScale, [0, 1], [0.85, 1])})`, opacity: interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'}), display: 'flex', alignItems: 'center', gap: 16}}>
          <Img src={staticFile('brand/logo-identiq.svg')} style={{width: 80, height: 58}} />
          <span style={{fontFamily, fontSize: 72, fontWeight: 700, color: BRAND.foreground, letterSpacing: '-0.03em'}}>identiq</span>
        </div>
        <p style={{fontFamily, fontSize: 34, fontWeight: 500, color: BRAND.muted, margin: 0, opacity: interpolate(frame, [18, 36], [0, 1], {extrapolateRight: 'clamp'}), transform: `translateY(${interpolate(frame, [18, 36], [20, 0], {extrapolateRight: 'clamp'})}px)`}}>Generate Everything On-brand</p>
        <div style={{backgroundColor: BRAND.accent, color: '#fff', fontFamily, fontSize: 18, fontWeight: 600, padding: '10px 24px', borderRadius: 999, opacity: interpolate(frame, [fps * 1.5, fps * 2.2], [0, 1], {extrapolateRight: 'clamp'}), transform: `scale(${interpolate(frame, [fps * 1.5, fps * 2.2], [0.9, 1], {extrapolateRight: 'clamp'})})`}}>Build · Generate · Ship</div>
      </div>
    </AbsoluteFill>
  );
};