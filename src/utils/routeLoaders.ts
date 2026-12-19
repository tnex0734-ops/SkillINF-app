import {
  HOME_COVER_ASSETS,
  HOME_EVENT_BANNER_ASSETS,
  INFI_POSE_ASSETS,
  MOTIF_ASSETS,
  QUICK_ACCESS_ICON_ASSETS,
} from '@/data/assets';
import type { RootTab, ScreenId } from '@/types/skillinf';

export const screenLoaders = {
  onboarding: () => import('@/screens/OnboardingScreens'),
  home: () => import('@/screens/HomeScreen'),
  dashboard: () => import('@/screens/DashboardScreen'),
  explore: () => import('@/screens/ExploreScreens'),
  trackApplication: () => import('@/screens/TrackApplicationScreen'),
  events: () => import('@/screens/EventsScreens'),
  myWork: () => import('@/screens/MyWorkScreens'),
  certificates: () => import('@/screens/CertificateScreens'),
  connect: () => import('@/screens/ConnectScreens'),
  infiGuide: () => import('@/screens/InfiGuideScreen'),
  profile: () => import('@/screens/ProfileScreens'),
  notifications: () => import('@/screens/NotificationsScreen'),
  support: () => import('@/screens/SupportScreen'),
  lanyard: () => import('@/components/lanyard/Lanyard'),
} as const;

type LoaderKey = keyof typeof screenLoaders;

const warmedChunks = new Set<LoaderKey>();
const warmedImages = new Set<string>();
let idleStarted = false;

function warmChunk(key: LoaderKey): void {
  if (warmedChunks.has(key)) return;
  warmedChunks.add(key);
  void screenLoaders[key]().catch(() => {
    warmedChunks.delete(key);
  });
}

export function prefetchImages(urls: readonly string[]): void {
  if (typeof window === 'undefined' || typeof Image === 'undefined') return;
  for (const url of urls) {
    if (!url || warmedImages.has(url)) continue;
    warmedImages.add(url);
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    if (typeof img.decode === 'function') {
      void img.decode().catch(() => {
        // Ignore decode errors during background speculative warm
      });
    }
  }
}

const SCREEN_TO_LOADERS: Record<ScreenId, readonly LoaderKey[]> = {
  splash: ['onboarding', 'home'],
  welcome: ['onboarding', 'home'],
  'sign-in': ['onboarding', 'home'],
  'create-account': ['onboarding'],
  'interest-setup': ['onboarding', 'home'],
  home: ['home', 'explore', 'connect'],
  dashboard: ['dashboard', 'myWork'],
  explore: ['explore', 'events', 'trackApplication'],
  'internship-results': ['explore'],
  'internship-detail': ['explore', 'trackApplication'],
  'internship-apply': ['trackApplication', 'explore'],
  'application-state': ['explore', 'myWork'],
  'my-work': ['myWork', 'certificates', 'infiGuide'],
  'learning-module': ['myWork'],
  'lesson-detail': ['myWork', 'infiGuide'],
  'project-brief': ['myWork'],
  'project-submission': ['myWork'],
  'review-feedback': ['myWork', 'certificates'],
  events: ['events'],
  'event-detail': ['events'],
  connect: ['connect'],
  'connection-result': ['connect'],
  chat: ['connect'],
  'infi-guide': ['infiGuide'],
  certificates: ['certificates'],
  'certificate-detail': ['certificates'],
  profile: ['profile', 'certificates', 'notifications', 'support', 'lanyard'],
  notifications: ['notifications'],
  support: ['support'],
};

const TAB_TO_LOADERS: Record<RootTab, readonly LoaderKey[]> = {
  home: ['home', 'dashboard', 'notifications'],
  explore: ['explore', 'events', 'trackApplication'],
  connect: ['connect'],
  'my-work': ['myWork', 'certificates', 'infiGuide'],
  profile: ['profile', 'certificates', 'notifications', 'support', 'lanyard'],
};

export function warmRouteBundle(screen: ScreenId): void {
  const keys = SCREEN_TO_LOADERS[screen];
  if (keys) keys.forEach(warmChunk);

  if (screen === 'connect' || screen === 'connection-result' || screen === 'chat') {
    prefetchImages([
      INFI_POSE_ASSETS.celebrate,
      INFI_POSE_ASSETS.connect,
      MOTIF_ASSETS.petalFrame,
    ]);
  } else if (screen === 'home' || screen === 'welcome') {
    prefetchImages([
      HOME_EVENT_BANNER_ASSETS.aiProjectWeekend,
      HOME_COVER_ASSETS.aiMlLab,
      QUICK_ACCESS_ICON_ASSETS.internships,
      QUICK_ACCESS_ICON_ASSETS.projects,
      QUICK_ACCESS_ICON_ASSETS.events,
      QUICK_ACCESS_ICON_ASSETS.certificates,
    ]);
  }
}

export function warmTabBundles(tab: RootTab): void {
  TAB_TO_LOADERS[tab].forEach(warmChunk);
  if (tab === 'connect') {
    prefetchImages([
      INFI_POSE_ASSETS.celebrate,
      INFI_POSE_ASSETS.connect,
      MOTIF_ASSETS.petalFrame,
    ]);
  }
}

/**
 * Progressively warms route chunks and celebratory mascot images in idle slices
 * so subsequent navigation (including Connect -> ConnectionResult) renders in 0ms.
 * Heavy 3D Three.js Lanyard stays deferred until Profile intent/visit.
 */
export function scheduleIdlePrewarm(): void {
  if (typeof window === 'undefined' || idleStarted) return;
  idleStarted = true;

  const schedule = (fn: () => void, delayMs: number) => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
    if (typeof win.requestIdleCallback === 'function') {
      win.requestIdleCallback(fn, { timeout: delayMs });
    } else {
      window.setTimeout(fn, delayMs);
    }
  };

  // Wave 1: Onboarding, Home, Connect & celebration images
  schedule(() => {
    warmChunk('onboarding');
    warmChunk('home');
    warmChunk('connect');
    prefetchImages([
      INFI_POSE_ASSETS.celebrate,
      INFI_POSE_ASSETS.connect,
      INFI_POSE_ASSETS.wave,
      INFI_POSE_ASSETS.encourage,
      HOME_EVENT_BANNER_ASSETS.aiProjectWeekend,
      HOME_COVER_ASSETS.aiMlLab,
      QUICK_ACCESS_ICON_ASSETS.internships,
      QUICK_ACCESS_ICON_ASSETS.projects,
      QUICK_ACCESS_ICON_ASSETS.events,
      QUICK_ACCESS_ICON_ASSETS.certificates,
      MOTIF_ASSETS.petalFrame,
    ]);

    // Wave 2: Explore, My Work, Events, Certificates & secondary screens
    schedule(() => {
      warmChunk('explore');
      warmChunk('myWork');
      warmChunk('events');
      warmChunk('certificates');
      warmChunk('profile');
      warmChunk('notifications');
      warmChunk('support');
      warmChunk('infiGuide');
      warmChunk('dashboard');
      warmChunk('trackApplication');
      prefetchImages([
        INFI_POSE_ASSETS.thinking,
        INFI_POSE_ASSETS.working,
        INFI_POSE_ASSETS.idea,
        INFI_POSE_ASSETS.sleep,
      ]);
    }, 450);
  }, 150);
}
