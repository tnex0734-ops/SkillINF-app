import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { BrandMark } from '@/components/BrandMark';
import { InfiCharacter } from '@/components/InfiCharacter';
import { PATTERN_ASSETS } from '@/data/assets';
import { siEase } from '@/motion/presets';
import { useAppState } from '@/state/AppStateContext';

/* ------------------------------ 01. Splash ------------------------------ */
export const SplashScreen: React.FC = () => {
  const { navigate, reducedMotion } = useAppState();

  useEffect(() => {
    const timer = window.setTimeout(
      () => navigate('welcome'),
      reducedMotion ? 550 : 1200,
    );
    return () => window.clearTimeout(timer);
  }, [navigate, reducedMotion]);

  return (
    <div className="device-screen si-dark-surface si-hero-gloss relative flex flex-col items-center justify-between px-6 py-10 text-[#F3F1E7]">
      <img
        src={PATTERN_ASSETS.infinityRibbon}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 w-[135%] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-25"
      />
      <img
        src={PATTERN_ASSETS.pixelSparkleGrid}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-4 bottom-12 w-48 opacity-30"
      />

      <div className="relative z-10 flex w-full justify-end pt-2">
        <button
          type="button"
          onClick={() => navigate('welcome')}
          className="inline-flex min-h-[44px] items-center rounded-full px-3.5 text-[13px] font-medium text-[#C4D3BE] hover:text-[#F3F1E7] cursor-pointer"
        >
          Skip
        </button>
      </div>

      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0.01 : 0.34, ease: siEase.smoothOut }}
        className="relative z-10 flex flex-col items-center gap-6 text-center"
      >
        <InfiCharacter pose="idle" size="xl" reducedMotion={reducedMotion} alt="Infi companion" />
        <BrandMark variant="splash" dark />
        <p className="font-display text-[17px] font-semibold tracking-wide text-[#D8F36F]">
          Learn. Build. Grow.
        </p>
      </motion.div>

      <div className="relative z-10 pb-4 text-center">
        <span className="text-[12px] text-[#A9BEA1]">
          Frontend Prototype · Demo Data
        </span>
      </div>
    </div>
  );
};
