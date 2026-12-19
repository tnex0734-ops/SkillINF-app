# Skillinf Design Research Log — V12

## Reference date
December 16, 2026.

## User evidence reviewed
- Home, Lesson Detail and Internship Tracks screenshots from the latest upload.
- Skill Passport/Certificate Wallet screen recording (19.4s).
- Project Brief/Review Feedback/Submit Project recording (24.7s).
- Infi Guide full-screen/mini assistant recording (20.7s).

## External reference patterns
- Mobbin Mobile Event Detail: https://mobbin.com/explore/mobile/screens/event-detail — event examples tagged with Banner, Date & Time, Registering, Carousel and Event Detail. Adapt the pattern of a clear event image/title/date/CTA; do not invent dates, prize pools or popularity.
- Luma iOS app: https://help.luma.com/p/luma-ios-app — event discovery, registration, attendee connection and access to tickets. Adapt clear event discovery and registration feedback.
- Luma creating an event: https://help.luma.com/p/creating-an-event — essential event details include title, date/time, timezone, visibility, cover image/theme and registration settings. Use the same discipline for truthful event data.
- Mobbin Mobile Lesson Detail: https://mobbin.com/explore/mobile/screens/class-lesson-detail — examples tagged with progress indicator, top navigation, class/lesson detail, starting/completing, stacked lists and buttons. Adapt title/progress/lesson content/next action hierarchy.
- Mobbin Bottom Sheet UI: https://mobbin.com/glossary/bottom-sheet — bottom sheets present temporary supplementary content, are expandable/collapsible/dismissible and should not host primary complex tasks. Adapt for the Infi mini assistant; full Infi remains for deeper conversations.
- Mobbin AI messaging flows: https://mobbin.com/explore/mobile/flows/chatting-sending-messages — use as pattern search for assistant conversation and quick-prompt interactions.

## Skill and engineering research
- Antigravity skill documentation: https://antigravity.google/docs/skills/ — Antigravity supports workspace `.agents/skills/` and user-level skill locations, with autonomous or manual slash-command invocation.
- Anthropic Frontend Design: https://github.com/anthropics/skills/tree/main/skills/frontend-design — distinctive, subject-specific visual design, concise copy and non-generic UI decisions.
- Emil Kowalski skills: https://github.com/emilkowalski/skills — prototype alternatives, mobile-native polish, worst-case data testing, layout-shift diagnosis and design-feedback capture.
- Transitions.dev: https://transitions.dev/skill — product motion recipes and review/refine commands.
- Vercel Web Design Guidelines: https://github.com/vercel-labs/agent-skills — accessibility, focus, forms, image sizing, motion, typography, performance and touch rules.
- UI/UX Pro Max: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill — design-system and UI pattern research.
- Taste Skill: https://github.com/Leonxlnx/taste-skill — art direction, visual references and browser checks; do not let its preference for image/motion-rich pages override focused learning/form screens.

## Principles carried into Skillinf
1. Event banner content must be trustworthy and data-backed.
2. Lesson screens should use title/objective/visual/key ideas/next action rather than long unsegmented prose.
3. A bottom sheet is suited to brief contextual Infi help; the full-screen assistant handles longer sessions.
4. Certificates should distinguish completed credentials from in-progress programmes.
5. Credential legibility outranks glossy material effects.
6. Visual assets support comprehension; they do not fill whitespace for decoration.
7. The app's existing forest/ivory/lime identity remains the source of truth.

## Research limits
Some Mobbin content may require an account. Antigravity must record only pages/screens it actually accesses; it must not claim that it inspected a paid or login-restricted screenshot.

---

