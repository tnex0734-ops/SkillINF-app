# 07 — Accessibility, responsive QA and visual acceptance

## Touch and keyboard
- Android guidance: aim for 48 × 48 dp touch targets.
- iOS guidance: aim for 44 × 44 pt hit regions.
- WCAG 2.2 AA has a 24 × 24 CSS px minimum target criterion with spacing/other exceptions; for this mobile-first prototype, prefer the larger Android/iOS values rather than designing to the minimum.
- Keep 8px or more spacing between distinct small targets where practical.
- Every gesture has a button/control alternative.
- Keyboard focus is visible; logical focus order; Escape closes appropriate overlays; Enter/Space activate buttons.
- Use semantic labels for icon-only buttons and `aria-live` for important status changes.

## Colour and type
- Do not use colour as the only way to communicate status. Pair status with text/icon.
- Verify final contrast after compositing opacity and gradient surfaces.
- Body text should normally be 16px or larger. Avoid reducing essential labels for density.
- Allow zoom/text resizing; avoid clipped text.

## Motion
- Support `prefers-reduced-motion` in CSS and Motion configuration.
- No essential information is communicated only through motion.
- Interrupt every animation midway; ensure it can retarget and controls remain usable.
- Test repeated quick taps and drag releases.

## Viewport QA checklist
- [ ] Desktop: phone shell entirely visible at 1366 × 768 and 1440 × 900.
- [ ] Desktop: no body/page scrollbar; only app content may scroll.
- [ ] Mobile: app fills viewport, no desktop bezel or surrounding stage.
- [ ] Mobile: safe areas respected at top and bottom.
- [ ] 360 × 800 and 412 × 915 tested.
- [ ] Bottom nav remains reachable and does not cover the last content row.
- [ ] Keyboard does not obscure the active form field/submit action.
- [ ] Long names, multi-line titles and long chip labels do not break layout.
- [ ] Empty, loading, success and error states are styled.
- [ ] All controls have meaningful outcomes.
- [ ] Swipe has explicit button alternatives.
- [ ] Reduced-motion mode remains understandable.
- [ ] No horizontal overflow or accidental layout shift.
- [ ] Build, typecheck and lint commands run and output recorded.

## Visual craft checklist
- [ ] Palette feels green/ivory/mint, not generic neon or default purple.
- [ ] No pure white or pure black dominates the interface.
- [ ] One primary action per key viewport.
- [ ] Typography sizes, weights, line heights and spacing are consistent.
- [ ] Components have optical alignment, not just mathematically centered boxes.
- [ ] Cards have varied hierarchy and are not all identical.
- [ ] Mascot is contextually used and not over-decorated.
- [ ] Icons share one family and weight.
- [ ] Motion is purposeful, brief and interruptible.
- [ ] No generated board text, fake company logo or third-party mascot imitation is present.
