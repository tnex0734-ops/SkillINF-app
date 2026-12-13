# Skillinf — Visual Design & Design-Engineering Handoff v5

This package is a research-backed frontend handoff for the next Skillinf iteration. It combines the user-supplied moodboards and videos, generated assistant character assets, the previous Infi pixel mascot set, original Skillinf logo, custom SVG feature artwork, screen specifications, motion guidance, and a detailed Antigravity/Gemini master prompt.

## Start here
1. Read `MASTER_PROMPT.md`.
2. Read `docs/01-PRODUCT-AND-BRIEF.md` and `docs/02-ART-DIRECTION.md`.
3. Read `docs/06-GLASS-COINS-REACTBITS-PRO.md` before installing the licensed component.
4. Inspect `assets/references/` and the generated `assets/mascot/guide-cloud/` states.
5. Paste `MASTER_PROMPT.md` into the existing Antigravity workspace. Do not start a second application.

## Package contents
- `MASTER_PROMPT.md` — complete prompt for Gemini / Antigravity Max mode.
- `AGENTS.md` — persistent research-first design and implementation rules.
- `GEMINI.md` — short agent bootstrap instructions.
- `docs/` — product, art direction, screen plan, typography, motion psychology, Glass Coins setup, swipe decks, AI assistant, skills, research and QA.
- `assets/brand/` — user-provided original Skillinf logo, preserved without recreation.
- `assets/mascot/infi-pixel/` — previous nine-pose Infi pixel mascot set.
- `assets/mascot/guide-cloud/` — newly generated four-state pearlescent assistant character and source sheet.
- `assets/feature-cards/` — custom editable SVG artwork for internships, learning, projects, events and certificates.
- `assets/references/` — original user image and video references, plus still frames.
- `assets/motifs/` — infinity orbit, petal frame and non-animated Glass Coins fallback illustration.
- `code/` — example feature-deck and Glass Coins integrations, design tokens and registry configuration snippet.

## Scope guardrail
Challenge-required features remain the core. Exactly two additional product capabilities are included: **Skillinf Connect** and **Infi Guide**. The welcome carousel only showcases existing Skillinf services and these two approved additions; it is not a new feature in itself.

## Important license and brand notes
- The React Bits Pro component requires the user's own valid license key. The key is never included in this ZIP.
- `components.json` must be merged with the existing project configuration; do not replace the full file.
- The supplied Skillinf logo is included as a reference/brand asset and must not be redrawn or distorted.
- No font binaries are bundled. Instrument Serif is open-source under SIL OFL 1.1; use the official source or Google Fonts.
- Sample event prize values must be sourced from real brief/event data. Otherwise say “Prize details to be announced”.

## Build boundary
This is a frontend-only handoff. No backend, authentication service, AI API, real messaging service, certificate verification service or event registration API is required. All simulation states must be clearly labelled as prototype/demo data.
