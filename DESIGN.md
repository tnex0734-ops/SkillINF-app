# DESIGN.md — Skillinf Visual & Motion Design System

> **Direction:** **Soft Organic Tech / Pixel Gloss** — warm ivory canvases, deep forest anchors, muted mint panels, restrained lime primary actions, and a voxel-gloss infinity mascot (**Infi**).

---

## 1. Colour Tokens (`src/styles/tokens.css`)
| Token | Hex | Role |
|---|---|---|
| `--si-forest-950` | `#0B241A` | Desktop stage backdrop, deepest ink on lime |
| `--si-forest-900` | `#143A2B` | Floating nav pill, hero surfaces, primary headings |
| `--si-forest-800` | `#1E4B36` | Secondary dark gradients & active hovers |
| `--si-forest-700` | `#2F6545` | Focus rings, accent links, progress fill on light |
| `--si-lime-500` | `#C9EC50` | Primary CTAs, active nav capsule |
| `--si-lime-400` | `#D8F36F` | High-contrast labels on dark forest |
| `--si-sage-500` | `#A9BEA1` | Decorative accents, secondary muted elements |
| `--si-sage-300` | `#C4D3BE` | Dividers, inactive nav icons on dark |
| `--si-mint-100` | `#E3EBDD` | Secondary workspace panels, badges, chips |
| `--si-ivory-100` | `#F3F1E7` | Primary app canvas |
| `--si-ivory-50` | `#F8F7F0` | Elevated card & sheet surfaces |
| `--si-ink-900` | `#18251E` | Body copy |
| `--si-ink-700` | `#43564A` | Secondary copy |
| `--si-ink-500` | `#55645A` | Subtle metadata (`>=5.5:1` WCAG AA on ivory) |

Never use pure `#FFFFFF` or `#000000` as dominant backgrounds. Always pair semantic status colours with an explicit icon and label.

---

## 2. Typography & Lemon Milk Evaluation
- **Headings (`--si-font-display`):** **Sora** (600–700) with crisp optical tracking (`-0.02em`).
- **UI & Body (`--si-font-body`):** **Inter** (400–600), `16px` default body and **minimum `16px` on form inputs** to prevent unwanted mobile browser auto-zoom.
- **Tabular Metadata (`--si-font-mono`):** **IBM Plex Mono** sparingly for weeks, durations, counts, and sample verification IDs.
- **Lemon Milk Evaluation:** Evaluated per brief. No licensed Lemon Milk font file was supplied with the project assets, and Lemon Milk's wide all-caps geometry degrades compact mobile scanability. Therefore, **Sora** remains the licensed open display typeface and Lemon Milk is omitted cleanly.

---

## 3. Responsive Presentation Architecture
- **Mobile (`<= 600px`, or coarse/short landscape viewports):** Full edge-to-edge application (`100dvh × 100vw`, `viewport-fit=cover`, `env(safe-area-inset-*)`). Desktop backdrop, bezels, and presentation margins are completely hidden.
- **Desktop (`> 600px` fine pointer):** Centered `390:844` Figma-like phone shell scaled proportionally to fit `1366×768` and `1440×900` inside a single viewport with zero outer scrollbars.
- **Homepage One-Viewport Constraint:** Home displays Greeting/Notifications, Compact Horizontal Current-Learning Card, 4 Quick-Access Destinations, Recommended Internship, Upcoming Event, and Floating Nav inside one screen (`360×800` & `390×844`) with zero vertical scrollbar.

---

## 4. Tokenized Motion System (`transitions.dev` + Emil Kowalski Standards)
- Durations & curves live in `--duration-*` / `--ease-*` (`src/styles/tokens.css`) and `src/motion/presets.ts`:
  - Tap feedback: `120ms` (`scale(0.98)`)
  - Quick exits / sheet close: `150ms` (`--duration-quick`)
  - Tab/state swaps & modal open: `250ms` (`--duration-fast`, `--ease-smooth-out: cubic-bezier(0.22, 1, 0.36, 1)`)
  - Sheet / drawer enter: spring / `--ease-drawer` (`cubic-bezier(0.32, 0.72, 0, 1)`), swipe-to-dismiss along the Y axis
  - Gestures: 1:1 `useMotionValue` pointer tracking with `dragMomentum={false}` and velocity-seeded spring settle
  - Accessibility: Full `prefers-reduced-motion` support plus in-app reduced-motion preview switch; hover styles gated behind `@media (hover: hover) and (pointer: fine)`.
