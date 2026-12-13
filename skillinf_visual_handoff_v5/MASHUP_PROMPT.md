# SKILLINF — MASTER VISUAL DESIGN & FRONTEND BUILD PROMPT v5

You are Gemini operating inside the existing Google Antigravity Skillinf project in Max / High reasoning mode. Act as a senior product designer, visual art director, motion designer and principal frontend design engineer. The goal is to turn the existing prototype into a cohesive, premium, mobile-first Skillinf experience. This is a frontend-only project; do not build a backend.

**Read first:** `AGENTS.md`, `GEMINI.md`, `docs/01-PRODUCT-AND-BRIEF.md`, `docs/02-ART-DIRECTION.md`, `docs/03-SCREEN-PLAN.md`, `docs/04-TYPOGRAPHY.md`, `docs/05-MOTION-AND-PSYCHOLOGY.md`, `docs/06-GLASS-COINS-REACTBITS-PRO.md`, `docs/07-CARD-DECKS.md`, `docs/08-INFI-GUIDE.md`, `docs/09-SKILLS-AND-TOOLS.md`, `docs/10-RESEARCH-REFERENCES.md`, `docs/11-ENGINEERING-AND-QA.md`.

## PHASE 0 — INSPECT, DON'T GUESS
- Inspect the existing repository, route map, components, tokens, public assets, logo handling and current app screenshots.
- Preserve working functionality and history. Do not create a fresh app or overwrite existing `components.json`, remotes, `.env`, `AGENTS.md` or project configuration without inspecting them.
- Compare the uploaded references: `assets/references/images/reference-01-profile-card-and-mobile-discovery.webp`, `reference-02-editorial-typography-cards.webp`, `assets/references/videos/01-ai-companion-flow-reference.mp4`, and `02-premium-layered-card-motion-reference.mp4`.
- Capture current screenshots and create a gap list before edits.

## PHASE 1 — PRODUCT AND SCOPE
Build the Skillinf app required by the Skillinf App Design Challenge 2026. Required areas: login/registration, home/dashboard, internships, projects/learning, events/hackathons, certificates, profile, notifications and support.

Only two additional product capabilities are approved:
1. **Skillinf Connect** — mutual opt-in intern discovery, profile cards, connections and demo chat.
2. **Infi Guide** — contextual AI learning companion for project/track/assignment help (simulated locally; visibly disclosed as prototype).

The welcome carousel is a storytelling treatment for Skillinf's existing services, not a third new feature. It showcases Internships, Learning Tracks/Courses, Projects, Events & Hackathons, and Certificates. Connect and Infi Guide may appear as small differentiators after the core offerings, but must not crowd the carousel.

## PHASE 2 — ART DIRECTION
Use the user's visual references as a deliberate hybrid:
- The first uploaded image/video: layered profile-card depth, organic portrait framing, clean card hierarchy and soft warm surfaces.
- The second uploaded typography board: high-contrast editorial serif display type, strong negative space, thin rules and restrained composition.
- The first video: a calm, floating, cloud-like assistant presence, soft breathing motion, compact conversational prompt chips and dark immersive assistant canvas.
- The second video: a tactile deck of metallic/glass cards with staggered depth, slow tilts, light sweeps and overlapping rear layers.
- Existing Skillinf identity: deep forest/emerald, restrained lime, mint, warm ivory, charcoal, original infinity logo and Infi voxel/pixel-gloss mascot.

Do not copy the other brands' typography files, layouts or identities. Translate the visual principles into Skillinf's own system.

## PHASE 3 — TYPOGRAPHY
Use **Instrument Serif** for editorial display moments, feature card titles, occasional large metrics and selected section headings. Use **Inter** (or existing Geist if already installed and consistently used) for interface, forms, labels, body copy, controls and helper text. Use IBM Plex Mono only for tiny technical metadata if necessary.

Do not set every label in serif. Use clear hierarchy, comfortable mobile line lengths, accurate line-height and deliberate weight. The exact font in the user screenshot is unknown; Instrument Serif is a style-matched, open-font candidate, not a claim that it is the source font. Do not bundle or commit third-party font binaries without reviewing the licence; use the official Google Fonts source or local licensed project setup.

## PHASE 4 — GLASS COINS (REACT BITS PRO)
Install the requested premium **Glass Coins** component and use it as a restrained animated brand backdrop on:
- Splash screen (primary full-screen use).
- Welcome / product intro (subtle, behind carousel, not behind small text).
- Sign-in and Create Account screens (very low density/opacity, never reducing field contrast).

Official docs:
- https://pro.reactbits.dev/docs/installation
- https://pro.reactbits.dev/docs/components/glass-coins

