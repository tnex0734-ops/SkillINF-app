# Motion & UX Psychology Guide

## Principles
Motion should clarify cause and effect, orient attention, reinforce progress, provide feedback or create a small emotional reward. It must not delay core tasks or add visual noise.

## Timing starting points
- Press feedback: 90–150ms.
- Small state transition: 140–220ms.
- Card enter/exit: 220–360ms, spring with low overshoot.
- Bottom sheet: 220–320ms.
- Screen transition: 180–280ms.
- Mascot breathing/idle: 3.5–5s loop, low amplitude.
- Glass Coins loop: component default about 5s at speed 1; start slower around 0.4–0.55.

Treat as starting guidance, not universal research facts. Validate with user testing and device performance.

## Welcome feature card deck
- The centre card owns focus (scale 1.0, opacity 1, z-index top).
- Adjacent cards peek at both sides (scale ~0.90–0.94, y offset 10–18px, rotate ±3–5deg, opacity ~0.7–0.85).
- Swipe direction determines next/previous card; spring settles into a stable deck position.
- Keep explicit next/previous buttons and page dots. Avoid autoplay that advances while someone reads.
- Use a subtle specular sweep only on card entry, not continuously.
- No horizontal document overflow.

## Connect intern cards
- Keep a 3-card stack: front at scale 1; back cards offset and still visible behind both sides.
- User can drag horizontally or tap Pass / Connect. Swipe thresholds must be forgiving and predictable.
- Animate the outgoing card in the direction of the gesture with a small rotation; the next card settles into place.
- Provide undo only if it exists in current product logic; do not add a feature by implication.
- Match state requires reciprocal consent. Celebrate gently with Infi, not full-screen confetti every time.
- Respect no-motion preference with instant card replacement and visible controls.

## Glass Coins
- Ambient layer only. Keep count low, brightness restrained, and pointer interaction disabled behind forms.
- Splash can carry more visible coins than auth forms.
- Never animate behind text at a contrast-reducing opacity.
- Use `paused` for reduced-motion, backgrounded page and static fallback when needed.
- Profile mobile FPS and battery/performance; lower quality before removing user-facing controls.

## Infi Guide assistant
- Idle: slow 3–6px vertical float and subtle halo breathing.
- Listening: a few low-amplitude rings or sound bars; avoid fake recording UI if no microphone is used.
- Thinking: three staggered dots or tiny orbital particles, not a spinner that never resolves.
- Responding: text reveal by sentence/paragraph, not letter-by-letter for long responses.
- Success: one short luminous pulse and a smile/expression swap.
- Always provide a stable static avatar frame under reduced motion.

## UX psychology, applied carefully
- **Recognition over recall:** visible prompt chips and clear section titles reduce memory load.
- **Progress clarity:** show program/module progress where users need the next action.
- **Perceived control:** explicit card controls alongside gestures reduce ambiguity.
- **Feedback:** an action should visibly acknowledge completion, pending or error state.
- **Cognitive load:** one dominant task per screen; don't overload home with every possible detail.
- **Social safety:** mutual connection, visible report/block controls and no appearance scoring.
- **Motion sensitivity:** reduced-motion setting follows OS preference; avoid autoplay when not needed.

Do not present these as clinical or universally proven numerical effects. Validate with usability sessions.
