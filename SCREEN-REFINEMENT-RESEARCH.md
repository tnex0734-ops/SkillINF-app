# SCREEN-REFINEMENT-RESEARCH.md — V11 Home, Internship Tracks & My Work Research

## 1. Public Design Pattern Synthesis (Coursera, Duolingo, LinkedIn, Handshake, Linear, Todoist, Notion)

> **Research Integrity Note:** Login-gated Mobbin screenshot galleries were not accessed behind authentication. All observations below cite public Mobbin pattern taxonomy, UI/UX Pro Max verified checks, public pattern research (`search_web` over Linear, Todoist, Coursera, LinkedIn, Handshake), and inspected workspace renders (`06`, `09`, `12` in `test-results/ss/`).

| Domain / Reference | Inspected Principle | Concrete Skillinf V11 Adaptation |
|---|---|---|
| **Duolingo / Coursera Mobile (Learning Home)** | Anchor top cards with scannable 2-segment eyebrows (`TRACK · UNIT`), keep CTAs inside padded balanced rows (`116–132px` min-width), and keep bottom quick-access grids crisp with zero label ellipses. | **Home Screen (`HomeScreen.tsx` & `ActiveLearningCard`):** Increased upper safe-area air above `"Good morning, Arjun."`, structured active eyebrow cleanly (`UI/UX DESIGN INTERNSHIP · MODULE 02` with `whitespace-nowrap` on unit), optically centered `"Continue ->"`, and ensured equal icon-to-label gap (`12px`) with `min-width: 0` across all 4 Quick Access tiles. |
| **LinkedIn / Handshake Mobile (Opportunity Lists)** | Remove stale refresh chrome, keep Saved accessible via an icon-only bookmark toggle + count beside clean scrollable domain chips, and reduce result cards to scannable decision tokens (artwork, domain badge, bookmark toggle, duration, full title, delivery mode, inspect CTA). | **Internship Tracks (`ExploreScreens.tsx` & `InternshipCard`):** Removed `Refresh`, `"6 sample programmes"`, and `"Durations vary..."` text; ordered domain chips (`All`, `UI/UX Design`, `Web Development`, `AI & ML`, `Python`, `Data Science`, remaining domains) with a subtle scroll-fade affordance + dedicated Bookmark filter pill; stripped long paragraphs & `"Accepted (Demo)"` badges from result cards. |
| **Linear / Todoist / Notion Mobile (Workspace Hierarchy)** | Keep workspace hero free of mascot stickers, separate `"View all lessons"` from the primary inline CTA so buttons never collide or overflow at 360px, promote deliverables & feedback immediately below the active learning module, and replace empty placeholder checkboxes with semantic object-type icons (`BookOpen`, `ClipboardCheck`, `PanelsTopLeft`). | **My Work (`MyWorkScreens.tsx`):** Replaced Infi mascot with custom 3D design-system artwork (`ui-design-system-hierarchy.webp`), moved `"View all lessons"` to the section/card header, placed right-aligned `"Continue lesson ->"` in the action row, elevated **Project & Review** directly below Active Workspace, upgraded **This week’s checklist** icons + completion checks, and removed Certificate Wallet duplication. |

---

## 2. Prototype Exploration for `My Work` (`prototype` skill divergence)

Per the `prototype` skill criteria, three genuinely different layout/density architectures were compared before integrating into `src/screens/MyWorkScreens.tsx`:

| # | Direction | Primary Axis | Strengths | Cost / Why Chosen or Rejected |
|---|---|---|---|---|
| 1 | **Split Studio (Dual-Tile Row + Unified Checklist List)** *(Selected)* | Balanced workspace hierarchy: 1 dark hero card -> 2 compact side-by-side / split Project & Review cards inside a calm surface -> clean bordered checklist rows with semantic icons | Surfaces learning, deliverables, and feedback immediately above the fold on `390×844` without banner bloat; crisp `CheckCircle2` + muted icon wells replace blank circles | Side-by-side 2-column grid at `360px` requires tight copy bounds (`1–2` words for status) — solved via adaptive stacked compact rows or clean 2-col with concise labels (`In progress` / `1 update`) |
| 2 | **Quiet Monolith (Flat Grouped List Rows)** | Zero nested card borders; flat edge-to-edge section dividers like Linear | Ultra-lightweight scroll density | Under-differentiates `Project Brief` vs `Review Feedback` from checklist tasks |
| 3 | **Editorial Studio (Large Artwork Feature Blocks)** | Full-bleed showcase banner above Project & Review (similar to previous `ProjectShowcaseCard`) | High visual drama | Pushes `This week's checklist` below the first fold at `360×800` and `390×844` |

**Selected Architecture:** Direction 1 (**Split Studio**), keeping every CTA safely inside card boundaries (`flex-wrap`/`grid`) at `360×800` through `1440×900`.
