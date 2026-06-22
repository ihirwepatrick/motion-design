import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../config/clips';
import {fontFamily} from '../fonts';

type Props = { step: string; title: string; subtitle: string };

export const InfoCard: React.FC<Props> = ({step, title, subtitle}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 18, stiffness: 140}});
  const exit = interpolate(frame, [durationInFrames - fps * 0.6, durationInFrames - 4], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'flex-start', padding: 48, pointerEvents: 'none'}}>
      <div style={{
        maxWidth: 520, backgroundColor: BRAND.surface, border: `1px solid ${BRAND.border}`, borderRadius: 16,
        padding: '18px 22px', boxShadow: '0 12px 40px rgba(17, 24, 39, 0.1)',
        opacity: interpolate(enter, [0, 1], [0, 1]) * exit,
        transform: `translateY(${interpolate(enter, [0, 1], [20, 0])}px) scale(${interpolate(enter, [0, 1], [0.96, 1])})`,
      }}>
        <div style={{display: 'inline-flex', backgroundColor: BRAND.accent, color: '#fff', fontFamily, fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', borderRadius: 999, padding: '4px 10px', marginBottom: 10}}>STEP {step}</div>
        <div style={{fontFamily, fontSize: 26, fontWeight: 700, color: BRAND.foreground, lineHeight: 1.2, marginBottom: 8, opacity: interpolate(frame, [4, 14], [0, 1], {extrapolateRight: 'clamp'})}}>{title}</div>
        <div style={{fontFamily, fontSize: 16, color: BRAND.muted, lineHeight: 1.45, opacity: interpolate(frame, [10, 22], [0, 1], {extrapolateRight: 'clamp'}), transform: `translateY(${interpolate(frame, [10, 22], [12, 0], {extrapolateRight: 'clamp'})}px)`}}>{subtitle}</div>
      </div>
    </AbsoluteFill>
  );
};