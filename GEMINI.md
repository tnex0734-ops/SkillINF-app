# GEMINI.md

Read `AGENTS.md`, `DESIGN_RESEARCH.md`, `docs/SKILLS-AND-INSTALLATION.md`, and `skillinf_design_handoff/DESIGN.md` before making changes.

Permanent rules for every Skillinf iteration:
1. **Continuous Design Research:** Always research real-world mobile patterns (Mobbin, Refero, 60fps.design, Transitions.dev, HorizonX, Duolingo, Swiggy, Zomato) and update `DESIGN_RESEARCH.md` before designing or refactoring screens/interactions—even if not explicitly asked. Never fabricate access to login-gated sources.
2. **Product Scope:** Keep all 28 Skillinf screens/states and **only** the two added pillars: **Skillinf Connect** and **Infi Guide**. No backend; clearly label sample/demo data.
3. **Responsive Presentation:** One codebase serving an edge-to-edge full-viewport mobile web app on mobile (`100dvh × 100vw`, `viewport-fit=cover`, safe areas, `>= 16px` inputs) and a single centered `390:844` phone preview on desktop (`1366×768` and `1440×900` zero outer scroll).
4. **Homepage Constraint:** The entire `Home` screen must fit inside one viewport (`360×800` and `390×844`) with zero vertical scrollbar while keeping readable type and accessible touch targets.
5. **Visual, Motion & Brand Discipline:** Maintain Soft Organic Tech / Pixel Gloss, use supplied Infi poses selectively, keep the Skillinf logo placeholder until the real SVG/PNG is provided, apply `transitions.dev` + Emil Kowalski motion standards (`prefers-reduced-motion`, GPU-composited transforms, asymmetric timing), and verify via `npm run typecheck`, `npm run lint`, `npm run build`, and real browser screenshots before completion.
