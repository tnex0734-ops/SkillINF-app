# DESIGN.md — Skillinf Visual & Motion Design System (v5)

> **Direction:** **Editorial Green Glass / Soft Organic Tech** — deep forest/emerald surfaces, restrained lime glass highlights, warm ivory editorial breathing space, soft tactile card decks, the official Skillinf wordmark, and both Pixel-Gloss **Infi** + Pearlescent Cloud **Infi Guide** states.

---

## 1. Colour Tokens (`src/styles/tokens.css`)
| Token | Hex | Role |
|---|---|---|
| `--si-forest-950` | `#071F16` | Deepest dark stage, splash background, text on lime |
| `--si-forest-900` | `#0B2B1E` | Floating nav capsule, dark surface ink, anchors |
| `--si-forest-800` | `#123D2C` | Featured dark glass cards, focused capability card |
| `--si-emerald-700` | `#1D6844` | Emerald highlights, accent links, gradients |
| `--si-lime-500` | `#B9ED49` | Primary CTAs, active nav capsule (pair with `#071F16` ink) |
| `--si-lime-300` | `#DDF69C` | Specular rims & high-contrast highlights on dark |
| `--si-mint-100` | `#E2EBDD` | Secondary workspace panels & badges |
| `--si-ivory-100` | `#F5F2E8` | Primary warm ivory mobile canvas |
| `--si-ivory-50` | `#F9F7F0` | Elevated card & modal sheet surfaces |
| `--si-sage-300` | `#B9C8B2` | Muted dividers, inactive nav icons on dark |
| `--si-ink-900` | `#1C241E` | Primary body copy on light surfaces |
| `--si-ink-700` | `#435247` | Secondary copy |
| `--si-ink-500` | `#536258` | Subtle metadata (`>=5.5:1` WCAG AA contrast on ivory) |

Never use pure `#FFFFFF` or `#000000` as dominant backgrounds. Always pair semantic status colours with an explicit icon and label.

---

## 2. Typography Pairing (`Section 01` & `04-TYPOGRAPHY.md`)
- **Editorial Display (`--si-font-serif`, `.font-editorial` / `.si-display-*` / `.si-editorial-h1`):** **Instrument Serif** (Regular 400, `-0.025em` tracking, `0.98–1.08` line-height, SIL OFL 1.1) used globally across welcome heroes, major screen headings, onboarding/assistant titles, feature-card titles, editorial section headings, achievement/certificate titles, and Connect peer names.
  - `Display XL`: `38–44px` (`clamp(36px, 9.6vw, 42px)`) · Weight `400`
  - `Display L`: `32–36px` (`clamp(29px, 7.6vw, 34px)`) · Weight `400`
  - `Editorial H1`: `26–30px` (`clamp(24px, 6.4vw, 28px)`) · Weight `400`
- **Functional UI (`--si-font-ui`, `.si-heading-*`, `.si-body-*`, `.si-caption`):** **Inter** (`400–600`) for body copy (`16px` / `14px`, `1.45–1.6` leading), forms (`>= 16px` interactive inputs), navigation, buttons, metadata, cards, and notifications.
- **Technical Metadata (`--si-font-mono`, `.font-mono-num`):** **IBM Plex Mono** sparingly for certificate verification IDs, codes, and numerical tabular counts.

---

## 3. Official Brand Mark & Mascot Continuity
- **Official Logo (`public/assets/brand/skillinf-original-logo.webp` & `.png`):** Preserved without tracing, recolouring, or stretching (`592×237`). Placed directly on warm ivory or framed inside a high-contrast light/frosted medallion on `#071F16` / `#0B2B1E` dark surfaces so dark-emerald lettering remains crisp.
- **Pixel-Gloss Infi (`public/assets/mascot/poses/`):** Primary brand companion across onboarding steps, workspace, Connect match, empty states, and support.
- **Pearlescent Cloud Infi Guide (`public/assets/mascot/guide-cloud/`):** Dedicated alternate assistant mode reserved for `23 Infi Guide`.

