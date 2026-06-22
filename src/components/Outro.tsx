import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../config/clips';
import {fontFamily} from '../fonts';

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: {damping: 16, stiffness: 100},
  });

  const pulse = interpolate(
    frame % (fps * 1.2),
    [0, fps * 0.6, fps * 1.2],
    [1, 1.04, 1],
    {extrapolateRight: 'clamp'},
  );

  const ctaOpacity = interpolate(frame, [fps * 0.4, fps * 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.background,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
          transform: `scale(${interpolate(enter, [0, 1], [0.9, 1])})`,
          opacity: interpolate(enter, [0, 1], [0, 1]),
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <Img
            src={staticFile('brand/logo-identiq.svg')}
            style={{width: 56, height: 40}}
          />
          <span
            style={{
              fontFamily,
              fontSize: 52,
              fontWeight: 700,
              color: BRAND.foreground,
              letterSpacing: '-0.03em',
            }}
          >
            identiq
          </span>
        </div>
        <div
          style={{
            backgroundColor: BRAND.accent,
            color: '#ffffff',
            fontFamily,
            fontSize: 28,
            fontWeight: 600,
            padding: '14px 36px',
            borderRadius: 999,
            transform: `scale(${pulse})`,
            opacity: ctaOpacity,
          }}
        >
          tryidentiq.com
        </div>
        <p
          style={{
            fontFamily,
            fontSize: 20,
            color: BRAND.muted,
            margin: 0,
            opacity: ctaOpacity,
          }}
        >
          Your AI brand system
        </p>
      </div>
    </AbsoluteFill>
  );
};
