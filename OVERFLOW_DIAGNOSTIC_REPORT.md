# SKILLINF — OVERFLOW DIAGNOSTIC REPORT

**Automated Diagnostic Script:** [tests/ui-responsive/overflow-typography-audit.mjs](file:///c:/Users/TNEX/OneDrive/Desktop/skillinf/tests/ui-responsive/overflow-typography-audit.mjs)  
**Latest Run Scope:** All **28 screens** (`390×844` mobile) + `Connect` at `360×800` and `1366×768`.

## Summary Results
- **Total screens audited:** `28`
- **Horizontal document overflow (`scrollWidth - clientWidth > 0`):** **`0 / 28`**
- **Unintended child-exceeds-parent / shell overflow (`overflowCount > 0`):** **`0 / 28`** *(intentional scrollable chip rails inside `.overflow-x-auto` and layered 5-card discovery stacks excluded cleanly)*
- **Unintentional truncated headings / buttons (`textClipCount > 0`):** **`0 / 28`**

## Containment Issues Resolved
1. **Home at `320×568` (`iphone-5`):** Quick Access `"Internships"` and `"Certificates"` truncated (`max-[359px]:px-2.5 gap-2 text-[12.5px]` fixed truncation), and `Upcoming event` overflowed behind `FloatingNav` (`@media (max-height: 700px)` restored vertical scroll while keeping `360×800` & `390×844` zero-scroll).
2. **Splash & Auth WebGL wrappers:** Removed conflicting Tailwind `.relative` on `.device-screen` so `@layer components { .device-screen { position: absolute; inset: 0; } }` properly stretches full height (`800/800`, `844/844`, `915/915`).
3. **Connect header button (`"Full profile"`):** Prevented narrow-card right-edge clipping at `360px` & `1366px` (`340px` frame) and cleared WCAG `>= 24×24px` (`min-h-[28px]`).
4. **Dev Agentation Toolbar on Mobile:** Scoped `<Agentation />` strictly to `(min-width: 901px) and (pointer: fine)` so bottom-right Chat/Submit buttons are never intercepted on mobile.
