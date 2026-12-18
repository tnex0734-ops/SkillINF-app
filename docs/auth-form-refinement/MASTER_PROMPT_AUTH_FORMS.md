# MASTER PROMPT — SKILLINF LOGIN + SIGNUP FINAL AUTH REDESIGN

Act as the senior product designer, visual design director and React design engineer responsible for Skillinf authentication.

## STRICT SCOPE
Modify only:
1. SignInScreen in src/screens/OnboardingScreens.tsx.
2. CreateAccountScreen in src/screens/OnboardingScreens.tsx.

Do not modify WelcomeScreen, InterestSetupScreen, global FormField, global tokens, app shell, navigation, any other route, or non-auth screen.

## APPROVED VISUAL DIRECTIONS
- Login = Variation 1: warm ivory page, organic green wave bands at top/bottom, centred original BrandMark, editorial heading, no large white form card.
- Signup = Variation 6: warm ivory page, peripheral infinity contour lines, original BrandMark, back navigation and onboarding progress, no large white form card.
- Both share one field system.
- Preserve existing Skillinf logo; never redraw or approximate it.

## READ FIRST
Read DESIGN.md, AGENTS.md, GEMINI.md, docs/SKILLS-AND-INSTALLATION.md, docs/auth-form-refinement/SCREEN-SPEC.md, FIELD-MICROINTERACTIONS.md, SKILLS-AND-WORKFLOW.md, RESEARCH-REFERENCES.md and ASSET-MANIFEST.md.
Inspect src/screens/OnboardingScreens.tsx, BrandMark.tsx, ScreenHeader.tsx, Primitives.tsx, tokens.css and motion/presets.ts.

## LOGIN — VARIATION 1
Use public/assets/auth/login-organic-waves.svg as a transparent background overlay over the existing warm ivory surface. Centre the existing BrandMark. Use Instrument Serif for “Welcome back.” and Inter for functional copy. Remove the opaque enclosing form slab. Keep individual warm-tinted fields with restrained green outlines. Preserve email/mobile, password, show/hide, Continue to Skillinf, demo credential fill and Create Account navigation.

## SIGNUP — VARIATION 6
Use public/assets/auth/signup-infinity-contours.svg as a low-opacity peripheral pattern. Keep the centre quiet. Preserve back navigation, BrandMark, Create account, Step 1 of onboarding, Start your track, Full name, Email, optional College/Institute, Password, password hint, local-preview consent, Continue to interests and Sign In navigation. Remove the large enclosing form slab. Allow natural scrolling on shorter phones rather than shrinking controls.

## SHARED FIELD INTERACTION
- Persistent labels above inputs; do not use placeholder-only labels.
- Warm translucent fill, muted sage border, forest text.
- 52–54px field height, 16–18px radius, >=16px input text.
- Purpose icons via existing lucide-react: Mail, LockKeyhole, UserRound, Building2.
- Visibility control >=44×44px and accessible.
- Idle: calm neutral border.
- Focus: lime/green border, subtle 3px halo, tiny icon lift, small infinity cue from infinity-focus-mark.svg.
- Typing: stable; no character-by-character animation or layout shifts.
- Valid: small check after blur/submit validation, not premature on every keystroke.
- Error: aria-invalid, concise inline error, restrained red border and one gentle nudge on failed submit.
- 180–240ms; reuse siDuration/siEase. Prefer opacity/transform/border/shadow only.
- Respect prefers-reduced-motion and in-app reduced-motion.
- No continuous pulse, bouncy fields, animated placeholders, oversized glow or mascot on every field.
- Reserve helper/error space sensibly to prevent layout jumps.
- Preserve email keyboard, autocomplete, autocapitalize, autocorrect and secure password semantics. Do not autofocus on initial load.

## FUNCTIONAL PRESERVATION
Sign In must retain the current identifier/password validation, signInDemo(identifier.trim()), Fill sample credentials (Demo), password toggle and Create Account navigation.
Create Account must retain current name/email/college/password state, required validation, 8-character password rule, consent validation, createAccountDemo({name,email,college}), password toggle and Sign In navigation.
No new fields, social logins, backend/API, routes or onboarding steps.

## IMPLEMENTATION BOUNDARY
Use auth-scoped CSS under .si-auth-form or a dedicated auth-only stylesheet. Do not globally restyle FormField, Button, ScreenHeader or tokens. Use existing React, Tailwind 4, Motion, Lucide, Vite and TypeScript. Reuse BrandMark and the existing screen shell.

## SKILLS
Check npx skills ls -a antigravity and read the existing .agents/skills SKILL.md files. Do not reinstall duplicates. Invoke:
frontend-design, turtleneck, turtleneck-ui, turtleneck-deslop, impeccable, emil-design-eng, mobile-native, ui-ux-pro-max, design-taste-frontend, transitions-dev/transitions-polish, web-design-guidelines.
Report only skills actually loaded and invoked in AUTH-SKILLS-EXECUTION.md.

## RESEARCH
Use Mobbin mobile forms, Mobbin sign-up flows, Material Design 3 text fields, Apple HIG Text Fields, Learn UI Design sign-up UX, and Smashing Magazine input microinteractions. Adapt, do not copy.

## GIT + VERCEL
Work on feat/auth-brand-microinteractions. Run npm run typecheck, npm run lint and npm run build. Verify auth functionality, keyboard, validation, reduced motion and 360×800 / 390×844 / 412×915. Confirm no non-auth screens changed. Commit and push the feature branch, open a PR, then use the connected Vercel Preview deployment and report its real URL/status. Do not merge or production-deploy until user approval.

## ACCEPTANCE
Login must look like Variation 1; Signup like Variation 6. No large white enclosing form card on either. Shared fields feel warm, playful and distinctly Skillinf, but remain accessible and calm. All existing auth behaviour is preserved. Only the two auth screens are changed.
