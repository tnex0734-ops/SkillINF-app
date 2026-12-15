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
