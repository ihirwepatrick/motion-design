import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../config/clips';
import {fontFamily} from '../fonts';

const BULLETS = ['Build your brand system', 'Generate on-brand assets', 'Ship production-ready creatives'];

export const OutroExtended: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 16, stiffness: 100}});
  const pulse = interpolate(frame % (fps * 1.2), [0, fps * 0.6, fps * 1.2], [1, 1.04, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: BRAND.background, justifyContent: 'center', alignItems: 'center'}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, transform: `scale(${interpolate(enter, [0, 1], [0.9, 1])})`, opacity: interpolate(enter, [0, 1], [0, 1])}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <Img src={staticFile('brand/logo-identiq.svg')} style={{width: 56, height: 40}} />
          <span style={{fontFamily, fontSize: 52, fontWeight: 700, color: BRAND.foreground}}>identiq</span>
        </div>
        <div style={{display: 'flex', gap: 12}}>
          {BULLETS.map((b, i) => (
            <span key={b} style={{fontFamily, fontSize: 14, fontWeight: 500, color: BRAND.foreground, backgroundColor: BRAND.surface, border: `1px solid ${BRAND.border}`, borderRadius: 999, padding: '8px 14px', opacity: interpolate(frame, [fps * 0.3 + i * 6, fps * 0.5 + i * 6], [0, 1], {extrapolateRight: 'clamp'})}}>{b}</span>
          ))}
        </div>
        <div style={{backgroundColor: BRAND.accent, color: '#fff', fontFamily, fontSize: 28, fontWeight: 600, padding: '14px 36px', borderRadius: 999, transform: `scale(${pulse})`, opacity: interpolate(frame, [fps * 0.5, fps * 1], [0, 1], {extrapolateRight: 'clamp'})}}>tryidentiq.com</div>
      </div>
    </AbsoluteFill>
  );
};