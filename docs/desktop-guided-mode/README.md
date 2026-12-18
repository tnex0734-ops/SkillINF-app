# Skillinf Desktop Guided Presentation

This branch contains the design/implementation handoff for an optional **desktop-only guided presentation mode** around the existing mobile prototype.

## Product behaviour
- Desktop keeps the existing Screen Explorer on the left and the live 390×844 phone preview in the centre.
- The existing right information panel becomes an Overview / Guide panel.
- Infi explains the currently selected screen, and a user may start a short, replayable spotlight walkthrough.
- Mobile and touch-first views continue to show only the edge-to-edge Skillinf app. No explorer, guide panel, guide mascot or walkthrough overlays appear on mobile.

## Existing architecture to reuse
- `src/components/DeviceShell.tsx`
- `src/components/ScreenExplorer.tsx`
- `src/state/AppStateContext.tsx`
- `src/data/explorerScreens.ts`
- `src/styles/tokens.css`
- `src/components/BrandMark.tsx`

Do not create a second app shell or route system.

## Full handoff
The complete ZIP supplied with this task contains the full master prompt, 28 screen guide entries, five tab guides, mascot pose assets, SVG marks, responsive rules, interaction/accessibility contract, skills workflow and research references.

Start with:
- [Design specification](DESIGN_SPEC.md)
- [Master prompt](MASTER_PROMPT.md)
- [Skills and references](SKILLS_AND_REFERENCES.md)

## Safety
This branch is documentation/handoff only. It does not change application code or production deployment settings. Implement in this feature branch after reviewing the handoff, run the existing checks, then open a PR to `main`.