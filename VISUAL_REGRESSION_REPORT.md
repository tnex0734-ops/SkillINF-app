# SKILLINF — VISUAL REGRESSION REPORT

**Target URL:** `http://127.0.0.1:5176/`  
**Scope:** Multi-device comparison across 14 explicit viewports (7 phones, 3 tablets, 4 desktops), Facet device presets, and Transitions.dev motion audit.

---

## 1. Before vs. After Visual Regressions Fixed

| Screen / Area | Viewport(s) | Before Screenshot | After Screenshot | Observed Improvement |
|---|---|---|---|---|
| **Home (Short Phone Fit & Truncation)** | `320×568` (`iphone-5`) | `test-results/audit-before/home_320x568.png` | `test-results/audit-after/home_320x568.png` | Quick Access titles (`Internshi...`, `Certifica...`) no longer truncate; `@media (max-height: 700px)` restores vertical scrolling below FloatingNav so Upcoming Event is reachable. Zero overflow at `360×800`, `390×844`, `412×915`. |
| **Touch Tablets (`iPad` & `iPad Pro`)** | `744×1133`, `768×1024`, `820×1180`, `1024×1366` | `test-results/audit-before/home_1024x1366.png`, `facet-tablets/ipad.png` | `test-results/audit-after/home_1024x1366.png`, `home_768x1024.png` | Desktop Screen Explorer no longer intrudes on portrait `1024×1366` coarse-pointer touch screens; `.floating-nav` caps at `440px` centered; tablet body centers at `560px` max width. |
| **Home Typography, Hit Area & Image Sizing** | All `phones` & `tablets` | `test-results/facet-phones-home.json` (`30` warnings, `2` info tiers) | `test-results/facet-after-phones-home.json` (`0` errors, `0` warnings, `0` info) | Raised micro-captions from `11–11.5px` to `12px`, raised `"Continue"` CTA from `42px` to `44px`, and added explicit `width`/`height` on `InfiCharacter` `<img>`. |
| **Connect 5-Card Stack & Feedback Polish** | `360×800`, `390×844`, `1366×768` | `test-results/audit-28-before/connect.png` (2 rear cards, verbose instructions, oversized tab pill) | `test-results/audit-28-after/connect.png`, `connect_360x800.png`, `connect_1366x768.png` | Resized `Discover peers \| Connections` segmented control (`40px` pill), removed swipe text/arrows keeping `"4 left"`, added 5-layer multi-card fan stack (4 rear cards), and shortened `"Full profile >"` so zero narrow-card clipping remains. |
| **Connect Discovery Tap Target** | All 14 Viewports | `test-results/facet-connect-matrix.json` (`9` WCAG errors: `106 × 18px`) | `test-results/facet-final-connect.json` (`0` errors, `4` badge warnings only) | Upgraded `"Full profile"` button to `min-h-[28px] px-2` rounded pill hit zone, clearing WCAG 2.5.8 `24×24px` minimum. |
| **Mobile Chat / Dev Toolbar Interception** | `390×844` Chat & Infi Guide | Journey 5 blocked (`<agentation-toolbar>` intercepted `Send message`) | Clean pass on Journey 5 (`Looking forward to collaborating!`) | Scoped dev `<Agentation />` mount strictly to desktop preview (`(min-width: 901px) and (pointer: fine)`). |
| **Motion Polish (`transitions-agent`)** | Global (`48` files) | `Motion score 90 / 100` (`ContextualInfiFab` scale/exit, `Toast` close speed) | `Motion score 100 / 100 (smooth)` | Added `<AnimatePresence>` asymmetric `350ms` enter / `250ms` exit with `scale: 0.97` on `ContextualInfiFab` and `350ms / 250ms` asymmetric toast timing in `DeviceShell`. |

---

## 2. Explicit 14-Viewport Playwright Matrix (`http://127.0.0.1:5176/?screen=home`)

| Device Profile | Class | `overflowX` | `overflowY` | Home Scroll Diff | Screen Explorer | Frame Clipping |
|---|---|---:|---:|---:|---|---|
| `320×568` (`iphone-5`) | Phone | `0` | `0` | `83` *(enabled `<700px`)* | `none` | `false` (`320×568`) |
| `360×800` (`android-360x800`) | Phone | `0` | `0` | `0` | `none` | `false` (`360×800`) |
| `375×812` (`iphone-13-mini`) | Phone | `0` | `0` | `0` | `none` | `false` (`375×812`) |
| `390×844` (`iphone-14`) | Phone | `0` | `0` | `0` | `none` | `false` (`390×844`) |
| `393×852` (`iphone-16`) | Phone | `0` | `0` | `0` | `none` | `false` (`393×852`) |
| `412×915` (`android-412x915`) | Phone | `0` | `0` | `0` | `none` | `false` (`412×915`) |
| `430×932` (`iphone-16-plus`) | Phone | `0` | `0` | `0` | `none` | `false` (`430×932`) |
| `768×1024` (`ipad-portrait`) | Tablet | `0` | `0` | `0` | `none` | `false` (`768×1024`) |
| `820×1180` (`ipad`) | Tablet | `0` | `0` | `0` | `none` | `false` (`820×1180`) |
| `1024×1366` (`ipad-pro-13`) | Tablet | `0` | `0` | `0` | `none` | `false` (`1024×1366`) |
| `1280×720` (`desktop-1280x720`) | Desktop | `0` | `0` | `0` | `flex` | `false` (`318×688`) |
| `1366×768` (`chromebook`) | Desktop | `0` | `0` | `0` | `flex` | `false` (`340×736`) |
| `1440×900` (`desktop-1440x900`) | Desktop | `0` | `0` | `0` | `flex` | `false` (`390×844`) |
| `1920×1080` (`desktop-1080p`) | Desktop | `0` | `0` | `0` | `flex` | `false` (`390×844`) |

