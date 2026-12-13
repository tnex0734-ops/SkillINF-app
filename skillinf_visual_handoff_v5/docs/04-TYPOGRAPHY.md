# Typography System — Editorial Display + Functional Sans

The user supplied a Grab editorial-card reference with a sharp, high-contrast serif display face. The exact font used in the image is not known; do not claim it is a specific commercial typeface.

## Recommended pairing
- **Display:** Instrument Serif, Regular 400. Use for hero headlines, selected feature-card titles and large editorial statements. Its source repository identifies it as a display serif and publishes it under SIL Open Font License 1.1.
- **UI / body:** Inter, weights 400/500/600/700. Use for navigation, controls, labels, body copy and forms.
- **Optional technical metadata:** IBM Plex Mono 500 only for tiny IDs/status metadata; avoid overuse.

Official font source: https://github.com/Instrument/instrument-serif
Google Fonts specimen: https://fonts.google.com/specimen/Instrument+Serif

## Suggested scale (mobile reference)
| Role | Family | Size | Weight | Line height |
|---|---|---:|---:|---:|
| Display XL | Instrument Serif | 44–52 | 400 | 0.98–1.05 |
| Display L | Instrument Serif | 36–42 | 400 | 1.00–1.08 |
| H1 | Inter | 28–32 | 650–700 | 1.10–1.18 |
| H2 | Inter | 22–24 | 600–700 | 1.15–1.24 |
| H3 | Inter | 18–20 | 600 | 1.2–1.3 |
| Body | Inter | 15–16 | 400 | 1.45–1.6 |
| Body small | Inter | 13–14 | 400 | 1.4–1.5 |
| Label | Inter | 12–13 | 500–600 | 1.2–1.35 |
| Button | Inter | 15–16 | 600 | 1.1–1.2 |

## Rules
- Serif is for selected display moments, not the entire UI. Small serif labels harm scanning speed in dense mobile contexts.
- Keep a maximum of 2 font families plus optional mono metadata.
- No unnecessary uppercase tracking. If used, keep to small eyebrow labels.
- Use text-wrap balance for short display headings, not every paragraph.
- Avoid line lengths over ~55–65 characters on mobile.
- Preserve minimum readable text size; do not compress type to force homepage fit.
- Use `font-display: swap` and sensible system fallbacks.
- Do not bundle fonts in this package. Use Google Fonts or project-approved licensed sources.
