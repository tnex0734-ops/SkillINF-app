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

---

## 6. v5 Research: Editorial Green Glass, Layered Card Decks & Ambient Companion (Dec 2026)

### A. Editorial Display Serif + Grid Balance (`reference-02-editorial-typography-cards.webp`)
- **Reference Name:** Grab Editorial Cards & High-Contrast Type Treatment (`skillinf_visual_handoff_v5/assets/references/images/reference-02-editorial-typography-cards.webp`) + Google Fonts `Instrument Serif` (https://fonts.google.com/specimen/Instrument+Serif)
- **Screen or Interaction Studied:** Welcome hero headline, feature card headings, and selected section/metric callouts.
- **Design Observation:** Pairing a tight, single-weight editorial serif headline (`Instrument Serif`, 400) against crisp functional sans UI text (`Inter`) and thin rule dividers elevates brand maturity immediately—provided the serif stays restricted to display hierarchy and never shrinks into dense control labels.
- **What We Adopted:** Dedicated `.font-editorial` (`Instrument Serif`, Regular 400, `-0.02em` tracking) on Welcome display copy, Welcome capability card titles, and selected editorial moments while preserving `Inter` for forms, buttons, nav, and dense reading.

### B. Layered Card Stack & Tactile Specular Depth (`02-premium-layered-card-motion-reference.mp4` + Video Stills)
- **Reference Name:** Plasma Layered Metallic Card Stack (`skillinf_visual_handoff_v5/assets/references/video-stills/card-stack-*.jpg`) + Mobbin Onboarding Pattern Search (`https://mobbin.com/`)
- **Screen or Interaction Studied:** Horizontal Welcome capability card deck with adjacent card edges visibly peeking behind the active centered card.
- **Design Observation:** Showing 78–82% of the focused center card with rear cards scaled (`~0.9`), shifted vertically (`~14px`), and subtly angled (`±3–5deg`) peeking on both edges turns static bullets into a tactile spatial story without causing horizontal document scroll.
- **What We Adopted:** Built `FeatureDeck` with 5 Skillinf core cards (`Internships`, `Learning Tracks`, `Projects`, `Events & Hackathons`, `Certificates`), touch drag + explicit Previous/Next + dot controls + one-shot subtle sheen sweep on focus entry. *(Honest Limitation: Mobbin paywalled full flows were not opened behind login; visual observations rely on supplied video stills and public Mobbin taxonomy).*

### C. Glass Coins Ambient Backdrop (`pro.reactbits.dev/docs/components/glass-coins`)
- **Reference Name:** React Bits Pro — Glass Coins & shadcn/ui Vite Tailwind v4 Registry Schema (`https://pro.reactbits.dev/docs/installation`, `https://pro.reactbits.dev/docs/components/glass-coins`, `https://ui.shadcn.com/`)
- **Screen or Interaction Studied:** Restraint rules for Splash & Auth ambient WebGL layers (`pattern`, `count`, `speed`, `quality`, `paused`, `interactive=false`, minimum `240px` clipped box, static SVG fallback).
- **What We Adopted:** Prepared `components.json` registry entries + `SkillinfGlassCoinsBackground` wrapper defaulting safely to `/assets/motifs/glass-coins-static-fallback.svg` with reduced-motion and non-blocking pointer guards until the local `REACTBITS_LICENSE_KEY` enables Phase 2 live install.

### D. Organic Portrait Card Framing & Cloud AI Presence (Upcoming Phase 3 Preview)
- **Reference Name:** User References `reference-01-profile-card-and-mobile-discovery.webp` (inspected in workspace) & `ai-companion-*.jpg` stills (`01-ai-companion-flow-reference.mp4`)
- **Design Observation:** Offset rear cards + floral/petal portrait mask establish unmistakable peer-profile depth (`Connect`), while a centered translucent cloud companion on a dark near-black emerald stage creates a calm focused prompt canvas (`Infi Guide`). Prepared assets (`petal-frame.svg`, `guide-cloud/*.png`) for Phase 3 rollout.

---

## 7. v6 Research: Global Editorial Scale, Desktop Explorer, 3-Card Connect & Contextual Assistant (Dec 2026)

### A. Motion Primitives (`https://motion-primitives.com/docs/installation`) & 60fps Card Stacks (`https://60fps.design/`)
- **Source URLs:** `https://motion-primitives.com/docs/installation`, `https://github.com/ibelick/motion-primitives`, `https://60fps.design/`
- **Screen or Interaction Studied:** Multi-layer 3-card interactive decks (`Welcome` & `Connect`), subtle text/response reveals (`Infi Guide`), and GPU-composited (`transform`/`opacity`) transition timing.
- **Observation:** Premium card stacks communicate depth immediately before interaction when adjacent left/right rear cards remain partially anchored in view (`scale ~0.88`, vertical stagger, subtle ±4–5deg fan tilt) and transition smoothly forward on swipe/click using low-overshoot springs.
- **Application to Skillinf:** Upgraded both `FeatureDeck` and `ConnectScreen` to render 3-layer card stages with peeking left/right rear cards plus explicit button/keyboard alternatives, keeping `Infi Guide` speaking feedback subtle via smooth opacity/slide reveals rather than faked audio visualizers.
- **What Was Deliberately Not Copied:** Avoided installing unneeded full external component packs, kept existing `Motion for React` engine lean, and excluded dating-app scoring mechanics.

### B. Calm Minimal Home & Contextual Assistant Triggers (`https://mobbin.com/`, `https://refero.design/`, Swiggy/Zomato hierarchy)
- **Source URLs:** `https://mobbin.com/`, `https://refero.design/`, `https://transitions.dev/`
- **Screen or Interaction Studied:** Mobile home de-crowding (top header removal + compact active track + heading-only quick grid) and context-sensitive floating helper sheet vs. persistent chrome clutter.
- **Observation:** Moving the greeting inside scrollable/hero breathing space, removing notification bells and assistant chips from crowded headers, and surfacing contextual AI help only on task/learning/submission screens keeps first-viewport cognition calm and focused.
- **Application to Skillinf:** Refactored `HomeScreen` to a zero-header-chrome single-viewport layout (`"Good morning, Arjun."`), removed persistent `Infi` navbar chip from `ScreenHeader`, and mounted `ContextualInfiFab` + bottom sheet exclusively on track/learning/brief/submission/review screens.
- **What Was Deliberately Not Copied:** Preserved strict frontend-only demo honesty and avoided paywalled Mobbin deep screens that could not be logged into.

### C. Desktop Prototype Explorer (`Figma` / `Storybook` / Mobile Showcase Stage)
- **Source URLs:** `https://refero.design/`, `https://ui.shadcn.com/`
- **Screen or Interaction Studied:** Left searchable categorized screen navigator alongside centered proportional `390:844` device frame.
- **Observation:** Making prototype review effortless on desktop (`1366×768` / `1440×900`) requires a collapsible grouped Screen Explorer strictly scoped to desktop viewports so narrow/touch mobile devices always launch straight into the edge-to-edge native-feeling app.

---

## 8. Connect Card-Stack Geometry & Splash Editorial Polish (Dec 2026)

### A. Non-Overlapping 3-Card Discovery Deck (`https://60fps.design/`, `https://mobbin.com/`, `https://motion-primitives.com/docs`)
- **Source URLs:** `https://60fps.design/`, `https://mobbin.com/`, `https://transitions.dev/`, `https://motion-primitives.com/docs`
- **Screen or Interaction Studied:** Mobile swipeable discovery stacks paired with top segmented controls, non-occluded swipe hints, and Morphing/Sheet profile detail expansion.
- **Observation:** When a card container uses a compressed fixed height with vertically centered `position: absolute` cards whose natural content is taller than the stage, the active card spills upward over swipe hints and downward into Pass/Connect controls. Keeping the active card within an exact bounded height (`~332px` on compact phones), reserving dedicated document-flow space above for the `"Swipe left to pass · right to connect"` strip, showing two clearly angled/offset side cards (`±5deg`, peeking ~36px horizontally with tinted top accent & avatar silhouette), and moving overflowing bio metadata into a `"View full profile"` sheet eliminates clipping and overlap cleanly.
- **Application to Skillinf:** Rebuilt `ConnectScreen` and `LayeredConnectStage` in `src/screens/ConnectScreens.tsx` with a dedicated non-overlapping instruction strip above the stage, compact zero-truncation header/goal/skills hierarchy (`<= 3` skill pills), explicit `View full profile` bottom sheet, and cleanly separated `Pass` / `Connect` actions below the deck.
- **What Was Deliberately Not Copied:** Avoided dating-app match meters, dark full-bleed photo overlays, and login-gated Mobbin deep flows.

### B. Calm Editorial Splash (`https://mobbin.com/`, Duolingo / Premium FinTech Splash)
- **Source URLs:** `https://mobbin.com/`, `https://transitions.dev/`
- **Observation:** High-craft app launches focus exclusively on the centered emblem, crisp serif promise (`Learn. Build. Grow.`), and a quiet path indicator or instant skip without distracting developer/prototype footer labels.
- **Application to Skillinf:** Removed `"Frontend Prototype · Local Demo Session"` from `SplashScreen.tsx` and refined the launch layout with an elevated warm-ivory medallion, crisp serif tagline, subtle six-step path line (`Explore · Learn · Build · Get Certified`), and quiet top-right skip control.

---

## 9. v7 Cinematic Splash & WebGL Background Architecture (Dec 2026)

### A. Official React Bits Aurora & Grainient (`https://reactbits.dev/backgrounds/aurora`, `https://reactbits.dev/backgrounds/grainient`)
- **Source URLs:** `https://reactbits.dev/backgrounds/aurora`, `https://reactbits.dev/backgrounds/grainient`, `https://60fps.design/`, `https://mobbin.com/`
- **Screen or Interaction Studied:** Single-context atmospheric WebGL2 gradient shaders paired with restrained brand choreography and crisp foreground authentication surfaces.
- **Observation:** Minimalist fintech and contemporary EdTech launch flows keep center-stage logos completely unobstructed inside serene dark negative space (`#071F16`), using subtle upper-edge aurora light and perimeter glass objects rather than center-overlapping flat shapes. Splitting GPU shaders intentionally—Aurora (`layers: 2`, muted lime/emerald) + perimeter Glass Coins on Splash, Grainient (`type: radial`, `clickSwirl: false`) on Sign In / Create Account, and zero heavy WebGL on Welcome—prevents GPU contention while uniting onboarding visually.
- **Application to Skillinf:** Integrated the official WebGL2 React Bits `Aurora` (`SkillinfAurora.tsx`) and `Grainient` (`SkillinfGrainient.tsx`) components tuned to Skillinf's forest/emerald/lime stops with mobile `dpr: 1`, disabled pointer swirl/drag on touch viewports, reduced-motion pausing, and CSS radial fallbacks. Replaced the flat oval fallback SVG with 3D bevelled perimeter infinity coins (`SkillinfGlassCoinsBackground.tsx`), refined `BrandMark` to a compact translucent ivory plate, and cleaned Welcome / `FeatureDeck` badges per user feedback.
- **What Was Deliberately Not Copied:** Excluded default purple/blue shader palettes, multiple stacked WebGL contexts on the same screen, and fake Glass Coins Pro registry stubs.

---

## 10. iPhone Dynamic Island Status Bar & Shell Framing (Dec 2026)

### A. Apple Human Interface Guidelines & `390×844` Status Bar Conventions
- **Source URLs:** `https://developer.apple.com/design/human-interface-guidelines/`, `https://mobbin.com/`, `https://refero.design/`
- **Screen or Interaction Studied:** `390×844` Dynamic Island iPhone status bar metrics (`9:41`, full signal bars, Wi-Fi arcs, 100% battery pill), dark vs. light status bar polarity across full-bleed dark headers (`Splash`, `Sign In`, `Infi Guide`) vs. ivory surfaces, and real-device hiding vs. desktop presentation framing.
- **Observation:** Production mobile showcases use `9:41` without carrier clutter, balanced around a sleek centered Dynamic Island capsule (`~22–24px` tall in scaled frame) and adaptive foreground polarity (warm ivory on dark green screens, deep forest charcoal on light ivory screens). Crucially, on real mobile browsers (`<= 600px` or coarse-pointer phones/tablets), the OS renders its own native status bar above `env(safe-area-inset-top)`, so a simulated status bar must only render inside the desktop presentation shell and yield automatically on mobile viewports.
- **Application to Skillinf:** Created `src/components/IPhoneStatusBar.tsx` mounted inside `DeviceShell.tsx` above all 28 screens (`--si-statusbar-reserve` pushing `.device-safe-top` cleanly downward on desktop while collapsing to `0px` and hiding on mobile/touch viewports so native status bars never double up).
- **What Was Deliberately Not Copied:** Avoided fake carrier names, low-battery icons, non-standard status clocks, or forcing a simulated bar on physical phone viewports.

---

## 11. Mini Skill Passport & Landscape Lanyard Integration (Dec 2026)

### A. Apple Wallet Membership Passes & React Bits 3D Lanyard
- **Source URLs:** `https://reactbits.dev/components/lanyard`, `https://mobbin.com/`, `https://60fps.design/`
- **Screen or Interaction Studied:** Landscape membership/identity passes (3-tier hierarchy: brand/tier header, primary identity, concise skill/status metadata + back institution/portfolio summary) and React Bits' Three.js standalone Lanyard physics simulation (`orientation: "landscape"`, short woven strap, subtle breeze, interactive drag + tap-to-flip).
- **Observation:** Digital membership credentials feel premium when landscape-proportioned, framed inside a calm bounded showcase (`<= 320px × 240px`), and stripped of noisy badges or fake QR/verification IDs. Three.js standalone physics (from React Bits `Lanyard-JS-CSS`) avoids R3F/Rapier/MeshLine bloat, can be lazy-loaded specifically for the Profile / Skill Passport screen, and pairs naturally with a CSS 3D flip fallback when WebGL is unavailable or reduced motion is active.
- **Application to Skillinf:** Integrated the standalone Three.js `Lanyard` inside `src/components/MiniSkillPassportCard.tsx` and `ProfileScreens.tsx` (`orientation="landscape"`, `cardColor="#F5F2E8"`, `strapColor="#123D2C"`, `metal="graphite"`, short `strapLength=0.20`), backed by bespoke front/back card artwork (`public/assets/passport/mini-passport-{front,back}-bg.svg`), official Skillinf logo compositing (`miniPassportFaces.ts`), accessible Flip button synchronization, and an editorial Profile completeness + Confirm details review hierarchy.
- **What Was Deliberately Not Copied:** Avoided tall employee ID cards, holographic rainbow foil overload, invented certificate IDs/URLs, or unverified QR codes.

---

## 12. V8 Living Brand Splash — Asymmetric Coins & Emerald Glass Card Deck (Dec 2026)

### A. Layered Glass Card Stack Choreography (`https://60fps.design/`, `https://transitions.dev/`, `https://mobbin.com/`)
- **Source URLs:** `https://60fps.design/`, `https://transitions.dev/`, `https://mobbin.com/`
- **Screen or Interaction Studied:** Mobile dark-mode launch showcases combining a calm central brand anchor with asymmetric peripheral depth objects and a compact 3-layer translucent glass offering deck.
- **Observation:** Corner-mirrored floating icons look artificial and static, whereas deliberate asymmetry (varied sizes, vertical offsets, selective depth blur, and non-synchronous gentle drift) guides the eye naturally around the center emblem. Below the tagline, keeping 3 glass cards visibly stacked (active card lifted with subtle top-specular highlight and rear 2 offset edges visibly peeking behind) lets users grasp multi-step value at a glance without cluttering the brand mark—while a clean Skip pill guarantees instant entry.
- **Application to Skillinf:** Refined `SkillinfGlassCoinsBackground.tsx` into 4 asymmetric coins (small upper-left, medium upper-right at a distinct vertical level, softer blurred mid-left, and prominent lower-right), added `SplashFeatureDeck.tsx` cycling smoothly through the 5 verified Skillinf capabilities (`Project-led internships`, `Structured learning`, `Build real projects`, `Build together`, `Show what you've achieved`) via GPU-composited `transform`/`opacity` Motion choreography paused on `document.hidden` and `reducedMotion`.
- **What Was Deliberately Not Copied:** Excluded multi-shader backgrounds per tile, placement/mentorship guarantees, and blocking splash delays that trap the user.

---

## 13. Onboarding Visual Domain Cards, Experience Pace & Home Artwork Pack (Dec 2026)

### A. Mobbin Onboarding Flows & Apple HIG Hierarchy (`mobbin.com`, `developer.apple.com`)
- **Source URLs:** `https://mobbin.com/explore/mobile/flows/onboarding-ux`, `https://developer.apple.com/design/human-interface-guidelines/typography`, `https://developer.apple.com/design/human-interface-guidelines/layout`
- **Screens & Patterns Studied:** Domain/topic onboarding selection grids (2-column illustrated toggle cards with clear active border + check indicator and live selection counter), progressive 2-step personalization replacing open-ended text boxes with 3 tap-friendly pace tiles, and Apple HIG typography/layout principles (clean neutral surface hierarchy, minimum `>= 44×44pt` touch targets, generous whitespace, and avoiding unrequested truncation on short headings).
- **Important Honesty Note:** General onboarding pattern principles were verified via public Mobbin flow summaries (`mobbin.com/explore/mobile/flows/onboarding-ux`) and Apple HIG articles; login-gated Mobbin screenshot galleries were not accessed or copied.
- **Application to Skillinf:**
  - **Step 1 (`InterestSetupScreen` -> `SkillSelectionCard`):** Replaced text-only domain filter chips with a 2-column grid of all 8 Skillinf domains paired with their bespoke transparent `RGBA` Infi WebP illustrations (`public/assets/domains/*.webp`, `object-fit: contain`), ivory unselected surfaces (`#FBFAF4`), restrained mint selected states (`#E3EBDD` + `#174832` ring + lime check), `aria-pressed` semantics, and a sticky safe-area `Next step` footer.
  - **Step 2 (`ExperienceLevelCard`):** Replaced plain text bars with 3 horizontal illustrated cards (`Beginner friendly`, `Intermediate`, `Project track` using `public/assets/experience-levels/*-card.webp` inside rounded `16:10` frames) and removed `Primary learning goal (optional)` completely.
  - **Screen 3 (`HomeScreen`):** Retained `Good morning, Arjun.` in the content area with zero navbar notification/Infi clutter, integrated the 4 custom dimensional SVG icons (`public/assets/quick-access/*.svg` — headings only), mapped `Recommended track` dynamically to `/assets/home-covers/{ai-ml-lab,ui-ux-studio,web-development-lab}.webp`, and styled `Upcoming event` with `/assets/home-covers/skillinf-build-sprint.webp` on a subtle mint (`#E3EBDD`) card while preserving strict single-viewport fit (`homeOverflowY === 0`) across `360×800`, `390×844`, and `1366×768`.
- **What Was Deliberately Not Copied:** Avoided dark-green card saturation across neutral grid/list tiles, forced selection thresholds that block Skip, and unverified prize/duration claims.

---

## 14. V10 Global Restructuring Research — Coursera, Linear & Luma Pattern Discipline (Dec 2026)

- **Source URLs Inspected (Public Pattern Documentation & Local UI/UX Pro Max Search):**
  - `https://mobbin.com/`, `https://refero.design/`, `https://60fps.design/`, `https://transitions.dev/`
  - Public Coursera / Linear / Luma progressive-disclosure & card-hierarchy synthesis (`search_web`)
  - Local UI/UX Pro Max design intelligence query (`python .agents/skills/ui-ux-pro-max/scripts/search.py "progressive disclosure mobile learning dashboard" --domain ux`)
- **Three-Tier Mobile Hierarchy Studied (Coursera + Linear + Luma):**
  1. **Coursera Mobile (Learning & Stepper Hierarchy):** Module timelines demote completed lessons/stages to compact checked lines while emphasizing only the current active unit; passive list rows use muted inline duration/status indicators instead of bright badges on every row.
  2. **Linear Mobile (Issue / Notification Restraint):** Unread items rely on crisp dark icon contrast plus a single `8px` indicator dot and timestamp rather than repeating "New" pills across every list item.
  3. **Luma Mobile (Event & Detail Disclosure):** Event and opportunity detail screens cap top hero media cleanly (`max-h-[124px]`–`132px`) so schedule, eligibility, and primary CTA surface early without excessive scrolling.
- **Application to Skillinf V10:** Restructured `DashboardScreen` into a prioritized active-stage stepper, replaced repeated `New`/`Completed`/`Previewable` pill noise in `NotificationsScreen` & `LearningModuleScreen`, demoted prototype state toggles on `ApplicationState` and `ReviewFeedback`, differentiated `CertificateWallet` thumbnails (`credential-seal.webp` vs domain track art), and removed extra mascot decoration inside formal `CertificateDetail`.
- **Honest Research Boundary:** Login-gated Mobbin screenshot galleries were not accessed behind authentication; all decisions cite verified public patterns, local UI/UX Pro Max rules, and live rendered captures inside this workspace.
