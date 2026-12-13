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
    <div className="device-screen si-dark-surface si-splash-stage flex flex-col items-center justify-between px-6 py-8 text-[#F5F2E8]">
      {/* Subtle prepared Glass Coins ambient layer behind logo */}
      <SkillinfGlassCoinsBackground variant="splash" reducedMotion={reducedMotion} />

      {/* Subtle infinity backdrop glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(185,237,73,0.12),transparent_58%)]"
      />

      <img
        src={PATTERN_ASSETS.pixelSparkleGrid}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-5 bottom-12 w-32 opacity-14"
      />

      <div className="device-safe-top relative z-10 flex w-full items-center justify-end pt-1">
        <button
          type="button"
          onClick={() => navigate('welcome')}
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#DDF69C]/22 bg-[#0B2B1E]/75 px-4 text-[13px] font-medium text-[#DDF69C] hover:bg-[#123D2C] cursor-pointer"
        >
          Skip
        </button>
      </div>

      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: reducedMotion ? 0.01 : 0.36, ease: siEase.smoothOut }}
        className="relative z-10 flex flex-col items-center gap-6 text-center"
      >
        <BrandMark variant="splash" dark sheen={!reducedMotion} />
        <div className="flex flex-col items-center gap-2">
          <p className="font-editorial text-[32px] leading-[1.08] tracking-tight text-[#F5F2E8]">
            Learn. Build. <span className="text-[#B9ED49]">Grow.</span>
          </p>
          <p className="text-[13px] font-normal tracking-wide text-[#B9C8B2]">
            Explore · Learn · Build · Get Certified
          </p>
        </div>
      </motion.div>

      <div className="device-safe-bottom relative z-10 flex flex-col items-center gap-2 pb-4">
        <div
          aria-hidden="true"
          className="h-1 w-10 overflow-hidden rounded-full bg-[#F5F2E8]/14"
        >
          <motion.div
            initial={{ x: '-100%' }}
            animate={reducedMotion ? { x: '0%' } : { x: '0%' }}
            transition={{ duration: reducedMotion ? 0.01 : 1.25, ease: siEase.smoothOut }}
            className="h-full w-full rounded-full bg-[#B9ED49]"
          />
        </div>
      </div>
    </div>
  );
};