---

## 4. Responsive Presentation & Motion Architecture
- **Mobile (`<= 600px`, coarse or short landscape):** Edge-to-edge full-viewport application (`100dvh × 100vw`, `viewport-fit=cover`, `env(safe-area-inset-*)`).
- **Desktop (`> 600px` fine pointer):** Centered `390:844` phone preview scaled cleanly inside `1366×768` and `1440×900` with zero outer page scrollbars.
- **Home One-Viewport Rule:** Complete primary Home screen visible at `360×800` and `390×844` with zero vertical scroll.
- **Tokenized Motion:** `--duration-*` / `--ease-*` synced with `transitions.dev`, 1:1 pointer-tracked card drags, reduced-motion / offscreen `paused` controls, and static SVG fallbacks for WebGL layers (`glass-coins-static-fallback.svg`).

---

## 5. V9 Card Design System & Visual Asset Discipline
- **Seven Controlled Card Variants (`src/components/cards/CardShell.tsx` & `src/styles/tokens.css`):**
  - `.si-card-neutral` (`#F9F7F0` warm ivory, fine hairline border): default for catalogue tracks, programme lists, checklists, and secondary summaries.
  - `.si-card-soft` (`#E2EBDD` muted mint): contextual metadata, status panels, and progress containers.
  - `.si-card-image-led` (`#F9F7F0` + 16:9 / compact `CardMedia`): project showcases, event rows, and editorial visual cards.
  - `.si-card-featured` (`#123D2C` -> `#0B2B1E` forest-emerald surface + `#F5F2E8` typography): reserved selectively for one featured opportunity or primary hackathon detail hero.
  - `.si-card-dark` (`#0B2B1E` -> `#071F16`): active-learning workspace modules (`ActiveLearningCard`).
  - `.si-card-progress` (`#E2EBDD` + inline tabular progress): `ProgressSummaryCard` & milestone summaries.
  - `.si-card-credential` (`#F9F7F0` -> `#EFF4EA`): compact `CertificateMiniCard` with `IBM Plex Mono` metadata and `credential-seal.webp` artwork.
- **Colour Restraint & Density:** Never colour every card green; keep green exclusively for featured opportunities, active learning cards, and primary CTAs. Compact listing cards show at most two secondary metadata pills and avoid unrequested truncation on key titles.
- **Image Asset Hygiene (`public/assets/cards/`):** Use bespoke domain-matched `800×450` WebP artwork with zero baked text, logos, or UI labels; pair every image with an editorial CSS/HTML overlay only when needed and an accessible `onError` branded surface fallback inside `CardMedia`.
- **Containment Rule:** Fix clipping/overflow inside flex/grid tracks (`min-width: 0`, `minmax(0, 1fr)`, responsive padding) rather than hiding cut-off controls with `overflow: hidden`.
- **V10 Home 3D Product-Render Rules (`public/assets/quick-access/*.webp` & `home-covers/*.webp`):** Render transparent `512×512` 3D icons directly on `#FBFAF4` ivory tiles (`object-contain`, zero wrapper boxes, zero label ellipsis); reserve `ActiveLearningCard` as the sole forest-green Home card; avoid mascot stickers on Home tiles; use `getHomeTrackCover(domain)` only for matched domains and fall back to a neutral branded icon panel (`Sparkles`) rather than unrelated imagery.

---

## 6. V10 Global Spacing, Density & Progressive Disclosure Rules
- **Extended Spacing Scale (`--si-space-*`):** `4, 8, 12, 16, 20, 24, 32, 40, 48, 64px` (`--si-space-1` through `--si-space-16`), with shared `@layer components` container clearance (`.device-screen__content` `96px`, `.device-screen--has-infi-fab .device-screen__content` `144px`) replacing per-screen `pb-*` overrides.
- **Asset & Badge Restraint:** Never duplicate credential imagery across earned vs. in-progress wallet entries (`credential-seal.webp` vs. domain track cover); keep `Infi` out of formal `CertificateDetail` credential frames; avoid stamping repeating `New`/`Completed`/`Previewable` badge pills on list rows (use quiet `8px` unread dots or inline status labels); separate developer/prototype state toggles cleanly below primary CTAs.

