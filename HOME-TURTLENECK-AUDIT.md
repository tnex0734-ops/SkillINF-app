# HOME-TURTLENECK-AUDIT.md — Skillinf V13 Home Screen Read-Only Review

**Audit Method:** Read-only evaluation using [turtleneck](.agents/skills/turtleneck/SKILL.md), [turtleneck-ui](.agents/skills/turtleneck-ui/SKILL.md), and [turtleneck-deslop](.agents/skills/turtleneck-deslop/SKILL.md), grounded in live Chromium screenshots (`test-results/v13-home/before/home-{360x800,375x812,390x844,412x915,1366x768}.png`), `turtleneck-ui/scripts/measure.js` DOM telemetry, and `turtleneck/scripts/contrast.mjs` checks. Zero application source code was edited during this audit.

---

## 1. Turtleneck — Full Usability Review

**Task:** A new or returning Skillinf student opens **Home** on phone or scaled desktop preview to discover featured upcoming events, jump to core sections (`Internships`, `Projects`, `Events`, `Certificates`), inspect a recommended track, and resume active learning without losing screen space. **Checked:** `src/screens/HomeScreen.tsx`, `src/components/cards/{EventBannerCarousel,OpportunityCards,LearningAndProjectCards,EventAndCredentialCards}.tsx`, `src/components/BrandMark.tsx`, `src/styles/tokens.css`, `src/state/AppStateContext.tsx`; rendered at `360×800`, `375×812`, `390×844`, `412×915`, `1366×768`.

**First fix or result:** The existing gateway order hides **Continue Learning** inside static document flow and limits event banner interaction strictly to its CTA pill; lifting `ContinueLearning` into a dismissible/minimizable contextual overlay and making the entire banner interactive resolves both without breaking `0px` viewport fit.

**What to keep**
- Single-viewport `0px` scroll fit across `360×800`, `375×812`, `390×844`, `412×915`, and `1366×768` (`homeOverflowY: 0`, `overflowX: 0`).
- Contrast floor across core light/dark pairs measured via `contrast.mjs`: `#66736A`/`#FBFAF4` (`4.753:1`), `#435247`/`#F5F2E8` (`7.391:1`), `#DDF69C`/`#0B2B1E` (`12.866:1`), `#B9C8B2`/`#0B2B1E` (`8.681:1`).

**Findings**
1. **Major — Event banner body is not clickable (`EventBannerCarousel.tsx:134–207`).**
   - **Where:** `EventBannerCarousel` container + cover/copy zone at all viewports.
   - **Impact:** Tapping the event title, date, or artwork does nothing; only the bottom-left `Register`/`View event` pill navigates (`onOpenEvent`).
   - **Fix:** Add an accessible card click target / keyboard handler spanning the banner surface (`role` / full-bleed trigger beneath `z-20` carousel controls with `stopPropagation`). **Done when:** Tapping anywhere on the event banner outside slide arrows opens `event-detail`.
2. **Major — Missing empty-learning Home state & permanent flow lock-in (`HomeScreen.tsx:134–144`).**
   - **Where:** Bottom section of `HomeScreen.tsx`.
   - **Impact:** Even if a student has no active internship/track, Home permanently reserves vertical flow for a static `Continue Learning` card with progress bar; users cannot dismiss or minimize it to reclaim breathing room.
   - **Fix:** Extract `ContinueLearningOverlay.tsx` as a minimizable, session-dismissible, restorable contextual bar floating cleanly above `FloatingNav`, gated by an explicit `hasActiveLearning` / `home-empty-learning` state. **Done when:** Switching to `home-empty-learning` hides the overlay cleanly without empty progress bars or stretched layout gaps.
3. **Major — Carousel previous/next buttons fail 44px touch target floor (`EventBannerCarousel.tsx:228–260`).**
   - **Where:** Bottom-right carousel controls across all 5 measured viewports (`36×44px`).
   - **Impact:** Horizontal tap targets of `36px` violate the `44×44px` minimum floor and crowd the adjacent dot button.
   - **Fix:** Expand prev/next controls to `min-w-[44px] h-11` (`44×44px`), and wire dots so each slide indicator directly selects its slide or opens cleanly without awkward tight hit areas. **Done when:** `measure.js` reports `smallTargets: []` inside `.device-screen`.
4. **Minor — Autoplay timer advances banner while touch users skim (`EventBannerCarousel.tsx:64–87`).**
   - **Where:** `useEffect` interval (`7500ms`) on Home mount.
   - **Impact:** On touch phones without hover, banners can swap while a user reads the title/details unless they actively press/drag.
   - **Fix:** Disable unprompted auto-rotation by default (manual swipe, keyboard arrows, and explicit pagination arrows/dots), or halt permanently upon any touch/interaction. **Done when:** Banner stays stable while reading at rest and responds crisply to swipe/tap/keyboard.
