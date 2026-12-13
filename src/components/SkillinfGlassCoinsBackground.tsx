import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { GLASS_COINS_PRESETS, MOTIF_ASSETS } from '@/data/assets';
import { siEase } from '@/motion/presets';
import { cn } from '@/utils/cn';

interface SkillinfGlassCoinsBackgroundProps {
  variant?: 'splash' | 'welcome' | 'auth';
  reducedMotion?: boolean;
  className?: string;
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

/**
 * Prepared Glass Coins ambient background container.
 * Uses the supplied static vector fallback cleanly until the licensed
 * @reactbits-starter/glass-coins-tw WebGL component is installed in Phase 2
 * (or when WebGL is unavailable / reduced-motion is enabled).
 */
export const SkillinfGlassCoinsBackground: React.FC<SkillinfGlassCoinsBackgroundProps> = ({
  variant = 'splash',
  reducedMotion = false,
  className,
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [docHidden, setDocHidden] = useState(false);
  const [webglReady] = useState<boolean>(() => detectWebGLSupport());

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVis = () => setDocHidden(document.visibilityState === 'hidden');
    onVis();
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setInView(entries[0].isIntersecting);
      },
      { threshold: 0.05 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const paused = Boolean(reducedMotion || docHidden || !inView);
  const preset = GLASS_COINS_PRESETS[variant];
  const isSplash = variant === 'splash';

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      data-glass-coins-variant={variant}
      data-glass-coins-mode={webglReady ? 'fallback-prepared' : 'static-no-webgl'}
      data-glass-coins-paused={paused ? 'true' : 'false'}
      data-glass-coins-count={preset.count}
      className={cn(
        'pointer-events-none absolute inset-0 min-h-[240px] overflow-hidden select-none',
        className,
      )}
    >
      {/* Subtle infinity coin fallback motif synced to preset framing */}
      <motion.img
        src={MOTIF_ASSETS.glassCoinsStaticFallback}
        alt=""
        initial={false}
        animate={
          paused
            ? { opacity: isSplash ? 0.58 : 0.16, y: 0 }
            : {
                opacity: isSplash ? [0.5, 0.68, 0.5] : [0.14, 0.22, 0.14],
                y: isSplash ? [-4, 5, -4] : [-3, 3, -3],
              }
        }
        transition={
          paused
            ? { duration: 0.01 }
            : {
                duration: 6.5,
                repeat: Infinity,
                ease: siEase.inOut,
              }
        }
        className={cn(
          'absolute left-1/2 w-[124%] max-w-none -translate-x-1/2 object-contain',
          isSplash ? 'top-[10%]' : '-top-[6%] opacity-35',
        )}
      />

      {isSplash && (
        <motion.img
          src={MOTIF_ASSETS.infinityOrbit}
          alt=""
          initial={false}
          animate={paused ? { opacity: 0.22 } : { opacity: [0.16, 0.28, 0.16] }}
          transition={
            paused
              ? { duration: 0.01 }
              : { duration: 5.2, repeat: Infinity, ease: siEase.inOut }
          }
          className="absolute bottom-[13%] left-1/2 w-[110%] max-w-none -translate-x-1/2 object-contain"
        />
      )}
    </div>
  );
};
