# Skillinf V9 — Card Visual Asset Manifest

All card artwork assets live under `public/assets/cards/` in compressed `800×450` (`16:9`) WebP format (10–46 KB each) generated cohesively for Skillinf's Soft Organic Tech visual system (`#F5F2E8` warm ivory, `#123D2C` / `#1D6844` frosted emerald glass, `#0B2B1E` deep forest green, and `#B9ED49` restrained lime). Zero text, logos, or watermarks are baked into artwork—typography stays semantic React HTML.

## 1. Internship Domain Artwork (`public/assets/cards/internships/`)

| Filename | Ratio | Placement | Alt Description | Generation Prompt Summary |
|---|---|---|---|---|
| `internships/ai-ml.webp` | 16:9 (`800×450`) | `FeaturedOpportunityCard`, `InternshipCard`, `InternshipListItem`, `InternshipDetailScreen` (`AI & ML`) | Translucent emerald glass neural cluster connected by optical lime light pathways on warm ivory. | Minimalist 3D editorial sculpture of translucent emerald spheres and interconnected light pathways on warm ivory with soft shadows. |
| `internships/uiux-design.webp` | 16:9 (`800×450`) | `FeaturedOpportunityCard`, `InternshipCard`, `InternshipListItem`, `InternshipDetailScreen` (`UI/UX Design`) | Layered warm ivory mobile wireframes, frosted emerald glass UI plates, and a lime pill accent. | Minimalist 3D composition of floating warm ivory mobile wireframes and frosted emerald glass component plates over pale sage-ivory. |
| `internships/web-dev.webp` | 16:9 (`800×450`) | `InternshipCard`, `InternshipListItem`, `InternshipDetailScreen`, `ProjectShowcaseCard` (`Web Development`) | Three layered isometric browser frames in warm ivory and dark forest glass with a lime dot. | Architectural 3D render of floating layered browser frames in matte ivory and deep forest glass on pale mint-ivory. |
| `internships/python-dev.webp` | 16:9 (`800×450`) | `InternshipCard`, `InternshipListItem`, `InternshipDetailScreen` (`Python`) | Interlocking deep forest logic prisms framed inside translucent glass with a lime pipeline tube. | Minimalist 3D studio render of dark emerald modular logic prisms framed by frosted glass and a lime connector over ivory. |
| `internships/cybersecurity.webp` | 16:9 (`800×450`) | `InternshipCard`, `InternshipListItem`, `InternshipDetailScreen` (`Cybersecurity`) | Translucent bevelled forest-emerald glass shield enclosing a crystalline core with lime edge catchlight. | Sculpted translucent deep forest glass security shield enclosing an abstract crystalline lattice on muted mint-ivory. |
| `internships/data-science.webp` | 16:9 (`800×450`) | `InternshipCard`, `InternshipListItem`, `InternshipDetailScreen`, `ProjectShowcaseCard` (`Data Science` / `Data Analytics`) | Stepped frosted emerald analytical bars with a satin ivory ribbon wave rising to a lime sphere. | Minimalist 3D dimensional chart bars in emerald glass alongside a rising ivory curve wave toward a lime milestone sphere. |
| `internships/cloud-computing.webp` | 16:9 (`800×450`) | `InternshipCard`, `InternshipListItem`, `InternshipDetailScreen` (`Cloud Computing`) | Matte warm ivory cloud sculpture linked by emerald glass filaments to deep-forest server blocks. | Sculpted matte ivory cloud form connected via emerald glass filaments and lime joints to dark forest server blocks. |

## 2. Learning, Projects, Events & Certificates (`public/assets/cards/`)

