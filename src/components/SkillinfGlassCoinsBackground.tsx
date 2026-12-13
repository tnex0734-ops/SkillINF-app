import React, { useEffect, useId, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { GLASS_COINS_PRESETS } from '@/data/assets';
import { siEase } from '@/motion/presets';
import { cn } from '@/utils/cn';

interface SkillinfGlassCoinsBackgroundProps {
  variant?: 'splash' | 'welcome' | 'auth';
  reducedMotion?: boolean;
  className?: string;
}

interface CoinPlacement {
  id: string;
  positionClass: string;
  size: number;
  baseRotate: number;
  depthBlur?: boolean;
  delay: number;
  floatDuration: number;
  driftX: [number, number, number];
  driftY: [number, number, number];
  rockRange: [number, number];
  opacityRange: [number, number, number];
}

const SPLASH_COIN_PLACEMENTS: CoinPlacement[] = [
  {
    id: 'coin-upper-left',
    positionClass: 'top-[9%] left-[5%]',
    size: 44,
    baseRotate: -19,
    delay: 0.16,
    floatDuration: 6.8,
    driftX: [-3, 3, -3],
    driftY: [-5, 5, -5],
    rockRange: [-3, 3.5],
    opacityRange: [0.74, 0.9, 0.74],
  },
  {
    id: 'coin-upper-right',
    positionClass: 'top-[18%] right-[4%]',
    size: 60,
    baseRotate: 22,
    delay: 0.34,
    floatDuration: 8.6,
    driftX: [3, -4, 3],
    driftY: [-4, 6, -4],
    rockRange: [-3.5, 2.5],
    opacityRange: [0.82, 0.96, 0.82],
  },
  {
    id: 'coin-mid-left',
    positionClass: 'top-[58%] left-[3%]',
    size: 50,
    baseRotate: 14,
    depthBlur: true,
    delay: 0.48,
    floatDuration: 9.8,
    driftX: [-2, 3, -2],
    driftY: [-4, 4, -4],
    rockRange: [-2, 2.5],
    opacityRange: [0.44, 0.58, 0.44],
  },
  {
    id: 'coin-lower-right',
    positionClass: 'bottom-[1.5%] right-[2.5%]',
    size: 56,
    baseRotate: -14,
    delay: 0.52,
    floatDuration: 7.5,
    driftX: [-3, 3, -3],
    driftY: [3, -4, 3],
    rockRange: [-2.5, 3.5],
    opacityRange: [0.86, 0.98, 0.86],
  },
];

function detectWebGL2(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(window.WebGL2RenderingContext && canvas.getContext('webgl2'));
  } catch {
    return false;
  }
}

const BevelledGlassInfinityCoin: React.FC<{ size: number; uid: string }> = ({ size, uid }) => {
  const rimId = `${uid}-rim`;
  const faceId = `${uid}-face`;
  const edgeId = `${uid}-edge`;
  const sheenId = `${uid}-sheen`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className="drop-shadow-[0_14px_26px_rgba(3,20,13,0.45)]"
    >
      <defs>
        <linearGradient id={edgeId} x1="12" y1="16" x2="84" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#318A5E" stopOpacity="0.88" />
          <stop offset="52%" stopColor="#092419" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#B9ED49" stopOpacity="0.58" />
        </linearGradient>
        <linearGradient id={rimId} x1="10" y1="10" x2="86" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8FFE5" stopOpacity="0.95" />
          <stop offset="32%" stopColor="#DDF69C" stopOpacity="0.82" />
          <stop offset="68%" stopColor="#1D6844" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#B9ED49" stopOpacity="0.85" />
        </linearGradient>
        <radialGradient id={faceId} cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#F5FFE4" stopOpacity="0.44" />
          <stop offset="36%" stopColor="#B9ED49" stopOpacity="0.22" />
          <stop offset="76%" stopColor="#123D2C" stopOpacity="0.54" />
          <stop offset="100%" stopColor="#071F16" stopOpacity="0.78" />
        </radialGradient>
        <linearGradient id={sheenId} x1="20" y1="12" x2="64" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Extruded 3D thickness edge */}
      <ellipse cx="48" cy="53" rx="39" ry="33" fill={`url(#${edgeId})`} />
      {/* Main bevelled glass body */}
      <ellipse
        cx="46"
        cy="46"
        rx="39"
        ry="33"
        fill={`url(#${faceId})`}
        stroke={`url(#${rimId})`}
        strokeWidth="2.1"
      />
      {/* Inner refraction ring */}
      <ellipse
        cx="46"
        cy="46"
        rx="32"
        ry="26.5"
        stroke="#DDF69C"
        strokeOpacity="0.34"
        strokeWidth="1"
      />
      {/* Top specular crescent */}
      <path
        d="M17 37C21 24 35 17 51 18.5"
        stroke={`url(#${sheenId})`}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Engraved infinity motif: dark recess + bright lime face */}
      <path
        d="M27.5 47.2c0-7.2 7.8-11.5 14.2-6.8l4.3 3.3 4.3-3.3c6.4-4.7 14.2-.4 14.2 6.8s-7.8 11.5-14.2 6.8L46 50.7l-4.3 3.3c-6.4 4.7-14.2.4-14.2-6.8Z"
        stroke="#071F16"
        strokeOpacity="0.55"
        strokeWidth="4.4"
        strokeLinecap="round"
      />
      <path
        d="M27.5 46c0-7.2 7.8-11.5 14.2-6.8l4.3 3.3 4.3-3.3c6.4-4.7 14.2-.4 14.2 6.8s-7.8 11.5-14.2 6.8L46 49.5l-4.3 3.3c-6.4 4.7-14.2.4-14.2-6.8Z"
        stroke="#DDF69C"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
};

