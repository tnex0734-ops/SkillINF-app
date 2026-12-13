import type { InfiPose } from '@/types/skillinf';

export const BRAND_ASSETS = {
  logoWebp: '/assets/brand/skillinf-original-logo.webp',
  logoPng: '/assets/brand/skillinf-original-logo.png',
} as const;

export const INFI_POSE_ASSETS: Record<InfiPose, string> = {
  idle: '/assets/mascot/poses/infi-idle.png',
  wave: '/assets/mascot/poses/infi-wave.png',
  thinking: '/assets/mascot/poses/infi-thinking.png',
  working: '/assets/mascot/poses/infi-working.png',
  idea: '/assets/mascot/poses/infi-idea.png',
  connect: '/assets/mascot/poses/infi-connect.png',
  celebrate: '/assets/mascot/poses/infi-celebrate.png',
  encourage: '/assets/mascot/poses/infi-encourage.png',
  sleep: '/assets/mascot/poses/infi-sleep.png',
};

export const GUIDE_CLOUD_ASSETS = {
  idle: '/assets/mascot/guide-cloud/guide-idle.png',
  thinking: '/assets/mascot/guide-cloud/guide-thinking.png',
  speaking: '/assets/mascot/guide-cloud/guide-speaking.png',
  celebrating: '/assets/mascot/guide-cloud/guide-celebrating.png',
} as const;

export const FEATURE_CARD_ASSETS = {
  internships: '/assets/feature-cards/internships.svg',
  learningTracks: '/assets/feature-cards/learning-tracks.svg',
  projects: '/assets/feature-cards/projects.svg',
  events: '/assets/feature-cards/events.svg',
  certificates: '/assets/feature-cards/certificates.svg',
} as const;

export const MOTIF_ASSETS = {
  petalFrame: '/assets/motifs/petal-frame.svg',
  infinityOrbit: '/assets/motifs/infinity-orbit.svg',
  glassCoinsStaticFallback: '/assets/motifs/glass-coins-static-fallback.svg',
} as const;

export const ILLUSTRATION_ASSETS = {
  certificateAward: '/assets/illustrations/certificate-award.svg',
  connectCollaboration: '/assets/illustrations/connect-collaboration.svg',
  hackathonEvent: '/assets/illustrations/hackathon-event.svg',
  infiGuide: '/assets/illustrations/infi-guide.svg',
  internshipOpportunity: '/assets/illustrations/internship-opportunity.svg',
  learningPath: '/assets/illustrations/learning-path.svg',
  projectBuild: '/assets/illustrations/project-build.svg',
} as const;

export const PATTERN_ASSETS = {
  infinityRibbon: '/assets/patterns/infinity-ribbon-motif.svg',
  pixelSparkleGrid: '/assets/patterns/pixel-sparkle-grid.svg',
} as const;

export const PASSPORT_ASSETS = {
  frontBg: '/assets/passport/mini-passport-front-bg.svg',
  backBg: '/assets/passport/mini-passport-back-bg.svg',
} as const;

export interface GlassCoinsPresetConfig {
  colors: [string, string];
  backgroundColor: 'transparent';
  pattern: 'stream' | 'float' | 'ring';
  count: number;
  size: number;
  speed: number;
  glow: number;
  interactive: false;
  quality: number;
}

export const GLASS_COINS_PRESETS: Record<'splash' | 'welcome' | 'auth', GlassCoinsPresetConfig> = {
  splash: {
    colors: ['#1D6844', '#B9ED49'],
    backgroundColor: 'transparent',
    pattern: 'stream',
    count: 7,
    size: 0.22,
    speed: 0.42,
    glow: 0.58,
    interactive: false,
    quality: 0.55,
  },
  welcome: {
    colors: ['#1D6844', '#B9ED49'],
    backgroundColor: 'transparent',
    pattern: 'float',
    count: 5,
    size: 0.18,
    speed: 0.36,
    glow: 0.44,
    interactive: false,
    quality: 0.5,
  },
  auth: {
    colors: ['#1D6844', '#B9ED49'],
    backgroundColor: 'transparent',
    pattern: 'float',
    count: 5,
    size: 0.16,
    speed: 0.35,
    glow: 0.38,
    interactive: false,
    quality: 0.45,
  },
};

export const BACKGROUND_TEXTURES = {
  motionBlur: '/assets/backgrounds/green-motion-blur-texture-reference.webp',
  glossyLoop: '/assets/backgrounds/glossy-infinity-form-reference.webp',
  greenBrush: '/assets/backgrounds/green-brush-texture.webp',
} as const;
