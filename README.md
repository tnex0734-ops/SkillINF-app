# Skillinf Mobile App — Frontend Prototype

A mobile-first frontend design-engineering prototype for **Skillinf** (**Learn. Build. Grow.**), built with React 19, TypeScript, Vite, Tailwind CSS v4, Motion (`motion/react`), Lucide React, and Radix UI primitives.

## Highlights
- **Responsive Dual Presentation Shell & Desktop Screen Explorer:**
  - **Mobile (`<= 600px` and mobile portrait/landscape):** Opens edge-to-edge as a native-feeling web application (`100dvh × 100vw`, `viewport-fit=cover`, `env(safe-area-inset-*)`, `>= 16px` form inputs).
  - **Desktop (`> 600px`):** Displays a searchable, collapsible left **Screen Explorer** beside a centered `390:844` phone preview frame (`1366×768`, `1440×900`) with zero outer scrollbars.
- **Global Editorial Typography & Brand:** Unified **Instrument Serif** (editorial display/hero/certificate titles) + **Inter** (UI/controls/forms) + **IBM Plex Mono** (tabular IDs) across all 28 screens, using the supplied official Skillinf logo (`public/assets/brand/`).
- **One-Viewport Homepage:** Displays `"Good morning, Arjun."`, compact active-track card, 4 quick-access destinations, recommended track, upcoming event (`"Prize details to be announced"`), and floating 5-tab nav cleanly inside `360×800` and `390×844` with zero vertical scroll.
- **28 Core Screens & 2 Differentiating Capabilities:**
  1. **Skillinf Connect** — 3-layer card discovery stack with organic petal portrait framing, 1:1 swipe + Pass/Connect controls, safety/block/report, mutual match, and local mock chat.
  2. **Infi Guide** — deep-forest pearlescent cloud companion (`idle`, `thinking`, `speaking`, `celebrating`) plus a contextual floating helper sheet on learning, project brief, submission, and review screens.

## Development
```bash
npm install
npm run dev
```

## Verification & Build
```bash
npm run typecheck
npm run lint
npm run build
```

## Vercel Deployment & Preview Workflow
- [vercel.json](vercel.json) configures Vite (`npm run build` -> `dist`) with SPA fallback rewrites (`/(.*) -> /index.html`) so deep routes refresh cleanly.
- **Production:** Connect the GitHub repository (`SkillINF-app`) in Vercel with Production Branch set to `main`. Every push to `main` deploys to production automatically.
- **Previews:** Push any feature branch or open a pull request against `main` to trigger an isolated Vercel Preview deployment automatically, or run `npx vercel login` followed by `npx vercel` / `npx vercel --prod` locally.

## Official Logo Asset
Uses the supplied official Skillinf artwork in [public/assets/brand/](public/assets/brand/skillinf-original-logo.png) framed in [BrandMark.tsx](src/components/BrandMark.tsx) without alteration.

## Documentation
- [DESIGN.md](DESIGN.md) — Visual & motion system
- [DESIGN_RESEARCH.md](DESIGN_RESEARCH.md) — Continuous design research log
- [docs/SKILLS-AND-INSTALLATION.md](docs/SKILLS-AND-INSTALLATION.md) — Verified Antigravity design/motion skills
- [AGENTS.md](AGENTS.md) & [GEMINI.md](GEMINI.md) — Design-engineering & research rules
