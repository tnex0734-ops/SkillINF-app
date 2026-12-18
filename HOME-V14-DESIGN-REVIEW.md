# HOME-V14-DESIGN-REVIEW.md — Pre-Implementation Read-Only Audit

**Date:** December 18, 2026  
**Scope:** Skillinf `Home` screen (`src/screens/HomeScreen.tsx`), `EventBannerCarousel.tsx`, `ContinueLearningOverlay.tsx`, `DeviceShell.tsx`, `AppStateContext.tsx`, `src/styles/tokens.css`, and `skillinf_home_v14_handoff/` (`HOME-STATE-COMPARISON.png`, `current-active-home.webp`, `ai-project-weekend-bg.webp`).

---

## 1. Phase 0 — Root-Cause Trace (Inspected Code, Assets & Live DOM)

1. **Why the Event Banner Was Visually Cropped / Obscured:**
   - Look at `references/current-active-home.webp` and `src/components/cards/EventBannerCarousel.tsx` (`L202–239`): a dark floating carousel controller (`134 × 46px`, `< • • • >`) sits at `absolute right-4 bottom-3 z-30` directly on top of the lower-right event artwork and forces `pr-[152px]` plus narrow `max-w-[68%–78%]` copy bounds. That pushed `"Prize details to be announced"` onto its own extra line (`212px` total height at `320–390px` vs. the `168–184px` target) and clipped/collided with the artwork corner.
   - `evt-ai-weekend` (`AI Project Weekend`, `Workshops · Hybrid`) was still pointing to `/assets/events/ai-ml-challenge-cover.webp` instead of the supplied text-free `/assets/event-banner/ai-project-weekend-bg.webp` (`skillinf_home_v14_handoff/assets/event-banner/ai-project-weekend-bg.webp`).
   - Interactive semantics (`L115–120` & `L182–196`): both banner body button and CTA button call identical `onOpenEvent(activeEvent)`, rather than giving the CTA an explicit registration-flow focus when `registrationState === 'open'`.

2. **Why No Active Learning Felt Like It Reserved Dock Space:**
   - `src/styles/tokens.css` (`L390–400`) unconditionally sets `.device-screen__content--home { padding-bottom: calc(156px + env(safe-area-inset-bottom, 0px)); overflow-y: hidden; gap: 12px; }`.
   - Measured pre-edit DOM via `.agents/skills/turtleneck-ui/scripts/measure.js` at `http://127.0.0.1:4173/?screen=home-empty-learning` confirmed `computedPaddingBottom` remained `"146px"` (`156px` at `1366×768`) even when `[data-continue-overlay]` was absent, while tight `12px` vertical rhythm left `192px–323px` of empty vertical void between `Recommended track` and `.floating-nav` across `360–412px` widths.
   - Setting `overflow-y: hidden` on `.device-screen__content--home` violates V14's short-viewport fallback rule (*"allow natural scrolling rather than clipping"*).

3. **Why Continue Learning Clipped at `320px` and Diverged from V14 Copy Spec:**
   - `ContinueLearningOverlay.tsx` (`L35–36`, `L135–159`) shows `"UI/UX Design"` / `"Mod 02 · Safe Areas"` instead of `"Continue learning"` + `"UI/UX Design · Module 02"`, and packs three right-hand controls (`Continue`, `Minimize` chevron, `Dismiss` X).
   - At `320×720` stress width, the third control (`Minimize` 44px) starved the text column, causing `turtleneck-ui/measure.js` to flag truncation: `"Mod 02 · Safe Areas"` clipped (`107px` shown vs `116px` full).

---

## 2. Mandatory Turtleneck Reviews (Read-Only)

### A. `/turtleneck` — Full Usability Review
**Task:** On Skillinf Home, a student scans the featured event, opens details or starts registration, explores Quick Access or Recommended Track, and resumes active learning (or dismisses and later restores the shortcut) without confusion across phone (`320–412px`) and desktop preview (`1366×768`).
**Checked:** `HomeScreen.tsx`, `EventBannerCarousel.tsx`, `ContinueLearningOverlay.tsx`, `EventsScreens.tsx`, `MyWorkScreens.tsx`, `contrast.mjs`, live DOM (`http://127.0.0.1:4173/?screen=home` & `home-empty-learning`).

**What to keep**
- Clean 5-tab floating bottom navigation with lime active pill keeps primary destinations unambiguous without adding top-header clutter.
- Genuine demo labeling (`Sample Weekend Sprint`, `Prize details to be announced`) avoids fake urgency or invented dates.

