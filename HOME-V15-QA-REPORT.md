# HOME-V15-QA-REPORT.md — Skillinf Home Screen V15 Visual & Functional Verification

**Date:** December 18, 2026  
**Scope:** Skillinf `Home` screen (`src/screens/HomeScreen.tsx`, `src/components/cards/EventBannerCarousel.tsx`, `src/components/ContinueLearningOverlay.tsx`, `src/components/DeviceShell.tsx`, `src/screens/MyWorkScreens.tsx`, `src/screens/EventsScreens.tsx`, `src/state/AppStateContext.tsx`, `src/utils/eventUtils.ts`, `src/data/assets.ts`, `src/styles/tokens.css`).

---

## 1. Static Engineering Gate
- `npm run typecheck` (`tsc -b --noEmit`): **Passed** (exit `0`).
- `npm run lint` (`eslint .`): **Passed** (exit `0`, zero errors or warnings).
- `npm run build` (`tsc -b && vite build`): **Passed** (exit `0`, built `2180 modules` cleanly into `dist/`; `HomeScreen-Bigvamsd.js` `7.14 kB` / `2.25 kB` gzip).
- `npx --yes transitions-agent --json`: **Passed** (`score: 100`, `grade: "smooth"`, `scannedFiles: 99`, zero timing errors, `6` informational `recipe-available` notes).
- `impeccable.cmd detect --json`:
  - `src/screens/HomeScreen.tsx`, `src/components/cards/EventBannerCarousel.tsx`, `src/components/ContinueLearningOverlay.tsx`: `[]` (**0 findings**).
  - `src/styles/tokens.css`, `src/components/DeviceShell.tsx`: `DeviceShell.tsx` clean; `tokens.css` shows `2` informational/warning notices solely for project-mandated `Instrument Serif` and `Inter` font declarations.
- `getVerifiedBannerEventDate` (`src/utils/eventUtils.ts`, verified via `node --experimental-strip-types`): **6/6** cases passed (`null` for `"Sample Saturday Session"` and `"Demo Workshop"`, `"Oct 14 – 15"` for same-month `startsAt`/`endsAt`, `"Oct 30 – Nov 1"` for cross-month `startsAt`/`endsAt`, `"Dec 5"` for start-only ISO timestamp, pass-through for non-placeholder date label `"Nov 12, 2026"`).

---

## 2. Multi-Viewport Metrics (`tests/ui-responsive/v15-home-audit.mjs` on `http://127.0.0.1:4173`)

### A. Home — Active Learning (`?screen=home`)
| Viewport | `overflowX` | `homeOverflowY` | Banner H | Dock H | Dock Label Text | Overlaps (Rec/QA/Banner/Nav) | Clipped / Small Targets | Broken Imgs | Fonts (`Serif` / `Inter`) |
|---|---|---|---|---|---|---|---|---|---|
| `320×568` | `0` | `110px` (short screen scrolls cleanly) | `176px` | `58px` | `UI/UX · Mod 02` | `overlayOverlapsNav: false` (`recOverlapsNav`/`overlayOverlapsRec` at initial `scrollY=0` on `568px` height before scrolling) | `[]` / `[]` | `0` | `true` / `true` |
| `360×800` | `0` | `0` | `176px` | `58px` | `UI/UX · Module 02` | `false` / `false` / `false` / `false` | `[]` / `[]` | `0` | `true` / `true` |
| `390×844` | `0` | `0` | `176px` | `58px` | `UI/UX Design · Module 02` | `false` / `false` / `false` / `false` | `[]` / `[]` | `0` | `true` / `true` |
| `412×915` | `0` | `0` | `176px` | `58px` | `UI/UX Design · Module 02` | `false` / `false` / `false` / `false` | `[]` / `[]` | `0` | `true` / `true` |
| `768×1024` | `0` | `0` | `176px` | `58px` | `UI/UX Design · Module 02` | `false` / `false` / `false` / `false` | `[]` / `[]` | `0` | `true` / `true` |
| `1366×768` | `0` | `0` (`734px` shell) | `170px` | `58px` | `UI/UX · Module 02` | `false` / `false` / `false` / `false` | `[]` / `[]` | `0` | `true` / `true` |