---

## 7. V13–V16 Home Architecture & Screen Containment Rules
- **Single Data-Driven Home Component (`src/screens/HomeScreen.tsx` & `src/utils/homeState.ts`):** Always derive Home mode from real active-learning state (`resolveHomeState`) rather than duplicating separate Home screens. Keep shared vertical rhythm (`20px` horizontal inset, `18px` section gap): centered original Skillinf `BrandMark`, `EventBannerCarousel`, `Quick access` 2×2 grid, neutral `Recommended track`, conditional `ExploreMoreCards` (`no-active-learning` only), or conditional `ContinueLearningOverlay` dock (`active-learning` only).
- **Never override `.device-screen` with Tailwind `relative`:** `.device-screen` defines `position: absolute; inset: 0;` in `@layer components`. Adding utility `relative` overrides `position: absolute` in Tailwind v4's cascade, collapsing screen height to flow children and misplacing `bottom-[...]` floating bars. `position: absolute; inset: 0;` already establishes a containing block for child overlays.
- **Event Carousel Rules (`src/components/cards/EventBannerCarousel.tsx`):**
  - Full-width horizontal CSS scroll-snap carousel (`scroll-snap-type: x mandatory`, `gap: 12px`, `flex: 0 0 100%` slides) targeting `1.62 / 1` (`188–226px` on phones) with deep-forest right-focal assets (`public/assets/events/{ai-project-weekend,skillinf-build-sprint,design-systems-sprint}.webp`) and left dark gradient scrim keeping `Instrument Serif` headline + concise 1–2 line summary readable.
  - **Explicit exclusions:** No visible arrows, pagination dots, numeric counters, autoplay timers, category/mode pills (`Workshops · Hybrid`), `Sample`/`Demo`/`Saturday Session` badges, or inner `Register` buttons. Every slide is one semantic link opening Event Detail; dates and prize details appear only when verified (`getVerifiedBannerEventDate`, `getVerifiedBannerPrize`).
- **Active-Learning Continue Dock (`src/components/ContinueLearningOverlay.tsx` & `tokens.css`):**
  - Fixed `~68–72px` height compact control anchored above `.floating-nav` (`max-w-[420px]`, contour texture `/assets/overlay/continue-dock-texture.svg`). Shows only book icon well + `{trackName} · Module {moduleNumber}` (`@container device` adaptive labels `.si-dock-full` / `.si-dock-compact` / `.si-dock-tight`) + primary lime `Continue ->` link. Never render `"Continue Learning"` titles, progress bars, percentages, mascots, badges, or close `X` controls.
  - Gate dock clearance behind `.device-screen--has-continue-overlay .device-screen__content--home` (`168px` mobile / `156px` compact desktop) so completing or clearing active learning removes both the dock and all reserved dock padding immediately (`92px` / `84px` nav clearance).
- **No-Active-Learning Explore More (`src/components/ExploreMoreCards.tsx`):**
  - Renders solely in `no-active-learning` state below `Recommended track` as two illustrated warm-neutral/soft-sage cards (`Browse all tracks` using `public/assets/explore/browse-tracks-product-render.webp` and `Explore projects` using `public/assets/explore/explore-projects.webp`) without extra badges, filler cards, or forced single-viewport squishing.

---

