# GLOBAL-DESIGN-AUDIT.md — Skillinf V10 Complete 28-Screen Audit

> Audit grounded in visual inspection of all 28 rendered mobile screenshots (`390×844` + `360×800`, `1366×768`, `1536×730`) and their React/CSS source files (`src/screens/`, `src/components/`).

## 1. Visual Quality Benchmarks (Internal Bar)

The strongest existing screens set the visual standard for V10 across Skillinf:
- **06. Home (`HomeScreen.tsx`):** Crisp content-area editorial greeting, zero navbar chrome clutter, one deep-forest active rectangle, four optically aligned `32×32` ivory quick-access tiles, neutral recommended track, soft-mint event card, zero vertical scroll across `360×800`–`1536×730`.
- **05a / 05b. Onboarding Step 1 & Step 2 (`OnboardingScreens.tsx`):** Balanced 2-column transparent domain grid (`SkillSelectionCard`), crisp 3-option pace tiles (`ExperienceLevelCard`), sticky safe-area CTA bar, zero form bloat.
- **20. Connect Discovery (`ConnectScreens.tsx`):** Dedicated 3-card layered stack with exposed rear edges, compact header + segmented switch, full-width wrapping `"Learning next"`, reachable Pass/Connect buttons.
- **23. Infi Guide (`InfiGuideScreen.tsx`) & 11. Application Status (`ExploreScreens.tsx`):** Strong figure-ground hierarchy and distinctive tonal identity.

---

## 2. Complete 28-Screen Scorecard (1–5 Scale)

Scores evaluate: **Hier**achy · **Type** · **Space** · **Imagery** · **Comp**onents · **Copy**Clarity · **Resp**onsiveness · **Interact**ion.