---

## 3. Repeatable Test Artifacts Added
- [tests/ui-responsive/skillinf-home.spec.ts](file:///c:/Users/TNEX/OneDrive/Desktop/skillinf/tests/ui-responsive/skillinf-home.spec.ts) (`ui-responsive-testing-skill` v2 6-test grouped matrix)
- [tests/ui-responsive/qa-run-config.json](file:///c:/Users/TNEX/OneDrive/Desktop/skillinf/tests/ui-responsive/qa-run-config.json)
- Run command (with `--workers=1` once `@playwright/test` runner is installed):
  `npx playwright test tests/ui-responsive/skillinf-home.spec.ts --workers=1`

---

## 4. V10 Global Restructuring Visual Comparison (`test-results/ss/`)

| Screen | V10 Restructuring Applied | Visual Evidence Verified |
|---|---|---|
| **03 Sign In** | Separated `"Fill sample credentials (Demo)"` outside the white login card | `test-results/ss/03-sign-in.png` |
| **07 Journey Dashboard** | Compressed completed steps (`1. Explore`, `2. Apply`) and highlighted active Step `3. Learn` | `test-results/ss/07-dashboard.png` |
| **08 Explore** | Excluded duplicate `UI/UX Design` card right beneath `Featured · UI/UX Design` | `test-results/ss/08-explore.png` |
| **10 Internship Detail** | Compacted top hero `CardMedia` (`aspect="compact"`) & shared `@layer components` `144px` FAB clearance | `test-results/ss/10-internship-detail.png` |
| **11 Application Status & 17 Review Feedback** | Moved prototype state toggles cleanly below primary actions & stripped raw backticks from hint prose | `test-results/ss/11-application-state.png`, `test-results/ss/17-review-feedback.png` |
| **12 My Work & 13 Learning Module** | Used compact horizontal `ProjectShowcaseCard` (`thumb`) and demoted passive `Completed`/`Previewable` pill noise | `test-results/ss/12-my-work.png`, `test-results/ss/13-learning-module.png` |
| **18 Events & 23 Infi Guide** | Trimmed repeated prototype caveats so events & contextual prompt chips breathe cleanly | `test-results/ss/18-events.png`, `test-results/ss/23-infi-guide.png` |
| **24 Certificate Wallet & 25 Detail** | Differentiated earned `credential-seal.webp` from active track art (`uiux-design.webp`) and removed mascot clutter inside official credential frame | `test-results/ss/24-certificates.png`, `test-results/ss/25-certificate-detail.png` |
| **27 Notifications** | Replaced stamped `New` badges with crisp `8px` unread indicator dot + `· Unread` metadata | `test-results/ss/27-notifications.png` |

---

## 5. V11 Targeted Visual QA (Home, Internship Tracks & My Work)

| Screen | Visual Fixes Verified Across `360×800` – `1536×730` | Evidence (`test-results/v11/`) |
|---|---|---|
| **06 Home** | Top greeting safe-area air; full-width `UI/UX DESIGN INTERNSHIP` + `MODULE 02` single-line eyebrow (`@container device` scale prevents truncation even on `1536×730` `322px` frame); restrained UI thumbnail right-aligned; optically centered `min-w-[108–116px]` `Continue ->` button; equal 2-column Quick Access tiles (`clippedOrWrapped: false`); lower Home unchanged with `homeOverflowY: 0`. | `home-360x800.png`, `home-390x844.png`, `home-1440x900.png`, `home-1536x730.png` |
| **09 Internship Tracks** | Clean `Back` + `Internship tracks` header (removed `Refresh` and `6 sample programmes`); crisp search input; separated icon-only `Bookmark` saved filter (`12px` count) + horizontally scrollable ordered domain chips with right scroll fade; removed track-duration helper note; streamlined `InternshipCard` hierarchy without `Accepted (Demo)` or outcome prose clutter. | `tracks-360x800.png`, `tracks-390x844.png` |
| **12 My Work** | Replaced hero mascot with bespoke `public/assets/my-work/ui-design-system-hierarchy.webp` studio art; full-width single-line `ACTIVE WORKSPACE · WEEK 2`; moved `View all lessons >` cleanly into `Current workspace` header; right-aligned `Continue lesson ->`; elevated `Project & Review` above `This week's checklist`; replaced blank circles with `BookOpen`, `ClipboardCheck`, `PanelsTopLeft`, and `CheckCircle2` completed tiles; removed `Certificate Wallet` section cleanly. | `my-work-360x800.png`, `my-work-390x844.png`, `my-work-390x844-scrolled.png`, `my-work-1366x768.png` |