**Findings**
1. **Major · Floating carousel controller obscures banner art and cramps copy**
   - **Where:** `EventBannerCarousel.tsx:202–238` (`bottom-3 right-4`, `134 × 46px` dark pill).
   - **Impact:** Visually overlaps the right-side illustration and steals bottom row space from the CTA/date area.
   - **Fix:** Remove arrows, dots, and floating controller pill; keep touch horizontal swipe + `onKeyDown` arrow support + non-visual SR hint when multiple events exist. **Done when:** Zero visual arrow/dot controls exist inside the banner and `AI Project Weekend` art is completely unobstructed.
2. **Major · No-active-learning still reserves dock-sized bottom inset (`146–156px`)**
   - **Where:** `src/styles/tokens.css:399` (`.device-screen__content--home`).
   - **Impact:** Scroll container locks `overflow-y: hidden` and keeps dock padding when `hasActiveLearning` is `false`.
   - **Fix:** Scope dock bottom padding strictly to `.device-screen--has-continue-overlay .device-screen__content--home`, reset inactive `padding-bottom` to nav clearance (`92px + safe-area`), and allow `overflow-y: auto`. **Done when:** `computedPaddingBottom` matches nav-only clearance (`~92px`) whenever the overlay is absent.
3. **Major · Continue Learning overlay truncates subtitle at `320px` & splits focus across 3 right buttons**
   - **Where:** `ContinueLearningOverlay.tsx:101–159` and `320×720` capture.
   - **Impact:** Extra `Minimize` button shrinks available text width to `107px`, truncating module text (`"Mod 02 · Safe Ar..."`) and weakening `"Continue learning"` scannability.
   - **Fix:** Show `"Continue learning"` + live `"UI/UX Design · Module 02"` (concise `"UI/UX Design · Mod 02"` below `355px`), keep `[Continue]` + accessible `44×44px` `[Dismiss]` only, and route dock body cleanly (`My Work`) separately from `Continue` (`Lesson Detail`). **Done when:** Zero text ellipsis at `320×720` and dock height sits within `68–76px`.
4. **Minor · Event banner surface and CTA perform indistinguishable navigation**
   - **Where:** `EventBannerCarousel.tsx:117,184` and `EventsScreens.tsx`.
   - **Fix:** Surface click opens `EventDetail`; `Register` CTA when `open` focuses/scrolls directly to the registration section on `EventDetail`. **Done when:** Both `<article>` hit targets stay `>= 44px`, un-nested, and cleanly differentiated.
5. **Minor · Recommended Track lacks `View all` shortcut shown in V14 spec**
   - **Where:** `HomeScreen.tsx:99`.
   - **Fix:** Add `View all` (`>= 44px` hit target) opening `internship-results`. **Done when:** `View all` navigates cleanly to Explore Internship Results.

**Contrast Check (`scripts/contrast.mjs`, unrounded WCAG ratios):**
- `#F5F2E8` on `#0B2B1E`: `13.600:1` (Pass AAA)
- `#DDF69C` on `#0B2B1E`: `12.866:1` (Pass AAA)
- `#D4E1CD` on `#0B2B1E`: `11.208:1` (Pass AAA)
- `#B9C8B2` on `#0B2B1E`: `8.681:1` (Pass AAA)
- `#071F16` on `#B9ED49`: `12.553:1` (Pass AAA)
- `#1C2921` on `#FBFAF4`: `14.463:1` (Pass AAA)
- `#526056` on `#FBFAF4`: `6.343:1` (upgraded from muted `#66736A` `4.753:1`)

---

### B. `/turtleneck-ui` — Full Craft & Measurement Review
**Task:** Verify spacing, height discipline, typography alignment, zero collision, and zero unwanted truncation across `320×720`, `360×800`, `390×844`, `412×915`, and `1366×768` using `.agents/skills/turtleneck-ui/scripts/measure.js`.

| Screen / Width | Banner H | Pager Pill Over Art | Overlay H | Nav Top | `padding-bottom` | Clipped In App |
|---|---|---|---|---|---|---|
| `home` `320×720` | `212px` | Yes (`134×46px`) | `66px` | `648px` | `146px` | `1` (`Mod 02 · Safe Ar...` `107/116px`) |
| `home` `360×800` | `212px` | Yes (`134×46px`) | `66px` | `728px` | `146px` | `0` |
| `home` `390×844` | `212px` | Yes (`134×46px`) | `66px` | `772px` | `146px` | `0` |
| `home` `412×915` | `196px` | Yes (`134×46px`) | `66px` | `843px` | `146px` | `0` |
| `home` `1366×768` | `204px` | Yes (`134×46px`) | `66px` | `677px` | `156px` | `0` |
| `home-empty-learning` `390×844` | `212px` | Yes (`134×46px`) | `null` | `772px` | `146px` (Stale!) | `0` (`236px` void below track) |

