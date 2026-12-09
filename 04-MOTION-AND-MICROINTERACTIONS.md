# 04 — Motion, micro-interactions and Infi character system

## Motion philosophy
Motion must do at least one of four jobs: **explain a transition, confirm an action, communicate progress/status, or create a rare emotional moment**. Do not animate a component just because it can move. Apple recommends purposeful, optional, brief motion and direct correspondence between gesture and result. Motion for React exposes gesture and reduced-motion support; use it rather than bespoke pointer math where possible.

## Motion tokens
Use `code/motion-presets.ts` as a starting point:
- Tap response: 100–140ms.
- Small state transition: 160–220ms.
- Route/content transition: 220–280ms.
- Sheet/dialog: 280–360ms.
- Celebration/brand beat: 450–650ms, used rarely.
- List stagger: 35–55ms, maximum five simultaneous visible items.
- Prefer an enter curve with quick response and soft deceleration. Gesture-driven motion follows the finger 1:1 and settles with release velocity.

These are practical design defaults for this app, not universal laws. Tune by eye and test on real devices.

## Interaction choreography
| Interaction | Behaviour | Why it moves |
|---|---|---|
| Button press | scale to 0.98 + slight brightness change; spring back | confirms contact and restores shape |
| Floating nav | active capsule slides/expands to new item; icon gets subtle state shift | preserves location and orientation |
| Tab switch | short cross-fade/slide 6–10px, no giant horizontal page sweep | continuity without slowing common navigation |
| Search filter | chip state changes instantly; results cross-fade/reorder subtly | confirms selection |
| Progress | scaleX fill on new data; no long counter fireworks | clarifies change |
| Swipe profile | card tracks finger, modest tilt ±3–5°, fades only as it exits | direct manipulation; do not fake card fling |
| Connect action | explicit CTA gives immediate pressed state; matched result gets Infi celebrate once | confirms mutual connection |
| Chat send | message appears immediately in local thread; tiny send-state feedback | visible response to user input |
| Assistant thinking | Infi thinking pose or 3-dot cue; avoid fake long delays | makes wait/status legible |
| Toast | enters from bottom/near action, fades and exits; dismissible | acknowledgement close to source |
| Bottom sheet | enters from its anchor/edge with spring, can be dragged or closed by button | shows spatial relationship |
| Splash reveal | one short logo/motif reveal; never hold app behind a long film | brand recognition without blocking use |

## Gesture rules
- Profile card: drag follows pointer. On release, dismiss only if distance/velocity threshold is met; otherwise spring back from current position. Maintain an explicit Pass and Connect button; do not make swipe the only affordance.
- Bottom sheet: dismiss along the same axis it entered; always offer close button and backdrop tap where appropriate.
- Preserve `touch-action` correctly; do not disable vertical page scrolling globally to enable horizontal swipes.
- Motion is interruptible. If a user taps during a transition, the UI should retarget from its current state rather than restart a keyframe from zero.

## Infi expression map
- Idle: gentle blink/breath only when visible and contextually appropriate; do not loop on every screen.
- Wave: onboarding/first greeting.
- Thinking: Guide preparing a response or a learning hint.
- Working: active project/learning task.
- Idea: useful suggestion or discovery hint.
- Connect: profile discovery or matched collaboration.
- Celebrate: project completion, certificate gained, or mutual connection; one clear moment, not a repeated reward shower.
- Encourage: gentle reassurance after a setback or feedback state.
- Sleep: optional quiet empty state, not for failure/error.

The generated poses are discrete art states. Use Motion/CSS for small transitions (opacity, scale, y, rotation), not to deform the character beyond its design.

## Psychological rationale
- **Feedback certainty:** an immediate, local state response lowers uncertainty after a tap or submission.
- **Continuity:** a moving active pill or connected transition helps users understand that the same object/state has changed rather than a disconnected page appearing.
- **Attention economy:** motion captures attention; reserve it for a primary CTA, status change or meaningful reward. Do not animate secondary cards simultaneously.
- **Self-efficacy:** show concrete progress and the next doable step, not shame-based streak loss or pressure language.
- **Emotional reassurance:** Infi's expression can soften a difficult or confusing moment, but copy and action must still explain what to do.
- **Social safety:** Connect should clearly explain how a connection is made, when messages unlock and how to block/report. No manipulative match loops.

## Accessibility and performance
- Honor `prefers-reduced-motion`. Replace large positional motion with opacity/color changes; turn off auto-playing decorative loops; keep all meaning in text/icon/state.
- Animate mostly transform and opacity. Avoid layout-affecting animation of width, height, margins or padding.
- Keep common frequent actions fast. Do not force users to wait for completion.
- Keep GIFs out of high-frequency interactive components; prefer individual pose PNGs driven by state.
- Test interruptions, fast repeated taps, background/foreground, small screen sizes and low-end mobile performance.
