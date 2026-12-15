# 001 — Eliminate `transition-all` on Welcome & Splash Carousel Indicators

- **Status**: TODO
- **Commit**: `05a60d2`
- **Severity**: MEDIUM
- **Category**: Performance
- **Estimated scope**: 2 files (`src/components/FeatureDeck.tsx`, `src/components/SplashFeatureDeck.tsx`), small

## Problem

Both carousel indicator components apply Tailwind's `transition-all` utility while toggling pill width classes (`w-2` vs `w-5`), which forces off-GPU layout transitions and risks unintended property interpolation:

```tsx
/* src/components/FeatureDeck.tsx:208 — current */
'h-2 rounded-full transition-all duration-200 cursor-pointer'
```

```tsx
/* src/components/SplashFeatureDeck.tsx:261 — current */
'block h-1.5 rounded-full transition-all duration-300'
```

## Target

Replace `transition-all` with explicit composited / scoped property transitions driven by Skillinf's `--ease-out` token (`cubic-bezier(0.23, 1, 0.32, 1)`), keeping duration under `220ms`:

```tsx
/* target — opacity + transform/width explicitly scoped */
'h-2 rounded-full transition-[width,background-color,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] cursor-pointer'
```

## Repo conventions to follow

- Motion tokens live in `src/styles/tokens.css:85-96` (`--duration-quick: 150ms;`, `--ease-out: cubic-bezier(0.23, 1, 0.32, 1);`).
- Exemplar: `.si-hover-lift` in `src/styles/tokens.css:583-586` explicitly lists `transform`, `border-color`, and `background-color` instead of `all`.

## Steps

1. In `src/components/FeatureDeck.tsx:208`, replace `transition-all duration-200` with `transition-[width,background-color,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]`.
2. In `src/components/SplashFeatureDeck.tsx:261`, replace `transition-all duration-300` with `transition-[width,background-color,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]`.

## Boundaries

- Do NOT modify `FeatureDeck` card drag/spring physics or `SplashFeatureDeck` dwell timers.
- Do NOT add new animation packages or alter markup structure.

## Verification

- **Mechanical**: `npm run typecheck && npm run lint && npm run build` exits `0`.
- **Feel check**: Open `Welcome` (`/?screen=welcome`) and `Splash` (`/?screen=splash`), switch carousel slides rapidly, and confirm in DevTools Performance/Animations (10% speed) that pagination indicators transition smoothly with `cubic-bezier(0.23, 1, 0.32, 1)` without restarting mid-switch.
- **Done when**: Zero `transition-all` occurrences remain across `src/components/`.
