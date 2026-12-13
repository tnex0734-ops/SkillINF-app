# Skills Verification & Installation Report

**Verified on:** 9 December 2026  
**CLI Tool:** `npx skills` v1.10.1 (`Agents: Antigravity`)  
**Project Install Root:** `.agents/skills/`  
**Global Existing Skill:** `find-skills` at `~/.gemini/config/skills/find-skills` (`vercel-labs/skills`)

---

## Verified & Installed Project Skills (25 Skills)

| Skill / Collection | Source Repository | Install Command Used | Version / Metadata | Install Location | Verification |
|---|---|---|---|---|---|
| **Transitions.dev** (`transitions-dev`, `transitions-polish`) | `Jakubantalik/transitions.dev` | `npx --yes skills add Jakubantalik/transitions.dev -s transitions-dev transitions-polish -a antigravity -y` | Latest `main` | `.agents/skills/transitions-dev`, `.agents/skills/transitions-polish` | Confirmed via `npx skills ls -a antigravity`; `SKILL.md` & `_root.css` read |
| **Emil Kowalski Design Engineering** (`emil-design-eng`, `mobile-native`, `gestures`, `animation-performance`, `animation-vocabulary`, `review-animations`, `improve-animations`, `find-animation-opportunities`, `learn-taste`, `break-ui`, `prototype`, `animate`, `choreograph`, `interrupt-ui`, `fix-layout-shift`) | `emilkowalski/skills` | `npx --yes skills add emilkowalski/skills -s emil-design-eng mobile-native gestures animation-performance animation-vocabulary review-animations improve-animations find-animation-opportunities learn-taste break-ui prototype animate choreograph interrupt-ui fix-layout-shift -a antigravity -y` | Latest `main` | `.agents/skills/<skill-name>` | Confirmed via `npx skills ls -a antigravity`; `SKILL.md` & `STANDARDS.md` read |
| **Impeccable** (`impeccable`) | `pbakaus/impeccable` | `npx --yes skills add pbakaus/impeccable -s impeccable -a antigravity -y` | `4.13.1` (`SKILL.md` frontmatter) | `.agents/skills/impeccable` | Confirmed via `npx skills ls -a antigravity`; `SKILL.md` & `craft-floor.md` read |
| **Hallmark** (`hallmark`) | `nutlope/hallmark` | `npx --yes skills add nutlope/hallmark -s hallmark -a antigravity -y` | `2.0.0` (`SKILL.md` frontmatter) | `.agents/skills/hallmark` | Confirmed via `npx skills ls -a antigravity`; `SKILL.md` read |
| **Taste Skill** (`design-taste-frontend`) | `Leonxlnx/taste-skill` *(Note: `jeettrench/taste-skill` in older handoff docs does not resolve publicly; `Leonxlnx/taste-skill` is the verified authentic repo)* | `npx --yes skills add Leonxlnx/taste-skill -s design-taste-frontend -a antigravity -y` | `tasteskill 2.5.1` (`SKILL.md`) | `.agents/skills/design-taste-frontend` | Confirmed via `npx skills ls -a antigravity` |
| **UI/UX Pro Max** (`ui-ux-pro-max`) | `nextlevelbuilder/ui-ux-pro-max-skill` | `npx --yes skills add nextlevelbuilder/ui-ux-pro-max-skill -s ui-ux-pro-max -a antigravity -y` | Latest `main` | `.agents/skills/ui-ux-pro-max` | Confirmed via `npx skills ls -a antigravity` |
| **Ponytail** (`ponytail`, `ponytail-review`) | `DietrichGebert/ponytail` | `npx --yes skills add DietrichGebert/ponytail -s ponytail ponytail-review -a antigravity -y` | Latest `main` | `.agents/skills/ponytail`, `.agents/skills/ponytail-review` | Confirmed via `npx skills ls -a antigravity` |
| **Gravitas** (`gravitas`, `gravitas-typescript`) | `udaysharmadev/Gravitas` | `npx --yes skills add udaysharmadev/Gravitas -s gravitas gravitas-typescript -a antigravity -y` | Latest `main` | `.agents/skills/gravitas`, `.agents/skills/gravitas-typescript` | Confirmed via `npx skills ls -a antigravity` *(Note: `skills.sh` Snyk scanner flagged `gravitas` script patterns as High Risk, so only its TypeScript/workflow guidance is read; no unverified scripts are executed)* |

---

## Unresolved Skill Names (Not Substituted)

Per strict verification policy, exact names that could not be unambiguously matched to an authentic package are reported as unresolved rather than silently swapped:

1. **State Show** — No authentic public package named `state-show` or `State Show` was confirmed in `skills.sh` or GitHub search. *(Note: `benjitaylor/skills@stageshow` exists as a similarly named demo/window skill, left uninstalled to avoid guessing.)*
2. **ML Core** — No authentic package named `ml-core` / `ML Core` was confirmed for frontend design engineering. *(Prior handoff notes suggested this may have referred verbally to Emil Kowalski's core `emil-design-eng` skill, which is already installed above.)*

---

## Component Registries & Tools Status

| Tool / Registry | Source | Status | Evidence |
|---|---|---|---|
| **Motion Primitives** | `https://motion-primitives.com/docs/installation` (`github.com/ibelick/motion-primitives`) | Inspected (Code pattern library, not an agent skill) | Reviewed installation/card-stack/text-reveal patterns; kept existing `motion/react` lean without redundant wrappers. |
| **React Bits Pro (`@reactbits-starter/glass-coins-tw`)** | `https://pro.reactbits.dev/docs/components/glass-coins` | Registry Configured, Install Pending Key | Merged `@reactbits-starter` & `@reactbits-pro` into `components.json` and built static SVG fallback in `SkillinfGlassCoinsBackground.tsx`. Awaiting user's local `REACTBITS_LICENSE_KEY` in `.env.local`. |
