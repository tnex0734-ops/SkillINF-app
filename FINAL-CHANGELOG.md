# FINAL-CHANGELOG.md — Remaining Screens Scoped Visual Refinement

## Scope Summary
Modified strictly **three** targeted areas (`04 Project Submission`, `06 Certificate Wallet`, `07 Certificate Detail`) using the final handoff SVGs while rolling back **12 Profile / Skill Passport** to the original interactive 3D Lanyard ID-card style per user request. All other screens (`01 Learning Module`, `02 Lesson Detail`, `03 Project Brief`, `05 Review Feedback`, `08 Connect`, `09 Connection Result`, `10 Chat`, `11 Infi Guide`, `13 Notifications`, `14 Help & Support`, plus `Home`, `Explore`, `Internship Tracks`, `Events`, and `My Work`) remain untouched in structure, layout, and routes.

## Assets Added / Updated
- `public/assets/submission/project-upload-illustration.svg`
- `public/assets/certificates/certificate-wallet-illustration.svg`
- `public/assets/certificates/certificate-frame.svg`
- `src/data/assets.ts` (`SUBMISSION_ART_ASSETS`, `CERTIFICATE_ART_ASSETS`)

## Modified Components
1. **04 Project Submission (`src/screens/MyWorkScreens.tsx`)**
   - Redesigned only the supporting-file upload section (`section[aria-label="Supporting specs attachment"]`).
   - Added `project-upload-illustration.svg` inside a bounded sage well (`max 100 × 84px`) with clear hierarchy (`Supporting file`, `Optional`, format/size note), `44px` `Choose file` native trigger, secondary `Use sample PDF (Demo)`, and progressive pointer drag-and-drop.
   - Replaced idle illustration cleanly on selection (`mobile-workspace-specs.pdf` or picked file) with truncated filename row (`break-ui` tested on an 80-char PDF filename), local `(Demo)` status, and explicit `44×44px` Remove button; preserved entered URL/reflection values cleanly on error.

2. **06 Certificate Wallet (`src/components/cards/EventAndCredentialCards.tsx`, `src/screens/CertificateScreens.tsx`)**
   - Updated earned cards in `CertificateMiniCard` to neutral ivory with a soft sage well holding `certificate-wallet-illustration.svg` and moved `View certificate` (dark-forest primary) + `Demo PDF` (secondary, `whitespace-nowrap`) inside the card footer instead of external floating pills.
   - Preserved in-progress track artwork, single progress bar + percentage, `Continue track` action, and added a clean empty state when zero earned certificates exist.

3. **07 Certificate Detail (`src/screens/CertificateScreens.tsx`)**
   - Updated the preview card to use the final `certificate-frame.svg` overlay (`aspect-[10/7]`), using `@container`/`cqw`-scaled live DOM `BrandMark`, issuer label, `Certificate of Completion`, recipient name, `"Awarded for completing"`, programme title, and sample date cleanly clear of the corner brackets, central medallion, corner leaves, and footer seal across both mobile and scaled `1366×768` desktop frames.
   - Retained honest sample disclosure banner and demo download/share controls without inventing verification IDs or QR links.

4. **12 Profile / Skill Passport (`src/components/MiniSkillPassportCard.tsx`) — Rolled Back**
   - Restored the interactive Lanyard ID-card passport (`LazyLanyard`, `renderMiniPassportFaces`, and `StaticPassportFallback`) per user request.

## Documentation Updated
- `DESIGN.md` (Section 8 rules for Upload, Wallet, Certificate Document, and Skill Passport)
- `DESIGN_RESEARCH.md` (Mobile File Upload, Apple HIG Wallet Pass, and SVG overlay findings)
- `SKILLS-EXECUTION-REPORT.md` (Section 13 verification log)
- `FINAL-CHANGELOG.md`

## Verification Summary (After Final Source Edit)
- `.\.agents\skills\impeccable\scripts\impeccable.cmd detect --json` on modified `src/` files: `[]` (0 findings).
- `npm run typecheck`, `npm run lint`, and `npm run build`: exited `0`.
- Chrome Playwright verification (`test-results/final-four-qa/`) across `390×844`, `360×800`, and `1366×768`: `consoleErrors: []`, `brokenImgs: []`, zero horizontal or desktop outer overflow, `passportRect: 300×188 (1.6)`, `errorPreservedUrl: true`, plus visual screenshot inspection of all modified states and preserved `Project Brief` / `Connect`. *(Emulated browser viewports; not tested on physical phone hardware.)*
