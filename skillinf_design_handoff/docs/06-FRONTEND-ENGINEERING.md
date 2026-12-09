# 06 — Frontend engineering and design implementation

## Stack policy
Inspect the existing workspace first. If no stack exists, prefer:
- React + TypeScript + Vite
- Tailwind CSS with `code/design-tokens.css` as the central token layer
- Motion for React as the only main motion/gesture library
- Lucide React for icons
- shadcn/ui + Radix primitives for accessible dialogs, tabs, popovers, toasts and sheets
- React Router only if route complexity requires it; otherwise use a small route/state map

Do not add a backend. Use typed local mock arrays and in-memory state. Keep forms, application states, Connect, Chat and Guide flows clickable even though they are simulated.

## Component approach
- Build a small component system around the Skillinf visual language: Button, IconButton, PillNav, Header, Card, SectionHeader, Chip, ProgressTrack, TaskRow, ProgramCard, EventCard, ProfileCard, SwipeDeck, ChatComposer, AssistantPrompt, Toast, Sheet, Modal, EmptyState.
- Components accept clear props and have documented states. Avoid one-off styles on every screen.
- Use semantic HTML, focus-visible states and keyboard-operable controls.
- Use CSS variables for tokens. Keep colour, radius, spacing and typography out of duplicated inline literals.

## Desktop phone presentation
- Stage: full viewport, centered device shell, subtle forest background.
- Phone: 390:844 ratio. CSS sizing must be constrained by both viewport width and height. See `.device-stage` and `.device-shell` in `code/design-tokens.css`.
- Under mobile breakpoint: phone shell expands to 100vw × 100dvh with no bezel/radius.
- `html/body/#root` must not scroll around the phone. The phone's internal content pane may scroll.
- Use `viewport-fit=cover`, `min-height: 100dvh`, `env(safe-area-inset-*)`, `overscroll-behavior: contain` and `-webkit-tap-highlight-color: transparent`.
- Avoid hover-only actions; gate hover polish with `(hover: hover) and (pointer: fine)`.

## Responsive acceptance sizes
- 360 × 800: narrow phone, no horizontal overflow, nav still readable.
- 390 × 844: design reference.
- 412 × 915: wider/taller phone, spacing remains intentional.
- Desktop 1366 × 768 and 1440 × 900: full phone frame visible without page-level scroll.

## Mock interactions
- Use one central demo data file for student, programmes, tasks, events, contacts, messages and certificates.
- Use deterministic local interactions (filter, sort, select, swipe, connect, send local message, submit local task, mark lesson done).
- Add a `Demo`/`Sample` chip to any content that could be mistaken for a real Skillinf status/event/certificate.
- Never claim successful online sign-in or remote send.

## Performance
- Prefer SVG or PNG for static illustrations; use GIF only for low-priority previews.
- Lazy-load lower-page illustrations, but don't defer the initial mascot/hero needed for first impression.
- Respect device pixel ratio and avoid huge raster backgrounds on every screen.
- Animate transform/opacity; use `will-change` only during actual movement.
- Keep layout stable with known image aspect ratios and reserved space.

## No dependency pile
Do not install Shadcn, Magic UI, Aceternity, Cult UI, Animate UI, React Bits, Motion Primitives, 21st.dev and Sanity UI as a combined kit. Choose one primitive system and selectively adapt components from other libraries. See `docs/07-REFERENCE-LIBRARIES.md`.
