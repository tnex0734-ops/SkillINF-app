# AGENTS.md — Skillinf Frontend Design-Engineering Contract

## Mission
Build and polish a flagship, mobile-first **Skillinf** student learning, internship, and collaboration prototype. Prioritise visual quality, responsive craft, accessibility, and cohesive interactions.

## Mandatory Pre-Work
1. Read `DESIGN.md`, `DESIGN_RESEARCH.md`, and docs under `skillinf_design_handoff/docs/` and `docs/` before making UI changes.
2. **Permanent Continuous Design Research Rule:** Before designing or significantly refining any screen, component, or interaction—even when not explicitly prompted—research at least three relevant real-world references (starting with Mobbin `https://mobbin.com/`, Refero `https://refero.design/`, `https://60fps.design/`, `https://transitions.dev/`, `https://horizonx.so/`, Duolingo, Swiggy, Zomato, and selective React/Radix/Motion primitives). Document findings, source URLs, and Skillinf adaptations in `DESIGN_RESEARCH.md`. Never claim to have inspected login-gated screens you could not access.

## Non-Negotiable Product Scope
- Preserve all 28 core screens and states across: login/registration, home, journey dashboard, internships, projects/learning, events/hackathons, certificates, profile/Skill Passport, notifications, and support.
- Include **exact two** differentiating capabilities:
  1. **Skillinf Connect** — professional intern discovery (swipe + explicit Pass/Connect buttons), mutual opt-in connection celebration, safety/block/report, and local demo chat.
  2. **Infi Guide** — context-aware learning companion UI with prompt chips and simulated local responses.
- Do not introduce leaderboards, streak economies, social feeds, hiring marketplaces, or backend APIs. Mark sample/demo content honestly (`Demo` / `Sample`).

## Responsive Behaviour (Mobile vs. Desktop)
- **Mobile (`<= 600px` or coarse mobile viewports):** Full edge-to-edge mobile application (`100dvh × 100vw`, `viewport-fit=cover`, `env(safe-area-inset-top/bottom)`). Hide desktop presentation backdrop, bezels, and outer margins completely. Minimum `16px` input font size so iOS/Android browsers never zoom on focus; never disable user zoom.
- **Desktop (`> 600px`):** Centered `390:844` phone preview shell scaled cleanly to fit within a single viewport (`1366×768`, `1440×900`, etc.) with zero outer page scrollbars, surrounded by a quiet deep-forest stage (`#0B241A`).
- **Homepage One-Viewport Rule:** The entire `Home` screen must fit comfortably inside one viewport (`360×800` and `390×844`) with **zero vertical scrollbar**, without hiding essential details or shrinking touch targets.

## Visual Craft & Brand Integrity
- **Direction:** Soft Organic Tech / Pixel Gloss (`#0B241A` / `#143A2B` Forest, `#C9EC50` restrained Lime, `#F3F1E7` / `#F8F7F0` Warm Ivory, `#E3EBDD` Muted Mint, `#A9BEA1` Sage). Never let pure `#FFFFFF` or `#000000` dominate.
- **Typography:** `Sora` for headings, `Inter` for UI/body, `IBM Plex Mono` sparingly for tabular counts/IDs. Evaluate `Lemon Milk` only if a properly licensed font asset is provided.
- **Official Logo:** Never redraw, trace, or approximate the Skillinf logo. Keep the labelled placeholder (`BrandMark`) until `assets/brand/skillinf-logo.svg` is provided.
- **Infi Mascot:** Use the approved transparent pose assets in `public/assets/mascot/poses/` selectively to reinforce state (`idle`, `wave`, `thinking`, `working`, `idea`, `connect`, `celebrate`, `encourage`, `sleep`).

## Motion & Accessibility Rules
- Follow the tokenized motion scale (`--duration-*`, `--ease-*` synced with `transitions.dev` and `src/motion/presets.ts`).
- Respect `prefers-reduced-motion` and the in-app reduced-motion accessibility switch.
- Prefer GPU-composited `transform` and `opacity`; animate `layout` only where continuity (like the floating nav capsule) genuinely demands it. Never use `transition: all` or `ease-in` on UI controls.
- Maintain `>= 44–48px` hit areas, visible `:focus-visible` rings, semantic landmarks, and non-colour status pairing (text + icon).

## Engineering & Verification Gate
- Keep stack lean: React, TypeScript, Vite, Tailwind CSS v4, Motion for React, Lucide React, Radix UI. Use route code splitting (`React.lazy` + `Suspense`) to keep initial bundle light.
- Always run `npm run typecheck`, `npm run lint`, and `npm run build`, inspect real rendered browser screenshots across `360×800`, `390×844`, `412×915`, `1366×768`, and `1440×900`, and report only verified results.
