# Skillinf V9 — Card Design Audit, Research & Prototype Exploration

## 1. Existing Card Inventory & Visual Audit

| Screen | Card Purpose | Existing Content | Current Layout | Current Component | Visual Problems | Proposed Redesign (`CardShell` System) |
|---|---|---|---|---|---|---|
| **Home** (`HomeScreen.tsx`) | Active learning status | Module label, current lesson title, Infi pose, `%` progress bar, Continue pill | Dark forest gradient horizontal box (`si-hero-gloss`) | Inline JSX card | Fits 1-viewport tightly; keep compact while converting into reusable `ActiveLearningCard` + `QuickAccessTile` + `InternshipListItem` / `EventCard` (`compact`). | Reusable `ActiveLearningCard`, `QuickAccessTile`, compact `InternshipListItem`, compact `EventCard` (preserving exact `Home` zero-scroll height). |
| **Explore** (`ExploreScreens.tsx`) | Featured internship hero | Badge, duration, title, 1-line outcome, 2 buttons | Text-only dark box (`si-hero-gloss`) | Inline JSX | Zero imagery; looks identical to Home's active card and My Work's dark cards. | `FeaturedOpportunityCard` with domain artwork split/banner, clean outcome hierarchy, duration & status, single primary CTA + secondary link. |
| **Explore & Results** (`ExploreScreens.tsx`) | Browse internships | Domain badge, weeks pill, status badge, bookmark, title, outcome, level/mode, Details link | Plain ivory vertical text stack (`ProgramCard`) | Local `ProgramCard` | Identical card walls across 6 tracks; zero domain visual cues; overloaded top badge row (up to 3 pills + bookmark). | `InternshipCard` (image-led neutral editorial card on Explore & Results) and `InternshipListItem` (compact horizontal image-thumb row for tight summaries / Home). |
| **Explore** (`ExploreScreens.tsx`) | Events entry teaser | Tiny `hackathonEvent` SVG, badge, title, 1-line copy | `si-mint-panel` row | Inline JSX button | Small padded icon box on `#F8F7F0`; weak event identity. | `EventCard` (`compact` variant with cropped domain/event cover image). |
| **Internship Detail** (`ExploreScreens.tsx`) | Track overview hero & rubric blocks | Duration badge, title, level, mode, generic `internshipOpportunity` SVG, skills, sections | Dark gradient box + 4 stacked identical ivory boxes | Inline JSX | Generic SVG reused regardless of domain (`AI & ML`, `Python`, `Cybersecurity` all show the same image!). | Domain-matched `16:10` hero artwork header + calmer tonal hierarchy (`neutral` & `soft` sections). |
| **Dashboard** (`DashboardScreen.tsx`) | Journey overview & milestone step list | Badge, headline, counts, progress bar, Infi mascot + 6 numbered cards | `si-mint-panel` + 6 uniform `si-ivory-card` rows | Inline JSX | Plain identical checklist rows; repetitive border treatment. | `ProgressSummaryCard` (`progress` variant) with cleaner stage contrast. |
| **My Work** (`MyWorkScreens.tsx`) | Active module, weekly tasks, project brief card, cert shortcut | `learningPath` SVG, progress bar, 2 CTAs; task checkboxes; project card + 3 buttons; dark cert bar | Mixed `si-mint-panel`, `si-ivory-card`, `si-hero-gloss` | Inline JSX | Generic SVG + cluttered card types; Project Brief lacks domain project preview imagery. | `ActiveLearningCard`, `ProjectShowcaseCard`, compact `CertificateMiniCard` launcher, clean neutral task group. |
| **Learning Module** (`MyWorkScreens.tsx`) | Module overview & lesson list | Label, description, bar + sequential lesson tiles | `si-mint-panel` + list tiles | Inline JSX | Plain text overview without visual domain framing. | `LearningTrackCard` (`active` vs `explore` variants) separating enrolled progress from unstarted discovery. |
| **Project Brief / Submission / Review** (`MyWorkScreens.tsx`) | Showcase deliverable, rubric, feedback outcome | Title, due date, generic `projectBuild` SVG, bullets, rubric cards | `si-hero-gloss` + uniform `si-ivory-card`s | Inline JSX | Reuses generic `projectBuild.svg` instead of project-specific UI/UX vs AI/ML vs Web showcase imagery. | `ProjectShowcaseCard` (`featured` / `neutral`) using custom `public/assets/cards/projects/` artwork. |
| **Events & Hackathons** (`EventsScreens.tsx`) | Event discovery list & event detail hero | Small generic SVG teaser + identical bordered text buttons (`evt.title`, `date`, `teamSize`, `mode`, `prize`) | `si-ivory-card` text walls + dark hero box | Inline JSX | Up to 4 badges per card (`Sample events`, `Demo event`, category, `Registered`); zero cover artwork per event category. | `EventCard` & `HackathonCard` (`image-led` neutral covers, crisp date/deadline/format/prize hierarchy, max 2 subtle tags). |
| **Certificates** (`CertificateScreens.tsx`) | Credential wallet & detail preview | `certificateAward` SVG teaser + stacked uniform cards with big progress bars even when 100% earned | `si-ivory-card` list | Inline JSX | Earned certificates show redundant 100% progress bar + heavy title sizing. | `CertificateMiniCard` (`credential` variant) with warm credential seal artwork, clean completion date & state without noisy progress bars on earned credentials. |
| **Profile / Skill Passport** (`ProfileScreens.tsx`) | Mini Lanyard, completeness, profile hero, cert/notif/support rows | Landscape 3D Lanyard + progress bar + dark details card + uniform `si-ivory-card` link rows | Mixed | Mixed | Cleanly grouped; link rows can share calm spacing tokens with `ProgressSummaryCard` & `CertificateMiniCard`. | Retain Mini Lanyard + refine link-row rhythm under shared design tokens. |
| **Connect** (`ConnectScreens.tsx`) | Peer discovery deck | 5-layer fanned profile cards | `LayeredConnectStage` | Custom deck | Preserved intentionally as three-layer peer discovery stage (`ConnectProfileCard`). | Export/document cleanly as `ConnectProfileCard` while keeping verified 3-card fan geometry. |

