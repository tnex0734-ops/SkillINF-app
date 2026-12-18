# Design Spec — Desktop Guide Mode

## Intent
Add an optional desktop explanation layer for design reviewers and first-time viewers. This is not mobile onboarding and not a new product feature inside the app.

## Desktop layout
1. Left: preserve Screen Explorer and its current route-selection behaviour.
2. Centre: preserve the live, interactive phone preview.
3. Right: evolve the existing Active screen information panel into Overview / Guide modes.

### Overview mode
Show current screen title, category, one-sentence purpose and a clear “Explain this screen” action.

### Guide mode
Show:
- Existing approved Infi mascot pose (small, secondary visual).
- Current screen title and category.
- One-sentence purpose.
- Two or three things to notice.
- One next action.
- “Walk me through” button.

### Tour-active state
Show one short step at a time: title, explanation, step count, Back, Next, Skip and Exit. Changing the screen in the left explorer ends the current tour and updates the right panel. Never auto-start a tour on first load.

## Spotlight
Use stable `data-guide-target` attributes defined by the route guide data. Measure real element bounds relative to the phone frame. Recalculate on resize, internal scroll, route change and layout shift. Spotlight only one target at a time and keep the overlay inside the phone frame. If a target is missing or hidden, fall back to a parent or show the step without a spotlight.

## Mobile
Keep the existing mobile/touch breakpoints. Hide Screen Explorer, desktop frame chrome, guide panel, guide toggle, mascot and spotlight. Mobile remains the real edge-to-edge app only.

## Visual language
Use existing Skillinf tokens, Instrument Serif + Inter, forest/emerald, lime, warm ivory and sage. Use Motion for React and existing motion presets. Do not add another UI library for a simple explainer panel.

## Screen coverage
Guide data must cover all 28 current routes and the five root tabs. The local handoff's `docs/SCREEN-GUIDES.json` and `docs/TAB-GUIDES.json` are the source of truth.