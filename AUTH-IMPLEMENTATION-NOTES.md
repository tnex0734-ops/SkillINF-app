# Authentication Implementation Notes

## Strictly Changed Screens & Auth Scope
This branch (`feat/auth-brand-microinteractions`) modifies **only** the two target authentication screens and their auth-scoped styling/assets:

1. **`SignInScreen` (`src/screens/OnboardingScreens.tsx`) — Variation 1 (Organic Waves)**
   - Warm ivory (`#F5F2E8`) canvas layered with `/assets/auth/login-organic-waves.svg` across the top and bottom edges.
   - Preserves the top `44×44px` Back action and centered official `<BrandMark variant="compact" />` directly below the top wave over solid warm ivory, paired with `Instrument Serif` (`"Welcome back."`) and `Inter` (`"Continue your learning journey."`).
   - Eliminates the legacy enclosing opaque ivory card slab and `SkillinfGrainient` dark backdrop so both `AuthField` controls render directly on the warm page surface.
   - Preserves all behavior: `identifier` / `password` initial demo prefill, `"Continue to Skillinf"` -> `signInDemo(identifier.trim() || student.email)` advancing straight to Home even when fields are blank (zero blocking validation), `"Fill sample credentials (Demo)"`, show/hide password toggle, honest local-preview disclosure, and `"Create account"` navigation.

2. **`CreateAccountScreen` (`src/screens/OnboardingScreens.tsx`) — Variation 6 (Infinity Contours)**
   - Warm ivory (`#F5F2E8`) canvas layered with peripheral contour art (`/assets/auth/signup-infinity-contours.svg`) while keeping the central field column quiet and legible.
   - Preserves Back navigation, centered `<BrandMark variant="compact" />`, `"Create account"` (`h1`), `"Step 1 of onboarding"` + 3-segment step indicator, `"Start your track."`, all four inputs (`Full name`, `Email address`, `College / Institute (optional)`, `Password`), optional prototype password hint, local-prototype consent checkbox without blocking errors, `"Continue to interests"` -> `createAccountDemo({ name, email, college })` advancing straight to `InterestSetupScreen` even with blank fields, and `"Already have an account? Sign in"`.
   - Removes the enclosing card box cleanly while keeping natural scroll on shorter mobile viewports (`pb-10`, no shrunk touch targets).

## Supporting Auth-Scoped Files
- **`src/components/auth/AuthField.tsx`**: Auth-only reusable field component wrapping persistent `<label htmlFor>`, `lucide-react` leading icon (`Mail`, `LockKeyhole`, `UserRound`, `Building2`), `54px` outlined translucent control (`>= 16px` input font size), dedicated flex trailing slot (`infinity-focus-mark.svg` on focus, `field-valid-check.svg` only on blur/submit validation, `field-error-mark.svg` on error), `44×44px` accessible eye toggle, and reserved inline feedback row (`min-height: 17px`).
- **`src/styles/auth-forms.css`**: Scoped strictly under `.si-auth-form` and `.si-auth-screen` so global styles and `FormField` remain untouched. Honors both `@media (prefers-reduced-motion: reduce)` and `.si-reduced-motion`.
- **`public/assets/auth/`**: Added `login-organic-waves.svg`, `signup-infinity-contours.svg`, `infinity-focus-mark.svg`, `field-valid-check.svg`, and `field-error-mark.svg`.
- **`src/components/DeviceShell.tsx` (1-line status bar contrast fix)**: Removed `'create-account'` from `DARK_TOP_SCREENS` because Signup now uses a warm-ivory top surface requiring dark forest status bar text (`tone="light"`), while keeping `'sign-in'` in `DARK_TOP_SCREENS` so `9:41` and battery icons remain ivory over the dark green top wave.

## Preserved / Untouched Areas
- `WelcomeScreen`, `InterestSetupScreen`, `ScreenHeader`, global `FormField`, `Button`, `src/styles/tokens.css`, `FloatingNav`, `HomeScreen`, `ExploreScreens`, `ConnectScreens`, `MyWorkScreens`, `CertificateScreens`, `ProfileScreens`, `EventsScreens`, `InfiGuideScreen`, `NotificationsScreen`, `SupportScreen`, `src/data/*`, `src/state/AppStateContext.tsx`, and the desktop guided presentation remain **completely unchanged**.