---

## 2. Mobile Product & UI Library Benchmark Research

### Product Patterns (`Mobbin`, `Duolingo`, `Zomato`, `Swiggy`, Editorial Finance & Portfolio Apps)
1. **Zomato (`https://mobbin.com/` discovery patterns):** Leads every discovery card with a crisp `16:10` / `16:9` visual anchor, pins **at most one status chip** subtly onto the visual frame or top corner, groups title + primary metric (`4–10 weeks`) cleanly on one scan row, and separates secondary outcome text with generous padding (`16px`).
2. **Swiggy (`https://mobbin.com/` compact listing rows):** Uses **two distinct density modes** from one system—rich image-led hero/discovery cards at top-of-feed and compact horizontal thumbnail rows (`72×72` image left, 2-line hierarchy center, chevron right) when scanning multiple tracks or on tight Home viewports.
3. **Duolingo (`https://mobbin.com/` & learning progress patterns):** Never shows course-completion progress bars on unstarted tracks—progress meters belong strictly to enrolled active learning (`ActiveLearningCard`), while exploratory items emphasize concrete outcome and gentle encouragement.
4. **Modern Portfolio & Fintech Passes (`https://60fps.design/`, `https://refero.design/`):** Uses warm neutral paper/ivory canvases for 80% of content so one deep-forest dark card (`FeaturedOpportunityCard` / `ActiveLearningCard`) immediately signals current focus rather than saturating every list row in green.

### Component Library Inspection (`21st.dev`, `UIOrigin / Origin UI`, `Motion Primitives`, `shadcn/ui`, `React Bits`)
- **UIOrigin (`originui.com`) & shadcn/ui (`ui.shadcn.com`):** Confirmed clean border-plus-surface separation, strict semantic `<article>` + inner `<button>` / link hierarchy (never nested interactive elements), and `Badge` / `Progress` composition without inflating dependencies.
- **Motion Primitives (`motion-primitives.com`) & `transitions.dev`:** Inspected smooth image reveal (`scale: 1.02 -> 1`, `opacity: 0 -> 1` in `220ms` ease-out) and subtle desktop-gated hover lift (`@media (hover: hover) and (pointer: fine)`). Avoided installing extra wrapper packages per `@pick-ui-library` and `@ponytail`—reusing Skillinf's existing `motion/react`, `@radix-ui`, and Tailwind CSS v4 tokens.

---

## 3. Prototype Exploration (Comparing 3 Genuinely Distinct Card Directions per Core Family)

Before selecting final production implementations (Emil Kowalski `prototype` methodology), three divergent compositions were evaluated along named structural axes:

### A. Featured Opportunity Card (`FeaturedOpportunityCard`)
1. **Direction 1 — Text Banner Dark (`Incumbent`):** Dark emerald text block with badge + button. *Cost:* Indistinguishable from active learning card; communicates zero domain craft.
2. **Direction 2 — Full-Bleed Overlay (`Dramatic`):** Full dark overlay gradient on top of `16:9` image with bottom text overlay. *Cost:* Hurts legibility on varied artwork brightness and breaks WCAG contrast guarantees under 16px body scaling.
3. **Direction 3 — Split Emerald Frame + Top Domain Artwork (`Winner — Editorial Glass`):** Top edge-to-edge `16:9` domain illustration inside deep-forest (`#0B2B1E`) card shell, crisp Instrument Serif title, 2-line outcome, `4 weeks` + application state metadata, and clear lime primary CTA (`Inspect track` / `Open`). *Why it wins:* Zero contrast risk over artwork, high visual impact reserved strictly for the featured slot.

