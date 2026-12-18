import type { DomainTag, ExperienceLevel, InfiPose, SkillinfEvent } from '@/types/skillinf';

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

export const CARD_ART_ASSETS = {
  internships: {
    'UI/UX Design': '/assets/cards/internships/uiux-design.webp',
    'AI & ML': '/assets/cards/internships/ai-ml.webp',
    'Web Development': '/assets/cards/internships/web-dev.webp',
    Python: '/assets/cards/internships/python-dev.webp',
    'Data Science': '/assets/cards/internships/data-science.webp',
    'Data Analytics': '/assets/cards/internships/data-science.webp',
    'Cloud Computing': '/assets/cards/internships/cloud-computing.webp',
    Cybersecurity: '/assets/cards/internships/cybersecurity.webp',
  } satisfies Record<DomainTag, string>,
  learning: {
    guidedTracks: '/assets/cards/learning/guided-tracks.webp',
    designSystemHierarchy: '/assets/my-work/ui-design-system-hierarchy.webp',
  },
  projects: {
    uiux: '/assets/cards/projects/project-uiux.webp',
    aiml: '/assets/cards/internships/ai-ml.webp',
    web: '/assets/cards/internships/web-dev.webp',
    data: '/assets/cards/internships/data-science.webp',
  },
  events: {
    Hackathons: '/assets/home-covers/skillinf-build-sprint.webp',
    Workshops: '/assets/event-banner/ai-project-weekend-bg.webp',
    'Feedback Jams': '/assets/cards/events/feedback-jam.webp',
  } satisfies Record<SkillinfEvent['category'], string>,
  certificates: {
    credentialSeal: '/assets/cards/certificates/credential-seal.webp',
  },
} as const;

export function getDomainCardArt(domain: DomainTag): string {
  return CARD_ART_ASSETS.internships[domain] ?? CARD_ART_ASSETS.internships['UI/UX Design'];
}

export function getEventCardArt(category: SkillinfEvent['category']): string {
  return CARD_ART_ASSETS.events[category] ?? CARD_ART_ASSETS.events.Hackathons;
}

export function getProjectCardArt(domain: DomainTag): string {
  if (domain === 'UI/UX Design') return CARD_ART_ASSETS.projects.uiux;
  if (domain === 'AI & ML') return CARD_ART_ASSETS.projects.aiml;
  if (domain === 'Data Science' || domain === 'Data Analytics') {
    return CARD_ART_ASSETS.projects.data;
  }
  return CARD_ART_ASSETS.projects.web;
}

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
    size: 0.28,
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

export const DOMAIN_ILLUSTRATION_ASSETS: Record<DomainTag, string> = {
  'UI/UX Design': '/assets/domains/ui-ux-design.webp',
  'Web Development': '/assets/domains/web-development.webp',
  'AI & ML': '/assets/domains/ai-ml.webp',
  Python: '/assets/domains/python-development.webp',
  'Data Science': '/assets/domains/data-science.webp',
  'Data Analytics': '/assets/domains/data-analytics.webp',
  'Cloud Computing': '/assets/domains/cloud-computing.webp',
  Cybersecurity: '/assets/domains/cybersecurity.webp',
};

export interface ExperienceLevelOption {
  id: ExperienceLevel;
  description: string;
  illustration: string;
}

export const EXPERIENCE_LEVEL_OPTIONS: ExperienceLevelOption[] = [
  {
    id: 'Beginner friendly',
    description: 'Start with the fundamentals and guided practice.',
    illustration: '/assets/experience-levels/beginner-card.webp',
  },
  {
    id: 'Intermediate',
    description: 'Build on what you know and solve deeper challenges.',
    illustration: '/assets/experience-levels/intermediate-card.webp',
  },
  {
    id: 'Project track',
    description: 'Learn by building practical, portfolio-ready work.',
    illustration: '/assets/experience-levels/project-track-card.webp',
  },
];

