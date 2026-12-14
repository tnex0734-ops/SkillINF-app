# ONBOARDING_HOME_QA_REPORT.md — Onboarding Visual Pack & Home Redesign QA

**Verified Environment:** Local Vite preview (`http://127.0.0.1:5176/`) using Playwright Chromium emulation (`--use-gl=angle --use-angle=swiftshader`) and `@chandra14/facet-check`. Device results reflect emulated viewports, not physical iOS/Android hardware.

---

## 1. Visual Before / After Comparison

- **Before (`test-results/onboarding-home-before/`):**
  - `step1_390x844.png`: Text-only pill tags for the 8 learning domains with excessive empty vertical canvas.
  - `step2_390x844.png`: Plain text selection bars paired with the unwanted `Primary learning goal (optional)` label & textarea.
  - `home_390x844.png`: Standard Lucide icons on Quick Access tiles and card artwork from V9 rather than the supplied Onboarding & Home Visual Asset Pack.
- **After (`test-results/onboarding-home-after/`):**
  - `step1_{360x800,390x844,1366x768}.png`: 2-column grid of all 8 domain cards with transparent Infi WebP illustrations (`public/assets/domains/*.webp`), ivory unselected (`#FBFAF4`), restrained mint selected (`#E3EBDD` + `#174832` check), live `3 selected` -> `4 selected` counter, and safe-area sticky `Next step` footer.
  - `step2_{360x800,390x844,1366x768}.png`: Horizontal illustrated cards for `Beginner friendly`, `Intermediate`, and `Project track` (`public/assets/experience-levels/*-card.webp`), forest active state + lime check only on selected card, zero `Primary learning goal` textarea, and sticky `Back` + `Finish setup` footer.
  - `home_{360x800,390x844,412x915,1366x768,1440x900}.png`: Content-area `Good morning, Arjun.`, dark forest `ActiveLearningCard` without title clipping, 4 neutral `QuickAccessTile` buttons with custom 3D SVGs (labels only), dynamic `Recommended track` cover (`/assets/home-covers/ai-ml-lab.webp`, or `web-development-lab.webp` / `ui-ux-studio.webp`), soft mint `Upcoming event` (`/assets/home-covers/skillinf-build-sprint.webp`, `"Prize details to be announced"`), and `0px` vertical scroll inside Home.

---

## 2. Multi-Viewport Playwright QA Matrix (`tests/ui-responsive/onboarding-home-audit.mjs`)

| Viewport | Errors | Step 1 Domain Cards / CTA | Step 2 Experience / Textareas | Home `overflowY` | Home `overflowX` | Home Text Truncated | Fonts (`Serif` / `Inter`) | Broken Images |
|---|---:|---|---|---:|---:|---:|---|---:|
| `360×800` | `0` | `8` cards · CTA visible | `3` cards · `0` textareas · CTA visible | `0px` | `0px` | `0` (`[]`) | Both loaded | `0` |
| `390×844` | `0` | `8` cards · CTA visible | `3` cards · `0` textareas · CTA visible | `0px` | `0px` | `0` (`[]`) | Both loaded | `0` |
| `412×915` | `0` | `8` cards · CTA visible | `3` cards · `0` textareas · CTA visible | `0px` | `0px` | `0` (`[]`) | Both loaded | `0` |
| `768×1024` | `0` | `8` cards · CTA visible | `3` cards · `0` textareas · CTA visible | `0px` | `0px` | `0` (`[]`) | Both loaded | `0` |
| `1366×768` | `0` | `8` cards · CTA visible | `3` cards · `0` textareas · CTA visible | `0px` | `0px` | `0` (`[]`) | Both loaded | `0` |
| `1440×900` | `0` | `8` cards · CTA visible | `3` cards · `0` textareas · CTA visible | `0px` | `0px` | `0` (`[]`) | Both loaded | `0` |

---

## 3. Keyboard, Screen Reader & End-to-End Flow Verification
- **Keyboard Focus & Selection:** Verified `Python` domain button focus (`document.activeElement === el`) + `Space` key toggle (`aria-pressed="true"`) on Step 1, and `Intermediate` button focus + `Enter` key toggle (`aria-pressed="true"`) on Step 2.
- **Onboarding -> Home Dynamic Recommendation Check:** Deselected `UI/UX Design` and `AI & ML`, selected `Intermediate`, tapped `Finish setup`, and confirmed `Home` updated `Recommended track` dynamically to `Full-Stack Web Development` with `/assets/home-covers/web-development-lab.webp`.
- **Facet Emulated Phone Audit (`@chandra14/facet-check`, 6 phone profiles):** Both `?screen=home` and `?screen=interest-setup` passed cleanly with `6 devices · 0 errors · 0 warnings`.
- **Static & Build Gate (`exit 0`):** `npm run typecheck`, `npm run lint`, `npm run build` (`HomeScreen` `3.29 kB`, `OnboardingScreens` `35.03 kB`), `impeccable detect --json` (`[]`), and `transitions-agent --json` (`score: 100`, `grade: "smooth"`).

---

## 4. V10 Home Visual Redesign Pass (`skillinf_home_visual_refresh_v2.zip`)
- **Before / After Evidence:** `test-results/home-v10-before/` vs. updated `test-results/onboarding-home-after/home_{360x800,390x844,412x915,1366x768,1440x900}.png`.
- **Visual Upgrades Verified:** Replaced mascot/SVG quick-access icons with transparent `512×512` 3D WebP product renders (`internships-suitcase.webp`, `projects-layers.webp`, `events-calendar.webp`, `certificates-credential.webp`), replaced Home `ActiveLearningCard` mascot sticker with crisp `ui-ux-studio.webp` preview thumbnail, updated `Recommended track` (`ai-ml-lab.webp` processor, `AI & Machine Learning`, `"Build, train and evaluate models."`, `8 weeks`), updated `Upcoming event` (`skillinf-build-sprint.webp` trophy, `"Weekend Sprint · Online"`, `"Prize details to be announced"`, removed `"Demo event"` clutter), and kept zero non-matching domain substitution (`undefined` -> branded `Sparkles` panel).
- **Post-Final-Edit Checks:**
  - `npm run typecheck`, `npm run lint`, and `npm run build` (`HomeScreen` `3.30 kB`, `cards` `20.44 kB`): exit code `0`.
  - `onboarding-home-audit.mjs` across all 6 viewports (`360×800`, `390×844`, `412×915`, `768×1024`, `1366×768`, `1440×900`): `errors: 0`, `overflowX: 0`, `homeOverflowY: 0`, `navGapPx: 8–10`, `ellipsized: []`, `brokenImgs: []`.
  - `impeccable detect --json` on modified `src/` files: `[]`.
  - `npx --yes transitions-agent --json`: `score: 100`, `grade: "smooth"`, `77` scanned files.
  - `@chandra14/facet-check "http://127.0.0.1:5176/?screen=home" -d phones`: `6 devices · 0 errors · 0 warnings`.
