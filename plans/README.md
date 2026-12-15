# Animation Audit & Execution Plans (`/improve-animations`)

Audit run against commit `05a60d2` on Skillinf (`React 19 + TypeScript + Vite + Tailwind v4 + Motion 12.23.24`).

> Motion baseline check (`transitions-agent 0.12.0`) already scores `100` (`grade: "smooth"`). The remaining vetted findings target subtle GPU isolation (`transition-all` elimination) and `prefers-reduced-motion` opacity preservation.

| Plan | Title | Severity | Category | Status |
|---|---|---|---|---|
| [001](001-eliminate-transition-all-carousel-dots.md) | Eliminate `transition-all` on Welcome & Splash Carousel Indicators | MEDIUM | Performance | TODO |
| [002](002-reduced-motion-opacity-preservation.md) | Preserve Opacity Comprehension Feedback under `prefers-reduced-motion` | MEDIUM | Accessibility | TODO |

## Recommended Execution Order
1. `001-eliminate-transition-all-carousel-dots.md` — removes remaining off-GPU `transition-all` strings in `FeatureDeck.tsx` and `SplashFeatureDeck.tsx`.
2. `002-reduced-motion-opacity-preservation.md` — refines `tokens.css` reduced-motion overrides so colour/opacity cues remain smooth while movement stops.
