# DESIGN_RESEARCH.md — Continuous Design & Motion Reference Log

> **Research Integrity Note:** Where external galleries (e.g., login-gated Mobbin flows or video feeds) were not directly accessible behind an account wall, observations below rely strictly on publicly accessible documentation, architectural case studies, and verified component specs rather than fabricated screen claims.

---

## 1. Duolingo — Home Hierarchy & Contextual Mascot Feedback
- **Reference Name:** Duolingo Mobile App Pattern & Shape Language
- **Source URLs:**
  - https://mobbin.com/ (Education category — public pattern taxonomy)
  - https://blog.duolingo.com/shape-language-duolingos-art-style/
  - https://blog.duolingo.com/building-character/
- **Screen or Interaction Studied:** Mobile home progression anchor, modular card hierarchy, and character-led encouragement after success or revision.
- **Design Observation:** Duolingo limits card noise by highlighting one active next lesson node/action while grouping supporting links cleanly. Solid soft borders and crisp figure-ground contrast replace heavy drop shadows. Mascot expressions change meaningfully with user state (celebrating completion vs. encouraging after mistakes) rather than looping noisily on every panel.
- **What We Adopted:**
  - Single dominant "Continue learning" active track card with unambiguous progress bar.
  - Discrete emotional mascot states (`idle`, `wave`, `thinking`, `working`, `idea`, `connect`, `celebrate`, `encourage`, `sleep`) reserved for meaningful transitions and feedback moments.
- **How Adapted for Skillinf:** Replaced Duolingo's bright feather-green/gamified streak economy with Skillinf's calmer **Soft Organic Tech / Pixel Gloss** identity (warm ivory canvas `#F3F1E7`, deep forest anchor `#143A2B`, restrained lime CTA `#C9EC50`, and our original voxel-gloss infinity character **Infi**). Removed streak pressure and leaderboard mechanics.

---

## 2. Swiggy & Zomato — Mobile Discovery, Filters & Bottom Sheets
- **Reference Name:** Swiggy Motion System & Zomato/Swiggy Discovery Pattern
- **Source URLs:**
  - https://refero.design/ (Mobile navigation & bottom-sheet flow patterns)
  - https://contra.com/p/WcRlLgZF-motion-design-system-at-swiggy
- **Screen or Interaction Studied:** Horizontal category filter chips, thumb-zone dual-action sheet footers, and instant state feedback in high-frequency mobile browsing.
- **Design Observation:** High-utility mobile discovery surfaces keep a persistent search entry paired with horizontally scrollable filter chips that visibly flip fill/contrast on selection. Modal bottom sheets anchor primary actions within the bottom thumb zone and display real result feedback rather than silent resets.
- **What We Adopted:**
  - Horizontally scrollable domain filter chips with immediate count/selection state in Explore and Internship Results.
  - Bottom sheets clipped cleanly inside the mobile viewport with drag handle, accessible Escape/close button, and bottom-aligned actions.
- **How Adapted for Skillinf:** Tuned for calm educational discovery (4–10 week internships and clearly labelled demo events) instead of commerce urgency, pairing every status colour with explicit icons and labels.

---

## 3. Floating Pill Navigation & Spring Physics (Refero / 60fps.design / HorizonX)
- **Reference Name:** Floating Dark Pill Navigation & Shared-Pill Morphing
- **Source URLs:**
  - https://refero.design/
  - https://60fps.design/
  - https://horizonx.so/
- **Screen or Interaction Studied:** Compact 4–5 item floating dark bottom navigation bar with active capsule morphing and tactile press feedback.
- **Design Observation:** Floating dark pills detached from the safe-area bottom edge create clean depth separation above warm light canvases. Using shared layout transitions (`layoutId` spring morphing) for the active capsule preserves spatial continuity, while keeping inactive labels collapsed into crisp 20px icons prevents crowding on 360px phones.
- **What We Adopted:**
  - Five-destination dark forest floating pill (`Home`, `Explore`, `Connect`, `My Work`, `Profile`) with a morphing lime active capsule expanding to show the active label.
  - Tight `enter` (`[0.16, 1, 0.3, 1]`) and `standard` (`[0.2, 0.8, 0.2, 1]`) deceleration curves with `scale(0.98)` tactile tap response.
- **How Adapted for Skillinf:** Coloured to Deep Forest (`#143A2B`) and Lime (`#C9EC50`), enforced `>= 48px` hit targets, and calibrated horizontal flex/padding so all five items remain crisp down to 340px (scaled desktop `1366×768`) and `360×800` mobile without wrapping.

---

## 4. Transitions.dev — Tokenized Micro-Interactions & Asymmetric Timing
- **Reference Name:** Transitions.dev Motion Token System & Transition Catalog
- **Source URLs:**
  - https://transitions.dev/
  - https://transitions.dev/skill
- **Screen or Interaction Studied:** Motion-token alignment across modals/sheets, sliding segmented tabs, inline form error feedback, notification badge updates, and AI thinking states.
- **Design Observation:** Ad-hoc inline durations (`300ms ease`) make screens feel disjointed. Tokenizing duration, distance, scale, and easing—plus asymmetric open/close curves (snappy enter, swift exit) and compositor-only (`transform`, `opacity`) updates—yields consistent, zero-jank UI motion with automatic `prefers-reduced-motion` safety.
- **What We Adopted:**
  - Centralized CSS/TS motion token layer (`--t-dur-*`, `--t-ease-*`) synced with Motion presets.
  - Asymmetric sheet/modal timing, gentle invalid-form shake feedback, animated segmented controls, and subtle AI thinking indicators.
- **How Adapted for Skillinf:** Integrated with Skillinf's `siDuration` / `siSpring` presets and disabled decorative transforms whenever `prefers-reduced-motion` or the Profile accessibility toggle is active.

---

## 5. Composable React Primitives (shadcn/ui, Motion Primitives, React Bits, 21st.dev, Animate UI)
- **Reference Name:** Selective Open-Source React & Radix Component Patterns
- **Source URLs:**
  - https://ui.shadcn.com/
  - https://motion-primitives.com/
  - https://www.reactbits.dev/
  - https://21st.dev/
  - https://animate-ui.com/
- **Screen or Interaction Studied:** Accessible Radix Dialog/Switch/Tabs foundations, animated sliding pill indicators (`Motion Primitives` / `React Bits Pill Nav`), and 1:1 pointer-tracked swipe card decks.
- **Design Observation:** Mixing multiple full UI libraries creates inconsistent tokens and bloated JS bundles. Selecting Radix UI for keyboard/focus/screen-reader accessibility and Motion for spring/drag physics keeps bundle size tight and interactions consistent.
- **What We Adopted:**
  - Radix `Dialog` (portalled inside `.device-shell`) and `Switch` wrapped in Skillinf tokens.
  - 1:1 pointer-tracked Motion `drag="x"` swipe deck with velocity release thresholds and explicit Pass/Connect buttons.
  - Route-level React `lazy()` + `Suspense` code-splitting to bring down initial JS bundle size well below Vite's 500 KB threshold.
- **How Adapted for Skillinf:** Styled exclusively via Skillinf's `design-tokens.css` variables and split screen groups into lazy chunks for fast first paint on mobile networks.
