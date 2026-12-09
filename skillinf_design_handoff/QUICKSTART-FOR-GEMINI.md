# Quickstart for Gemini in Antigravity

1. Open the project folder containing this handoff.
2. Paste `MASTER_PROMPT.md` into Gemini in High/Max mode.
3. Ask it to inspect the current workspace, read all instructions/docs and return a phased implementation plan before writing code.
4. Confirm the agent has loaded the available skills from `docs/08-SKILLS-AND-AGENT-SETUP.md`. Do not assume they are installed.
5. If the official Skillinf logo is available, add it to `assets/brand/skillinf-logo.svg`; otherwise use a labelled placeholder and proceed with the rest.
6. Have Gemini implement the foundation first (tokens, app shell, floating nav, typography, primitives), then screen groups, then motion and QA.

**Do not ask Gemini to build a backend. Do not allow additional product features beyond Connect and Infi Guide.**
