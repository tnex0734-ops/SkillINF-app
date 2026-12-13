# SKILLINF — GLOBAL TYPOGRAPHY AUDIT

**Font Pairing:** `Instrument Serif` (Display/Editorial), `Inter` (UI/Body), `IBM Plex Mono` (Technical counts/IDs sparingly)  
**Verified Browser Fonts (`document.fonts`):** `Instrument Serif`, `Inter`, `IBM Plex Mono` (`Sora` removed).

## Central Scale (`src/styles/tokens.css`)
| Token Class | Computed Target | Weight | Line Height | Usage |
|---|---:|---:|---:|---|
| `.si-display-xl` | `40px` (`clamp(36px,9.5vw,40px)`) | `400` | `1.05` | Welcome hero (`Learn. Build. Grow.`) |
| `.si-display-l` | `34px` (`clamp(30px,8vw,34px)`) | `400` | `1.08` | Splash tagline, Sign In / Create Account, Lesson hero, Certificate detail |
| `.si-h1` / `.si-editorial-h1` | `28px` (`clamp(25px,6.8vw,28px)`) | `400` | `1.12` | ScreenHeader titles, Home greeting, Profile name, Showcase cards |
| `.si-h2` | `23px` | `400` | `1.15` | Card titles (Connect peer names, BottomSheet headings, EmptyState headings) |
| `.si-h3` | `19px` | `600` | `1.24` | Section titles (Dashboard, Onboarding step sections, Explore cards) |
| `.si-h4` | `16px` | `600` | `1.30` | Component card titles (My Work, Project Brief, Review Feedback, Events, Support) |
| `.si-body-l` | `16px` | `400` | `1.52` | Primary copy & minimum touch form input text (prevents mobile zoom) |
| `.si-body` / `.si-body-m` | `14px` | `400` | `1.50` | Supporting descriptions & card copy |
| `.si-caption` | `12px` | `500` | `1.35` | Metadata, dates, subtitles, module captions |
| `Button` (`md`) | `15px` | `600` | `1.20` | Primary & secondary action controls |

## Issues Fixed Across Screens
- **TYPO-001 (Medium · Global):** Replaced `22` ad-hoc `font-display text-[15px/15.5px/16.5px/17px/18px] font-bold`, `text-[25px]`, `text-[26px]`, and `text-[38px]` headings across `DashboardScreen`, `ExploreScreens`, `EventsScreens`, `MyWorkScreens`, `OnboardingScreens`, `ProfileScreens`, `SupportScreen`, and `NotificationsScreen` with unified `.si-display-*`, `.si-h1`–`.si-h4`, and `.si-caption` tokens. → **Fixed & Verified**
- **TYPO-002 (Medium · Mobile readability):** Raised `< 12px` metadata (`11px`/`11.5px`) on `HomeScreen`, `ConnectScreens`, `NotificationsScreen`, and `FilterChip` badges to `12px`, reducing Facet `text-small` warnings on Home to **`0`**. → **Fixed & Verified**
- **TYPO-003 (High · Narrow card truncation):** Shortened Connect card detail action label from `"View full profile"` to `"Full profile >"` (preserving `aria-label`) so `"Collaboration goal"` and `"Full profile >"` fit side-by-side without character slicing at `360px` and `1366px`. → **Fixed & Verified**
