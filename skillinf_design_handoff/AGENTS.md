# AGENTS.md — Skillinf frontend design-engineering contract

## Mission
Build a premium, visually distinctive, mobile-first Skillinf student app prototype. The task is **visual UI and frontend interaction engineering**, not backend implementation.

## Mandatory reading
Before coding, read `DESIGN.md` and all documents in `docs/`, then inspect the image assets and uploaded references. Do not start by generating a generic dashboard.

## Non-negotiable product scope
- Preserve every challenge-required area: login/registration, home, dashboard, internships, projects/learning, events/hackathons, certificates, profile, notifications, support.
- Add exactly two new product capabilities: **Connect** (professional intern discovery, mutual connection, mock messaging) and **Infi Guide** (context-aware AI learning companion UI, simulated responses only).
- Do not add another independent feature. Dashboard prioritisation, task status, progress, filtering, saved programs and application states are supporting UI patterns, not separate product pillars.
- Do not fabricate official Skillinf statistics, published events, program deadlines, mentor identities or certificate credentials. Use `DEMO`/`Sample` data labels.

## Visual craft rules
- The reference language is soft organic tech with polished voxel/pixel character art, glossy enamel accents, restrained lime, warm ivory, muted mint, sage and deep forest.
- No neo-brutalism, pure white page backgrounds, pure black page backgrounds, generic purple gradients, default template dashboards, overdone glassmorphism, giant blurred gradient blobs, or indiscriminate rounded cards.
- Use strong editorial hierarchy, precise spacing, crisp typography and a deliberate grid. Sora/Geist for headings, Inter for UI/body, IBM Plex Mono for numeric metadata. Lemon Milk is optional for a rare display treatment only if the font licence and file are available; never use it for long UI copy.
- Use Infi's exact infinity silhouette and approved pose assets consistently. No clone of Claude, Duolingo, Grok, Muse or any other proprietary mascot.
- Never redraw or approximate the official Skillinf logo. Use only the official supplied asset after it is added.

## Interaction rules
- Every visible control must have a useful action and a visible state change.
- Motion should explain a state change, confirm input, guide attention, or express a meaningful brand moment. No decorative movement on every card.
- Gestures must have clear alternatives (e.g., Connect/Skip buttons in addition to swipe).
- Respect `prefers-reduced-motion`; make animation non-essential to comprehension.
- Do not block a user waiting for animation. Motion must be interruptible.

## Responsive behaviour
- Primary design viewport: 390 × 844 CSS px.
- Test narrow 360 × 800 and wider 412 × 915 mobile dimensions.
- Mobile: app fills the viewport edge-to-edge and respects `env(safe-area-inset-top)` and `env(safe-area-inset-bottom)`.
- Desktop: show one centred phone-shaped app preview with the 390:844 aspect ratio. Scale it down to fit both viewport width and height; never let the outer document scroll. Surround it with a quiet forest/sage stage, not a fake desktop dashboard.
- Keep device chrome fixed. Only the screen's content region can scroll internally. The bottom navigation stays above the safe area.
- Avoid fixed 844px height on small phones; use `100dvh`, flex sizing and internal content overflow.

## Engineering posture
- Inspect the current repository before changing stack, packages, routes or files. Preserve useful existing code.
- Prefer native CSS and installed dependencies before adding new packages. This is the useful interpretation of Ponytail: no bloat, not bare-minimum design quality.
- Build shared tokens and reusable components before duplicating screens.
- Use typed mock data and deterministic local interactions. No network calls are required.
- Use Motion for React for spring/gesture motion. Use CSS for simple hover/focus/press states. Do not bring in multiple competing animation libraries.
- Use Lucide React line icons as the base. Keep icon stroke, size and optical weight consistent; animate only icon actions with meaningful feedback.
- Use a real UI component when it improves accessibility or interaction quality; do not copy full components from a library without adapting to Skillinf's tokens.
- No fake loading delays, dead CTAs, placeholder lorem ipsum, hidden overflow bugs, or console errors.

## Required implementation sequence
1. Audit workspace and read handoff.
2. Return a short plan and screen/component map.
3. Establish app shell, tokens, typography, navigation and motion primitives.
4. Build all required screen routes/states with mock content.
5. Add Connect and Infi Guide journeys.
6. Add mascot state system, empty states, illustration and micro-interactions.
7. Verify mobile/desktop viewport fit, accessibility, reduced motion, long text, empty states and interruption of gestures.
8. Run the project's build/lint/typecheck scripts and report exact command results. Do not claim a check passed unless it ran.

## Completion report
Report: screens implemented, interactions that work, assets used, actual checks run, issues remaining, and anything requiring a real device or official Skillinf logo. Do not claim backend functionality.
