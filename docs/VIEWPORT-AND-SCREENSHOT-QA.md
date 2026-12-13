# Responsive Viewport & Visual QA Report

**Audit Date:** 13 December 2026 (v6)  
**Build Under Test:** Vite `8.4.2` + React 19 + TypeScript (`tsc -b` clean, ESLint 0 warnings/errors)  
**Inspection Method:** Real headless Chrome / Playwright DOM checks + rendered PNG inspection + `impeccable detect` across all five mandatory viewports (`360×800`, `390×844`, `412×915`, `1366×768`, `1440×900`).

> **Testing Honesty Note:** Automated Chrome viewport rendering verified `Instrument Serif` + `Inter` font loading, zero horizontal overflow, Home zero vertical scroll, Screen Explorer desktop/mobile responsiveness, 3-card FeatureDeck & Connect stacks, Contextual Infi Guide bottom sheet, and Cloud Infi Guide states across all five target viewports. Physical Android/iOS hardware testing was not run on real mobile devices.

---

## 1. Visual Audit & Fixes Applied (v6)

| Screen / Element | Severity | Observation Before v6 | Correction Applied & Re-verified |
|---|---|---|---|
| **Global Typography & Tokens** | High | Screens mixed `Sora` / inline font sizes inconsistently across headers and cards. | Unified `Instrument Serif` (`.font-editorial` / `.si-display-*` / `.si-editorial-h1`) for display/hero/certificate titles + `Inter` for UI/forms/metadata + `IBM Plex Mono` for tabular IDs; verified both font faces load in Chrome. |
| **Splash & Official Logo (`01`–`02`, `25`)** | High | Used dashed placeholder and ran into a Tailwind v4 `@layer utilities` `relative` conflict shrinking Splash to `297px`. | Integrated supplied `skillinf-original-logo.webp`/`.png` with contrast-safe medallion on dark Splash, fixed CSS `@layer components` specificity, and prepared Glass Coins registry + static fallback. |
| **Welcome Deck (`02`)** | High | Single static forest card with 6-step grid. | Built 5-card `FeatureDeck` with dominant 78–80% center card, visibly peeking left/right rear cards, drag/swipe + prev/next + dots + `"Swipe or tap arrows to explore"`. |
| **Home (`06`) & Top Header** | High | Overcrowded header (bell + Infi button + `Journey`/`Explore`/`All events` links) and clipped strings on `360px`. | Moved `"Good morning, Arjun."` inside content, removed navbar clutter & Quick Access subtitles, surfaced untruncated active module, neutral duration pill, and `"Prize details to be announced"`. Zero vertical scroll confirmed on `360×800`, `390×844`, `412×915`, `1366×768`, and `1440×900`. |
| **Desktop Screen Explorer** | High | Desktop showed only centered phone with no quick-jump directory across all 28 screens. | Added searchable, collapsible grouped `ScreenExplorer` on left (`Onboarding`, `Home and Discovery`, `Learning and Projects`, `Connect`, `Infi Guide`, `Account`) hidden automatically on mobile viewports (`explorerVisible: false` at `360×800`, `390×844`, `412×915`). |
| **Connect Stack (`20`)** | High | Single isolated active card with square initials box. | Upgraded to a 3-layer card stage with 2 visible angled rear cards + organic `petal-frame.svg` portrait medallion + explicit Pass/Connect controls. |
| **Infi Guide (`23`) & Contextual FAB** | High | Persistent `Infi` chip in all navbars; light background screen. | Moved contextual `Ask Infi` floating pill exclusively to learning/track/brief/submission/feedback screens + bottom sheet; upgraded `23 Infi Guide` to dark `#071F16` cloud companion states (`idle`, `thinking`, `speaking`, `celebrating`). |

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