5. **Minor — Home header displays `"Welcome back, Arjun"` + `AS` avatar instead of Skillinf identity (`HomeScreen.tsx:55–67`).**
   - **Where:** Top header of `HomeScreen.tsx`.
   - **Impact:** Duplicates identity while Profile already owns the 5th bottom tab; V13 specification standardizes a centered Skillinf wordmark (`BrandMark`) in Home's header.
   - **Fix:** Replace greeting + avatar with centered `<BrandMark variant="compact" />` respecting `.device-safe-top`. **Done when:** Skillinf logo sits horizontally centered cleanly at the top edge across `360–1366px`.

**Also**
6. **Minor** (`src/styles/tokens.css:648–655`) — Scaled desktop shell container rule lowers `ActiveLearningCard` eyebrow and module badge to `10.5px` at `1366×768`; moving this info to `12px`-minimum `ContinueLearningOverlay` removes the sub-`12px` violation.

**Verdict:** Proceed with V13 Home + `ContinueLearningOverlay` + `home-empty-learning` redesign in Phases 2–6.
**Not checked:** Physical iOS/Android hardware touch/drag ergonomics (verified via Chromium emulation only).

---

## 2. Turtleneck UI — Full Craft & Measurement Review

**Task:** Check spacing, alignment, typography, containment, and touch targets on Home (`360×800`, `375×812`, `390×844`, `412×915`, `1366×768`).
**Checked:** Computed styles via `.agents/skills/turtleneck-ui/scripts/measure.js` + `v13-home-audit.mjs` on rendered DOM before edits.

**What to keep**
- Clean `2×2` Quick Access grid (`gap: 8px`, `min-h-[50px]` tiles, zero horizontal clipping on `"Internships"`, `"Projects"`, `"Events"`, `"Certificates"`).
- `Recommended track` horizontal split (`AI & Machine Learning`, `74×58px` cover artwork, `0px` text clipping).

**Findings**
1. **Major — Carousel arrow targets measure `36×44px` (`EventBannerCarousel.tsx:228–260`).**
   - **Measured:** `w: 36, h: 44` at every audited viewport (`360×800` through `1366×768`).
   - **Fix:** Set `min-w-[44px] h-11` (`44×44px`) on prev/next controls and ensure adequate gap inside the pagination capsule. **Done when:** Zero `smallTarget` entries remain inside `.device-screen` at `360`, `375`, `390`, `412`, `1366`.
2. **Major — Scaled desktop (`1366×768`) renders `10.5px` text on active learning tags (`tokens.css:647–656`).**
   - **Measured:** `measure.js` `smallText`: `span.si-active-eyebrow` (`10.5px`), `span.si-active-moduletag` (`10.5px`).
   - **Fix:** Enforce `12px` text floor (`text-[12px]`) across `ContinueLearningOverlay` and remove `10.5px` `@container` overrides. **Done when:** `measure.js` reports zero sub-`12px` text inside `.device-screen`.
3. **Minor — `.device-screen__content--home` relies on `justify-content: space-between` (`tokens.css:395`).**
   - **Measured:** At `412×915`, vertical spacing expands unevenly between banner (`y~268`), Quick Access (`y~308`), and Recommended Track (`y~480..672`). When `ContinueLearning` moves out of normal flow or is absent (`home-empty-learning`), `space-between` will pin Recommended Track near the bottom nav leaving a huge middle gap.
   - **Fix:** Replace `space-between` with consistent 8pt stack rhythm (`justify-content: flex-start`, `gap: 12px–14px` scaled smoothly) + reserved bottom clearance when `ContinueLearningOverlay` is expanded so empty/dismissed states keep balanced top-down rhythm. **Done when:** Both active-learning Home and `home-empty-learning` align cleanly without mid-screen voids.
4. **Minor — Typographic micro-steps drift between `12px`, `12.5px`, `13px`, `13.5px`, `14px`, `14.5px` (`measure.js` scale output).**
   - **Measured:** `fontSize` reported 6 small adjacent steps (`12, 12.5, 13, 13.5, 14, 14.5, 22`).
   - **Fix:** Standardize Home labels onto crisp Skillinf steps (`12px` metadata/pills, `13px` supporting/subline, `14px` section titles & tile labels, `22–24px` Instrument Serif banner title). **Done when:** `Home` uses <= 4–5 distinct font sizes cleanly.
5. **Minor — Top-right corner clip artifact on Build Sprint cover (`EventBannerCarousel.tsx:150–157`).**
   - **Measured:** Visual inspection of `home-390x844.png` and `home-412x915.png` shows a pale diagonal triangle from the top-right curve of `build-sprint-trophy-banner.jpg`.
   - **Fix:** Adjust crop/framing (`object-[72%_64%] scale-100` or wider right cover width + smooth radial/edge vignette mask) so the dark emerald backdrop blends cleanly up to all card corners. **Done when:** Zero bright corner triangle shows in top-right of slide 1.

