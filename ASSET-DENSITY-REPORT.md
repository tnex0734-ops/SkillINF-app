# ASSET-DENSITY-REPORT.md — Skillinf V10 Visual Asset Audit

Every visual asset currently present in `public/assets/` evaluated for relevance, aspect ratio, repetition, and V10 screen density discipline (**no unnecessary new image generation**).

## 1. Asset Decision Inventory

| Asset Group / File | Dimensions & Format | Current Placement | V10 Decision | Rationale |
|---|---|---|---|---|
| `brand/skillinf-original-logo.{png,webp}` | `592×237` RGBA | `BrandMark`, `Splash`, `Welcome`, `CertificateDetail`, Lanyard | **KEEP** | Official wordmark preserved unmodified on warm ivory backing. |
| `domains/*.webp` (8 files) | Transparent RGBA `.webp` | Onboarding Step 1 (`SkillSelectionCard`) | **KEEP** | All 8 domain-specific Infi illustrations share consistent proportion (`64×78px` contained) and clear meaning. |
| `experience-levels/*-card.webp` (3 files) | `16:10` `.webp` | Onboarding Step 2 (`ExperienceLevelCard`) | **KEEP** | Distinct visual metaphors for Beginner, Intermediate, and Project Track. |
| `quick-access/*-{suitcase,layers,calendar,credential}.webp` | `512×512` RGBA | Home 2×2 Quick Access tiles | **KEEP** | Clean 3D product icons rendered at `32×32px` with optical balance (`12px` spacing) — PNG/SVG/JPG legacy copies unused at runtime can stay out of bundle (`assets.ts` only serves `.webp`). |
| `home-covers/{ai-ml-lab,ui-ux-studio,web-development-lab,skillinf-build-sprint}.webp` | Studio/Trophy `.webp` | Home `ActiveLearningCard`, `Recommended track`, `Upcoming event` | **KEEP** | Crisp, differentiated editorial artwork with explicit `width`/`height` attrs. |
| `mascot/poses/infi-*.png` (9 poses) | Transparent PNG | Empty states, Onboarding coach banners, Review Feedback, Match Celebration, Application Accepted, Certificate Detail | **CROP / REMOVE selectively** | **KEEP** on Onboarding banners, Empty States, Application Status, Connection Result, Review Feedback. **REMOVE** `infi-celebrate.png` from `CertificateDetailScreen` (`25`) so the official certificate card stays formal and uncluttered. |
| `mascot/guide-cloud/guide-*.png` (4 states) | Transparent Cloud PNG | `InfiGuideScreen` & `ContextualInfiFab` | **KEEP / RESIZE** | Cleanly separated companion identity; keep compact inside FAB (`h-7 w-7`) and hero stage (`w-24 h-24`) without dominating small viewports. |
| `cards/internships/*.webp` (7 files) | `800×450` (16:9) | `FeaturedOpportunityCard`, `InternshipCard`, `InternshipListItem`, `InternshipDetail` | **KEEP / RESIZE in Detail** | Bespoke domain art; **RESIZE** `InternshipDetail` hero `aspect` from `wide` (`152px`) to `compact` (`124px`) so outcomes start higher without pushing CTAs down. Also in `Explore`, avoid showing `uiux-design.webp` identically back-to-back below Featured by defaulting Explore quick tracks to diverse complementary tracks or compact thumbnails. |
| `cards/projects/project-uiux.webp` & `cards/learning/guided-tracks.webp` | `800×450` (16:9) | `MyWork`, `ProjectBrief`, `LearningModule` | **RESIZE in MyWork** | Compact `MyWorkScreen` Project & Review preview from large 16:9 banner (`152px` cut by nav on initial fold) into a crisp horizontal `thumb` (`82×60px`) card linking cleanly to Project Brief & Feedback. |
| `cards/events/{hackathon-sprint,feedback-jam}.webp` | `800×450` (16:9) | `Events`, `EventDetail`, `Explore` | **KEEP** | Differentiated studio/event imagery cleanly separated from Home trophy art. |
| `cards/certificates/credential-seal.webp` | `800×450` (16:9) | `CertificateMiniCard` | **REPLACE on active track row** | Currently duplicated identically on both Earned Certificate and In-Progress Internship rows in `CertificateWalletScreen`. **Fix:** Keep `credential-seal.webp` strictly for `earned-demo` credentials, and map `in-progress` programme entries to `getDomainCardArt(programDomain)` (`uiux-design.webp`). |
| `motifs/{glass-coins-static-fallback,infinity-orbit,petal-frame}.svg`, `passport/*.svg` | SVG | Splash, Connect avatars, Mini Skill Passport | **KEEP** | Lightweight crisp SVG motifs. |
| `public/assets/mascot/infi-domain-master-sprite-sheet.png` (unreferenced `1.57 MB`) & unused duplicate `.jpg`/`.png`/`.svg` in `quick-access/` | Source assets | Not referenced by `src/` | **REMOVE from runtime path / exclude from app** | Keep `public/assets/mascot/poses/` and `.webp` runtime assets lean; avoid referencing sprite sheets in components. |

## 2. Image Density Summary

- **New images generated:** `0` — existing V9/V10 bespoke `.webp` and Infi `.png` coverage is complete for every domain and event category.
- **Primary density reductions:**
  1. Remove duplicate `credential-seal.webp` usage on active internship rows (`CertificateWallet`).
  2. Remove mascot sticker inside the formal `CertificateDetail` credential border.
  3. Switch `MyWorkScreen`'s oversized bottom project banner to a compact horizontal thumbnail row (`82×60px`).
  4. Compact `InternshipDetailScreen` & `ProjectBriefScreen` top hero aspect (`wide` -> `compact`, ~`124px` max height) to surface deliverables above the fold.
