# Quick Start for Antigravity

1. Extract this ZIP into or alongside the existing Skillinf repository.
2. Open `MASTER_PROMPT.md` in Gemini Max / High mode.
3. Tell Gemini: “Read the full handoff and implement it in the current project. Do not create a new repository or app.”
4. Before Glass Coins install, check `docs/06-GLASS-COINS-REACTBITS-PRO.md`; add your real key only to local `.env.local`.
5. Keep `.env.local` out of Git. Use the provided components registry snippet by merging into existing `components.json`.
6. Ask the agent to complete install and run a browser audit before committing.

Suggested first message:

> Read `AGENTS.md`, `GEMINI.md`, `MASTER_PROMPT.md` and all docs. Inspect the current Skillinf app and the user references. Return an implementation plan and list dependencies/credentials needed. Then execute in controlled phases, testing screenshots after each phase. Do not add features or overwrite existing Git history.
