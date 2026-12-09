# DESIGN.md — Skillinf visual system

## Direction
**Soft Organic Tech / Pixel Gloss**. The app should feel like a premium student/productivity tool with a little personality: warm light canvas, deep forest anchors, muted mint panels, a restrained lime action colour, a glossy voxel infinity mascot and tactile but quiet interactions.

The visual identity is intentionally a hybrid:
- From the uploaded references: floating dark pill navigation, rounded mobile frames, soft green surfaces, warm backgrounds, abstract green brush/loop forms, expressive illustrative characters.
- From the new Infi exploration: infinity silhouette, pixel/voxel edge language, glossy specular highlights, a readable set of emotions.
- From product references: character-led encouragement and deliberate delight (Duolingo); consistency in interaction/motion documentation (Swiggy's motion-system case study); fast, clear feedback and status legibility (food-delivery app patterns). These are pattern references, not screens to copy.

## Palette (provisional, not official logo extraction)
| Token | Hex | Role |
|---|---|---|
| Forest 950 | `#0B241A` | desktop stage, darkest backgrounds |
| Forest 900 | `#143A2B` | primary dark surfaces, nav, headings on light |
| Forest 800 | `#1E4B36` | secondary dark surfaces |
| Forest 700 | `#2F6545` | restrained emphasis |
| Lime 500 | `#C9EC50` | primary action, active nav, success accent |
| Lime 400 | `#D8F36F` | secondary highlights |
| Sage 500 | `#A9BEA1` | decorative/illustrative secondary |
| Sage 300 | `#C4D3BE` | muted lines and surfaces |
| Mint 100 | `#E3EBDD` | card surfaces, chips |
| Ivory 100 | `#F3F1E7` | default app background |
| Ivory 50 | `#F8F7F0` | elevated card surface |
| Ink 900 | `#18251E` | primary text |
| Ink 700 | `#43564A` | secondary text |
| Ink 500 | `#68766C` | metadata only, check contrast |

Never use pure `#FFFFFF` or pure `#000000` as dominant surfaces. Do not place small body text in lime. Use dark forest text on lime. Contrast pairs were checked for key brand text pairs; still recheck final combinations after styling.

## Typography
- Headings: **Sora** (600–700), or Geist Sans if Sora cannot be loaded.
- Body and UI: **Inter** (400–600), with 16px default body and 1.45–1.55 line height.
- Numeric metadata: **IBM Plex Mono** sparingly for XP, dates, counts and progress values.
- Lemon Milk: optional display treatment only, if user supplies a properly licensed font asset. Do not use for paragraph text, labels, or long uppercase nav text.
- Avoid too many weights. Display headings should be tight but not cramped; body copy should breathe.

## Grid and density
- 4px base spacing; most practical rhythm is 8px.
- Page horizontal padding 20px on 390px screens; 16px only for dense controls.
- Card padding 16–20px; gaps 12–16px; section gaps 24–28px.
- Use 18–24px card radii; 28–34px for hero surfaces; pill radii only for nav, chips and short CTAs.
- One dominant visual/CTA per viewport. Keep secondary content visually quieter.
- Limit repeated boxed cards. Use open sections, hairlines, typography and grouped rows to vary composition.

## Core app navigation
Floating dark pill, five destinations:
1. Home
2. Explore
3. Connect
4. My Work
5. Profile

The active item uses a lime-filled capsule and readable label; inactive items use clear line icons. Notifications are a top-right bell, not a sixth tab. Events live under Explore; certificates and project/learning work live under My Work; Support lives under Profile.

## Surfaces
- Primary canvas: warm ivory.
- Secondary panels: pale mint/sage.
- Hero cards: forest with soft, subtle lime light/reflection.
- Primary CTA: lime fill + deep forest text.
- Secondary CTA: transparent/ivory fill with restrained border.
- Avoid heavy neumorphic shadows and excessive glass blur. Prefer tonal separation, a light border, and one soft elevation shadow where needed.

## Mascot use
Infi is an infinity-loop companion in pixel/voxel gloss style. Use the pose files in `assets/mascot/poses/`:
- idle: tiny idle presence, not always moving
- wave: welcome/onboarding
- thinking: Guide response generation or thoughtful state
- working: project/learning progress
- idea: hints and learning suggestions
- connect: networking and match state
- celebrate: earned milestone/certificate completion
- encourage: gentle progress reinforcement
- sleep: empty/quiet state only where appropriate

Do not use Infi as a logo. Do not place Infi on every card. Give it a consistent scale, padding and lighting; keep eye/mouth details readable at the rendered size.

## Responsive application shell
The desktop stage may be dark forest, but the phone's app canvas stays warm ivory. On desktop, show a centred phone at 390:844 ratio and scale it down to fit. On mobile, remove the stage/bezel and let the app fill `100dvh`/`100vw`. Keep bottom navigation and top bars within safe areas. The inner screen content is the only scrolling region.

## Anti-patterns
- Neo-brutalism, thick black borders, arbitrary offset shadows.
- Pure white/black backgrounds.
- Generic purple gradients, random rainbow gradients, AI-slop glowing cards.
- Every surface as a rounded rectangle with the same shadow.
- Excessively dense dashboard stats or tiny labels.
- Animation on every item or looping mascot animation in all screens.
- Swipe-only controls, dead icons, inaccessible contrast, text baked into raster illustrations.
- Copying Duolingo's Duo, Claude's mascot, Grok, Muse, or any other proprietary visual identity.
