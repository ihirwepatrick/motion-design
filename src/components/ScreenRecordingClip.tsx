import {
  AbsoluteFill,
  interpolate,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import type {ClipConfig} from '../config/clips';
import {BRAND, sourceSecToFrames} from '../config/clips';
import {FeatureLabel} from './FeatureLabel';

type Props = ClipConfig;

export const ScreenRecordingClip: React.FC<Props> = ({
  src,
  trimBeforeSec,
  durationSec,
  featureLabel,
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames, width, height} = useVideoConfig();

  const trimBefore = sourceSecToFrames(trimBeforeSec);
  const trimAfter = sourceSecToFrames(trimBeforeSec + durationSec);

  const scale = interpolate(frame, [0, durationInFrames], [1, 1.05], {
    extrapolateRight: 'clamp',
  });

  const fadeIn = interpolate(frame, [0, 8], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames],
    [1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  const padding = 56;
  const videoWidth = width - padding * 2;
  const videoHeight = height - padding * 2 - 40;

  return (
    <AbsoluteFill style={{backgroundColor: BRAND.background}}>
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding,
          opacity: fadeIn * fadeOut,
        }}
      >
        <div
          style={{
            width: videoWidth,
            height: videoHeight,
            borderRadius: 16,
            overflow: 'hidden',
            boxShadow: '0 24px 80px rgba(17, 24, 39, 0.14)',
            border: `1px solid ${BRAND.border}`,
            backgroundColor: BRAND.surface,
            transform: `scale(${scale})`,
          }}
        >
          <OffthreadVideo
            src={staticFile(src)}
            trimBefore={trimBefore}
            trimAfter={trimAfter}
            acceptableTimeShiftInSeconds={2}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
            }}
            pauseWhenBuffering
          />
        </div>
      </AbsoluteFill>
      <FeatureLabel label={featureLabel} />
    </AbsoluteFill>
  );
};