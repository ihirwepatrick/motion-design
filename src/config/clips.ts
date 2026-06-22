export const BRAND = {
  accent: '#f86e29',
  background: '#f7f7f8',
  surface: '#ffffff',
  foreground: '#111827',
  muted: '#6b7280',
  border: '#e5e7eb',
} as const;

export const TIMING = {
  fps: 30,
  totalSeconds: 30,
  introSeconds: 3,
  transitionSeconds: 1,
  outroSeconds: 3,
} as const;

export const SOURCE_FPS = 60;

export const VIDEOS = {
  demo: 'cursorful-video-1781892710518.mp4',
  onboarding: 'cursorful-video-1781895792577.mp4',
} as const;

export type SceneConfig = {
  src: string;
  trimBeforeSec: number;
  durationSec: number;
  featureLabel: string;
};

// Story arc derived from frame analysis of both Cursorful recordings:
// onboard brand -> define kit -> generate -> remix templates -> show results
export const SCENES: SceneConfig[] = [
  {
    src: VIDEOS.onboarding,
    trimBeforeSec: 0,
    durationSec: 3,
    featureLabel: 'Your AI brand system',
  },
  {
    src: VIDEOS.onboarding,
    trimBeforeSec: 10,
    durationSec: 4,
    featureLabel: 'Create a brand from your website',
  },
  {
    src: VIDEOS.demo,
    trimBeforeSec: 5,
    durationSec: 3,
    featureLabel: 'Colors, fonts & tone — unified',
  },
  {
    src: VIDEOS.demo,
    trimBeforeSec: 10,
    durationSec: 4,
    featureLabel: 'Generate with platform presets',
  },
  {
    src: VIDEOS.onboarding,
    trimBeforeSec: 90,
    durationSec: 4,
    featureLabel: 'Remix premium campaigns',
  },
  {
    src: VIDEOS.onboarding,
    trimBeforeSec: 110,
    durationSec: 5,
    featureLabel: 'Production-ready in one click',
  },
];

export const secToFrames = (seconds: number, fps = TIMING.fps) =>
  Math.round(seconds * fps);

export const sourceSecToFrames = (seconds: number) =>
  Math.round(seconds * SOURCE_FPS);

export const getTotalSceneSeconds = () =>
  SCENES.reduce((sum, scene) => sum + scene.durationSec, 0);