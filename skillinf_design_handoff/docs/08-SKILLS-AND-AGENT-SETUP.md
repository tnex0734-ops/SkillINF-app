# 08 — Agent skills and setup guide

This file records public skill repositories and setup commands found during research on **9 December 2026**. These commands have not been executed on the user's local machine. Review each repository, licence, permissions and current install docs before running. Skills can influence agent behaviour; only install what you trust.

## Recommended design/engineering skill set

### Hallmark — anti-generic interface direction
Repository: https://github.com/nutlope/hallmark

```bash
npx skills add nutlope/hallmark -g
```

Apply for the visual audit and anti-template/anti-slop constraints. The original repo's headline support is Claude Code, Cursor and Codex; if Antigravity does not auto-discover it, copy the skill folder to the supported project skills directory and verify that Antigravity loads it. Do not claim it is installed until verified.

### Taste Skill — taste, layout, typography and motion
Repository: https://github.com/jeettrench/taste-skill

```bash
npx skills add https://github.com/jeettrench/taste-skill --skill design-taste-frontend
```

The repo offers an all-rounder frontend taste skill, a stricter GPT variant and image-to-code workflows. Use `design-taste-frontend` as the default; do not activate multiple variants simultaneously unless needed.

### Impeccable — frontend critique and polish
Repository: https://github.com/pbakaus/impeccable

```bash
npx impeccable install
```

Accept the agent hook only after reviewing the installer prompt and scope. Reload the tool after installation. Use its critique/polish/audit commands near the end of each implementation phase.

### Emil Kowalski design-engineering skills — motion and mobile craft
Repository: https://github.com/emilkowalski/skills

```bash
npx skills@latest add emilkowalski/skills
```

Core skill interpretation: `emil-design-eng`. Relevant skills include `animate`, `choreograph`, `gestures`, `mobile-native`, `review-animations`, `improve-animations`, `find-animation-opportunities`, `animation-performance`, `interrupt-ui`, `break-ui`, `pick-ui-library` and `learn-taste`. The phrase “ML Core skill” in the verbal brief may have meant **Emil's core skill**; this is the closest verified match. Use the skill pack's actual skill names after installation.

### Ponytail — minimum necessary code / YAGNI
Repository: https://github.com/DietrichGebert/ponytail

```bash
npx skills add DietrichGebert/ponytail --skill ponytail
```

Use Ponytail for implementation economy, dependency choices and avoiding speculative backend work. It must not be interpreted as a mandate to reduce visual quality or skip required screens.

### Gravitas — Gemini/Antigravity task contract and verification discipline
Repository: https://github.com/udaysharmadev/Gravitas

```bash
npx skills add udaysharmadev/Gravitas --skill gravitas --agent antigravity --yes
python3 .agents/skills/gravitas/scripts/doctor.py
```

The upstream describes this as its core skill for Antigravity. It supplies workflow guidance; Antigravity-native hooks are an additional optional setup. Do not run the native plugin build unless the user explicitly chooses that path.

## Names not resolved
- **“state show skill”**: exact name/repository could not be confidently identified in public search. Do not install a guessed package.
- **“ML Core skill”**: interpreted above as Emil's core design-engineering skill. If a different repository was intended, replace this mapping once the exact link is supplied.

## Suggested sequence in Gemini/Antigravity
1. Install Gravitas Core for Antigravity and run its doctor check.
2. Install Hallmark, Taste Skill and Impeccable using their supported skill paths.
3. Install Emil's skill pack and use `emil-design-eng`, `animate`, `gestures`, `choreograph`, `mobile-native`, `review-animations`, `interrupt-ui` and `break-ui` where appropriate.
4. Install Ponytail for code economy.
5. Confirm each skill is actually visible to the agent. Never say “installed” based only on a successful npm command.

## Skill-use policy for this project
- Hallmark + Taste Skill: art direction, layout variation, typography, spacing and no-template visual quality.
- Impeccable: critique, polish and final visual audit.
- Emil skills: motion selection, gesture physics, mobile-native feel, motion reviews and interruption.
- Gravitas: inspect → plan → implement → verify; record evidence.
- Ponytail: inspect before adding packages/files; reuse what exists.