**Measured Craft Fixes Needed:**
1. Banner height `212px` at `390px` exceeds the `168–184px` target due to controller pill width forcing premature wrapping -> removing controller pill and refining padding reduces height to `~172–184px`.
2. `computedGap: "12px"` huddles sections upward and amplifies the empty-state void (`236px` at `390×844`) -> adjust default rhythm to `16px` (`--si-space-4`) on `>= 740px` viewports while keeping compact fallback only on short viewports (`< 720px`).
3. Replace `overflow-y: hidden` on `.device-screen__content--home` with `overflow-y: auto` (`no-scrollbar`) + dynamic dock clearance class `.device-screen--has-continue-overlay`.
4. Ensure fonts verified loaded (`Instrument Serif: true`, `Inter: true` in `document.fonts.check`), `smallTargetsInside === 0` (`>= 44px`).

---

### C. `/turtleneck-deslop` — Full Purpose Test Table
**Scope:** Complete Home screen across Active & No-Active states.

| # | Detail & Where | Pattern | Job & Evidence | Verdict |
|---|---|---|---|---|
| 1 | Floating dark `< • • • >` pager pill (`EventBannerCarousel.tsx:202`) | Redundant chrome / overlapping controls | Duplicate navigation alongside swipe; covers right artwork | **Cut** |
| 2 | `Featured` prefix badge ahead of category (`EventBannerCarousel.tsx:145`) | Pill stacking | Repeats emphasis already clear from hero card size | **Merge** (render clean single `Workshops` pill + `Hybrid` text) |
| 3 | Minimize chevron inside `ContinueLearningOverlay.tsx:144` | Control bloat on 300px dock | Forces title clipping at `320px` & steals focus from `Continue` | **Cut** |
| 4 | Unconditional `156px` Home bottom padding in `tokens.css:399` | Hardcoded layout slot | Reserves space when dock is unmounted | **Cut** (gate to `.device-screen--has-continue-overlay`) |
| 5 | `BrandMark` centered top header (`HomeScreen.tsx:46`) | Product identity | Establishes Skillinf brand without competing controls | **Keep** |
| 6 | 3D Quick Access icon tiles (`Internships`, `Projects`, `Events`, `Certificates`) | Core task shortcuts | Distinct routes, zero truncation | **Keep** |

---

## 3. Multi-Skill Check & Prototype Divergence (`Emil Prototype`, `Impeccable`, `Frontend Design`)

### Structural Prototype Comparison (`Prototype` + `Emil Design Eng`)

| Component | Variant A (Chosen) | Variant B (Rejected) | Why Variant A Fits Skillinf Best |
|---|---|---|---|
| **Event Banner Navigation** | Borderless full-width swipeable `<article>` (`drag="x"`, keyboard arrow keys + `.sr-only` instructions, zero visible arrows/dots), `Workshops · Hybrid` header, left safe contrast gradient, right `ai-project-weekend-bg.webp` | Subtle small swipe indicator strip below card | Matches `HOME-STATE-COMPARISON.png` & V14 Phase 2 (`"Remove all dots / arrows"`) without adding vertical chrome below the hero |
| **Continue Learning Dock** | Compact `~70px` dark-forest pill above nav (`[BookOpen]` + `"Continue learning"` / live `"{domain} · Module 02"` + progress line & `%` + lime `Continue` + `44px` `X`), left body opens `My Work`, CTA opens `Lesson Detail` | Expandable drawer/minimized pill toggle | Keeps `Continue` immediately scannable, prevents `320px` truncation, avoids competing icon buttons (`Swiggy Live Activity` constraint rule) |
| **No-Active-Learning Home** | Identical single `Recommended track` (`+ View all ->`), `16px` natural section rhythm, `padding-bottom: calc(92px + safe-area)` (no dock spacer) | Showing 2 stacked tracks only when inactive | Preserves visual consistency with `HOME-STATE-COMPARISON.png` and prevents card-wall repetition between states |

### Additional Skill Checklist Verified Read-Only
- **Frontend Design & Impeccable (`craft-floor.md`):** Avoid ALL-CAPS eyebrows directly above headings (prevent `kicker-above-heading` slop); declare card elevation once (`shadow` OR `border`, not stacked ghost border+shadow); preserve `-0.02em` tracking on `Instrument Serif` banner `<h1>` and `Inter` body text.
- **Break UI & Mobile Native & Fix Layout Shift:** Ensure explicit `width`/`height` on `ai-project-weekend-bg.webp` (`640×360` / `16:9` aspect), test `320×720` with long copy, keep `touch-action: pan-y` on swipe surface, gate hover rules to `@media (hover: hover) and (pointer: fine)`, never set `transition: all`.
- **UI/UX Pro Max & Vercel Web Interface Guidelines:** Ensure non-nested semantic HTML buttons inside `<article>`, `aria-live="polite"` announcements on swipe & toast updates, visible `:focus-visible` outlines (`#B9ED49` on dark / `#1D6844` on light), and `tabular-nums` (`font-mono-num`) on live completion percentage.
