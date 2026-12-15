# 002 — Preserve Opacity Comprehension Feedback under `prefers-reduced-motion`

- **Status**: TODO
- **Commit**: `05a60d2`
- **Severity**: MEDIUM
- **Category**: Accessibility
- **Estimated scope**: 1 file (`src/styles/tokens.css`), small

## Problem

`src/styles/tokens.css` currently forces every animation and transition to `0.01ms !important` when `prefers-reduced-motion: reduce` (or `.si-reduced-motion`) is active, stripping even harmless opacity/colour comprehension cues:

```css
/* src/styles/tokens.css:596-613 — current */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Target

Drop spatial movement (`animation-duration: 0.01ms !important`, transform suppression) while permitting gentle `150ms ease` opacity/colour feedback on interactive surfaces (`transition-property: opacity, background-color, border-color; transition-duration: 150ms`), matching Emil Kowalski's Accessibility standard.

```css
/* target snippet for reduced motion */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-property: opacity, background-color, border-color !important;
    transition-duration: 150ms !important;
    transition-timing-function: ease !important;
  }
}
```

## Repo conventions to follow

- `src/styles/tokens.css` hosts all media-query motion rules and `.si-reduced-motion` overrides.
- `src/state/AppStateContext.tsx:239` syncs `window.matchMedia('(prefers-reduced-motion: reduce)')` cleanly for JS components.

## Steps

1. Update `@media (prefers-reduced-motion: reduce)` and `.si-reduced-motion` in `src/styles/tokens.css:596-613` to restrict `transition-property` to `opacity, background-color, border-color` over `150ms ease` while keeping `animation-duration: 0.01ms !important` on keyframe movement.

## Boundaries

- Do NOT modify Motion for React component logic in `src/screens/`.
- Do NOT remove `scroll-behavior: auto !important` or `animation-iteration-count: 1 !important`.

## Verification

- **Mechanical**: `npm run typecheck && npm run lint && npm run build` exits `0`.
- **Feel check**: Enable `Emulate CSS media feature prefers-reduced-motion: reduce` in Chrome DevTools Rendering panel on `/?screen=interest-setup` and `/?screen=home`; toggle domain cards and hover Quick Access tiles to confirm spatial motion is disabled while colour/border/opacity feedback stays gently responsive (`150ms ease`).
- **Done when**: Reduced motion drops travel/bounce completely without hard visual flashing on state swaps.
