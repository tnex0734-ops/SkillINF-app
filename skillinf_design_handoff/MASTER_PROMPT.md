# MASTER PROMPT — Gemini / Antigravity — Skillinf Mobile App

You are working as a **top-tier mobile product design and frontend engineering team**: product designer, visual designer, interaction designer, motion designer, accessibility specialist and senior frontend design engineer. Build the **Skillinf mobile app frontend prototype** using the attached handoff pack. Prioritise visual excellence and polished UI craft. This is not a backend assignment.

## First: inspect and understand
1. Read `AGENTS.md`, `DESIGN.md` and every file in `docs/` before coding.
2. Inspect all images in `assets/`, especially the user reference moodboard, generated concept boards and the new Infi expression set.
3. Inspect the existing workspace and preserve its working stack and patterns. Do not replace an existing app without auditing it.
4. Report a concise plan: routes/screens, shared components, design tokens, motion system, assets, and QA plan. Do not start with a generic dashboard template.
5. If the original Skillinf logo is not present, use a labelled placeholder area. Do not generate, trace or approximate a fake official logo.

## Product scope
Build every challenge-required area:
- Login and registration
- Home screen and dashboard
- Internship discovery and details
- Projects and learning
- Events and hackathons
- Certificates
- User profile / Skill Passport
- Notifications and support

Add **exactly two** new product capabilities:
1. **Skillinf Connect** — professional intern discovery using profile cards, swipe and explicit Pass/Connect actions, mutual connection state and local mock chat.
2. **Infi Guide** — a friendly learning companion UI with suggested prompts and simulated local answers.

Do not introduce another independent product feature. Do not add separate leaderboards, streak economy, social feeds, hiring marketplace, real-time calling, or other scope expansions.

Use Skillinf's real published product story: project-oriented virtual internships, practical learning, project building, feedback/review and certificates. The site describes a six-step path: Explore → Apply → Learn → Build → Get Reviewed/Get Feedback → Get Certified/Showcase. Programme durations vary; do not make all programmes the same length. Events/hackathons are required by the challenge but the live official catalogue was not verified, so use explicit demo content.

## Art direction
Follow **Soft Organic Tech / Pixel Gloss**.
- Warm ivory and muted mint as the app's light foundation.
- Deep forest green for navigation, hero surfaces and strong contrast.
- Restrained lime for primary actions and active states.
- Sage for secondary surfaces and illustration details.
- Glossy, pixel/voxel-inspired Infi character with original infinity silhouette and multiple emotional states.
- Abstract green ribbon/paint textures for occasional hero or empty-state compositions.
- Strong, sharp typography: Sora or Geist for headings; Inter for body/UI; IBM Plex Mono sparingly for numbers. Lemon Milk may be used only for an occasional display treatment if a licensed font file is provided; never use it for UI body text.
- Premium card craft, optical alignment, deliberate spacing, fine borders and soft shadow. No neo-brutalism, generic purple gradients, random glow overload, fake glassmorphism, pure white/black dominance, or identical-card walls.

The concept boards are references, not production screens. Do not copy any AI-generated text, dates, UI values or pseudo-brand marks from those boards.

## Mobile navigation
Build a floating dark forest pill with 5 tabs:
- Home
- Explore
- Connect
- My Work
- Profile

Use a lime active capsule that expands to show the active label. Use a bell icon in the top-right for Notifications. Events live inside Explore. Certificates and project learning live inside My Work. Support lives inside Profile. Do not add a sixth tab.

## Device and viewport behaviour — critical
**The entire phone frame must be visible within one desktop browser viewport.**

On desktop:
- Center a 390:844 phone-shaped app shell horizontally and vertically.
- Scale it down as needed to fit both viewport width and height (e.g. 1366×768), without distortion.
- Keep the app's own screen aspect ratio stable. No outer web page scrollbars.
- Use a quiet dark forest/sage backdrop; do not create a desktop admin dashboard around the phone.

On mobile:
- Remove the desktop mockup stage/bezel and let the app fill the full viewport.
- Use `100dvh`, `100vw`, `viewport-fit=cover`, and `env(safe-area-inset-top/bottom)`.
- Respect native status-bar and home-indicator areas; keep the custom floating nav above the bottom safe area.
- Prevent horizontal overflow and awkward browser tap flashes.

The app shell and device frame do not scroll. The current screen's content area may scroll internally for long catalogues, lessons or chats. Never force all long content into one 844px page.

## Screen inventory
Implement the 28 visually distinct core screens/states in `docs/01-INFORMATION-ARCHITECTURE.md` and specifications in `docs/02-SCREEN-SPECIFICATIONS.md`. Minimum includes splash, welcome, auth, interest setup, Home, Explore, search/results, internship details/application state, My Work, learning module/lesson, project brief/submission/review, Events list/detail, Connect discovery/match/chat, Infi Guide, certificate wallet/detail and Profile/notifications and support as distinct screens.