| Filename | Ratio | Placement | Alt Description | Generation Prompt Summary |
|---|---|---|---|---|
| `learning/guided-tracks.webp` | 16:9 (`800×450`) | `LearningTrackCard`, `ActiveLearningCard`, `MyWorkScreen` | Three ascending frosted emerald glass plinths traced by a smooth ivory ribbon arc and lime sphere. | Ascending translucent deep forest glass plinths with sculptural ivory ribbon arc and lime crown on warm ivory. |
| `projects/project-uiux.webp` | 16:9 (`800×450`) | `ProjectShowcaseCard`, `ProjectBriefScreen`, `MyWorkScreen` (`UI/UX Design` showcase) | Overhead warm ivory linen studio composition of dual mobile prototypes, frosted cards, and sage-lime swatches. | Overhead 3D product showcase of layered minimal smartphone prototypes, translucent UI plates, and green tonal swatches on ivory linen. |
| `events/hackathon-sprint.webp` | 16:9 (`800×450`) | `EventCard`, `HackathonCard`, `EventDetailScreen` (`Hackathons`) | Architectural deep forest studio scene of interlocking emerald and ivory modules around a luminous lime core. | Architectural collaboration blocks of frosted emerald and matte ivory assembling around a muted lime core on deep forest surface. |
| `events/feedback-jam.webp` | 16:9 (`800×450`) | `EventCard`, `EventDetailScreen` (`Workshops`, `Feedback Jams`) | Matte ceramic desk tray holding a translucent emerald critique loupe, sage geometric blocks, and lime sphere. | Ceramic-ivory studio tray holding an emerald glass loupe lens, sage architectural blocks, and a muted lime sphere. |
| `certificates/credential-seal.webp` | 16:9 (`800×450`) | `CertificateMiniCard`, `CertificateWalletScreen` | Embossed warm-ivory and brushed emerald circular crest medallion resting beside a satin forest ribbon. | Embossed warm-ivory and translucent emerald glass crest medallion resting beside a satin forest ribbon on parchment ivory. |

## 3. Existing Connect & Brand Assets Reused

- **Connect Peer Cards (`src/components/ConnectScreens.tsx`):** Continues using `MOTIF_ASSETS.petalFrame` (`/assets/motifs/petal-frame.svg`) + monogram medallions inside the 5-card discovery stack (`ConnectProfileCard`).
- **Official Skillinf Logo & Infi Mascot:** Preserved unmodified (`public/assets/brand/skillinf-original-logo.{png,webp}`, `public/assets/mascot/poses/`, `public/assets/mascot/guide-cloud/`).

---

## 4. V10 Home Visual Refresh Assets (`public/assets/quick-access/` & `public/assets/home-covers/`)

| Asset Path (App WebP) | Source / Alt Formats Preserved | Dimensions / Mode | Intended Home Placement & Fit |
|---|---|---|---|
| `quick-access/internships-suitcase.webp` | `.png`, `.jpg` | `512×512` `RGBA` | Home `Internships` quick-access tile (`object-contain`, transparent ground) |
| `quick-access/projects-layers.webp` | `.png`, `.jpg` | `512×512` `RGBA` | Home `Projects` quick-access tile (`object-contain`, transparent ground) |
| `quick-access/events-calendar.webp` | `.png`, `.jpg` | `512×512` `RGBA` | Home `Events` quick-access tile (`object-contain`, transparent ground) |
| `quick-access/certificates-credential.webp` | `.png`, `.jpg` | `512×512` `RGBA` | Home `Certificates` quick-access tile (`object-contain`, transparent ground) |
| `home-covers/ai-ml-lab.webp` | `.png`, `.jpg`, `.svg` | `864×585` `RGB` | `Recommended track` (`AI & ML`) art panel (`82–88 × 62–66px`, warm ivory card) |
| `home-covers/ui-ux-studio.webp` | `.png`, `.jpg`, `.svg` | `810×570` `RGB` | `ActiveLearningCard` (`compactHome`) / dynamic `UI/UX Design` recommendation |
| `home-covers/web-development-lab.webp` | `.png`, `.jpg`, `.svg` | `1200×720` `RGBA` | Dynamic `Web Development` recommendation cover |
| `home-covers/skillinf-build-sprint.webp` | `.png`, `.jpg`, `.svg` | `726×666` `RGB` | `Upcoming event` (`Skillinf Build Sprint`) 3D gold trophy art panel |

---

## 5. V11 My Work Custom Editorial Asset (`public/assets/my-work/`)

| Asset Path | Source / Dimensions | Intended Placement & Treatment | Alt Description | Generation Prompt Summary |
|---|---|---|---|---|
| `my-work/ui-design-system-hierarchy.webp` | `640×480` `RGB` WebP (`14,138` bytes) | `MyWorkScreen` active workspace card (`rounded-[14px] border border-[#DDF69C]/16`, right slot beside module title; replaces Infi mascot in workspace hero) | Frosted emerald glass mobile wireframe frame with warm ivory modular grid cards and a glowing lime focus plate on deep forest green | Editorial 3D studio render of a frosted emerald glass mobile wireframe frame displaying layered warm ivory modular grid cards and a muted lime accent card over deep forest green, zero text. |
