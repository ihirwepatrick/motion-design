import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../config/clips';
import {fontFamily} from '../fonts';

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 120},
  });

  const logoOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const taglineY = interpolate(frame, [18, 36], [24, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const taglineOpacity = interpolate(frame, [18, 36], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const fadeOut = interpolate(frame, [fps * 2.4, fps * 3], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.background,
        justifyContent: 'center',
        alignItems: 'center',
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 28,
        }}
      >
        <div
          style={{
            transform: `scale(${interpolate(logoScale, [0, 1], [0.85, 1])})`,
            opacity: logoOpacity,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <Img
            src={staticFile('brand/logo-identiq.svg')}
            style={{width: 72, height: 52}}
          />
          <span
            style={{
              fontFamily,
              fontSize: 64,
              fontWeight: 700,
              color: BRAND.foreground,
              letterSpacing: '-0.03em',
            }}
          >
            identiq
          </span>
        </div>
        <p
          style={{
            fontFamily,
            fontSize: 32,
            fontWeight: 500,
            color: BRAND.muted,
            margin: 0,
            transform: `translateY(${taglineY}px)`,
            opacity: taglineOpacity,
          }}
        >
          Generate Everything On-brand
        </p>
      </div>
    </AbsoluteFill>
  );
};
