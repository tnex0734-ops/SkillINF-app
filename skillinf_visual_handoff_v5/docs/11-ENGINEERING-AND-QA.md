# Frontend Engineering and Visual QA

## Stack preservation
React, TypeScript, Vite, Tailwind CSS v4, Motion for React, Lucide and existing Radix/shadcn foundations. Keep the existing architecture if it is stable.

## Responsive behaviour
- Mobile Android/iOS: same Vercel URL renders an edge-to-edge app, no desktop bezel.
- Desktop: centred proportional 390:844 phone preview, complete frame visible at 1366×768 and 1440×900.
- Use responsive CSS, `100dvh`, `viewport-fit=cover`, safe areas and keyboard-aware layouts.
- Home fits viewport at 360×800 and 390×844 with no vertical scroll. All main content visible without shrinking type or controls.
- Long content screens may have an internal scroll region. Do not accidentally clip content under fixed nav or bottom CTAs.

## Performance
- Lazy-load Glass Coins and assistant visual effects.
- Stop animations when hidden/offscreen or when reduced-motion preference is active.
- Keep Glass Coins count and quality low on mobile.
- Use optimized SVG/PNG sizes and responsive images.
- Inspect bundle size; code-split long screen groups.
- Avoid pointer handlers/3D transforms on every card when not necessary.

## QA viewports
- 360×800
- 390×844
- 412×915
- 1366×768
- 1440×900

## QA checklist
- [ ] Splash uses original Skillinf logo without distortion.
- [ ] Glass Coins install verified; mobile tuning applied; WebGL fallback included.
- [ ] Welcome product carousel shows centre and rear cards; no horizontal page scroll.
- [ ] CTA remains visible on welcome.
- [ ] Signup and sign-in are readable with ambient graphics behind only.
- [ ] Home fully visible with no vertical scroll at 360×800 / 390×844.
- [ ] Recommended tracks use title, description and duration only; no duplicate badges.
- [ ] Upcoming event has accurate prize text or “Prize details to be announced”.
- [ ] Connect shows back cards behind active card and explicit pass/connect actions.
- [ ] Infi Guide uses state-specific assistant expression and prototype disclaimer.
- [ ] No other feature added beyond Connect and Infi Guide.
- [ ] Mobile has no desktop shell; desktop phone preview fits entirely.
- [ ] Touch targets, form fields, safe areas and keyboard behaviour checked.
- [ ] Reduced-motion state verified.
- [ ] No console errors, no broken assets, no layout clipping.
- [ ] Typecheck, lint and production build pass.
- [ ] Browser screenshots inspected for each major screen.
- [ ] GitHub repository `SkillINF-app` is updated without committing secrets.
- [ ] Vercel production and preview deployment checked if configured.

## GitHub / Vercel safety
- Keep `REACTBITS_LICENSE_KEY` out of git.
- Verify `.gitignore` includes `.env`, `.env.*`, `!.env.example`, `node_modules`, `dist`, `.vercel` when appropriate, and local test artifacts.
- Preserve existing remote/history. Do not create an unrelated duplicate project.
- Production branch: `main` by default; Vercel preview deployments for other branches/PRs.
- Verify deployed URL in a real mobile browser where possible.
