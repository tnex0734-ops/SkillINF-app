import React, { useEffect, useState } from 'react';
import Grainient from '@/components/backgrounds/Grainient';
import { cn } from '@/utils/cn';

interface SkillinfGrainientProps {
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
 * Skillinf-calibrated React Bits Grainient shader background for Sign In and Create Account.
 * Pauses animation under reduced-motion, disables pointer stir/grain animation on touch mobile,
 * caps mobile DPR to 1, and preserves crisp foreground form legibility.
 */
export const SkillinfGrainient: React.FC<SkillinfGrainientProps> = ({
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
      data-grainient-engine={webgl2Ready ? 'webgl2-reactbits' : 'css-fallback'}
      data-grainient-mobile={mobileMode ? 'true' : 'false'}
      className={cn('pointer-events-none absolute inset-0 overflow-hidden select-none', className)}
    >
      {webgl2Ready ? (
        <Grainient
          colors={['#071F16', '#0B2B1E', '#123D2C', '#1D6844', '#789C51']}
          type="radial"
          flow={0.34}
          silk={0.32}
          softness={0.95}
          speed={reducedMotion ? 0 : 0.14}
          grainAmount={0.03}
          grainSize={1.15}
          grainAnimated={!mobileMode && !reducedMotion}
          interactive={!mobileMode && !reducedMotion}
          stir={0.55}
          clickSwirl={false}
          intro={!reducedMotion}
          dpr={mobileMode ? 1 : 1.5}
        />
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(120% 80% at 22% 18%, rgba(120, 156, 81, 0.24) 0%, rgba(29, 104, 68, 0.45) 42%, #071F16 100%)',
          }}
        />
      )}

      {/* Subtle atmospheric dark forest veil so form cards stand crisp against the shader */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(7, 31, 22, 0.36) 0%, rgba(7, 31, 22, 0.18) 45%, rgba(7, 31, 22, 0.56) 100%)',
        }}
      />
    </div>
  );
};