### B. Home — No Active Learning (`?screen=home-empty-learning`)
| Viewport | `overflowX` | `homeOverflowY` | Reclaimed `paddingBottom` | `Explore more` Present & Links | `Explore more` Subtitle Ellipsis | `exploreMoreOverlapsNav` | Clipped / Small Targets |
|---|---|---|---|---|---|---|---|
| `320×568` | `0` | `197px` (scrollable short screen) | `90px` (down from `150px`) | `true` (`Browse all tracks`, `Explore projects`) | `false` | `true` at `scrollY=0` on `568px` height | `[]` / `[]` |
| `360×800` | `0` | `0` | `90px` | `true` | `false` | `false` (`60px` clearance) | `[]` / `[]` |
| `390×844` | `0` | `0` | `90px` | `true` | `false` | `false` (`104px` clearance) | `[]` / `[]` |
| `412×915` | `0` | `0` | `90px` | `true` | `false` | `false` (`175px` clearance) | `[]` / `[]` |
| `768×1024` | `0` | `0` | `90px` | `true` | `false` | `false` (`284px` clearance) | `[]` / `[]` |
| `1366×768` | `0` | `10px` | `84px` (down from `140px`) | `true` | `false` | `false` (`4px` visual margin above nav) | `[]` / `[]` |

---

## 3. Content Hygiene, Interactions & Facet Emulation Results
- **Content Clutter Checks (across all 12 screen × viewport runs):**
  - Centered logo height: `30px` (`headerHeight: 34px`, `logoCenteredDeltaPx: 0`).
  - Zero forbidden/clutter strings on Home (`foundForbidden: []`, `registerButtonsOnHome: 0`, `hasArrowOrDotControl: false`, `hasProgressbar: false`, `hasPercentSignOnOverlay: false`, `hasCloseButtonOnOverlay: false`, `qaLabelsClipped: []`, `dockTruncated: false`, `consoleErrors: []`).
- **Interactive Checks (`390×844`):**
  - `slide1Default: true` (`AI Project Weekend`), `activeSlideAfterArrow1: 1` (`Skillinf Build Sprint`), `activeSlideAfterArrow2: 2` (`Design Feedback Jam`), `backToSlide0: 0`, `activeSlideAfterDrag: 1`.
  - `bannerOpensDetail: true` (`EventDetailScreen`), `dockBodyOpensMyWork: true`, `dockContinueOpensLesson: true`, `dockAbsentExplore: true`.
  - `exploreTracksNav: true` (`Internship tracks`), `exploreProjectsNav: true` (`Project brief`).
- **Facet Phone Emulation (`npx --yes @chandra14/facet-check -d phones` across `iphone-se`, `iphone-17`, `iphone-18-pro-max`, `galaxy-s26`, `pixel-11`, `android-360x800`):**
  - `?screen=home`: **6 devices · 0 errors · 0 warnings** (`12` informational `image-oversized` hints on high-DPI artwork; `test-results/v15-home/facet-active.json`).
  - `?screen=home-empty-learning`: **6 devices · 0 errors · 0 warnings** (`12` informational `image-oversized` hints; `test-results/v15-home/facet-empty.json`).
  - *Note:* All Playwright & Facet checks ran in Chromium device emulation (`--use-gl=angle --use-angle=swiftshader`), not on physical mobile hardware.

---

## 4. Visual Before/After & Bugs Found During Visual Inspection
Inspected real screenshots in `test-results/v15-home/before/` vs `test-results/v15-home/after/`, `home-slide2-390x844.png`, `home-slide3-390x844.png`, and Facet captures (`iphone-se.png`, `android-360x800.png`):
1. **Caught & Fixed Initial `ContinueLearningOverlay` Ellipsis (`360×800`, `1366×768`, `320×568`):** Viewport `min-[350px]` initially leaked desktop `1366px` into the `339px` shell (`"UI/UX Design · M..."`), while `18px` side margins caused `"UI/UX Design · Modul..."` at `360×800`. Fixed by aligning dock edges to `left-[14px] right-[14px]` matching `.floating-nav` and adding `@container device` rules (`.si-dock-full` / `.si-dock-compact` / `.si-dock-tight`), eliminating all truncation (`dockTruncated: false` everywhere).
2. **Caught & Fixed Desktop Pointer Drag Stutter:** Inline `scrollBehavior: 'smooth'` fought 1:1 `track.scrollLeft` updates during `handleMouseMove`. Disabling smooth behavior on pointer-down and restoring it on release enabled clean pointer-drag slide switching (`activeSlideAfterDrag: 1`).
3. **Caught & Fixed Slide 3 Copy Clip at Narrow Widths (`320px`, `339px`):** `line-clamp-2` cut line 3 of `"Trade structured mobile critique with peers."` (`35px` / `53px`). Expanding to `line-clamp-3` with `96px` compact thumbnail width eliminated clipping completely (`clippedInDevice: []`).
4. **Caught & Fixed `1366×768` Dock-to-Nav Touch Margin:** `.si-continue-overlay` at `bottom: 68px` touched `.floating-nav` top edge at `1366×768`; raising it to `74px` (and tightening compact `Recommended track` / `Explore more` copy + height) eliminated nav overlap and kept both `Explore more` cards visible cleanly on `home-empty-learning@1366×768`.