**Verdict:** Fix touch-target width (`36px -> 44px`), text floor (`>=12px`), `justify-start` 8pt stack rhythm, cover crop framing, and extract `ContinueLearningOverlay.tsx`.
**Not checked:** Real iOS/Android physical font metric wrapping outside Chromium.

---

## 3. Turtleneck Deslop — Purpose Test Review

**Task:** Audit every element on `Home` (`HomeScreen.tsx` + `EventBannerCarousel.tsx` + `OpportunityCards.tsx`) against V13 requirements (`Calm Dashboard + Event-first + Floating Continue Learning overlay`). **Scope checked:** Rendered `home-360x800.png` through `home-1366x768.png`.

| # | Detail and where | Pattern, if relevant | Job and evidence | Verdict |
|---|---|---|---|---|
| 1 | `"Welcome back, Arjun"` + `AS` avatar (`HomeScreen.tsx:55–67`) | Duplicate navigation identity | Profile is already one tap away in bottom nav tab 5; competes with V13 centered Skillinf branding. | **Replace** with centered `BrandMark`. |
| 2 | Sparkle icon inside `Featured` pill + `Hackathons · Online` (`EventBannerCarousel.tsx:171–178`) | Decorative sparkle badge | `Featured` category is useful only when paired cleanly with category/format; sparkle icon adds generic AI decoration without adding meaning. | **Cut sparkle**, keep clean `Featured · Hackathons` or concise single metadata badge + format. |
| 3 | Static bottom `ActiveLearningCard` (`HomeScreen.tsx:134–144`) | Fixed card occupying permanent canvas | Duplicates `My Work` tab space even when minimized or when user has no active track (`home-empty-learning`). | **Replace** with dismissible, minimizable `ContinueLearningOverlay`. |
| 4 | All-caps `UI/UX DESIGN` + `MODULE 02` pill (`LearningAndProjectCards.tsx:44–50`) | Tracked caps eyebrow + dual badge noise | Shrinks to `10.5px` on desktop; inside compact overlay, clear course title (`UI/UX Design`) + concise module subtitle + `33%` reads cleaner. | **Replace** in `ContinueLearningOverlay`. |
| 5 | Top-right diagonal cream corner sliver on `Build Sprint` slide (`EventBannerCarousel.tsx:156`) | Cropped background artifact | Looks like an accidental corner tear next to rounded card border. | **Fix** framing/gradient edge blend. |
| 6 | Recommended Track `8 weeks` bottom pill + subtitle (`OpportunityCards.tsx:200–211`) | Stacked pill inside compact list row | Keeps useful duration signal cleanly (`AI & Machine Learning`, 1-line outcome, `8 weeks`, arrow). | **Keep**, tighten baseline alignment & badge spacing (`12px` clean pill or inline separator). |
| 7 | Quick Access 4 × `3D` custom icons (`EventAndCredentialCards.tsx:373–394`) | Bespoke product icons on neutral ivory tiles | Zero decorative clutter; crisp 1:1 visual signifiers for the 4 core sections. | **Keep**. |

**Summary:** Checked `7` Home details; proposed `4` targeted cuts/replacements and `3` structural keeps/refinements.
**Verdict:** Replace greeting header with centered `BrandMark`, remove Sparkle decoration & static `Continue` card, fix cover crop, and introduce clean `ContinueLearningOverlay`.

---

## 5. Post-Edit Resolution Status (Verified)
- **Header & hierarchy:** Replaced greeting/avatar/bell header with compact centred `BrandMark`; promoted `EventBannerCarousel` + `Recommended track` + 2×2 `Quick access` above `.floating-nav`.
- **Event banner & carousel:** Removed decorative Sparkles icon and unprompted autoplay, blended top-right trophy corner vignette, added whole-banner click button + `>= 44×44px` prev/dots/next controls hoisted outside `<AnimatePresence mode="popLayout">`.
- **Contextual `ContinueLearningOverlay` & `.device-screen` fix:** Removed conflicting `relative` utility from `.device-screen` in `HomeScreen.tsx` so `.device-screen` spans the full phone frame (`800/844/915/734px`), placing `ContinueLearningOverlay` cleanly at `bottom-[calc(84px+env(safe-area-inset-bottom,0px))]` with `>= 12px` clearance above `.floating-nav` and zero overlap with `Recommended track`.
- **Verified checks:** `npm run typecheck`, `npm run lint`, `npm run build` exited `0`; `tests/ui-responsive/v13-home-audit.mjs` passed across `360×800`, `375×812`, `390×844`, `412×915`, `1366×768` (`homeOverflowY: 0`, `overflowX: 0`, `11/11` interactions passed); `@chandra14/facet-check` passed `6 devices · 0 errors · 0 warnings` for both `?screen=home` and `?screen=home-empty-learning`; `transitions-agent` scored `100` (`"smooth"`).
