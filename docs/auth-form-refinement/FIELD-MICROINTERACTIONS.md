# Field Microinteraction Specification

Idle: warm neutral fill and quiet sage outline.
Focus: lime/green outline, subtle 3px halo, label color response, tiny leading-icon lift and small infinity cue.
Typing: stable caret/value; no layout movement.
Valid: small green check after blur or submit validation only.
Error: accessible inline error, restrained red outline and one gentle nudge after failed submit.

Timing: 180–240ms, using existing siDuration/siEase. Prefer transform, opacity, border and shadow. Honour system and in-app reduced motion. No continuous pulse, bouncing, flashing success per keystroke or oversized glow.

Labels remain visible. Placeholder is only a hint. Inputs remain >=16px. Password eye controls >=44×44px. Error/helper space must avoid layout shifts.
