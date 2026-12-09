# Skillinf Motion Audit & Refinements (`transitions.dev` + `review-animations`)

**Audited against:**
- `transitions-dev` & `transitions-polish` (`Jakubantalik/transitions.dev`)
- `review-animations`, `gestures`, `mobile-native`, `emil-design-eng` (`emilkowalski/skills`)

---

## Transitions Review & Polish Findings

| Before | After | Why |
|---|---|---|
| `src/styles/tokens.css`: Ad-hoc `160ms` / `220ms` / `260ms` / `340ms` values without `--duration-*` CSS root scale | Added `--duration-stagger` (`40ms`), `--duration-micro` (`80ms`), `--duration-press` (`120ms`), `--duration-quick` (`150ms`), `--duration-fast` (`240ms`), `--duration-medium` (`320ms`), `--duration-slow` (`400ms`), `--ease-out`, `--ease-smooth-out`, `--ease-drawer` | Aligns CSS and Motion presets to a unified motion-token scale (`transitions refine`). |
| `src/styles/tokens.css`: Included unused `--ease-bounce` token flagged by `impeccable detect` | Removed unused `--ease-bounce`; replaced overshoot curves with exponential `--ease-out` / `--ease-smooth-out` | Prevents dated bounce curves on UI transitions while keeping natural spring physics in Motion. |
| `src/components/ui/Primitives.tsx` (`BottomSheet`): Static enter/exit without vertical gesture dismissal or velocity settle | Added 1:1 pointer `drag="y"` with `dragMomentum={false}`, linked backdrop opacity (`useTransform`), and asymmetric enter (`340ms` `--ease-drawer`) vs close (`180ms` `--ease-out`) | Opening is inviting; closing is swift and reversible along the entry axis (`transitions-polish` asymmetry + `gestures`). |
| `src/screens/ConnectScreens.tsx` (`SwipePeerCard`): Snap-back relied only on constraints without `dragMomentum={false}` or velocity-seeded spring return | Added `dragMomentum={false}` and `animate(x, 0, { ...siSpring.dragSettle, velocity: info.velocity.x })` with `touchAction: 'pan-y'` | Ensures 1:1 pointer tracking during drag and physical velocity continuation on release. |
| `src/components/ui/Primitives.tsx` (`FormField`): Static inline error text only | Added `si-shake` keyframe (`--distance-small` / `--distance-base` horizontal nudge) + `aria-invalid` / `role="alert"` | Matches `12-error-state-shake` pattern for instant validation feedback. |
| `src/styles/tokens.css`: Missing coarse-pointer / tap-highlight / overscroll / >=16px input rules | Added `overscroll-behavior: none`, `-webkit-tap-highlight-color: transparent`, `touch-action: manipulation`, `@media (hover: hover) and (pointer: fine)` hover gating, and `16px` input minimum | Eliminates 300ms click delay, phantom sticky hovers, tap flashes, and iOS focus auto-zoom (`mobile-native`). |

---

## Motion Hygiene Scan (`src/`)
- `transition: all` occurrences: **0**
- `ease-in` on UI transitions: **0**
- `scale(0)` entrances: **0** (all scale transitions start from `0.94–0.98`)
- `prefers-reduced-motion` + manual accessibility toggle: **Verified in CSS and `<MotionConfig>`**

**Verdict:** **Approved** on tokenized motion hygiene, compositor-only properties (`transform`, `opacity`), asymmetric open/close curves, interruptibility, and reduced-motion parity.
