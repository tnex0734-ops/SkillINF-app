# Skillinf Mobile App — UI Design & Frontend Handoff Pack

**Version:** 1.0 · **Prepared:** 9 December 2026 · **Scope:** frontend prototype only

This folder is the design/implementation source of truth for Gemini in Antigravity. It is intentionally more detailed than a single prompt so the coding agent can preserve the visual system and make consistent decisions screen by screen.

## Start here

1. Read [`AGENTS.md`](./AGENTS.md), then [`DESIGN.md`](./DESIGN.md).
2. Read every file in [`docs/`](./docs/) before creating components.
3. Inspect [`assets/mascot/`](./assets/mascot/), [`assets/illustrations/`](./assets/illustrations/) and the user reference moodboard.
4. Paste [`MASTER_PROMPT.md`](./MASTER_PROMPT.md) into Gemini/Antigravity in **High / Max** mode.
5. Ask Gemini to first return a concise implementation plan and file map; then implement the frontend in phases.

## Package contents

- Product scope based on Skillinf's live public website and the official challenge brief.
- Exactly two new capabilities: **Skillinf Connect** and **Infi Guide**.
- 28-screen blueprint and prototype flows.
- UI design tokens, responsive phone shell CSS, motion presets, UX rationale, accessibility and QA rules.
- 9-state original Infi infinity mascot sprite sheet, individual transparent PNGs and an idle-loop preview GIF.
- Editable SVG illustrations and decorative brand motifs.
- Your supplied references, renamed and indexed, plus generated concept boards clearly marked as inspiration only.
- Agent skill setup commands, component-library policy and a complete Gemini master prompt.

## Important constraints

- Frontend only. No backend, real authentication, database, payment, live AI, or real messaging service.
- Use local mock data and simulated states. Be honest in the UI: demos are demos.
- Use the **original Skillinf logo** only after adding the real supplied SVG/PNG to `assets/brand/`. No AI-generated replacement logo is permitted.
- Do not treat generated moodboard text or fabricated dates/statistics as real product information.
- The desktop presentation is a centred phone prototype. On mobile it becomes a full-screen mobile experience.
- The phone frame must remain within one desktop viewport. Inner page content may scroll when it genuinely needs to; the device chrome and app shell must never create page-level scrolling.

## Suggested stack

Reuse the existing project's stack if one already exists. If this is a blank project, use React + TypeScript + Vite, Tailwind CSS, Motion for React, and Lucide React. Use shadcn/ui as the composable foundation and selectively source individual components from 21st.dev or React Bits. Do not install every component library listed in the research list.

## Asset notes

`assets/mascot/poses/` contains 9 transparent Infi poses. Use the matching expression to support the state; do not animate every pose constantly. `assets/references/generated-concepts/` are art-direction references only; do not lift text, screen details or pseudo-branding from them. The uploaded user moodboard references are retained as reference images.

## Unresolved source assets

The actual Skillinf logo artwork was not attached as a standalone SVG/PNG. Add it at `assets/brand/skillinf-logo.svg` when available. Until then, keep a clearly-labelled logo placeholder in the splash area rather than drawing a replacement.

## Source of truth order

1. Official challenge brief supplied in the conversation.
2. Skillinf's current official website: https://www.skillinf.in/ and https://www.skillinf.in/internships
3. This handoff's product, screen and design specifications.
4. User-uploaded visual references.
5. External libraries and inspiration sources.

If sources conflict, do not silently invent facts. Preserve the challenge's mandatory screens and use labelled sample content for data that is not published.
