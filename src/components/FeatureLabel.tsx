import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND} from '../config/clips';
import {fontFamily} from '../fonts';

type Props = {
  label: string;
};

export const FeatureLabel: React.FC<Props> = ({label}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = interpolate(frame, [0, fps * 0.5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const y = interpolate(frame, [0, fps * 0.5], [16, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const exit = interpolate(frame, [fps * 9.5, fps * 11], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-end',
        alignItems: 'flex-start',
        padding: 48,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          backgroundColor: BRAND.surface,
          border: `1px solid ${BRAND.border}`,
          borderLeft: `4px solid ${BRAND.accent}`,
          borderRadius: 12,
          padding: '14px 22px',
          opacity: enter * exit,
          transform: `translateY(${y}px)`,
          boxShadow: '0 8px 32px rgba(17, 24, 39, 0.08)',
        }}
      >
        <span
          style={{
            fontFamily,
            fontSize: 22,
            fontWeight: 600,
            color: BRAND.foreground,
          }}
        >
          {label}
        </span>
      </div>
    </AbsoluteFill>
  );
};