## V14 Home Event Banner, Active Dock & Empty State Research (Dec 18, 2026)
- **Swiggy Design — Live Activity & Constraint-First Overlay Composition (`https://medium.com/swiggydesign/designing-with-constraints-live-activity-and-dynamic-island-71271c454bcb`):** Real-time status shortcuts succeed when they compress a recurring multi-step workflow into one glanceable component with strict control restraint—avoiding decorative icons or extra actions inside a compact horizontal surface. Adapted directly in V14 `ContinueLearningOverlay` by limiting right-side actions to `Continue` + `Dismiss` (eliminating `320px` text clipping).
- **Android Edge-to-Edge Window Insets (`https://developer.android.com/design/ui/mobile/guides/layout-and-content/edge-to-edge`) & Apple HIG Layout / Tab Bars (`https://developer.apple.com/design/human-interface-guidelines/layout`):** Persistent bottom bars require dynamic content-inset padding so scrollable feed items never end beneath system gestures or overlays; conversely, hiding an inactive overlay must reclaim its bottom inset rather than locking static padding.
- **Coursera Mobile Home Active/Empty Adaptation & Public V14 Pattern Study (`https://www.uilane.com/apps/coursera/screens/home-a3fe3b/`, `HOME-STATE-COMPARISON.png`):** When no active course is enrolled, omit the resume surface and empty progress UI completely, keeping the primary discovery cards calmly spaced without artificial filler.
- **Full Audit Reference:** See [HOME-V14-DESIGN-REVIEW.md](file:///c:/Users/TNEX/OneDrive/Desktop/skillinf/HOME-V14-DESIGN-REVIEW.md).

---

## V15 Home Event Carousel, Dock Simplification & Empty-Learning Research (Dec 18, 2026)
- **Mobbin Mobile Home & Event Banner Discovery (`https://mobbin.com/explore/mobile/screens/event-detail` & public web pattern summaries):** Production event discovery cards keep at most three scannable points on the card (artwork, concise event title + one-line takeaway, and a verified date only when non-placeholder calendar metadata exists), reserving modality badges and registration forms for the detail view.
- **Native CSS Scroll-Snap Carousels (`https://web.dev/articles/css-scroll-snap`):** Using `scroll-snap-type: x mandatory` paired with full-width `flex: 0 0 100%` slides delivers smooth 60fps mobile swipe physics without JavaScript animation loops or floating pagination widgets while preserving whole-card navigation and keyboard arrow accessibility.
- **Micro-Dock Resume Discipline (`Transitions.dev`, Apple HIG Tab Bars `https://developer.apple.com/design/human-interface-guidelines/layout`):** Removing decorative labels, tiny `%` readouts, progress strips, and dismiss clutter reduces the floating Home dock to one scannable 58px action strip aligned cleanly with `.floating-nav`, while replacing empty trailing whitespace in the no-active-learning state with two direct `Explore more` links (`Browse all tracks`, `Explore projects`).
- **Full Audit & Verification Reference:** See [HOME-V15-IMPLEMENTATION-PLAN.md](file:///c:/Users/TNEX/OneDrive/Desktop/skillinf/HOME-V15-IMPLEMENTATION-PLAN.md) and [HOME-V15-QA-REPORT.md](file:///c:/Users/TNEX/OneDrive/Desktop/skillinf/HOME-V15-QA-REPORT.md).

---

## V16 Home Editorial Event Carousel, Textured Continue Dock & Explore More Artwork (Dec 18, 2026)
- **Mobbin Mobile Carousel (`https://mobbin.com/explore/mobile/ui-elements/carousel`, `https://mobbin.com/glossary/carousel`) & Event Detail (`https://mobbin.com/explore/mobile/screens/event-detail`):** Single-frame manual horizontal scroll-snap cards (`1.62:1`, full bleed dark scrim + right focal art) communicate event purpose at a glance without pagination chrome or redundant metadata chips (`Workshops`, `Hybrid`, `Sample`), linking the full card cleanly to Event Detail.
- **Turtleneck / Frontend Design / Impeccable Critique & Taste Rules:** Replaced nested boxes inside `ExploreMoreCards` with clean gradient surfaces paired directly with `browse-tracks-product-render.webp` and `explore-projects.webp` in the bottom-right corner (`138px` compact height keeps both cards unclipped above the nav on standard phones); paired `ContinueLearningOverlay` with `continue-dock-texture.svg` contour-light surface (`68px` height) and adaptive `@container device` copy (`>= 406px` full label, `350–405px` `UI/UX · Module 02`, `<= 349px` `UI/UX · Mod 02`).
- **Handoff & Completion State Resolver (`resolveHomeState`):** Derived active vs no-active Home mode cleanly from incomplete enrolled learning state (`hasActiveLearning` checks completion of `ACTIVE_MODULES` alongside `applications`), omitting all dock spacing and controls when inactive.

---

## Internship Tracks Catalog Redesign Research (Dec 18, 2026)
- **Mobbin Course Discovery & Scrimmed Image Cards (`https://mobbin.com` mobile discovery patterns via public UI breakdowns) & Refero Filter Chips (`https://refero.design/`):** Removing stacked pale card containers ("white card on pale image") in favor of an upper clean art canvas blending smoothly through a bottom forest-emerald gradient scrim (`#08291E` -> `#071F16`) into a high-contrast white-text plinth preserves full sculpture visibility while lifting catalog hierarchy above pale studio backgrounds.
- **Turtleneck Deslop / UI / UX Pro Max & Frontend Design Critique:** Stripped redundant bookmark badges/toggles (`savedProgramIds` filter + card save buttons), eliminated the right-side `>` chip button clipping sliver, and removed the `Sort [ Recommended ]` select over the 6-track catalog so horizontal domain filtering and dark-plinth `Instrument Serif` showcase cards read with immediate clarity.

---

## Final Four Target Screens Pattern Research (Dec 18, 2026)
- **Mobile File Upload State Machine (Public VPDS File Upload Summaries & Android/iOS Touch Pattern Guidance via `search_web`):** Touch-first mobile uploads prioritize an explicit native `Choose file` picker button (`>= 44px`) over drag-only zones; selected state swaps helper artwork for a compact truncated filename + file size + destructive remove row, while validation errors stay inline next to the control without clearing filled form inputs.
- **Apple HIG Wallet Passes & Digital Credentials (`https://developer.apple.com/design/human-interface-guidelines/wallet`):** Credential cards organize metadata into clean, high-contrast live header, primary, secondary, and auxiliary regions with flat matte legibility outranking heavy tilt/gloss treatments, and reserve verification claims/barcodes strictly for backed destinations.
- **Turtleneck + Emil (`break-ui`, `mobile-native`) + Impeccable Audits:** Replaced detached wallet pills underneath `CertificateMiniCard` with integrated card-footer CTAs, aligned `@container`/`cqw` `CertificateDetailScreen` DOM typography cleanly inside `certificate-frame.svg` ornaments across desktop and mobile scales, and kept interactive 3D Lanyard Skill Passport with matte physical properties.
- **Three.js Matte Printed Card Material Research (`search_web` — `MeshPhysicalMaterial` readability guidance):** High HDR studio `envMapIntensity` (`1.0`) and bevel/card `clearcoat` create milky glare across light cardstock textures in WebGL. Setting `finish="matte"` (`roughness: 0.96`, `clearcoat: 0`, `envMapIntensity: 0.12`), reducing grain normal noise (`0.018`), widening landscape camera framing (`minimumWidth = layout.width / 0.78`), and strengthening canvas ink contrast eliminates sheen wash while preserving 3D depth and crisp readability.

---

## Desktop-Only Guided Presentation Layer Research (Dec 18, 2026)
- **Nielsen Norman Group — Product Tours & Non-Blocking Onboarding (`https://www.nngroup.com/articles/onboarding-tutorials/` via `search_web`):** Forced sequential tours on initial load increase dismissal fatigue and delay evaluation. Skillinf loads desktop presentation in quiet `Overview` mode first, allowing evaluators to browse screens freely or click `Explain this screen` / `Start walkthrough` on demand.
- **User Onboarding & Spotlight Framing (Chameleon `https://www.chameleon.io/blog/product-tour-examples`, Appcues UI Pattern Summaries via `search_web`):** Side-rail companion panels paired with bounded `pointer-events-none` element spotlights let reviewers read concise 2–4 step guidance (`Step n of N`, `Back`, `Next`, `Skip`, `Exit`, `Esc`) while keeping the underlying mobile UI clickable and free of colliding anchored popovers inside the `390:844` frame.
- **UI/UX Pro Max (`scripts/search.py "desktop companion panel collapsible walkthrough"`):** Applied single dark-forest panel surface tokens matching `ScreenExplorer`, focused step headings with `aria-live="polite"`, and strict responsive boundary gating (`pointer: fine` desktop only) so mobile phones and coarse tablets render purely edge-to-edge.

---

## Track Selection Mascot Refinement Research & Skills Record (Dec 18, 2026)
- **Mobbin Mobile Onboarding Level Selection (`https://mobbin.com` mobile onboarding patterns via public search summaries):** Vertical full-width selectable cards (Beginner / Intermediate / Project track) scan fastest when each card anchors on one unmistakable character + visual metaphor cue, concise bold heading, single-sentence helper text, and a clear forest-active + lime-check selection indicator without duplicate category badges.
- **Refero & 60fps.design Selectable Card Patterns (`https://refero.design/`, `https://60fps.design/` via public pattern guidance):** Tactile radio-style onboarding options keep resting cards in quiet warm ivory (`#FBFAF4`) and elevate active choices via cohesive container fill (`#174832`) + crisp `150ms` cubic-bezier transitions (`prefers-reduced-motion` compliant), avoiding idle looping motion or jumpy card resizing.
- **SVG External-Image Browser Sandbox Finding (`public/assets/track-mascots/*.svg`):** Verified in headless Chromium that `<img src="/assets/track-mascots/*.svg">` blocks external `<image xlink:href="/assets/mascot/poses/infi-*.png">` subresources per browser privacy sandboxing, rendering only props without Infi. Rendering the exact vector geometry inline inside `ExperienceLevelCard` with unique scoped `<defs>` IDs (`si-track-beg-*`, `si-track-int-*`, `si-track-proj-*`) and direct `<image href="/assets/mascot/poses/infi-*.png">` preserves pixel-gloss Infi poses intact across all browsers without `<object>` subframe blocking or async flicker.
- **Installed Skills Invoked:** `frontend-design`, `turtleneck` / `turtleneck-ui` / `turtleneck-deslop` (including `contrast.mjs` upgrading unselected check border from `#CBD4C6` `1.36:1` fail to `#758777` `>= 3.4:1` pass and `measure.js`), `impeccable` (`context` + `craft-floor.md` + `detect`), `emil-design-eng`, `break-ui` (narrow `320px` text-wrapping art well scale), `mobile-native` (`touch-manipulation` + tap highlight suppression), `ui-ux-pro-max` (`scripts/search.py`), `transitions-dev` / `transitions-polish` (`--ease-smooth-out` `150ms` token timing), and `web-design-guidelines`.

---

## Connect Swipe Directional Moving Green Gradient Research (Dec 19, 2026)
- **Mobbin & 60fps.design Directional Swipe Feedback (`https://mobbin.com`, `https://60fps.design/` via public UI gesture summaries):** Mapping horizontal pointer translation (`x`) directly through GPU `useTransform` interpolations (`opacity` + `translateX`) gives immediate 1:1 visual confirmation during both drag and spring snap-back without dropping frames or triggering React re-renders per pointer move.
- **Refero & Transitions.dev Asymmetric Edge-Anchored Tints (`https://refero.design/`, `https://transitions.dev/` via public pattern guidance):** Anchoring directional color washes to the active card frame (`overflow-hidden`) rather than the whole viewport preserves deck depth on rear cards and keeps interactive Pass/Connect controls clear.
- **Skillinf Soft Organic Tech Adaptation (`src/screens/ConnectScreens.tsx`):** Applied two pointer-tracked composited gradient canvases (`z-[5]` base wash + `z-[12]` parallax sheen sweep) strictly inside the active viewable card: right swipe ("Connect") sweeps a luminous lime-emerald wash (`#B9ED49` -> `#1D6844`), while left swipe ("Pass") sweeps a deeper forest-sage green wash (`#0B2B1E` -> `#A9BEA1`), keeping card text crisp at `z-10`, resetting `x` on peer change, and honoring `reducedMotion`.

---

## Mobile Chrome Tab Responsiveness, External Tab Links & Splash GPU Animation Research (Dec 19, 2026)
- **Chrome UI & `interactive-widget=resizes-content` + Dynamic Viewport (`100dvh`) (`https://developer.chrome.com/blog/viewport-resize-behavior`, `https://web.dev/articles/viewport-units` via `search_web`):** Modern mobile Chrome defaults to `resizes-visual`, meaning an open virtual keyboard or browser address bar changes usable vertical height without automatically resizing layout viewports unless `interactive-widget=resizes-content` is paired with `100dvh`. Combining compact height media breakpoints (`max-height: 730px` for Chrome mobile tabs with URL bar visible) with tall viewport balance (`min-height: 855px` for `412x915` / `430x932`) prevents both bottom-dock overlap on Home and awkward dead trailing whitespace on Auth, Welcome, Connect, Application Status, and Chat empty states.
- **web.dev & Motion Compositor Performance (`https://web.dev/articles/animations-guide`, `https://motion.dev/docs/performance` via `search_web`):** Driving continuous background motion (`SkillinfGlassCoinsBackground` float/rock drift and fallback/ambient `SkillinfAurora` curtains) via GPU-composited native CSS `@keyframes` (`transform: translate3d(...) rotate(...)` + `opacity`) keeps mobile splash animations running off the main thread at 60fps across mobile Chrome/Safari—avoiding JS multi-keyframe loop stalls on first paint while honoring `prefers-reduced-motion` and explicit preview pause state.
- **MDN External Links & Mobbin Mobile Empty-State Centering (`https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a`, `https://mobbin.com` via `search_web`):** Using genuine `<a href=... target="_blank" rel="noopener noreferrer">` on external Profile links and Certificate verification links—alongside semantic `<a href="?screen=...">` links with URL query parameter resolution (`id`, `event`, `lesson`) across Home navigation cards—lets mobile Chrome users tap or long-press links cleanly into new tabs without abandoning the active session. Centering empty Chat / confirmation modules vertically (`my-auto`) eliminates lower-screen blank gaps above sticky composers.

---

## Zero-Delay Screen Switching, Idle Route Preloading & Connection Celebration Choreography Research (Dec 19, 2026)
- **Motion `AnimatePresence` (`mode="sync"` vs. `mode="wait"`) & `interrupt-ui` (`https://motion.dev` docs via `search_web`, `interrupt-ui/SKILL.md`, `choreograph/SKILL.md`):** Sequential `mode="wait"` blocks mounting the incoming screen (and triggering its lazy chunk/image render) until the entire `exit` animation completes (~240ms blind pause). Switching `ScreenRouter` on overlapping full-bleed `position: absolute` screens to `mode="sync"` with asymmetric durations (`160ms` enter / `100ms` non-blocking `pointer-events-none` exit) and keeping `ConnectionResultScreen` headlines/CTAs at `opacity: 1` from frame 0 eliminates stacked delays (~800ms -> ~160ms).
- **web.dev & Chrome Idle Prefetch + `image.decode()` (`https://web.dev`, `https://developer.chrome.com` via `search_web`):** Pre-warming route `import()` factories during `requestIdleCallback` and on tab/nav pointer intent (`onPointerDown` / `onPointerEnter` / `onFocus`), paired with background `new Image().decode()` for celebratory poses (`infi-celebrate.png`, `infi-connect.png`) before Connect match navigation fires, eliminates Suspense waterfall flashes and first-paint image pop-in on Vercel.
- **Emil Kowalski & `transitions-polish` Asymmetric Timing (`transitions-polish/SKILL.md`, `emil-design-eng/SKILL.md`, `gestures/SKILL.md`):** Fast `140ms` sheet/toast exits with `pointer-events-none` allow underlying touches mid-close, `onPointerDown` propagation guards protect inner card controls (`Safety`, `Full profile`) inside draggable decks, and `dragElastic={0.62}` with a `64px` / `260px/s` flick threshold delivers effortless 1:1 Connect swiping on mobile viewports.