## Infi mascot system
Use the supplied files in `assets/mascot/poses/`:
- `infi-idle.png`
- `infi-wave.png`
- `infi-thinking.png`
- `infi-working.png`
- `infi-idea.png`
- `infi-connect.png`
- `infi-celebrate.png`
- `infi-encourage.png`
- `infi-sleep.png`

The sheet is an original infinity-loop voxel/pixel mascot with glossy highlights. Keep its shape, proportions, eye placement and palette consistent. Infi is a companion character, not the official logo. Use one expression at a time to match the state; avoid a constant animated mascot on every screen. Animate discrete state changes with subtle transform/opacity and preserve `prefers-reduced-motion`.

## Interaction quality
Every visible control must have an action and a visible response. Implement local demo interactions for search/filter, navigation, form validation, tabs, module completion, project submission, review feedback state, event registration state, swipe + buttons, mutual connection, local message send, guide prompt selection, notifications and support form.

Motion is purposeful:
- Tap response: roughly 100–140ms.
- Component state: roughly 160–220ms.
- Route/content change: roughly 220–280ms.
- Sheet: roughly 280–360ms.
- Celebration: rare, roughly 450–650ms.
- Gesture-driven elements track the pointer 1:1 and use release velocity for settling.
- Animations must be interruptible and never block an action.
- Use mostly transform and opacity. Do not animate layout dimensions for decorative effects.
- Respect reduced-motion preferences.
- Provide explicit button alternatives for swipe.
- Use consistent icon motion only when it confirms an action.

Use `code/motion-presets.ts` and `code/design-tokens.css` as the starting point.

## UX and accessibility
Follow `docs/05-UX-PSYCHOLOGY.md` and `docs/07-ACCESSIBILITY-AND-QA.md`.
- Prefer 48×48 CSS px hit areas for primary mobile controls (48dp Android / 44pt iOS guidance, adapted to web CSS sizing).
- Clear labels, focus states, semantic HTML, keyboard support and screen-reader labels.
- Never use colour as the only status signal.
- Clear loading, empty, error and success states.
- No false verification badges, no fake real people, no fake confirmed events or dates.

## Component/library strategy
Use one foundation: React + TypeScript + Tailwind + shadcn/Radix + Motion for React + Lucide React (or existing project equivalents). Use React Bits and 21st.dev selectively for component inspiration or a specific component. Animate UI, Motion Primitives, Magic UI, Aceternity UI, Cult UI and Sanity UI are optional references—not libraries to install all at once. Inspect code, accessibility, licensing, dependency and performance before adapting anything. Read `docs/09-REFERENCE-LIBRARIES.md`.

## Agent skills
Use installed/available skill instructions where supported:
- Hallmark for visual direction and anti-AI-default UI critique.
- Taste Skill for high-quality frontend layout, typography, spacing and motion decisions.
- Impeccable for polishing and critique.
- Emil design-engineering skills: `emil-design-eng`, `animate`, `choreograph`, `gestures`, `mobile-native`, `review-animations`, `interrupt-ui`, `break-ui`, `learn-taste`.
- Gravitas for inspect → plan → implement → verify discipline.
- Ponytail for the smallest appropriate code/dependency set (not reduced design quality).

Never claim a skill is installed unless Antigravity confirms it is loaded. If `state show skill` is not installed/identified, do not guess a repository.

## Engineering standards
- TypeScript types for demo data and component props.
- Reuse existing utilities and packages before adding dependencies.
- Use central design tokens. Avoid per-screen magic-number styling.
- Organise screens, shared components, data, assets and interaction hooks cleanly.
- Use local data; no backend/API calls.
- Keep asset ratios reserved; avoid layout shift; lazy-load non-critical imagery.
- Ensure no dead CTAs, no console errors and no overflow.

## Quality gate — before completion
1. Review every screen against the supplied moodboard and `DESIGN.md`.
2. Inspect the app at 360×800, 390×844, 412×915, 1366×768 and 1440×900.
3. Verify desktop phone frame fits in one viewport and mobile shell fills screen.
4. Test the full Join, Apply, Complete Work, Connect, Guide and Showcase journeys.
5. Test empty/error/success/loading states and long content.
6. Test reduced motion, keyboard focus, button alternatives, swipes and interrupted animations.
7. Run real project build/typecheck/lint commands. Report exact results; never claim unrun tests passed.
8. If the logo is missing, state that the splash uses a placeholder and needs the original logo asset.

Deliver a visually exceptional, coherent frontend prototype that looks like a purpose-built Skillinf product—not a collection of unrelated component demos.
