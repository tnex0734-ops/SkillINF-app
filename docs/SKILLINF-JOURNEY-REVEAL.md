# SkillINF Journey Reveal

This branch introduces a dedicated globe-led reveal **only after successful sign-in or after first-time interest setup is saved**, immediately before Home. It does not modify the existing splash, login, Home content or any end/completion screens.

## Flow
- Sign-in success → Journey Reveal → Home
- First-time account setup → Interest setup → Journey Reveal → Home
- Demo sign-in from Welcome → Journey Reveal → Home

## Controls and accessibility
- Top-right Skip and bottom Enter SkillINF both navigate directly to Home.
- Motion-enabled users auto-advance after 7.6 seconds.
- Reduced-motion users see a static screen and continue when ready.
- Normal route transitions elsewhere remain unchanged.

## Files
- `src/screens/JourneyRevealScreen.tsx`
- `src/screens/JourneyReveal.css`
- `public/assets/transition/skillinf-globe.svg`

## Verify
Run `npm run typecheck`, `npm run lint`, and `npm run build`, then test the start-flow-only QA checklist in the integration handoff.
