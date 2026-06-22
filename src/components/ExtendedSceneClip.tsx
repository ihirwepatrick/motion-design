import {AbsoluteFill, interpolate, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {ExtendedSceneConfig} from '../config/clips';
import {BRAND, sourceSecToFrames} from '../config/clips';
import {InfoCard} from './InfoCard';

type Props = ExtendedSceneConfig;

export const ExtendedSceneClip: React.FC<Props> = ({src, trimBeforeSec, durationSec, step, title, subtitle, featureLabel}) => {
  const frame = useCurrentFrame();
  const {durationInFrames, width, height} = useVideoConfig();
  const trimBefore = sourceSecToFrames(trimBeforeSec);
  const trimAfter = sourceSecToFrames(trimBeforeSec + durationSec);
  const scale = interpolate(frame, [0, durationInFrames], [1, 1.06], {extrapolateRight: 'clamp'});
  const fadeIn = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  const fadeOut = interpolate(frame, [durationInFrames - 12, durationInFrames], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const padding = 56;
  const videoWidth = width - padding * 2;
  const videoHeight = height - padding * 2 - 40;

  return (
    <AbsoluteFill style={{backgroundColor: BRAND.background}}>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding, opacity: fadeIn * fadeOut, transform: `translateY(${interpolate(frame, [0, 12], [8, 0], {extrapolateRight: 'clamp'})}px)`}}>
        <div style={{width: videoWidth, height: videoHeight, borderRadius: 16, overflow: 'hidden', boxShadow: '0 24px 80px rgba(17, 24, 39, 0.14)', border: `1px solid ${BRAND.border}`, backgroundColor: BRAND.surface, transform: `scale(${scale})`}}>
          <OffthreadVideo src={staticFile(src)} trimBefore={trimBefore} trimAfter={trimAfter} acceptableTimeShiftInSeconds={3} style={{width: '100%', height: '100%', objectFit: 'contain'}} pauseWhenBuffering />
        </div>
      </AbsoluteFill>
      <InfoCard step={step} title={title} subtitle={subtitle} />
      <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'flex-end', padding: 48, pointerEvents: 'none'}}>
        <span style={{fontFamily: 'Geist, sans-serif', fontSize: 14, fontWeight: 600, color: BRAND.muted, backgroundColor: BRAND.surface, border: `1px solid ${BRAND.border}`, borderRadius: 999, padding: '8px 14px'}}>{featureLabel}</span>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};