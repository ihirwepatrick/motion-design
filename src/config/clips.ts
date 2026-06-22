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

export const TIMING_EXTENDED = {
  fps: 30,
  totalSeconds: 45,
  introSeconds: 4,
  transitionSeconds: 1,
  outroSeconds: 4,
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

export type ExtendedSceneConfig = SceneConfig & {
  step: string;
  title: string;
  subtitle: string;
};

export const SCENES: SceneConfig[] = [
  { src: VIDEOS.onboarding, trimBeforeSec: 0, durationSec: 3, featureLabel: 'Your AI brand system' },
  { src: VIDEOS.onboarding, trimBeforeSec: 10, durationSec: 4, featureLabel: 'Create a brand from your website' },
  { src: VIDEOS.demo, trimBeforeSec: 5, durationSec: 3, featureLabel: 'Colors, fonts & tone â€” unified' },
  { src: VIDEOS.demo, trimBeforeSec: 10, durationSec: 4, featureLabel: 'Generate with platform presets' },
  { src: VIDEOS.onboarding, trimBeforeSec: 90, durationSec: 4, featureLabel: 'Remix premium campaigns' },
  { src: VIDEOS.onboarding, trimBeforeSec: 110, durationSec: 5, featureLabel: 'Production-ready in one click' },
];

export const SCENES_EXTENDED: ExtendedSceneConfig[] = [
  { src: VIDEOS.onboarding, trimBeforeSec: 1, durationSec: 3, step: '01', title: 'Your AI brand system', subtitle: 'Remix templates, generate assets, manage your library', featureLabel: 'Home' },
  { src: VIDEOS.onboarding, trimBeforeSec: 11, durationSec: 4, step: '02', title: 'Build your brand', subtitle: 'Enter name + website â€” AI pulls your content automatically', featureLabel: 'Brand Wizard' },
  { src: VIDEOS.demo, trimBeforeSec: 5, durationSec: 4, step: '03', title: 'Unified brand kit', subtitle: 'Colors, fonts, and tone â€” all defined in one place', featureLabel: 'Brand Details' },
  { src: VIDEOS.demo, trimBeforeSec: 10, durationSec: 5, step: '04', title: 'Studio', subtitle: 'Pick a platform preset and describe what to create', featureLabel: 'Generate' },
  { src: VIDEOS.demo, trimBeforeSec: 43, durationSec: 6, step: '05', title: 'Browse the Library', subtitle: 'Remix premium campaigns for your brand in one click', featureLabel: 'Library' },
  { src: VIDEOS.demo, trimBeforeSec: 33, durationSec: 7, step: '06', title: 'On-brand, instantly', subtitle: 'Production-ready LinkedIn Post â€” Organic Modern Luxury', featureLabel: 'Generated' },
  { src: VIDEOS.demo, trimBeforeSec: 28, durationSec: 4, step: '07', title: 'Your asset library', subtitle: 'Download, reuse, and generate more on-brand visuals', featureLabel: 'Brand Assets' },
];

export const EXTENDED_TRANSITION_AFTER = [2, 4, 6] as const;

export const secToFrames = (seconds: number, fps = TIMING.fps) => Math.round(seconds * fps);
export const sourceSecToFrames = (seconds: number) => Math.round(seconds * SOURCE_FPS);

export const getExtendedTransitionFrames = () => {
  const fps = TIMING_EXTENDED.fps;
  let elapsed = TIMING_EXTENDED.introSeconds;
  const frames: number[] = [];
  for (let i = 0; i < SCENES_EXTENDED.length; i++) {
    elapsed += SCENES_EXTENDED[i].durationSec;
    if ((EXTENDED_TRANSITION_AFTER as readonly number[]).includes(i)) {
      frames.push(secToFrames(elapsed, fps));
      elapsed += TIMING_EXTENDED.transitionSeconds;
    }
  }
  return frames;
};