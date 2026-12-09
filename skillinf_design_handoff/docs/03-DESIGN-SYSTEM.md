# 03 — Visual design system and component direction

## Core tokens
Use `code/design-tokens.css` as the token starter. The palette is a design proposal based on the moodboard, not a confirmed extraction of Skillinf's official brand colours.

## Type scale (mobile)
| Style | Size / line height | Weight | Use |
|---|---|---|---|
| Display | 32 / 38 | 700 | occasional welcome hero |
| H1 | 28 / 34 | 700 | screen title |
| H2 | 22 / 28 | 650 | section heading |
| H3 | 18 / 24 | 650 | card title |
| Body | 16 / 24 | 400–500 | main copy |
| Body small | 14 / 20 | 400–500 | secondary copy |
| Label | 12 / 16 | 600 | chips, metadata, captions |
| Overline | 10–11 / 14 | 650 | small category labels, use sparingly |

Do not reduce essential body text to tiny 11–12px just to fit more cards. Avoid all-caps paragraphs. Numbers should align cleanly using tabular numerals where useful.

## Main component set
- App shell and status/header region
- Floating pill navigation (5 destinations)
- Primary/secondary/tertiary buttons
- Search input and filter chip group
- Internship card and featured programme card
- Progress track, milestone timeline and task row
- Project brief panel, attachment/link uploader and review-feedback card
- Event card and event detail information group
- Connect profile card, pass/connect actions, mutual-match sheet
- Chat bubble, date divider, suggested-reply chip and composer
- Infi Guide prompt chip and assistant message
- Certificate tile and document preview
- Notification row, support list, toast, sheet and dialog
- Empty state with Infi pose, skeleton state and error state

## Component sourcing policy
1. **shadcn/ui + Radix** for accessible primitives and composable patterns.
2. **Motion for React** as the primary animation/gesture layer.
3. **Lucide React** for coherent line icons; animate icons selectively.
4. **21st.dev** for one-off polished component references or directly adapted component source.
5. **React Bits** for carefully chosen micro-interaction or text/visual effects.
6. **Animate UI / Motion Primitives / Cult UI / Magic UI / Aceternity UI** are selective references, not a mandate to install every package.
7. **Sanity UI** is primarily a React toolkit for Sanity products/studio use. Treat it as a reference unless the existing project is already based on Sanity.

Do not combine multiple competing button, dialog, tooltip or animation systems. Prefer one system with Skillinf tokens over a Frankenstein component gallery.

## Icons
Use a single family such as Lucide. Suggested names: `house`, `compass`, `users`, `layers`, `user-round`, `bell`, `search`, `briefcase-business`, `book-open`, `calendar-days`, `file-check`, `award`, `message-circle`, `sparkles`, `settings`, `life-buoy`, `arrow-up-right`, `check`, `x`, `plus`, `send`, `paperclip`, `bookmark`, `filter`. Use consistent 20–22px icon boxes; 1.75–2px visual stroke; align optical centres. No emoji in place of navigation icons.

## Card hierarchy and depth
- Primary hero: deep forest, restrained gloss/gradient or abstract loop image.
- Standard cards: ivory/mint surfaces, quiet border, minimal shadow.
- Tertiary rows: open surface with dividers and typography.
- Use lime for action/highlight, not every surface.
- One distinct treatment per section; avoid every card looking identical.

## Imagery
Use the generated Infi states and SVG illustrations. Uploaded green textures can be used as cropped low-contrast backgrounds on hero/empty states. Avoid using a full-screen texture behind dense text. Do not bake copy into images. Keep all assets crisp, correctly cropped and compressed.
