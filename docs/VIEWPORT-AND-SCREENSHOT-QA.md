# Responsive Viewport & Visual QA Report

**Audit Date:** 9 December 2026  
**Build Under Test:** Vite `8.4.2` + React 19 + TypeScript (`tsc -b` clean, ESLint 0 warnings/errors)  
**Inspection Method:** Real Chromium renders captured via installed `impeccable shot` and DOM anti-pattern scan via `impeccable detect` across all five mandatory viewports (`360×800`, `390×844`, `412×915`, `1366×768`, `1440×900`).

> **Testing Honesty Note:** Automated Chromium viewport rendering (`impeccable shot` / `impeccable detect`) verified visual layout, typography, contrast, and responsive shell framing across all five target viewports. Interactive pointer/touch testing via `chrome_devtools` MCP was blocked because Chrome remote debugging (`DevToolsActivePort`) was not active on the host, and real physical iOS/Android device testing was not run on hardware.

---

## 1. Visual Audit & Fixes Applied

| Screen / Element | Severity | Observation Before Fix | Correction Applied & Re-verified |
|---|---|---|---|
| **Home (`06`) — `1366×768` & `360×800`** | High | Original Home exceeded 1 viewport on short/narrow screens (`>736px` / `>800px`), Quick Access `grid-cols-4` risked squeezing `"Certificates"`/`"Internships"`, `"6-step path"` inline link wrapped onto 2 lines at `1366×768`, and card descriptions truncated mid-word. | Redesigned Home into a compact horizontal active rectangle + 2×2 Quick Access tiles + concise Recommended Track & Upcoming Event rows; removed wrapped inline path link and tightened subtitle copy. Re-verified zero vertical scrollbar across `360×800`, `390×844`, `412×915`, `1366×768`, and `1440×900`. |
| **Connect (`20`) — `1366×768`** | High | In `1366×768` desktop scale (`340×736` frame), `Pass` and `Connect` buttons sat partially tucked beneath the floating pill nav prior to scrolling. | Tightened card vertical rhythm (`p-4`, compact goal/skill spacing) so the entire profile card plus both `Pass` and `Connect` buttons sit completely visible above the floating nav at `1366×768` and `390×844`. |
| **Welcome (`02`) — `390×844`** | Medium | 6-step pill strip wrapped unevenly with a trailing `→` at the end of row 1; hero H1 competed with side-by-side mascot at `340px`. | Moved `Infi` (`wave`) to the badge header row so display H1 spans full width cleanly, and organized the 6 steps into a balanced 3×2 grid (`1. Explore`–`6. Certify`). |
| **Explore (`08`) & Results (`09`)** | Medium | Search placeholder clipped mid-character (`AI/M`) at `16px` input font size; `input` fields were `14.5px` (risking iOS auto-zoom). | Enforced `16px` minimum across all inputs/textareas/selects (`tokens.css`) and refined placeholder text (`"Search Python, UI/UX, AI..."`). |
| **My Work (`12`)** | Medium | Checklist task titles truncated on single line (`Finish Mobile Layout & Safe Areas l...`). | Removed single-line `truncate` on checklist labels so full task names wrap cleanly. |
| **Interest Setup (`05`)** | Medium | Selected domain chips stacked the check icon above the label due to unflexed inner `<span>` inside `FilterChip`. | Added `inline-flex items-center gap-1.5` to `FilterChip`'s inner label wrapper; verified inline alignment in updated screenshot. |
| **Application State (`11`) & Certificate (`25`)** | Low | `"Under review"` touched adjacent pill border in 3-column previewer; `"Skillinf · Demo Certificate"` wrapped onto 2 lines. | Refined labels (`"In review"`, `"Skillinf Demo"` with `whitespace-nowrap`) and verified cleanly in `shots3/`. |
| **Contrast, Micro-labels & Hero Surface** | Medium | `impeccable detect` flagged `10px` `"Logo Slot"` text, `4.4:1` `#68766C` muted text on `#F8F7F0`, and radial spotlight glow on `.si-hero-gloss`. | Raised minimum functional text to `11px`, darkened muted text token to `#55645A` (`>=5.5:1` WCAG AA), and replaced radial spotlight haze with crisp directional forest shading (`#184633 → #0E2B1F`). |

---

## 2. Mandatory Viewport Matrix

| Viewport | Presentation Mode | Outer Scrollbars | Homepage Zero-Scroll | Nav & Safe Area Fit |
|---|---|---|---|---|
| `360 × 800` | Edge-to-edge mobile shell (`0px` bezel) | None | Yes (`0` vertical scroll) | Floating pill clear, zero horizontal overflow |
| `390 × 844` | Edge-to-edge mobile shell (`0px` bezel) | None | Yes (`0` vertical scroll) | All 28 routes framed cleanly |
| `412 × 915` | Edge-to-edge mobile shell (`0px` bezel) | None | Yes (`0` vertical scroll) | Generous breathing room, crisp hierarchy |
| `1366 × 768` | Centered `390:844` Figma-like frame on `#0B241A` stage | None | Yes (`0` vertical scroll) | Complete frame visible without clipping; Connect buttons above pill |
| `1440 × 900` | Centered `390:844` Figma-like frame on `#0B241A` stage | None | Yes (`0` vertical scroll) | Full reference proportion (`390×844`) centered cleanly |

---

## 3. Bundle & Build Results
- Initial Phase 1 single JS chunk: **`568.50 KB`** (triggered Vite `>500 KB` warning)
- Phase 2 route-split entry chunk (`index-*.js`): **`56.73 KB`** (`20.47 KB` gzip) with lazy per-screen chunks (`3.23 KB`–`21.97 KB`) and vendor chunks (`react-vendor`, `motion-vendor`, `radix-vendor`, `icons-vendor`) — **zero Vite size warnings**.
- `npm run typecheck` (`tsc -b --noEmit`): **Passed**
- `npm run lint` (`eslint .`): **Passed (0 errors, 0 warnings)**
- `npm run build` (`tsc -b && vite build`): **Passed**
