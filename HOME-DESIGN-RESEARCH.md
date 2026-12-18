# HOME-DESIGN-RESEARCH.md — Skillinf V13 Home Screen Research

**Date:** December 18, 2026  
**Scope:** Real-world mobile pattern study for compact centered headers, event-first banners, quick-access grids, calm recommendations, and Swiggy-style contextual bottom overlays — plus multi-variant prototyping comparisons (`Emil Design Eng` + `Prototype`).

---

## 1. Real-World Product & Reference Study

> **Research Integrity Note:** Where Mobbin search/glossary or category filters lead to account-gated app screenshots (`mobbin.com/apps/...`), only publicly visible pattern categories, glossary descriptions, and documented live public product behaviors are recorded here — no gated screens are fabricated.

1. **Mobbin — Bottom Sheets, Trackers & Event Discovery Patterns** (`https://mobbin.com/glossary/bottom-sheet`, `https://mobbin.com/`)
   - *Observed pattern principle:* Native mobile apps reserve fixed floating bars directly above primary bottom navigation for transient or active-session status (live orders, ongoing sessions, audio mini-players), separating persistent browsing navigation from contextual task resumption.
   - *Skillinf adaptation:* Move `Continue Learning` out of static Home flow into `ContinueLearningOverlay` anchored cleanly above `.floating-nav` on Home only when `hasActiveLearning` is active and undismissed.

2. **Swiggy — Floating Active-Order Status Card Above Bottom Navigation** (`https://www.swiggy.com/`)
   - *Observed pattern principle:* Compact horizontal rectangle pinned right above the bottom tab bar with a single left status icon, concise primary title + secondary state subline, progress/status indicator, and clear expansion/close affordance — preserving full-screen food discovery without stealing permanent vertical real estate.
   - *Skillinf adaptation:* Build `ContinueLearningOverlay` as an `expanded | minimized` compact horizontal bar (`<= 68px` expanded, `44px` compact chip when minimized, with `Close` / dismiss + `Restore` toggle cleanly wired in `AppStateContext`) sitting strictly above `.floating-nav` without covering `Recommended Track`, `Quick Access`, or `EventBannerCarousel`.

3. **Luma — Clean Visual Event Discovery Cards** (`https://luma.com/`)
   - *Observed pattern principle:* Lead with one strong cover visual, legible title, concise format/category tag, real date/time metadata, and clear registration state CTA — never crowding every badge into tight corners or inventing fake attendance/urgency counts.
   - *Skillinf adaptation:* Keep `EventBannerCarousel` focused on cover artwork blended seamlessly into deep forest `#0B2B1E`, category/format metadata, verified date + conditional `Registration closes in` countdown (only when a real future `registrationDeadline` exists), verified prize state (`Prize details to be announced` fallback), whole-card clickability, manual swipe + `44×44px` prev/next & direct slide dots, without unrequested auto-advancement while reading.

4. **Coursera Mobile Home — Frictionless Course Continuation & Recommendations** (`https://www.coursera.org/`)
   - *Observed pattern principle:* Present course resumption clearly (track name, active lesson/module, percentage progress bar, and one crisp `Continue` trigger) while keeping discovery/recommended items calm and scannable on neutral surfaces.
   - *Skillinf adaptation:* Keep `Recommended track` on a calm warm-ivory surface (`#FBFAF4`) paired with domain-specific artwork (`ai-ml-lab.webp`), title, single-line outcome, `8 weeks` duration pill, and arrow affordance, reserving high-contrast forest emphasis (`#0B2B1E` / `#123D2C`) for the featured Event hero and the dark-ink/lime accent inside `ContinueLearningOverlay`.

5. **Duolingo & Linear — Visual Restraint, Grouping & Crisp Interactive Craft** (`https://www.duolingo.com/`, `https://linear.app/`)
   - *Observed pattern principle:* Strong figure-ground separation with consistent spacing tokens (`4/8/12/16/20px`), `ease-out` tactile presses (`scale(0.98)`), zero decorative glitter or stacked border+shadow noise, and immediate visual calm when empty states omit unnecessary placeholder cards.
   - *Skillinf adaptation:* In `home-empty-learning`, omit `ContinueLearningOverlay` completely — showing no empty progress bar, no disabled button, and no replacement promo block — while letting the 4 remaining sections sit in calm `flex-start` alignment rather than vertically stretched voids.

---

## 2. Structural Prototype Comparison (Before Implementation)

Evaluated three structural variants for V13 Home + `ContinueLearningOverlay` against our V13 constraints (`360×800`, `375×812`, `390×844`, `412×915`, `1366×768`):

| Variant | Axis | Pros | Trade-offs | Decision |
|---|---|---|---|---|
| **A. Warm Ivory Overlay Bar** | Surface Continuity & Calm | Matches `#FBFAF4` neutral cards subtly | Blends slightly with `Recommended track`; weaker quick-glance separation between discovery and active session | Rejected |
| **B. Deep Forest Floating Pill + Slim Mint Progress Track** | Distinct Swiggy-style Contextual Layer | High contrast (`#0B2B1E` ground + `#B9ED49` primary action/progress bar) makes `Continue` immediately scannable while staying compact (`62px` height), visually distinct from ivory `Recommended track`, and cohesive with the floating `#0B2B1E` bottom pill below it | Needs clean separation gap (`>= 8–10px`) above `.floating-nav` and soft border so the two dark containers read cleanly as stacked layers | **Selected** (clean figure-ground separation between static neutral Home & contextual active bar) |
| **C. Floating Micro-FAB Pill Only** | Minimal Footprint | Lowest vertical footprint (`44px`) | Hides module context and progress percentage until tapped (too terse by default; better suited as the *minimized* state of Variant B!) | **Adopted as Minimized State** inside Variant B |

---

## 3. Motion & Craft Architecture (`Transitions.dev` & `Emil Design Eng`)

- **Overlay Enter / Minimize / Dismiss:** Composite-only `opacity` + `translateY` / subtle `scale(0.98)` with Skillinf's `siEase.smoothOut` (`220ms` open/expand, `160ms` dismiss/minimize) — never `transition: all` and instant (`0.01ms`) under `prefers-reduced-motion` or in-app reduced motion toggle.
- **Tactile Press Feedback:** Explicit `active:scale-[0.98]` on the interactive Event Banner, Quick Access tiles, Recommended Track card, and Overlay `Continue` CTA, with hover states strictly gated inside `@media (hover: hover) and (pointer: fine)` per `mobile-native`.
- **Keyboard & Target Compliance:** All buttons (including carousel `Previous`/`Next` slide buttons, slide dots, overlay `Minimize`, `Dismiss`, `Restore`, and `Continue`) maintain `>= 44×44px` hit areas and `>= 12px` typography floor.