Use the licensed registry setup in `docs/06-GLASS-COINS-REACTBITS-PRO.md`. First check whether shadcn is initialised and whether `components.json` exists. If required, initialise shadcn carefully without replacing current config. Create/update `.env.local` with `REACTBITS_LICENSE_KEY=<user-provided-key>` locally only. Never ask the user to paste their key into chat. Never commit it; never use a `VITE_` prefix.

Merge both official registries into `components.json`:
- `@reactbits-starter`: `https://pro.reactbits.dev/api/r/starter/{name}.json`
- `@reactbits-pro`: `https://pro.reactbits.dev/api/r/pro/{name}.json`
- Registry Authorization header: `Bearer ${REACTBITS_LICENSE_KEY}`

Install exactly:
`npx shadcn@latest add @reactbits-starter/glass-coins-tw`

Do not copy a static imitation instead of the actual licensed component. Inspect the installed source and actual export/import path before integrating it. Keep the component lazy loaded if its renderer is heavy.

Brand configuration (starting point; tune in the live component):
- `colors`: forest/emerald tint with lime/ivory highlights, not purple/pink.
- `backgroundColor`: transparent.
- `pattern`: stream or ring on splash; looser float on auth backgrounds only if composition is calm.
- `count`: 5–8 on mobile, 8–12 desktop.
- `speed`: about 0.35–0.55 for quiet motion.
- `quality`: about 0.45–0.65 on mobile, raise only if profiling supports it.
- `glow`: restrained (around 0.45–0.7).
- `interactive`: false behind forms; consider touch interaction only on splash/welcome if it does not compete with CTA.
- `paused`: pause when `prefers-reduced-motion` is active or page is backgrounded.
- Set an explicit, clipped parent box; do not allow canvas overflow or intercept button taps.
- Use a static SVG fallback when WebGL is unsupported or performance degrades.

The component docs say quality ranges 0.25–1 and may self-lower when frames slow, `paused` supports still-frame behaviour, and component container has a 240px minimum height. Respect this when sizing small auth panels.

## PHASE 5 — WELCOME / ONBOARDING FEATURE CARD DECK
The product introduction belongs on the **Welcome screen before Login/Create Account**, not on the signed-in Home dashboard.

Create a premium horizontal 3D card stack inspired by the second user video:
- Centre card is dominant and fully readable.
- Rear cards are visible behind and peeking on both left and right sides.
- Use layered depth, slight tilt, restrained metal/glass highlights and a light sweep.
- Cards should feel tactile, not like flat tiles or a generic infinite carousel.
- On mobile, show approx. 78–84% width for the centre card and 8–14% visible slivers of adjacent cards, with no document horizontal scroll.
- On 360px widths, preserve readable text; use shorter copy, not smaller type.
- Use real touch drag/swipe plus visible previous/next controls and pagination dots.
- Pause auto-advance on user interaction; preferably do not autoplay aggressively. If slow auto-advance is used, stop on reduced-motion and pause when offscreen.
- Use spring-based but restrained motion; prevent the card from flying outside the viewport.
- Use `assets/feature-cards/` SVG artwork and content below. Do not bake text into images.

Cards:
1. **Internships** — “Structured programs. Real-world briefs.”
2. **Learning Tracks** — “Build skills through guided learning.”
3. **Projects** — “Turn what you learn into tangible work.”
4. **Events & Hackathons** — “Meet challenges. Build with others.”
5. **Certificates** — “Showcase completed work and learning.”

Use the feature illustrations as art accents. Do not add unconfirmed promises, guarantees, paid placements or unsupported Skillinf services.

CTA hierarchy: primary Create Account; secondary Sign In; tertiary “Explore demo” or “Continue as demo”. The carousel must not bury the CTA or create a second scroll on the welcome screen.

## PHASE 6 — INFI GUIDE ASSISTANT
Create an AI assistant screen inspired by the first user video:
- Dark forest / near-black green background with subtle ambient light.
- One clear pearlescent cloud-like companion as the focus.
- Use the generated assistant states from `assets/mascot/guide-cloud/` as the soft visual companion; retain the pixel-gloss Infi mascot as the brand's primary character elsewhere.
- The cloud companion is an alternate visual treatment of Infi Guide, not a new feature or separate brand.
- Minimal title and one-line helper copy.
- Short contextual suggestion chips.
- Clear message input and send action.
- Animated state transitions: idle, listening, thinking, responding, success.
- Use low-amplitude float/breathe motion; use subtle sound-wave/equalizer arcs when speaking; never imply voice recording if no voice API exists.
- Show a clear “Prototype assistant — responses are simulated” notice where required.
- Use prompt chips connected to relevant track/project/assignment context. Do not claim backend or live AI capability.

