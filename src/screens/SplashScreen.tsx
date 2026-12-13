import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { BrandMark } from '@/components/BrandMark';
import { SkillinfGlassCoinsBackground } from '@/components/SkillinfGlassCoinsBackground';
import { PATTERN_ASSETS } from '@/data/assets';
import { siEase } from '@/motion/presets';
import { useAppState } from '@/state/AppStateContext';

/* ------------------------------ 01. Splash ------------------------------ */
export const SplashScreen: React.FC = () => {
  const { navigate, reducedMotion, splashPausedForPreview } = useAppState();

  useEffect(() => {
    if (splashPausedForPreview) return;
    const timer = window.setTimeout(
      () => navigate('welcome'),
      reducedMotion ? 600 : 1400,
    );
    return () => window.clearTimeout(timer);
  }, [navigate, reducedMotion, splashPausedForPreview]);

  return (
    <div className="device-screen si-dark-surface si-splash-stage flex flex-col items-center justify-between px-6 py-9 text-[#F5F2E8]">
      {/* Subtle prepared Glass Coins ambient layer behind logo */}
      <SkillinfGlassCoinsBackground variant="splash" reducedMotion={reducedMotion} />

      <img
        src={PATTERN_ASSETS.pixelSparkleGrid}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-4 bottom-10 w-40 opacity-18"
      />

      <div className="device-safe-top relative z-10 flex w-full justify-end pt-1">
        <button
          type="button"
          onClick={() => navigate('welcome')}
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#DDF69C]/20 bg-[#0B2B1E]/70 px-4 text-[13px] font-medium text-[#DDF69C] hover:bg-[#123D2C] cursor-pointer"
        >
          Skip
        </button>
      </div>

      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0.01 : 0.36, ease: siEase.smoothOut }}
        className="relative z-10 flex flex-col items-center gap-5 text-center"
      >
        <BrandMark variant="splash" dark sheen={!reducedMotion} />
        <p className="font-editorial text-[28px] tracking-tight text-[#DDF69C]">
          Learn. Build. Grow.
        </p>
      </motion.div>

      <div className="device-safe-bottom relative z-10 pb-3 text-center">
        <span className="text-[12px] font-medium text-[#B9C8B2]">
          Frontend Prototype · Local Demo Session
        </span>
      </div>
    </div>
  );
};
