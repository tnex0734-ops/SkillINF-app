# Skills, Design Tools and Registries

Install only from canonical official sources after verifying the exact skill name and current Antigravity compatibility. Keep `docs/SKILL-STATUS.md` updated with real installation results.

## Verified current official references

### React Bits Pro setup skill / registry
```bash
npx react-bits-pro init
npx shadcn@latest add @reactbits-starter/skill
```
Glass Coins component install:
```bash
npx shadcn@latest add @reactbits-starter/glass-coins-tw
```
Docs: https://pro.reactbits.dev/docs/installation

### Motion Primitives
Docs: https://motion-primitives.com/docs
Installation baseline:
```bash
npm install motion clsx tailwind-merge lucide-react
npx motion-primitives@latest add <component-name>
```
Use only needed components. The library uses Motion + Tailwind and offers customisable components; adapt styling to Skillinf tokens.

### Transitions.dev
Docs: https://transitions.dev/
Skill docs: https://transitions.dev/skill.html
Install if supported by current Antigravity skills runtime:
```bash
npx skills add Jakubantalik/transitions.dev
npx skills add Jakubantalik/transitions.dev -s transitions-polish
```
Verify actual agent loading. Do not infer compatibility based only on successful package download.

### Impeccable
Official source/documentation must be checked before use. Prior proposed install command: `npx impeccable install`. Verify current README and installation syntax before running.

### Taste Skill
Check the canonical repository and current package instructions. Do not use lookalike packages.

### Emil Kowalski Design Engineering skill collection
Investigate the official collection and individual relevant skills, such as design engineering, mobile native, gestures, animation performance, animation review and taste/critique workflows. Verify exact current skill IDs and install instructions.

### UI/UX Pro Max
Verify the official package and Antigravity integration instructions before installing. If already present, read its installed instructions rather than reinstalling.

## Names requiring exact-source confirmation
The user has mentioned: Hallmark, State Show, ML Core, Ponytail and Gravitas. These names are not sufficiently unambiguous to guess a repository. Search official skill registries and verify author/repository, readme, install method and platform support. If no exact match is found, mark unresolved and ask for the exact link; do not install a similarly named item.

## Agent skill policy
- Skill instructions are not the same as a UI component library.
- A library may provide code but not design judgment.
- Record name, repository, version/commit, command, installed location and verification result.
- Never claim a skill was installed unless the agent can actually read/invoke it.
