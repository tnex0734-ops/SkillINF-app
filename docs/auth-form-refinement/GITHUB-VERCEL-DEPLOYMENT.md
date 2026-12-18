# GitHub & Vercel — Authentication Screen Delivery

## Scope
Only SignInScreen and CreateAccountScreen should change.

## GitHub
- Work on `feat/auth-brand-microinteractions`.
- Do not commit directly to `main`.
- Commit only auth screen implementation, auth-scoped CSS/assets and auth notes.
- Do not include unrelated formatting or modifications to the other screens.
- Open a PR to `main` after the source implementation and checks are complete.

## Required checks
- `npm run typecheck`
- `npm run lint`
- `npm run build`
- Verify sign-in demo validation and fill-sample-credentials.
- Verify signup required fields, eight-character password rule and consent.
- Verify visibility controls, keyboard focus, errors and reduced motion.
- Confirm Welcome, Interest Setup and all non-auth screens are unchanged.

## Vercel
After actual auth screen implementation is committed to the feature branch, use the connected Vercel Preview deployment to review it. Report the real preview URL and build status. Merge to main only after user approval; production deployment follows the configured production branch.

Do not claim a deployment is complete until a real Vercel URL/status is observed. Never commit secrets or environment values.
