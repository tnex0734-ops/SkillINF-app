import type { InfiPose } from '@/types/skillinf';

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

export const BACKGROUND_TEXTURES = {
  motionBlur: '/assets/backgrounds/green-motion-blur-texture-reference.webp',
  glossyLoop: '/assets/backgrounds/glossy-infinity-form-reference.webp',
  greenBrush: '/assets/backgrounds/green-brush-texture.webp',
} as const;
