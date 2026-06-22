export const AUDIO = {
  voiceover: 'audio/audio-man-describing.mp3',
  beretta: 'audio/background-sounds/Beretta (De Los Cerros La Escuela) [EMNlttmUbyI].mp3',
  titanium: 'audio/background-sounds/PLEASE ME X TITANIUM (LOW CORTISOL) [TIKTOK VERSION EXTENDED] [HIaXL8_vHi0].mp3',
  sfxWhoosh: 'audio/transition-whoosh.wav',
  sfxPop: 'audio/transition-pop.wav',
} as const;

export const VOLUMES = {
  bgWithVoiceover: 0.09,
  bgMusicOnly: 0.22,
  voiceover: 1,
  sfx: 0.4,
} as const;

export type IdentiqPromoExtendedProps = {
  bgMusic: string;
  voiceover: string;
  bgMusicVolume: number;
  voiceoverVolume: number;
};

export const VARIANTS = {
  berettaWithVoice: {
    bgMusic: AUDIO.beretta,
    voiceover: AUDIO.voiceover,
    bgMusicVolume: VOLUMES.bgWithVoiceover,
    voiceoverVolume: VOLUMES.voiceover,
  },
  titaniumWithVoice: {
    bgMusic: AUDIO.titanium,
    voiceover: AUDIO.voiceover,
    bgMusicVolume: VOLUMES.bgWithVoiceover,
    voiceoverVolume: VOLUMES.voiceover,
  },
  berettaMusicOnly: {
    bgMusic: AUDIO.beretta,
    voiceover: '',
    bgMusicVolume: VOLUMES.bgMusicOnly,
    voiceoverVolume: 0,
  },
  titaniumMusicOnly: {
    bgMusic: AUDIO.titanium,
    voiceover: '',
    bgMusicVolume: VOLUMES.bgMusicOnly,
    voiceoverVolume: 0,
  },
} as const satisfies Record<string, IdentiqPromoExtendedProps>;