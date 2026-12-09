import type { TargetAndTransition } from 'motion/react';

/**
 * Tokenized motion system harmonized across transitions.dev + Emil Kowalski standards.
 * Prefer compositor-only properties (transform, opacity); keep UI durations <= 300ms
 * except sheets/toasts/celebrations; keep close faster than open.
 */
export const siDuration = {
  press: 0.12,
  quick: 0.15,
  micro: 0.16,
  state: 0.22,
  route: 0.24,
  sheetOpen: 0.34,
  sheetClose: 0.18,
  celebration: 0.54,
} as const;

export const siEase = {
  out: [0.23, 1, 0.32, 1] as [number, number, number, number],
  smoothOut: [0.22, 1, 0.36, 1] as [number, number, number, number],
  drawer: [0.32, 0.72, 0, 1] as [number, number, number, number],
  inOut: [0.77, 0, 0.175, 1] as [number, number, number, number],
  bounce: [0.34, 1.36, 0.64, 1] as [number, number, number, number],
};

export const siSpring = {
  tactile: { type: 'spring' as const, stiffness: 450, damping: 35, mass: 0.8 },
  navigation: { type: 'spring' as const, stiffness: 380, damping: 32, mass: 0.85 },
  playful: { type: 'spring' as const, stiffness: 300, damping: 21, mass: 0.78 },
  sheet: { type: 'spring' as const, duration: 0.42, bounce: 0.12 },
  dragSettle: { type: 'spring' as const, duration: 0.38, bounce: 0.16 },
};

export const siStagger = {
  row: 0.04,
  section: 0.055,
  maxAnimatedChildren: 5,
} as const;

export const mascotMotion: Record<
  'idle' | 'happy' | 'thinking' | 'reduced',
  TargetAndTransition
> = {
  idle: {
    y: [0, -3, 0],
    rotate: [0, -1, 0, 1, 0],
    transition: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
  },
  happy: {
    y: [0, -6, 0],
    rotate: [0, -3, 3, 0],
    transition: { duration: 0.52, ease: siEase.smoothOut },
  },
  thinking: {
    rotate: [0, -2.5, 0, 2.5, 0],
    transition: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
  },
  reduced: {
    y: 0,
    rotate: 0,
    transition: { duration: 0.01 },
  },
};
