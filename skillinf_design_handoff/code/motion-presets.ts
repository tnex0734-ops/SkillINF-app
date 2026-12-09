/** Motion values are defaults, not permission to animate every component. */
export const siDuration = {
  tap: 0.12,
  micro: 0.16,
  state: 0.22,
  route: 0.26,
  sheet: 0.34,
  celebration: 0.58,
} as const;

export const siEase = {
  enter: [0.16, 1, 0.3, 1] as const,
  standard: [0.2, 0.8, 0.2, 1] as const,
  exit: [0.4, 0, 1, 1] as const,
} as const;

export const siSpring = {
  tactile: { type: "spring", stiffness: 430, damping: 34, mass: 0.8 },
  navigation: { type: "spring", stiffness: 360, damping: 32, mass: 0.9 },
  playful: { type: "spring", stiffness: 280, damping: 19, mass: 0.75 },
  sheet: { type: "spring", stiffness: 340, damping: 34, mass: 0.95 },
} as const;

export const siStagger = { row: 0.035, section: 0.055, maxAnimatedChildren: 5 } as const;

export const mascotMotion = {
  idle: { y: [0, -3, 0], rotate: [0, -1, 0, 1, 0], transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" } },
  happy: { y: [0, -7, 0], rotate: [0, -4, 4, 0], transition: { duration: 0.55, ease: siEase.enter } },
  thinking: { rotate: [0, -3, 0, 3, 0], transition: { duration: 1.8, repeat: Infinity, ease: "easeInOut" } },
  reduced: { y: 0, rotate: 0, transition: { duration: 0.01 } },
} as const;
