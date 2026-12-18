# HOME-V14-VISUAL-REGRESSION.md — Before vs. After Visual Inspection

**Date:** December 18, 2026  
**Screenshot Directories:**
- Before captures: `test-results/v14-home/before/` (`home-320x720.png`, `home-empty-learning-390x844.png`)
- After captures: `test-results/v14-home/after/` (`home-{320x720,360x800,390x844,412x915,1366x768}.png`, `home-empty-learning-{320x720,360x800,390x844,412x915,1366x768}.png`, `home-swiped-slide2-390x844.png`, `home-updated-progress-390x844.png`, `home-dismissed-390x844.png`)
- Facet captures: `test-results/facet-v14-home/` & `test-results/facet-v14-empty/`

---

## 1. Visual Regression Fixes Verified by Screenshot Inspection

| Area | Pre-V14 Defect Observed (`before/`) | Post-V14 Verified Visual Result (`after/`) |
|---|---|---|
| **Event Banner Controller Overlap** | Floating `134 × 46px` dark `< • • • >` pill sat directly over the right event artwork and pushed banner height to `212px`. | Entire floating controller panel removed (`EventBannerCarousel.tsx`). `AI Project Weekend` displays `ai-project-weekend-bg.webp` unobstructed (`184px` height at `390×844` / `412×915`), with `Workshops` + `Hybrid`, 2-line title/summary, single-line `Sample Saturday Session · Seats open (Demo)` (on `>=390px`), and unambiguous `Register ->` pill. |
| **Banner Drag & Decode Stability** | Cold browser contexts with `decoding="async"` intermittently painted dark canvas on first frame at `320×720` / `1366×768`; dragging could fire a click on release. | Switched hero artwork to `decoding="sync"` and added `wasDraggedRef` drag guard. Inspected captures across `320×720`, `360×800`, `390×844`, `412×915`, and `1366×768` confirm consistent, crisp 3D chip framing behind the directional forest scrim. |
| **Continue Learning Dock (`320px` & Desktop)** | Had 3 right-side buttons (`Continue`, `Minimize`, `Dismiss`), clipping `"Mod 02 · Safe Ar..."` at `320×720` and showing `"UI/UX Design"` instead of `"Continue learning"`. Also missed `max-height: 760px` desktop rule at `1366×768`. | Displays `<BookOpen />` + `"Continue learning"` + `"UI/UX Design · Module 02"` (`Mod 02` below `350px`) + thin progress track + live `33%` (`67%` verified after completion) + `Continue` + `44×44px` `X` at `70px` height with **zero text clipping** at `320×720` and `20px` separation (`591px` vs `611px`) on `1366×768`. |
| **No-Active-Learning Space Reclamation** | Mobile CSS override (`146px` bottom padding) and compressed `12px` section rhythm left an apparent dock-sized gap (`236px` at `390×844`) even when `hasActiveLearning` was `false`. | Dock clearance `.device-screen--has-continue-overlay` applies `168px` (`144px` desktop) padding ONLY when overlay is visible; `home-empty-learning` and `dismissed` states immediately drop back to nav clearance (`92px` mobile / `84px` desktop) alongside balanced `16px` section rhythm and `View all ->` beside `Recommended track`. |

---

## 2. Visual Verification Evidence Checklist

- Inspected `home-320x720.png` & `home-empty-learning-320x720.png`: zero `...` ellipsis inside `Continue learning` or `UI/UX Design · Mod 02`, balanced Quick Access icons, clear dock above nav.
- Inspected `home-360x800.png` & `home-empty-learning-360x800.png`: zero scrollbar, sharp contrast, crisp spacing.
- Inspected `home-390x844.png` & `home-empty-learning-390x844.png`: exact `184px` event banner height, clean directional scrim keeping `· Seats open (Demo)` legible over dark emerald, calm breathing whitespace in empty learning state.
- Inspected `home-412x915.png` & `home-empty-learning-412x915.png`: zero right-edge text bleed into highlights, consistent padding.
- Inspected `home-1366x768.png` & `home-empty-learning-1366x768.png`: entire `390:844` frame centered without outer page scrollbars; zero collision between `Recommended track`, `Continue learning`, and `FloatingNav`.
- Inspected interactive captures (`home-swiped-slide2-390x844.png`, `home-updated-progress-390x844.png`, `home-dismissed-390x844.png`): horizontal drag displays `Skillinf Build Sprint`, completing Lesson 02 reflects `67%`, and dismissing shows toast `"Continue bar hidden · Restore in My Work"` while reclaiming bottom padding cleanly.
