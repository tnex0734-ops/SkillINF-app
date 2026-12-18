# HOME-V15-IMPLEMENTATION-PLAN.md — Phase 0 Plan & Phase 1 Read-Only Review

**Date:** December 18, 2026  
**Scope:** Skillinf Home screen (`HomeScreen.tsx`, `EventBannerCarousel.tsx`, `ContinueLearningOverlay.tsx`, `DeviceShell.tsx`, `AppStateContext.tsx`, `MyWorkScreens.tsx`, `src/styles/tokens.css`, `src/data/assets.ts`).

---

## 1. Phase 0 — Architecture Reuse, Data Sources & File Plan

### Files to Modify
- [src/components/cards/EventBannerCarousel.tsx](file:///c:/Users/TNEX/OneDrive/Desktop/skillinf/src/components/cards/EventBannerCarousel.tsx): Rebuild with native CSS `scroll-snap-type: x mandatory` horizontal scroll track (`flex: 0 0 100%` slides), zero arrows/dots/floating controls, zero `Workshops`/`Hybrid`/demo/sample/`Register` chrome, stable banner height (~170–188px), whole-slide click to Event Detail, non-visual keyboard arrow + polite live status announcements, per-event visual backdrop presets (`ai-project-weekend-bg.webp` on deep forest; `skillinf-build-sprint.webp` as contained right object on warm ivory/sage; `feedback-jam.webp` on soft sage), single-event non-carousel branch, and empty-events fallback linking to `events`.
- [src/components/ContinueLearningOverlay.tsx](file:///c:/Users/TNEX/OneDrive/Desktop/skillinf/src/components/ContinueLearningOverlay.tsx): Strip `"Continue learning"`, progress bar, percentage, and `X` dismiss button down to `<BookOpen />` + live course/module subtitle (`"{domain} · Module {nn}"`, concise fallback below `350px`) + `Continue ->` button (`min-h-[44px]`), total height `58–66px` docked immediately above `.floating-nav` ONLY when `hasActiveLearning` is `true`.
- [src/screens/HomeScreen.tsx](file:///c:/Users/TNEX/OneDrive/Desktop/skillinf/src/screens/HomeScreen.tsx): Preserve single data-driven component tree across both states; add compact `Explore more` section strictly below `Recommended track` when `!hasActiveLearning` with two links (`Browse all tracks` -> `'internship-results'`, `Explore projects` -> `'project-brief'`).
- [src/styles/tokens.css](file:///c:/Users/TNEX/OneDrive/Desktop/skillinf/src/styles/tokens.css): Update `.si-continue-overlay` positioning and `.device-screen--has-continue-overlay .device-screen__content--home` bottom clearance for the `58–66px` dock (`148px` mobile / `136px` compact desktop), keeping `92px`/`84px` nav clearance when `!hasActiveLearning`; ensure smooth `.si-snap-carousel` scroll-snap utilities with hidden scrollbars.
- [src/components/DeviceShell.tsx](file:///c:/Users/TNEX/OneDrive/Desktop/skillinf/src/components/DeviceShell.tsx), [src/state/AppStateContext.tsx](file:///c:/Users/TNEX/OneDrive/Desktop/skillinf/src/state/AppStateContext.tsx), and [src/screens/MyWorkScreens.tsx](file:///c:/Users/TNEX/OneDrive/Desktop/skillinf/src/screens/MyWorkScreens.tsx): Cleanly remove obsolete dock-dismiss toggle (`continueOverlayState === 'dismissed'`) since the V15 Continue dock is strictly non-dismissible and solely data-driven by `hasActiveLearning`.

### Components, Assets & Routes Reused
- **Shared Components:** `BrandMark` (centered original logo `h-[30px]`–`h-[32px]`), `QuickAccessTile`, `InternshipListItem` (`compactHome`), `FloatingNav`, `DeviceShell`, `CardShell`.
- **Assets Used:**
  - `public/assets/brand/skillinf-original-logo.webp` & `.png` (`BrandMark`)
  - `public/assets/event-banner/ai-project-weekend-bg.webp` (`AI Project Weekend` dark forest banner)
  - `public/assets/home-covers/skillinf-build-sprint.webp` (`Skillinf Build Sprint` contained right trophy object on warm ivory/sage card)
  - `public/assets/cards/events/feedback-jam.webp` (`Design Feedback Jam` soft sage design craft surface)
  - Existing 3D icons (`QUICK_ACCESS_ICON_ASSETS`) and domain track artwork (`getHomeTrackCover`).
- **Event & Active-Learning Sources of Truth:**
  - Events: `SAMPLE_EVENTS` (`src/data/mockData.ts`). Note: because `mockData.ts` contains no verified calendar `startsAt` timestamps (`dateLabel` only holds placeholder strings `"Sample Weekend Sprint"`, `"Sample Thursday Session"`, `"Sample Saturday Session"`), V15 omits sample/demo strings on the Home banner rather than inventing fake calendar dates or showing `"Sample"` text (`getVerifiedEventDate(evt)` still renders verified `startsAt` dates automatically whenever real date data is provided).
  - Active Learning: `hasActiveLearning`, `activeLearningProgram`, and `ACTIVE_MODULES` derived from `applications[id] === 'accepted'` (`AppStateContext.tsx`).
- **Explore More Routes:** `'internship-results'` (`Browse all tracks`), `'project-brief'` (`Explore projects`), matching `Explore` & `My Work` tabs.

### Responsive Risks
- **320×568 stress case:** Fixed banner `172px` + Quick Access + Recommended Track exceeds `568px`; `.device-screen__content--home` must scroll freely (`overflow-y: auto`) cleanly above the dock/nav without clipping titles or buttons.
- **Scroll-snap carousel (`flex: 0 0 100%`):** Nested touch/pointer scrolling inside `.device-screen` requires `touch-action: pan-x pan-y` compatibility and crisp `scrollIntoView` / `scrollTo` support for `ArrowLeft`/`ArrowRight` keyboard navigation.
- **No-active `1366×768` desktop frame:** Adding `Explore more` cleanly below `Recommended track` must scroll smoothly if height exceeds `646px` (never overlapping `.floating-nav` and never adding outer page scrollbars).

---

## 2. Phase 1 — Read-Only Mandatory Skill Reviews

### A. Turtleneck Usability (`/turtleneck`)
**Task:** Student scans Home for upcoming events, opens event details, checks Quick Access & Recommended Track, and either resumes active learning (via Continue dock) or discovers tracks/projects (`Explore more`).
**Checked:** `HomeScreen.tsx`, `EventBannerCarousel.tsx`, `ContinueLearningOverlay.tsx`, `mockData.ts`, `tokens.css`, live captures in `test-results/v15-home/before/`.
**Findings:**
1. **Banner CTA/pill noise delays scanning:** Eight competing visual items on the banner (`Workshops`, `Hybrid`, `Sample Saturday Session`, `· Seats open (Demo)`, `Register`) split focus from title + short benefit and repeat Sample copy banned by V15.
2. **Dock bloat & dismiss control:** `"Continue learning"`, progress bar, `33%`, and `X` add 2 unnecessary action lines + an extra icon button (`58–66px` target exceeded at `70px`); simplifying strictly to course/module context + `Continue ->` makes resumption unmistakable.
3. **Empty bottom void on `home-empty-learning`:** `174px–433px` trailing void (`360–768px` widths) makes Home feel truncated instead of guiding the student into `Explore more`.

### B. Turtleneck UI Measured Craft (`/turtleneck-ui`)
**Pre-V15 Measurements (`test-results/v15-home/before/`):**
- `home` `360×800`: `bannerH: 204px`, `overlayH: 70px`, `recBottom: 554px`, `navTop: 728px`.
- `home` `390×844`: `bannerH: 184px`, `overlayH: 70px`, `recBottom: 534px`, `navTop: 772px`.
- `home` `320×568`: `homeScrollH: 710px > 568px`, scrolls naturally (`overflowX: 0`).
- `home-empty-learning` blank gap below `Recommended track`: `174px` (`360×800`), `238px` (`390×844`), `309px` (`412×915`), `90px` (`1366×768`).
**Targets:** Keep centered logo `h-[30px]`–`h-[32px]`, Event Banner `~172–188px` across slides with stable height (`scroll-snap-type: x mandatory`, `flex: 0 0 100%`), dock `58–66px` (`min-h-[44px]` Continue pill), and `Explore more` cleanly clearing `.floating-nav`.

### C. Turtleneck Deslop (`/turtleneck-deslop`)

| Detail | Job / Evidence | Verdict |
|---|---|---|
| `Workshops` / `Hybrid` badges on banner | Redundant chrome; Event Detail holds modality/category | **Cut** |
| `Sample Saturday Session` / `Seats open (Demo)` | Demo placeholder clutter banned on Home banner | **Cut** |
| Banner `Register ->` button | Competes with full-card tap target to Event Detail | **Cut** |
| Visible banner arrows / dots | Clutter art/bottom region; manual swipe + keyboard/SR handles paging | **Cut** |
| `"Continue learning"`, progress bar, `%`, `X` on dock | Redundant status/chrome in compact shortcut pill | **Cut** |
| Centered `BrandMark`, 2×2 Quick Access, neutral `Recommended track`, 5-tab `FloatingNav` | Core brand & task navigation | **Keep** |
| `Explore more` (`Browse all tracks`, `Explore projects`) on `!hasActiveLearning` | Replaces `174–309px` blank void with high-value discovery | **Add (No-Active Only)** |

### D. Prototype Divergence (`Emil Prototype`, `Frontend Design`, `Impeccable`)
- **Event Slide Layout Prototype Comparison:**
  - *Option A (Uniform full-bleed dark gradient for all 3 slides):* Works cleanly for `ai-project-weekend-bg.webp`, but stretches contained trophy art `skillinf-build-sprint.webp` and `feedback-jam.webp` awkwardly.
  - *Option B (Tailored palette + composition per artwork, chosen):* Deep forest ground + right negative-space blend for `ai-project-weekend-bg.webp`; warm ivory surface + contained rounded `skillinf-build-sprint.webp` trophy frame on right (`#0B2B1E` text); soft sage ground (`#E6EFE4`) + `feedback-jam.webp` studio art on right (`#0B2B1E` text) — every slide locks a uniform `min-h-[172px]` (`~174–186px`) container with high WCAG text contrast.
- **Continue Dock Layout Comparison:**
  - *Option A (`58–64px` single-row pill: `[BookOpen] UI/UX Design · Module 02` + `[Continue ->]`)* vs *Option B (Two-line stacked pill without bar):* Option A fits single-line cleanly (`min-h-[58px] py-1.5`), avoids vertical bulk, and fits inside `58–66px` budget (`min-width: 0` + `truncate` only on extreme narrow widths while keeping complete full `aria-label`).
