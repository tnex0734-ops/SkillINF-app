# Skillinf Mobile App — Frontend Prototype

A mobile-first frontend design-engineering prototype for **Skillinf** (**Learn. Build. Grow.**), built with React 19, TypeScript, Vite, Tailwind CSS v4, Motion (`motion/react`), Lucide React, and Radix UI primitives.

## Highlights
- **Responsive Dual Presentation Shell:**
  - **Mobile (`<= 600px` and mobile portrait/landscape):** Opens edge-to-edge as a native-feeling web application (`100dvh × 100vw`, `viewport-fit=cover`, `env(safe-area-inset-*)`, `>= 16px` form inputs).
  - **Desktop (`> 600px`):** Displays a centered `390:844` Figma-like phone frame scaled cleanly inside a single viewport (`1366×768`, `1440×900`) without outer page scrollbars.
- **One-Viewport Homepage:** Designed to display greeting/notifications, compact horizontal current-learning card, 4 quick-access destinations, recommended internship track, upcoming demo event, and floating pill nav inside one screen (`360×800` & `390×844`) with zero vertical scrollbar.
- **28 Core Screens & States:** Splash (official logo placeholder), Welcome, Sign In, Create Account, Interest Setup, Home, Journey Dashboard, Explore Hub, Internship Results, Internship Detail, Application State, Events & Hackathons, Event Detail, My Work, Learning Module, Lesson Detail, Project Brief, Project Submission, Review Feedback, Certificate Wallet, Certificate Detail, Skillinf Connect Discovery, Mutual Match Result, Local Chat, Infi Guide, Profile / Skill Passport, Notifications, and Support.
- **Two Differentiating Capabilities:**
  1. **Skillinf Connect** — 1:1 pointer-tracked swipe discovery + explicit Pass/Connect buttons, safety/block/report sheet, mutual match celebration, and local mock chat.
  2. **Infi Guide** — context-aware learning companion with suggested prompts and simulated local guidance.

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

## Official Logo Placeholder Note
`assets/brand/skillinf-logo.svg` was not included in the source handoff pack. [BrandMark.tsx](src/components/BrandMark.tsx) preserves a clearly labelled official logo slot until the real SVG/PNG is added.

## Documentation
- [DESIGN.md](DESIGN.md) — Visual & motion system
- [DESIGN_RESEARCH.md](DESIGN_RESEARCH.md) — Continuous design research log
- [docs/SKILLS-AND-INSTALLATION.md](docs/SKILLS-AND-INSTALLATION.md) — Verified Antigravity design/motion skills
- [AGENTS.md](AGENTS.md) & [GEMINI.md](GEMINI.md) — Design-engineering & research rules
