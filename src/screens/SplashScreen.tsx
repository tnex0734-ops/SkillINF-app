import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { BrandMark } from '@/components/BrandMark';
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
      reducedMotion ? 700 : 3000,
    );
    return () => window.clearTimeout(timer);
  }, [navigate, reducedMotion, splashPausedForPreview]);

  return (
    <div className="device-screen si-dark-surface si-splash-stage flex flex-col items-center justify-between bg-[#071F16] px-6 pt-1 pb-8 text-[#F5F2E8]">
      {/* Scene 1: Deep forest + React Bits Aurora curtains */}
      <SkillinfAurora reducedMotion={reducedMotion} />

      {/* Scene 2: Perimeter bevelled infinity glass coins */}
      <SkillinfGlassCoinsBackground variant="splash" reducedMotion={reducedMotion} />

      {/* Top safe-area interactive Skip control */}
      <div className="device-safe-top relative z-10 flex w-full items-center justify-end pt-1">
        <button
          type="button"
          onClick={() => navigate('welcome')}
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#DDF69C]/25 bg-[#071F16]/60 px-4 text-[13px] font-medium text-[#DDF69C] backdrop-blur-sm hover:bg-[#123D2C] cursor-pointer"
        >
          Skip
        </button>
      </div>

      {/* Scene 3 & 4: Central BrandMark identity plate + editorial tagline */}
      <div className="relative z-10 flex flex-col items-center gap-6 text-center">
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: reducedMotion ? 0 : 0.42,
            duration: reducedMotion ? 0.01 : 0.56,
            ease: siEase.smoothOut,
          }}
        >
          <BrandMark variant="splash" dark sheen={!reducedMotion} />
        </motion.div>

        <div className="flex flex-col items-center gap-2">
          <motion.p
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: reducedMotion ? 0 : 0.78,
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
              delay: reducedMotion ? 0 : 0.96,
              duration: reducedMotion ? 0.01 : 0.42,
              ease: siEase.smoothOut,
            }}
            className="text-[12.5px] font-medium tracking-[0.06em] text-[#C7D8C0]"
          >
            Explore · Learn · Build · Get Certified
          </motion.p>
        </div>
      </div>

      {/* Scene 5: Calm progress sweep into Welcome */}
      <div className="device-safe-bottom relative z-10 flex flex-col items-center pb-4">
        <div
          aria-hidden="true"
          className="h-[3px] w-12 overflow-hidden rounded-full bg-[#F5F2E8]/16"
        >
          <motion.div
            initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: reducedMotion ? 0.01 : 2.75,
              ease: siEase.smoothOut,
            }}
            style={{ transformOrigin: 'left center' }}
            className="h-full w-full rounded-full bg-[#B9ED49]"
          />
        </div>
      </div>
    </div>
  );
};
