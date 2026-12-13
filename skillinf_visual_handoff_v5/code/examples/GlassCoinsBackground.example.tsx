import { lazy, Suspense } from "react";
import { useReducedMotion } from "motion/react";

// After registry install, inspect the installed source and correct this import/export to match it.
const GlassCoins = lazy(() => import("@/components/reactbits/glass-coins").then((m) => ({ default: m.GlassCoins })));

export function SkillinfGlassCoinsBackground({ variant = "splash" }: { variant?: "splash" | "auth" }) {
  const reduceMotion = useReducedMotion();
  const auth = variant === "auth";
  return (
    <div className={`si-glass-coins si-glass-coins--${variant}`} aria-hidden="true">
      <Suspense fallback={<img src="/assets/motifs/glass-coins-static-fallback.svg" alt="" />}>
        <GlassCoins
          colors={["#1D6844", "#C6F56B"]}
          backgroundColor="transparent"
          pattern={auth ? "float" : "stream"}
          count={auth ? 5 : 7}
          size={auth ? 0.19 : 0.23}
          speed={0.42}
          glow={auth ? 0.42 : 0.62}
          interactive={false}
          paused={Boolean(reduceMotion)}
          quality={0.55}
          className="si-glass-coins__canvas"
        />
      </Suspense>
    </div>
  );
}

/* IMPORTANT: import path / export name may differ after registry installation.
   Inspect installed file. Keep as a decorative, pointer-events:none layer behind content.
   Profile performance on real mobile devices; use static fallback if WebGL is unavailable.
*/