export const QUICK_ACCESS_ICON_ASSETS = {
  internships: '/assets/quick-access/internships-suitcase.webp',
  projects: '/assets/quick-access/projects-layers.webp',
  events: '/assets/quick-access/events-calendar.webp',
  certificates: '/assets/quick-access/certificates-credential.webp',
} as const;

export const EVENT_COVER_ASSETS = {
  buildSprintBanner: '/assets/events/build-sprint-trophy-banner.jpg',
  aiMlChallenge: '/assets/events/ai-ml-challenge-cover.webp',
  buildLab: '/assets/events/build-lab-cover.webp',
  feedbackJam: '/assets/cards/events/feedback-jam.webp',
} as const;

export const LEARNING_DIAGRAM_ASSETS = {
  mobileLayoutSafeAreas: '/assets/learning/mobile-layout-safe-areas.svg',
} as const;

export const PROJECT_ART_ASSETS = {
  briefWorkspace: '/assets/projects/project-brief-workspace.svg',
} as const;

export const SUBMISSION_ART_ASSETS = {
  uploadIllustration: '/assets/submission/project-upload-illustration.svg',
} as const;

export const CERTIFICATE_ART_ASSETS = {
  formalFrame: '/assets/certificates/certificate-frame.svg',
  walletIllustration: '/assets/certificates/certificate-wallet-illustration.svg',
} as const;

export const HOME_EVENT_BANNER_ASSETS = {
  aiProjectWeekend: '/assets/events/ai-project-weekend.webp',
  skillinfBuildSprint: '/assets/events/skillinf-build-sprint.webp',
  designSystemsSprint: '/assets/events/design-systems-sprint.webp',
} as const;

export const HOME_OVERLAY_ASSETS = {
  continueDockTextureSvg: '/assets/overlay/continue-dock-texture.svg',
  continueDockTexturePng: '/assets/overlay/continue-dock-texture.png',
} as const;

export const HOME_EXPLORE_MORE_ASSETS = {
  browseTracks: '/assets/explore/browse-tracks-product-render.webp',
  exploreProjects: '/assets/explore/explore-projects.webp',
} as const;

export const HOME_COVER_ASSETS = {
  aiMlLab: '/assets/tracks/ai-ml-lab.webp',
  uiUxStudio: '/assets/home-covers/ui-ux-studio.webp',
  webDevLab: '/assets/home-covers/web-development-lab.webp',
  buildSprint: '/assets/events/skillinf-build-sprint.webp',
} as const;

export const DESKTOP_GUIDE_ASSETS = {
  mark: '/assets/desktop-guide/guide-mode-mark.svg',
  spotlight: '/assets/desktop-guide/guide-spotlight.svg',
  poses: {
    welcome: '/assets/desktop-guide/infi-welcome.webp',
    welcomeFallback: '/assets/desktop-guide/infi-welcome.png',
    explaining: '/assets/desktop-guide/infi-explaining.webp',
    explainingFallback: '/assets/desktop-guide/infi-explaining.png',
    thinking: '/assets/desktop-guide/infi-thinking.webp',
    thinkingFallback: '/assets/desktop-guide/infi-thinking.png',
    celebrating: '/assets/desktop-guide/infi-celebrating.webp',
    celebratingFallback: '/assets/desktop-guide/infi-celebrating.png',
  },
} as const;

/**
 * Maps matching domains to dedicated Home studio/lab artwork; returns undefined
 * for domains without a bespoke cover so unrelated imagery is never substituted.
 */
export function getHomeTrackCover(domain: DomainTag): string | undefined {
  if (domain === 'AI & ML') return HOME_COVER_ASSETS.aiMlLab;
  if (domain === 'UI/UX Design') return HOME_COVER_ASSETS.uiUxStudio;
  if (domain === 'Web Development') return HOME_COVER_ASSETS.webDevLab;
  return undefined;
}
