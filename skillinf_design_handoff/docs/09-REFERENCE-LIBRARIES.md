# 09 — Reference libraries and component sourcing

## Primary foundation
- **shadcn/ui** — https://ui.shadcn.com/ — composable accessible React components; adapt tokens and visual treatment.
- **Radix UI** — https://www.radix-ui.com/ — primitives for dialogs, popovers, dropdowns and other interaction-heavy patterns.
- **Motion for React** — https://motion.dev/ — transitions, springs, drag/swipe and reduced-motion support.
- **Lucide** — https://lucide.dev/ — consistent thin-line icon family.

## Selective inspiration / components
- **21st.dev** — https://21st.dev/ — browse React components and prompt/install patterns; inspect source and dependencies before adoption.
- **React Bits** — https://www.reactbits.dev/ — animated React components/backgrounds; select only a tiny number of effects.
- **Animate UI** — https://animate-ui.com/ — motion-oriented component primitives.
- **Motion Primitives** — https://motion-primitives.com/ — motion primitives and interactions.
- **Magic UI** — https://magicui.design/ — decorative or interaction components; keep effects restrained.
- **Aceternity UI** — https://ui.aceternity.com/ — expressive UI inspiration; avoid visual overkill.
- **Cult UI** — https://cult-ui.com/ — composable custom UI pieces; inspect compatibility.
- **Sanity UI** — https://www.sanity.io/ui — React UI toolkit associated with Sanity products; use only where its system fits, not as the default app shell.

## Visual research and references
- Mobbin — https://mobbin.com/ — real app screen patterns and flows.
- Refero — https://refero.design/ — screen layouts, product flows and interaction patterns.
- Transitions.dev — https://transitions.dev/ — transition and motion inspiration (verify current examples and licences).
- 60fps.design — https://60fps.design/ — motion patterns and interface animations (verify availability at time of use).
- Movin.design — https://movin.design/ — motion / visual effects reference. The user said “Benchow.dev” and “MotionIn.design”; those exact names/URLs were not confirmed. `Movin.design` may be what was intended for the latter; do not silently treat them as verified.
- HorizonX — https://horizonx.so/ — visual/asset inspiration; check asset licensing before use.
- Libraries.dev — https://libraries.dev/ — component/library discovery.

## Product inspiration (patterns, not visual copying)
- Duolingo: emotionally legible character states, expressive shapes, purposeful reward/learning delight. Study the shape language and animation rationale, do not copy Duo or the brand's exact style.
- Swiggy: motion-system consistency, documented micro-interaction patterns and handoff. The Swiggy motion case study describes how reusable motion conventions improve consistency.
- Zomato/Swiggy: clear action feedback, state visibility and fast task progression in high-frequency flows. Do not copy food-delivery visuals or iconography.

## Selection rule
Before adding any component, answer:
1. Does it solve a real screen need?
2. Does it work with current React/TypeScript/Tailwind versions and this project's accessibility model?
3. Can its styles be mapped to Skillinf tokens?
4. Can an existing installed dependency or a small local component do it better?
5. What is the bundle/performance/maintenance cost?

Do not install all listed libraries. Keep one primitive system and one motion system.
