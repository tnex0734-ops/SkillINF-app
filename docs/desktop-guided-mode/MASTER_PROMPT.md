# Master Prompt — Skillinf Desktop Guided Presentation Mode

Act as a senior product designer, design engineer and frontend architect. Implement an optional desktop-only explanatory mode around the existing Skillinf mobile prototype.

## First inspect
Read AGENTS.md, GEMINI.md, DESIGN.md, DESIGN_RESEARCH.md, docs/SKILLS-AND-INSTALLATION.md and this handoff. Inspect DeviceShell.tsx, ScreenExplorer.tsx, AppStateContext.tsx, explorerScreens.ts, BrandMark.tsx, FloatingNav.tsx and tokens.css.

The app already has a left Screen Explorer, centred 390×844 live phone preview and a right info panel at wide desktop sizes. Reuse this structure. Do not build another shell or router.

## Desktop experience
- Left: keep the existing screen selector.
- Centre: keep the live, fully interactive phone.
- Right: add Overview / Guide modes to the existing information panel.
- When a screen is selected on the left, update the right-side explanation for that route.
- Infi appears in the right panel as a friendly explainer, not as a large overlay on the phone.
- Guide mode shows screen purpose, 2–3 things to notice, next action and “Walk me through”.
- A tour starts only when the user asks. It is short, step-based and replayable.
- Tour controls: Back, Next, Skip, Exit, Replay.
- Each tour step highlights one stable target inside the phone frame with a subtle lime spotlight and restrained forest scrim.
- Changing screens in the left explorer ends the active tour and updates the guide content.

## Mobile experience — absolute requirement
At the existing mobile/touch breakpoints, show only the actual edge-to-edge Skillinf app. Hide Screen Explorer, desktop chrome, guide mode controls, guide panel, mascot, spotlight and all walkthrough callouts. Do not change the mobile UI, navigation or app flows.

## Data and components
Use the 28-screen guide map and five root-tab guide map supplied in the handoff. Keep guide text in typed data files, not hard-coded into DeviceShell.
Suggested components:
- DesktopGuidePanel
- DesktopGuideOverlay
- useDesktopGuide (only if needed)
- screenGuides.ts
- tabGuides.ts

Add stable data-guide-target attributes to the screen elements listed in the map. Avoid nth-child, text selectors and generated class selectors. If a target is absent/hidden, fall back gracefully without throwing.

## Motion/accessibility
Use motion/react and existing siDuration/siEase. Respect reduced motion. Use semantic aside/heading/buttons, aria-live for step updates, visible keyboard focus, Escape to exit and arrow-key navigation when appropriate. Keep the guide itself usable by keyboard.

## Skills
Verify and invoke actual SKILL.md workflows:
Turtleneck, Turtleneck UI, Turtleneck Deslop, Impeccable, Emil Design Engineering, UI/UX Pro Max, Transitions.dev and Vercel Web Design Guidelines if installed. Inspect installation and report evidence. Do not claim a skill was used if it was not loaded and invoked.

## Do not change
Do not redesign any of the 28 app screens. Do not change routes, demo data, app navigation, official logo, existing mobile layout, Vercel configuration or backend scope. The guide exists only in desktop presentation mode.

## GitHub/Vercel
Work on feat/desktop-guided-presentation. Run npm run typecheck, npm run lint and npm run build. Review desktop and mobile behaviour. Push the feature branch and open a PR to main. Use the Vercel Preview deployment for review. Do not merge to main or trigger production deployment until the user approves.