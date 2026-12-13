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

      {/* Upper React Bits Aurora curtain (or CSS fallback if WebGL2 unavailable) */}
      {webgl2Ready ? (
        <div className="absolute inset-x-0 top-0 h-[72%]">
          <Aurora
            colorStops={['#071F16', '#0B2B1E', '#1D6844', '#B9ED49']}
            layers={2}
            direction="top"
            speed={reducedMotion ? 0 : 0.2}
            amplitude={0.55}
            blend={0.7}
            height={0.36}
            glow={0.34}
            brightness={0.68}
            opacity={0.94}
            intro={!reducedMotion}
            paused={reducedMotion}
            mouseInteraction={!mobileMode && !reducedMotion}
            dpr={mobileMode ? 1 : 1.5}
          />
        </div>
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(115% 58% at 50% 0%, rgba(185, 237, 73, 0.22) 0%, rgba(29, 104, 68, 0.36) 36%, rgba(11, 43, 30, 0.65) 70%, #071F16 100%)',
          }}
        />
      )}

      {/* Quiet lower emerald bounce light + center vignette for crisp logo contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(95% 42% at 50% 100%, rgba(29, 104, 68, 0.34) 0%, rgba(185, 237, 73, 0.08) 40%, transparent 72%), radial-gradient(82% 52% at 50% 48%, rgba(7, 31, 22, 0.22) 0%, rgba(7, 31, 22, 0.68) 100%)',
        }}
      />
    </div>
  );
};