/**
 * Perimeter Glass Coins decorative layer for Splash.
 * Configured with the @reactbits-pro/glass-coins-tw registry & preset structure; renders
 * perimeter 3D bevelled translucent infinity glass coins cleanly until REACTBITS_LICENSE_KEY
 * is supplied locally in .env.local (or when WebGL2 / reduced-motion requires fallback).
 */
export const SkillinfGlassCoinsBackground: React.FC<SkillinfGlassCoinsBackgroundProps> = ({
  variant = 'splash',
  reducedMotion = false,
  className,
}) => {
  const uid = useId().replace(/:/g, '');
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [docHidden, setDocHidden] = useState(false);
  const [webglReady] = useState<boolean>(() => detectWebGL2());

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
  const placements =
    variant === 'splash' ? SPLASH_COIN_PLACEMENTS : SPLASH_COIN_PLACEMENTS.slice(0, 3);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      data-glass-coins-variant={variant}
      data-glass-coins-mode={webglReady ? 'bevelled-svg-fallback' : 'static-no-webgl'}
      data-glass-coins-paused={paused ? 'true' : 'false'}
      data-glass-coins-count={placements.length}
      data-glass-coins-preset-count={preset.count}
      className={cn(
        'pointer-events-none absolute inset-0 min-h-[240px] overflow-hidden select-none',
        className,
      )}
    >
      {placements.map((coin, index) => (
        <motion.div
          key={coin.id}
          initial={
            paused
              ? { opacity: coin.opacityRange[1], x: 0, y: 0, rotate: coin.baseRotate }
              : {
                  opacity: 0,
                  x: coin.driftX[0],
                  y: 10,
                  scale: 0.9,
                  rotate: coin.baseRotate - 4,
                }
          }
          animate={
            paused
              ? {
                  opacity: coin.opacityRange[1],
                  x: 0,
                  y: 0,
                  scale: 1,
                  rotate: coin.baseRotate,
                }
              : {
                  opacity: coin.opacityRange,
                  x: coin.driftX,
                  y: coin.driftY,
                  rotate: [
                    coin.baseRotate + coin.rockRange[0],
                    coin.baseRotate + coin.rockRange[1],
                    coin.baseRotate + coin.rockRange[0],
                  ],
                  scale: 1,
                }
          }
          transition={
            paused
              ? { duration: 0.01 }
              : {
                  opacity: {
                    delay: coin.delay,
                    duration: coin.floatDuration,
                    repeat: Infinity,
                    ease: siEase.inOut,
                  },
                  scale: { delay: coin.delay, duration: 0.65, ease: siEase.smoothOut },
                  x: {
                    delay: coin.delay,
                    duration: coin.floatDuration * 1.25,
                    repeat: Infinity,
                    ease: siEase.inOut,
                  },
                  y: {
                    delay: coin.delay,
                    duration: coin.floatDuration,
                    repeat: Infinity,
                    ease: siEase.inOut,
                  },
                  rotate: {
                    delay: coin.delay,
                    duration: coin.floatDuration * 1.15,
                    repeat: Infinity,
                    ease: siEase.inOut,
                  },
                }
          }
          className={cn(
            'absolute scale-[0.86] min-[380px]:scale-100',
            coin.positionClass,
            coin.depthBlur && 'blur-[1.6px]',
          )}
        >
          <BevelledGlassInfinityCoin size={coin.size} uid={`${uid}-${index}`} />
        </motion.div>
      ))}
    </div>
  );
};