## PHASE 7 — CONNECT PROFILE CARD STACK
Use the user's profile-card reference as a layout study for Connect, not its beauty-service content.
- Keep one central intern profile card, fully readable.
- Show two rear cards in the same central stage, offset left/right/back with visible portrait tops and card edges.
- Use optional organic petal/burst portrait frame treatment from `assets/motifs/petal-frame.svg` sparingly.
- Show a person's real/demo profile image, name, domain, 2–3 skills, collaboration intent and availability.
- Pass and Connect buttons must remain visible and accessible in addition to swipe.
- No appearance scoring, romantic language, popularity count or public rankings.
- Mutual connection required before message access; keep report/block controls.

## PHASE 8 — SCREEN POLISH
Refine all existing screens rather than only the launch screens. Check onboarding, Home, dashboard, Explore, internship listings/details/status, My Work, learning, project brief/submission/feedback, events, Connect, Chat, Infi Guide, certificates, Skill Passport, notifications and support.

Use different compositions where content differs. Avoid a repetitive card dashboard. Correct typography, margins, baselines, spacing, surface contrast, safe areas, bottom bar placement, button weights, icon sizes and all clipping. Use the existing product brief as source of truth.

## PHASE 9 — RESPONSIVE RULES
Same deployed Vercel URL:
- Mobile browsers / Android / iOS / supported embedded WebViews: edge-to-edge mobile app. No desktop device bezel, no centred mockup, no external forest frame.
- Desktop/laptop: centred Figma-like device shell, 390:844 ratio, scaled to fit full viewport.
- Use responsive CSS rather than brittle user-agent detection.
- Respect `100dvh`, `viewport-fit=cover`, safe-area insets and mobile keyboard behaviour.
- The full Home content must fit the first viewport with no vertical scroll at 360×800 and 390×844. Do not hide key content or shrink controls.
- Other long screens may scroll within the app content region intentionally; fixed bottom nav and bottom actions must not cover content.

## PHASE 10 — SKILLS / RESEARCH
Use and verify the relevant installed agent skills. Inspect exact names, origins and compatibility before installation. Investigate Taste Skill, Impeccable, Emil Kowalski's design-engineering skill collection (mobile-native, gestures, animation-performance, review-animations, learn-taste, etc.), UI/UX Pro Max, Transitions.dev, Motion Primitives and React Bits Pro's own setup skill. Earlier user names Hallmark, State Show, ML Core, Ponytail and Gravitas are ambiguous; search official registries and never guess a similarly named package. Record verified/unverified status in `docs/09-SKILLS-AND-TOOLS.md`.

Continuously research Mobbin, Refero and 60fps.design for each major screen. Keep `DESIGN_RESEARCH.md` current. Use Motion Primitives only as a source of reusable motion components, then adapt them to Skillinf tokens. Use Transitions.dev for transition ideas and review; do not install every component.

## PHASE 11 — GITHUB / VERCEL
Preserve the prior deployment requirement:
- Publish/maintain GitHub repository `SkillINF-app` (repository display title “SkillINF app”).
- Inspect existing remote and branch before changes; never overwrite unrelated history.
- Use `main` for production unless project already has a justified branch scheme.
- `.gitignore` must exclude `.env`, `.env.local`, `node_modules`, `dist`, private keys and local artefacts.
- Push code with meaningful commits; never commit `REACTBITS_LICENSE_KEY`.
- Preserve existing Vercel project if configured. Connect GitHub `main` to production, branch/PR previews to preview deployments.
- Verify actual deployed URL. A successful build is not proof of successful Vercel deployment or mobile responsiveness.

## PHASE 12 — QA AND DELIVERABLES
Run typecheck, lint and production build. Test at 360×800, 390×844, 412×915, 1366×768 and 1440×900. Inspect actual browser screenshots. Test home one-viewport, welcome card deck, Glass Coins at mobile quality, auth legibility, Connect stack, assistant states, all primary journeys, reduced motion, keyboard, safe area and no horizontal overflow.

Deliver updated app, screenshots, design research log, motion audit, React Bits install verification, skill report, GitHub URL, Vercel URL, and known issues. Never mark visual QA complete without inspected browser screenshots.

**Creative bar:** elegant editorial type + deep green glass material + tactile stacked cards + a friendly emotional Infi Guide. Be memorable but restrained. Every interaction should feel intentional, responsive and human. Do not add features. Make the existing Skillinf product exceptional.
