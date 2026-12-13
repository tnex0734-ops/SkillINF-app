# Card Decks — Welcome Carousel and Connect

There are two separate card stacks in Skillinf; keep their purpose and visual treatment distinct.

## 1. Welcome capability deck (before sign-up)
Purpose: explain what Skillinf offers before a student creates an account. It lives on the Welcome screen, not the signed-in Home.

Cards: Internships, Learning Tracks, Projects, Events & Hackathons, Certificates.

Visual approach inspired by the user's second video:
- Centre card dominant, back cards visible.
- Multi-layered translucent card edges, subtle 3D tilt, soft highlight and green glass gradients.
- Content and text remain crisp and accessible; no image with text baked into it.
- 3 cards visibly represented at once (one active and two peeking). Only the nearest three need full DOM rendering; distant slides can be hidden.
- On 390px mobile, target centre card width 76–82%; side cards peek 9–13% from each edge. On 360px, preserve enough side preview without shrinking copy.
- Use active card with unique SVG illustration, concise title, 1–2 lines of description and small index/progress dots.
- Keep CTA row outside/under carousel and visible in the welcome viewport.
- Support swipe, next/previous buttons and keyboard navigation.
- Do not scroll the page horizontally.

## 2. Connect intern profile deck
Purpose: browse intern profiles for peer collaboration. Inspired by profile composition of uploaded image reference 01, not the beauty-sector content.

Profile card content: portrait, name, internship/domain, 2–3 skill chips, collaboration goal and short intro. Show two rear cards behind the central profile card, but don't obstruct its text/actions. Use photo frames with an optional organic petal mask as a subtle visual motif.

Interaction: drag left to pass, right to request connection; also explicit buttons. Mutual acceptance required before chat. Include report/block safety actions. No romantic copy or appearance rating.

## Motion guidelines
- Springs should settle quickly, with low overshoot.
- Card rotation should be limited (about ±3–6 degrees for welcome; slightly greater only during active swipe).
- Do not use large scale changes that cause text blur.
- Preserve a stable card position when the user is reading.
- Stop autoplay on interaction and with reduced motion.
