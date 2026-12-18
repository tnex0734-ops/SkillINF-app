import React, { useEffect, useState } from 'react';
import Aurora from '@/components/backgrounds/Aurora';
import { cn } from '@/utils/cn';

interface SkillinfAuroraProps {
  reducedMotion?: boolean;
  className?: string;
}

function detectWebGL2(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(window.WebGL2RenderingContext && canvas.getContext('webgl2'));
  } catch {
    return false;
  }
}

function detectMobilePerformanceMode(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return (
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(max-width: 600px)').matches
  );
}

/**
 * Skillinf-calibrated React Bits Aurora layer.
 * Uses a single GPU WebGL2 context at the top edge plus a lightweight CSS lower-edge glow
 * (avoiding duplicate shader loops), capped at DPR 1 with pointer tracking disabled on mobile.
 */
export const SkillinfAurora: React.FC<SkillinfAuroraProps> = ({
  reducedMotion = false,
  className,
}) => {
  const [webgl2Ready] = useState<boolean>(() => detectWebGL2());
  const [mobileMode, setMobileMode] = useState<boolean>(() => detectMobilePerformanceMode());

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(max-width: 600px), (pointer: coarse)');
    const sync = () => setMobileMode(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return (
    <div
      aria-hidden="true"
      data-aurora-engine={webgl2Ready ? 'webgl2-reactbits' : 'css-fallback'}
      data-aurora-mobile={mobileMode ? 'true' : 'false'}
      className={cn('pointer-events-none absolute inset-0 overflow-hidden select-none', className)}
    >
      {/* Deep forest studio foundation */}
      <div className="absolute inset-0 bg-[#071F16]" />

      {/* GPU CSS animated aurora layer — provides continuous silk motion on mobile Chrome and serves fallback */}
      <div
        className={cn(
          'pointer-events-none absolute -top-12 -left-[15%] -right-[15%] h-[68%] opacity-90',
          !reducedMotion && 'si-aurora-drift-top',
        )}
        style={{
          background:
            'radial-gradient(62% 54% at 32% 18%, rgba(185, 237, 73, 0.24) 0%, rgba(29, 104, 68, 0.34) 44%, transparent 78%), radial-gradient(58% 48% at 74% 26%, rgba(114, 212, 120, 0.2) 0%, rgba(18, 70, 48, 0.28) 50%, transparent 80%)',
        }}
      />

      {/* Upper React Bits Aurora curtain (or CSS fallback if WebGL2 unavailable) */}
      {webgl2Ready && (
        <div className="absolute inset-x-0 top-0 h-[72%]">
          <Aurora
            colorStops={['#071F16', '#0B2B1E', '#1D6844', '#B9ED49']}
            layers={2}
            direction="top"
            speed={reducedMotion ? 0 : 0.22}
            amplitude={0.55}
            blend={0.7}
            height={0.36}
            glow={0.36}
            brightness={0.72}
            opacity={0.94}
            intro={!reducedMotion}
            paused={reducedMotion}
            mouseInteraction={!mobileMode && !reducedMotion}
            dpr={mobileMode ? 1 : 1.5}
          />
        </div>
      )}

      {/* Quiet lower emerald bounce light + center vignette for crisp logo contrast */}
      <div
        className={cn(
          'pointer-events-none absolute -bottom-10 -left-[10%] -right-[10%] h-[46%]',
          !reducedMotion && 'si-aurora-drift-bottom',
        )}
        style={{
          background:
            'radial-gradient(75% 58% at 52% 96%, rgba(29, 104, 68, 0.38) 0%, rgba(185, 237, 73, 0.14) 42%, transparent 74%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(84% 52% at 50% 48%, rgba(7, 31, 22, 0.14) 0%, rgba(7, 31, 22, 0.64) 100%)',
        }}
      />
    </div>
  );
};