| # | Screen | Hier | Type | Space | Imagery | Comp | Copy | Resp | Interact | Overall | Key Findings & V10 Restructuring Action |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 01 | Splash (`SplashScreen`) | 5 | 5 | 5 | 4 | 5 | 5 | 5 | 5 | **4.9** | Benchmark. Clean asymmetric glass coins, Aurora, central logo, 3-layer showcase deck, working Skip. Preserve as-is. |
| 02 | Welcome (`OnboardingScreens`) | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | **5.0** | Benchmark. Centered emblem, editorial serif hero, 5-card carousel with peeking sides, crisp dual CTAs. Preserve. |
| 03 | Sign In (`OnboardingScreens`) | 4 | 5 | 4 | 5 | 4 | 3 | 5 | 5 | **4.4** | Form spacing good; header subtitle `"Local prototype session"`, `"Demo only"`, and `"Fill sample credentials"` sit inside the main white form card, muddying primary login clarity. **V10:** Move demo autofill to a quiet secondary bar below the primary form card. |
| 04 | Create Account (`OnboardingScreens`) | 4 | 5 | 4 | 5 | 4 | 4 | 5 | 5 | **4.5** | Clean validation and reserved error slot (`min-h-[18px]`). Keep concise labels and helper rhythm. |
| 05 | Interest Setup (`OnboardingScreens`) | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | **5.0** | Benchmark across Step 1 (8 Infi domains) and Step 2 (3 pace cards). Preserve. |
| 06 | Home (`HomeScreen`) | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | **5.0** | Benchmark. Single viewport across all mobile/desktop target sizes with clean spacing. Preserve. |
| 07 | Journey Dashboard (`DashboardScreen`) | 3 | 4 | 3 | 4 | 3 | 4 | 5 | 4 | **3.8** | **Weak:** All 6 stage cards (`1. Explore`..`6. Certify`) look like identical ivory rectangles (`54–92`), making completed stages carry the same visual weight as active Stage 3 (`Learn`). **V10:** Restructure into a vertical connected stepper emphasizing the current week stage and calming completed stages. |
| 08 | Explore (`ExploreScreens`) | 4 | 4 | 4 | 4 | 4 | 4 | 5 | 5 | **4.3** | Clean layout post-CLS fix; repeated hero UI/UX thumbnail appears twice (`Featured` top + 1st track below). **V10:** Avoid duplicate UI/UX image back-to-back or use distinct compact thumbs below Featured. |
| 09 | Internship Results (`ExploreScreens`) | 4 | 4 | 4 | 4 | 4 | 4 | 5 | 5 | **4.4** | Clean vertical discovery list (`6` programmes, `4–10 wks`, Bookmark toggle, Sort select). Preserve with tightened metadata lines. |
| 10 | Internship Detail (`ExploreScreens`) | 3 | 4 | 4 | 3 | 4 | 3 | 5 | 5 | **3.9** | **Overweight hero:** `CardMedia` + 4 skill pills + mode metadata push `"Outcome & Practical Project"` low down the first viewport; Bookmark + Apply share good placement. **V10:** Compact top media (`max-h-[124px]`) and tighten pill/list rhythm. |
| 11 | Application Status (`ExploreScreens`) | 4 | 5 | 4 | 4 | 4 | 3 | 5 | 5 | **4.3** | `"Welcome to your track!"` is clear, but `"Preview sample state"` sits as a prominent mint block mid-flow. **V10:** Demote prototype switcher to a quiet bottom developer note/pill. |
| 12 | My Work (`MyWorkScreens`) | 4 | 4 | 4 | 3 | 4 | 4 | 5 | 5 | **4.1** | Checklist & active card work well; `Project & review` preview image card at fold bottom feels large on first fold. **V10:** Streamline Project & review card to a compact horizontal deliverable row linking to Project Brief / Feedback. |
| 13 | Learning Module (`MyWorkScreens`) | 4 | 4 | 4 | 5 | 3 | 4 | 5 | 5 | **4.3** | Good 3-lesson curriculum sequence; repeated status pills (`Completed`, `Up next`, `Previewable`) decorate every card top-right. **V10:** Use clean inline status text+icon next to duration and reserve pill styling strictly for active lesson. |
| 14 | Lesson Detail (`MyWorkScreens`) | 4 | 4 | 4 | 5 | 4 | 4 | 5 | 5 | **4.4** | Readable editorial hierarchy; Key takeaways + primary button work cleanly with FAB clearance. Tighten section rhythm slightly (`space-y-5`). |
| 15 | Project Brief (`MyWorkScreens`) | 4 | 4 | 4 | 4 | 4 | 4 | 5 | 5 | **4.4** | Clean hero, Required deliverables, and Review rubric. Slightly compress top image (`aspect="compact"`) so deliverables sit higher on initial view. |
| 16 | Project Submission (`MyWorkScreens`) | 4 | 4 | 4 | 5 | 4 | 4 | 5 | 5 | **4.4** | Clear URL fields, upload progress bar, reflection note, and validation. Keep concise helper spacing and clean URL overflow ellipsis. |
| 17 | Review Feedback (`MyWorkScreens`) | 4 | 4 | 4 | 4 | 4 | 3 | 5 | 5 | **4.1** | Clean `"What worked well"` vs `"What to refine"`, except inline raw markdown backticks (`` `padding-bottom: 98px` ``) appear literally in the Hint box and `"Sample state"` box sits prominently mid-screen. **V10:** Strip markdown backticks from prose copy and demote prototype toggle cleanly. |
| 18 | Events (`EventsScreens`) | 4 | 4 | 4 | 5 | 4 | 3 | 5 | 5 | **4.3** | Relevant covers (`hackathon-sprint.webp`, `feedback-jam.webp`); top explanation panel (`"Sample events"`) + `"Sample Date · ..."` repeats `"Sample"` four times on screen. **V10:** Trim redundant disclaimer noise to one concise subtitle tag. |
| 19 | Event Detail (`EventsScreens`) | 4 | 5 | 4 | 5 | 4 | 4 | 5 | 5 | **4.5** | Crisp hero metadata grid (`Schedule`, `Deadline`, `Team size`, `Prize info`) and Sample timeline. Strong composition; minor spacing tune. |
| 20 | Connect Discovery (`ConnectScreens`) | 5 | 5 | 5 | 5 | 5 | 4 | 5 | 5 | **4.9** | Benchmark after V9/V10 card-stack fixes. Clean 3-layer stack, clear actions, Full profile modal. |
| 21 | Connection Result (`ConnectScreens`) | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | **5.0** | Benchmark celebratory state with clear `Open conversation` / `Keep exploring` CTAs. |
| 22 | Chat (`ConnectScreens`) | 5 | 4 | 4 | 5 | 5 | 4 | 5 | 5 | **4.6** | Crisp message composer above nav, clean icebreaker suggestions, clear `Web Development · Local demo chat` header. |
| 23 | Infi Guide Home (`InfiGuideScreen`) | 4 | 5 | 4 | 5 | 4 | 3 | 5 | 5 | **4.4** | Cloud companion stage looks strong, but `"Prototype AI"` + `"Infi Guide is a visual prototype..."` + `"hi I am your prototype guide... simulated locally"` repeats prototype copy 3x. **V10:** Tighten intro banner & prompt chip spacing. |
| 24 | Infi Guide Thinking (`InfiGuideScreen`) | 4 | 5 | 4 | 5 | 4 | 4 | 5 | 5 | **4.5** | Discrete `thinking` cloud state renders cleanly; shares refined composer & intro copy trim. |
| 25 | Infi Guide Response (`InfiGuideScreen`) | 4 | 5 | 4 | 5 | 4 | 4 | 5 | 5 | **4.5** | Context action CTA + response bubbles work cleanly; refine response card spacing. |
| 26 | Certificate Wallet (`CertificateScreens`) | 3 | 4 | 4 | 2 | 4 | 4 | 5 | 5 | **3.9** | **Identical image duplication:** Both `Earned (Demo)` and `In progress` cards render the exact same `credential-seal.webp` back-to-back, plus a top sample box. **V10:** Show `credential-seal.webp` strictly for earned credentials and domain artwork (`uiux-design.webp`) for active track progress. |
| 27 | Certificate Detail (`CertificateScreens`) | 4 | 5 | 4 | 3 | 4 | 4 | 5 | 5 | **4.3** | Formal credential border is strong, but floating celebratory Infi mascot inside the certificate frame reduces credential seriousness. **V10:** Remove Infi sticker from inside the formal credential box (`Avoid excessive mascot decoration`). |
| 28 | Profile / Notifications / Support (`ProfileScreens`, `NotificationsScreen`, `SupportScreen`) | 4 | 4 | 4 | 4 | 4 | 3 | 5 | 5 | **4.1** | Profile Lanyard + summary card work cleanly; **Notifications** stamps repetitive lime `New` pills on every unread card; **Support** places tall FAQ block above form with first form field clipped at fold bottom. **V10:** Replace repeated `New` pills in Notifications with quiet unread dot + dark icon; make Support FAQ cleaner so form discovery is clearer. |