## 8. Final Four Target Screens Rules (Upload, Wallet, Certificate Detail & Skill Passport)
- **Project Submission Upload Zone (`src/screens/MyWorkScreens.tsx`):** Keep mobile file selection anchored on a visible native `<input type="file">` picker (`Choose file`, `min-h-[44px]`) plus progressive pointer drag-and-drop; display `project-upload-illustration.svg` (`max 100 × 84px`) inside a soft sage/ivory container only in idle state, replace idle artwork with a compact truncated filename + size + explicit `44×44px` remove button row on selection, preserve all other form values cleanly on validation error, and label local sample attachments `(Demo)`.
- **Certificate Wallet (`src/components/cards/EventAndCredentialCards.tsx`, `src/screens/CertificateScreens.tsx`):** Render `certificate-wallet-illustration.svg` inside a soft sage image well within a neutral ivory card for earned credentials (`View certificate` dark-forest primary inside the card footer, `Demo PDF` secondary on a single row even inside scaled `1366×768` shells); keep in-progress items neutral with domain track artwork, a single progress bar + percentage, and explicit `Continue track` action.
- **Certificate Detail (`src/screens/CertificateScreens.tsx`):** Treat `certificate-frame.svg` (`1200×840`) as a pure ornamental border overlay frame and keep all brand marks, titles, learner names, dates, and sample status in `@container`/`cqw`-scaled live DOM typography safely clear of corner brackets (`top-[15.2%]`), top infinity medallion (`<= 25%`), and bottom seal (`>= 80%`) across all desktop and mobile scales. Never bake text or invent serial IDs/QR verification links.
- **Skill Passport Preview (`src/components/MiniSkillPassportCard.tsx`, `src/components/lanyard/Lanyard.jsx`, `src/utils/miniPassportFaces.ts`):** Uses the interactive 3D Lanyard ID-card passport pinned to `finish="matte"` (`roughness: 0.96`, `clearcoat: 0`, `envMapIntensity: 0.12`, `size: 0.72`, reduced `normalScale` grain) with high-contrast dark-forest typography (`84px` stroked `Instrument Serif` name, `#0E4B32` domain, `#071F16` skill chips, concise `Tap to flip` / `Tap for front` badges) and `StaticPassportFallback` for reduced-motion or no-WebGL contexts.

---

## 9. Desktop-Only Guided Presentation Layer (`feat/desktop-guided-presentation`)
- **Responsive Presentation Separation (`src/hooks/useDesktopGuide.ts`, `src/components/DeviceShell.tsx`, `src/styles/tokens.css`):** Desktop guide chrome (`DesktopGuidePanel`, `DesktopGuideOverlay`, `ScreenExplorer`) is strictly gated to desktop/laptop viewports (`> 600px` and fine-pointer non-coarse screens). Phones (`<= 600px`), coarse-pointer tablets (`<= 1180px`), and short landscape touch viewports render pure edge-to-edge mobile UI with zero desktop guide components mounted.
- **Wide Desktop Rail vs. Compact Desktop Drawer:** Viewports `>= 1121px` show the three-column stage (`ScreenExplorer | 390:844 phone | DesktopGuidePanel` `264–318px` max height `calc(100dvh - 28px)` internal scroll). Fine-pointer compact desktops (`601px–1120px`) keep `.device-shell` unobstructed with a top-right `"Guide"` trigger opening a collapsible right overlay drawer.
- **Progressive Overview -> Guide -> Walkthrough Flow (`src/data/screenGuides.ts`, `src/data/tabGuides.ts`):** Loads quietly in `Overview` (never auto-launching a tour), transitions cleanly into `Guide` intro (`infi-welcome`/`infi-explaining` mascot, screen purpose, `What to notice`, `What you can do next`) and bounded `pointer-events-none` SVG spotlight walkthroughs (`DesktopGuideOverlay`) driven by non-intrusive `data-guide-target` attributes across all 29 routes. Supports `ArrowLeft`/`ArrowRight`/`Escape`, automatic tour cancellation on screen switch without resetting demo data, graceful missing-target hints (`infi-thinking`), and completion feedback (`infi-celebrating`).
