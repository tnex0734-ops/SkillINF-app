# HOME-V14-QA-REPORT.md — Multi-Viewport & Functional Verification

**Date:** December 18, 2026  
**Target Build:** `dist/` (`vite preview --port 4173 --host 127.0.0.1`)  
**States Verified:** `home` (Active Learning) and `home-empty-learning` (No Active Learning)

---

## 1. Automated Gate Commands (Executed After Final Edit)

| Check | Scope / Command | Outcome | Notes |
|---|---|---|---|
| TypeScript check | `npm run typecheck` (`tsc -b --noEmit`) | Pass (`exit 0`) | Zero errors across all files |
| ESLint check | `npm run lint` (`eslint .`) | Pass (`exit 0`) | Zero lint warnings/errors |
| Production bundle | `npm run build` (`tsc -b && vite build`) | Pass (`exit 0`) | `HomeScreen` `6.40 kB` (`2.43 kB` gzip); `index` `130.94 kB` (`42.13 kB` gzip); lazy `Lanyard` `541.27 kB` |
| Playwright V14 Audit | `node tests/ui-responsive/v14-home-audit.mjs after` | Pass (`exit 0`) | Zero console/page errors; `10/10` viewport passes; `17/17` functional checks passed |
| Facet Mobile Check (`home`) | `npx @chandra14/facet-check "http://127.0.0.1:4173/?screen=home" -d phones` | Pass (`6 devices · 0 errors · 0 warnings`) | Chromium device emulation *(not physical hardware)* |
| Facet Mobile Check (`empty`) | `npx @chandra14/facet-check "http://127.0.0.1:4173/?screen=home-empty-learning" -d phones` | Pass (`6 devices · 0 errors · 0 warnings`) | Chromium device emulation *(not physical hardware)* |
| Transitions.dev Scan | `npx --yes transitions-agent --json` | Score `100` (`grade: "smooth"`) | `98` scanned files; `0` off-scale or easing errors (`6` informational `recipe-available` hints) |
| Impeccable Static Scan | `impeccable.cmd detect --json` on edited V14 `.tsx` / `.css` | Pass (`0` TSX findings) | `src/styles/tokens.css` prints two advisory `overused-font` warnings for mandated `Instrument Serif` + `Inter` |
| WCAG Contrast Check | `node .agents/skills/turtleneck/scripts/contrast.mjs` | Pass (`>= 6.3:1`) | `#F5F2E8/#0B2B1E` `13.600:1`, `#DDF69C/#0B2B1E` `12.866:1`, `#071F16/#B9ED49` `12.553:1`, `#1C2921/#FBFAF4` `14.463:1`, `#526056/#FBFAF4` `6.343:1` |

---

## 2. Viewport Geometry & Clearance Matrix (`tests/ui-responsive/v14-home-audit.mjs`)

| State & Viewport | `overflowX` | `homeOverflowY` | `paddingBottom` | `bannerHeight` | `overlayHeight` | `recBottom` | `overlayTop` | `navTop` | Overlap Flags | Clipped / Small Targets |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| `home` · `320×720` | `0` | `0` | `168px` | `204px` | `70px` | `542px` | `566px` | `648px` | `false` (`all 5`) | `0` clipped / `0` `<44px` |
| `home` · `360×800` | `0` | `0` | `168px` | `204px` | `70px` | `554px` | `646px` | `728px` | `false` (`all 5`) | `0` clipped / `0` `<44px` |
| `home` · `390×844` | `0` | `0` | `168px` | `184px` | `70px` | `534px` | `690px` | `772px` | `false` (`all 5`) | `0` clipped / `0` `<44px` |
| `home` · `412×915` | `0` | `0` | `168px` | `184px` | `70px` | `534px` | `761px` | `843px` | `false` (`all 5`) | `0` clipped / `0` `<44px` |
| `home` · `1366×768` | `0` | `0` | `144px` | `204px` | `70px` | `591px` | `611px` | `681px` | `false` (`all 5`) | `0` clipped / `0` `<44px` |
| `empty` · `320×720` | `0` | `0` | `92px` | `204px` | `null` | `542px` | `null` | `648px` | `false` (`all 5`) | `0` clipped / `0` `<44px` |
| `empty` · `360×800` | `0` | `0` | `92px` | `204px` | `null` | `554px` | `null` | `728px` | `false` (`all 5`) | `0` clipped / `0` `<44px` |
| `empty` · `390×844` | `0` | `0` | `92px` | `184px` | `null` | `534px` | `null` | `772px` | `false` (`all 5`) | `0` clipped / `0` `<44px` |
| `empty` · `412×915` | `0` | `0` | `92px` | `184px` | `null` | `534px` | `null` | `843px` | `false` (`all 5`) | `0` clipped / `0` `<44px` |
| `empty` · `1366×768` | `0` | `0` | `84px` | `204px` | `null` | `591px` | `null` | `681px` | `false` (`all 5`) | `0` clipped / `0` `<44px` |

---

## 3. Functional & Interactive Journeys Verified (`17/17` Passed)

- `aiProjectWeekendDefault`: Initial Home event renders `AI Project Weekend` (`Workshops · Hybrid`) with `/assets/event-banner/ai-project-weekend-bg.webp` (`naturalWidth: 1672`).
- `swipeToSlide2` & `keyboardArrowBack`: Pointer drag switches smoothly to `Skillinf Build Sprint` without triggering accidental banner open (`wasDraggedRef`), and `ArrowLeft` returns cleanly to `AI Project Weekend` with zero visible arrows or pagination dots (`hasArrowOrDotControl: false`).
- `bannerBodyOpensDetail`: Tapping the banner cover area opens `EventDetailScreen` (`Sample timeline` rendered).
- `bannerCtaOpensRegister`: Tapping `Register ->` on the open banner navigates to `EventDetailScreen` and moves focus onto `Register for event (Demo)`.
- `viewAllOpensTracks`: Tapping `View all` on Recommended Track opens `InternshipResultsScreen`.
- `dockBodyOpensMyWork` & `dockContinueOpensLesson`: Tapping the dock info region opens `MyWorkScreen` (`Current workspace`), while tapping `Continue` opens `LessonDetailScreen`.
- `liveProgressUpdated`: Marking Lesson 02 complete updates `ContinueLearningOverlay` live from `33%` to `67%`.
- `dismissedHidden`, `dismissedPadding`, `restoredAfterDismiss`, `overlayAbsentOnExplore`: Dismissing unmounts `[data-continue-overlay]`, immediately reclaims bottom padding (`168px` -> `92px`), restores cleanly from `My Work`, and renders zero overlay on `Explore`.
- `emptyNoOverlay`, `emptyNoDisabledContinue`, `emptyNoProgressbar`, `emptyPadding`: `home-empty-learning` omits the dock completely (`92px` nav-only inset) with zero disabled CTA or empty progress track.

---

## 4. Environment Boundary Note
All multi-device results (`@chandra14/facet-check` and Playwright) were measured in Chromium emulation; physical iOS/Android hardware touch/safe-area confirmation remains outside headless browser automation.
