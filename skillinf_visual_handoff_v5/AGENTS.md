# Skillinf Agent Rules — Research-First Visual Engineering

## Mission
Build and refine the existing Skillinf frontend as a premium mobile-first product. Visual quality, screen composition, typography, material treatments and meaningful motion are first-class requirements.

## Before each meaningful design task
1. Inspect the existing application and design system before editing.
2. Search Mobbin first for relevant real mobile screen patterns; supplement with Refero, 60fps.design, Transitions.dev and library documentation.
3. Inspect at least 3 relevant references when they are publicly accessible. Record URLs, observed patterns and how they were translated in `DESIGN_RESEARCH.md`.
4. Never claim to have inspected a paywalled or inaccessible screen/video. Record access limitations honestly.
5. Use the user's uploaded references in `assets/references/` as primary direction, not a template to copy.

## Product constraints
- Preserve all challenge-required screens and functions.
- Exactly two additional product capabilities: Skillinf Connect and Infi Guide.
- Do not create a third extra feature.
- Frontend-only. All demo content and simulated results must be labelled.
- Preserve the original Skillinf logo; never invent/retrace/warp it.

## Visual constraints
- Soft Organic Tech / Pixel Gloss.
- Palette: forest, emerald, restrained lime, muted mint, warm ivory, sage, charcoal.
- Display typography may use Instrument Serif; UI text uses a highly readable sans-serif such as Inter/Geist.
- Avoid pure-white dominant surfaces, neo-brutalism, excessive glassmorphism, uncontrolled glow, random gradients, decorative clutter and generic repeated card grids.
- Every screen has its own content hierarchy, while sharing tokens and components.
- Mobile home must fit one viewport at 360×800 and 390×844 with no vertical scroll; do not shrink text or touch targets to achieve this.
- Mobile Vercel URL: edge-to-edge app. Desktop URL: centred, proportionally scaled phone presentation.

## Motion rules
- Use Motion for React and selected Motion Primitives / Transitions.dev patterns.
- Use motion to explain hierarchy, causality, state, progress and feedback—not as decoration.
- Respect `prefers-reduced-motion` and provide static fallbacks.
- Never animate the official logo geometry itself; animate reveal, light sweep or surrounding particles.
- For carousel/swipe cards, preserve visible rear cards and explicit pass/next controls.

## React Bits Pro rules
- Use the official React Bits Pro docs.
- Do not commit the license key. Keep `REACTBITS_LICENSE_KEY` in local `.env.local` / secret storage.
- Merge registries into existing `components.json`; do not overwrite existing config.
- Install Glass Coins via the user's requested Starter registry command after checking entitlement.
- Inspect installed component code and export names before importing.
- Test mobile performance and WebGL fallback.

## Engineering rules
- Preserve the existing React + TypeScript + Vite + Tailwind v4 + Motion architecture unless there is a documented reason to change it.
- Keep components reusable, typed and accessible.
- Lazy-load heavyweight screen modules and WebGL/3D effects.
- Do not expose license keys through `VITE_` client variables or ship them in source bundles.
- Do not remove semantic accessibility, labels, focus states or reduced motion when removing a visible Accessibility menu entry.
- Every completion claim must be backed by build/test output and inspected browser screenshots.