### B. Internship Discovery Card (`InternshipCard` & `InternshipListItem`)
1. **Direction 1 — Badge-First Vertical Box (`Incumbent`):** 3 stacked badges above plain text. *Cost:* Badge wall; slow scannability; all 6 tracks look identical.
2. **Direction 2 — 2-Column Square Grid:** Compact portrait tiles. *Cost:* Forces 1–2 line truncation of titles like *"Python Development & Automation"* and *"Data Analytics & Decision Insights"* at `360px` width.
3. **Direction 3 — Neutral Image-Led Card + Compact Horizontal Row Variant (`Winner`):**
   - Full discovery: Warm ivory (`#F9F7F0`) container with crisp `16:10` domain artwork (`max-h-[144px]`), quiet domain pill + tabular duration (`4–10 weeks`), full non-truncated title, concise 2-line practical outcome, and single level + View arrow footer (`<= 2` secondary metadata items!).
   - Compact row (`InternshipListItem`): `76×60px` rounded thumbnail left + title & 1-line outcome right + duration pill & chevron (`used on compact Home / summary slots`).

### C. Learning Track Card (`LearningTrackCard` & `ActiveLearningCard`)
1. **Direction 1 — Uniform Mint Box:** Every learning state displays percentage progress bar (`0%` on unstarted tracks). *Cost:* Punishes exploration with `0%` bars.
2. **Direction 2 — Dense Syllabus Accordion:** Inline bullet checklist per track. *Cost:* Vertically bloats My Work and Learning screens.
3. **Direction 3 — State-Split Duo (`Winner`):**
   - `ActiveLearningCard` (`dark` / `featured` emerald surface for current track): Module progress bar, tabular `%`, Infi/track artwork, and `Continue` CTA.
   - `LearningTrackCard` (`neutral` ivory surface for unstarted tracks): Domain artwork + track title + concise outcome + duration pill + `Explore track` action—zero progress bar clutter!

### D. Project Showcase Card (`ProjectShowcaseCard`)
1. **Direction 1 — Text Rubric Card (`Incumbent`):** Plain ivory box with small generic SVG. *Cost:* Fails to show *what* domain work was built.
2. **Direction 2 — Dark Portfolio Gallery:** Heavy dark glass card everywhere. *Cost:* Competes with dark active learning cards.
3. **Direction 3 — Neutral Editorial Showcase (`Winner`):** Crisp `16:10` domain project mockup (`UI/UX Mobile Case Study`, `AI/ML Evaluation Pipeline`, or `Web App Tracker`), project title, domain label, up to 2 tech chips, and single non-colour-only submission/review status badge (`Brief`, `Submit`, `Review`).

---

## 4. V10 Home Visual Refresh Research & Prototype Evaluation (Dec 2026)

### A. External References Inspected
- **Mobbin & Material Design (`mobbin.com` / `material.io` home dashboards):** Studied mobile learning & productivity home dashboards combining a high-contrast focal card, a compact 2×2 neutral quick-action launcher, and scannable horizontal course/event rows on neutral ivory/stone surfaces.
- **Refero, Origin UI & shadcn/ui (`refero.design`, `originui.com`, `ui.shadcn.com`):** Verified accessible `<button>` / anchor card structures using neutral `--card` borders, clean multi-line wrapping without `truncate` mid-word ellipses, `object-contain` for transparent product renders, and single directional arrow cues (`aria-hidden="true"`).
- **Transitions.dev & 60fps.design (`transitions.dev`, `60fps.design`):** Applied subtle `150–200ms` ease-out press/image zoom (`scale-[1.06] -> 1.08`) without continuous looping mascot/icon animations on Home tiles.

### B. Home Prototype Comparison (`prototype` skill)
1. **Quick-Access Tiles (`QuickAccessTile`):**
   - *Variant A (Encased Icon Box):* Square tinted badge wrapper around small icon + label. Rejected because the extra box shrank the 3D silhouettes and squeezed horizontal label space on `360×800` and `1366×768`.
   - *Variant B (Direct Transparent 3D Render on Ivory — Chosen):* Places the `512×512` `RGBA` 3D renders (`internships-suitcase.webp`, `projects-layers.webp`, `events-calendar.webp`, `certificates-credential.webp`) directly on warm `#FBFAF4` tiles (`object-contain`), giving clean `>= 48px` targets with zero `"Internshi..."` or `"Certifica..."` truncation.
2. **Recommended Track & Upcoming Event Cards:**
   - *Variant A (Minimal 46px Square Thumb):* Too small to read the 3D AI processor chip (`ai-ml-lab.webp`) or gold infinity trophy (`skillinf-build-sprint.webp`).
   - *Variant B (`82–88 × 62–66px` Cropped Product Panel — Chosen):* Pairs an `82–88px` framed product render panel (`scale-[1.06]` trimming source corner hairlines while keeping full AI chip / trophy intact) with full natural wrapping (`AI & Machine Learning`, `8 weeks`, `"Build, train and evaluate models."`), single arrow affordance, and `undefined` neutral `Sparkles` fallback for unmapped domains.
