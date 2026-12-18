import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { BrandMark } from '@/components/BrandMark';
import { SplashFeatureDeck } from '@/components/SplashFeatureDeck';
import { SkillinfAurora } from '@/components/backgrounds/SkillinfAurora';
import { SkillinfGlassCoinsBackground } from '@/components/SkillinfGlassCoinsBackground';
import { siEase } from '@/motion/presets';
import { useAppState } from '@/state/AppStateContext';

/* ------------------------------ 01. Splash ------------------------------ */
export const SplashScreen: React.FC = () => {
  const { navigate, reducedMotion, splashPausedForPreview } = useAppState();

  useEffect(() => {
    if (splashPausedForPreview) return;
    const timer = window.setTimeout(
      () => navigate('welcome'),
      reducedMotion ? 1600 : 12000,
    );
    return () => window.clearTimeout(timer);
  }, [navigate, reducedMotion, splashPausedForPreview]);

  return (
    <div className="device-screen si-dark-surface si-splash-stage flex flex-col items-center justify-between bg-[#071F16] px-5 pt-1 pb-5 text-[#F5F2E8]">
      {/* Scene 1: Deep forest + React Bits Aurora curtains */}
      <SkillinfAurora reducedMotion={reducedMotion} />

      {/* Scene 2: Asymmetric bevelled infinity glass coins */}
      <SkillinfGlassCoinsBackground variant="splash" reducedMotion={reducedMotion} />

      {/* Upper zone: Top safe-area interactive Skip control + open negative space */}
      <div className="device-safe-top relative z-20 flex w-full items-center justify-end pt-1">
        <button
          type="button"
          data-guide-target="splash-primary-action"
          onClick={() => navigate('welcome')}
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#DDF69C]/25 bg-[#071F16]/60 px-4 text-[13px] font-medium text-[#DDF69C] backdrop-blur-sm hover:bg-[#123D2C] cursor-pointer"
        >
          Skip
        </button>
      </div>

      {/* Central zone: Official Skillinf logo plate + editorial tagline */}
      <div className="relative z-10 my-auto flex flex-col items-center gap-3.5 py-2 text-center">
        <motion.div
          data-guide-target="brand-mark"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: reducedMotion ? 0 : 0.32,
            duration: reducedMotion ? 0.01 : 0.56,
            ease: siEase.smoothOut,
          }}
        >
          <BrandMark variant="splash" dark sheen={!reducedMotion} />
        </motion.div>

        <div className="flex flex-col items-center gap-1.5">
          <motion.p
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: reducedMotion ? 0 : 0.62,
              duration: reducedMotion ? 0.01 : 0.46,
              ease: siEase.smoothOut,
            }}
            className="font-editorial text-[34px] leading-[1.06] tracking-tight text-[#F5F2E8]"
          >
            Learn. Build. <span className="text-[#B9ED49]">Grow.</span>
          </motion.p>

          <motion.p
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: reducedMotion ? 0 : 0.78,
              duration: reducedMotion ? 0.01 : 0.42,
              ease: siEase.smoothOut,
            }}
            className="text-[12.5px] font-medium tracking-[0.06em] text-[#C7D8C0]"
          >
            Explore · Learn · Build · Get Certified
          </motion.p>
        </div>
      </div>

      {/* Lower zone: Layered green glass capability card showcase */}
      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: reducedMotion ? 0 : 0.88,
          duration: reducedMotion ? 0.01 : 0.56,
          ease: siEase.smoothOut,
        }}
        className="device-safe-bottom relative z-10 w-full"
      >
        <SplashFeatureDeck reducedMotion={reducedMotion} className="mb-3 [@media(min-height:760px)]:mb-6" />
      </motion.div>
    </div>
  );
};
