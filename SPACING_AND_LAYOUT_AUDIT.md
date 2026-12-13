# SKILLINF — SPACING & LAYOUT AUDIT

**Spacing Scale Tokens (`src/styles/tokens.css`):**  
`4px (--si-space-1)` · `8px (--si-space-2)` · `12px (--si-space-3)` · `16px (--si-space-4)` · `20px (--si-space-5)` · `24px (--si-space-6)` · `32px (--si-space-8)` · `40px (--si-space-10)` · `48px (--si-space-12)`.

## Layout & Proportion Audits Across Shared & Screen Components
- **Screen horizontal gutter:** Standardized `px-4` (`16px`) for dense screens and `px-5` (`20px`) for form/onboarding flows.
- **Segmented control proportion (`/connect` Agentation #6):** Resized `[Connect view switch]` (`Discover peers` | `Connections`) from an oversized `min-h-[42px] p-1` full-width pill to a compact `max-w-[304px] mx-auto p-0.5` pill (`min-h-[34px]`, total height `40px`). → **Fixed & Verified**
- **Connect instruction strip (`/connect` Agentation #1, #2, #4, #5):** Removed verbose `"Swipe left to pass · right to connect"` instructions and icons; retained only the clean `"4 left"` count badge above the 5-card discovery stack. → **Fixed & Verified**
- **Multi-card depth (`/connect` Agentation #3):** Expanded `LayeredConnectStage` from 3 cards to a **5-layer fanned profile deck** (`slot -2 | -1 | 0 | +1 | +2`, `±3.8°` steps, `scale 0.84 / 0.92 / 1.0`, `zIndex 12–30`), clearly showing 4 rear cards stacked behind the active profile. → **Fixed & Verified**
- **Review Feedback FAB clearance (`MyWorkScreens.tsx`):** Increased bottom action padding to `pb-12` (`48px`) on `ReviewFeedbackScreen` so scrollable CTAs clear both `FloatingNav` and `Ask Infi` FAB cleanly. → **Fixed & Verified**
- **Touch tablet layout proportions (`tokens.css`):** Capped `.floating-nav` at `max-width: 440px` centered and inner tablet content column at `max-width: 560px` across `768×1024`, `820×1180`, and `1024×1366`. → **Fixed & Verified**
