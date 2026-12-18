import React, { useEffect } from 'react';
import './JourneyReveal.css';
import { motion } from 'motion/react';
import { ArrowRight, SkipForward } from 'lucide-react';
import { useAppState } from '@/state/AppStateContext';

const revealWords = ['EXPLORE', 'LEARN', 'BUILD', 'CONNECT', 'SHOWCASE'];
const welcomeWords = ['WELCOME', 'BIENVENUE', 'NAMASTE', 'ようこそ', 'BIENVENIDO'];

/**
 * One-time brand reveal between authentication/onboarding and Home.
 * Deliberately isolated from regular app route transitions and all end states.
 */
export const JourneyRevealScreen: React.FC = () => {
  const { navigate, reducedMotion } = useAppState();

  useEffect(() => {
    // Reduced-motion users keep a static, readable screen until they choose to continue.
    if (reducedMotion) return;
    const timer = window.setTimeout(() => navigate('home'), 7600);
    return () => window.clearTimeout(timer);
  }, [navigate, reducedMotion]);

  const enterHome = () => navigate('home');

  return (
    <div className="device-screen si-journey-reveal relative isolate flex flex-col overflow-hidden bg-[#071F16] text-[#F5F2E8]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="si-journey-glow si-journey-glow--top" />
        <div className="si-journey-glow si-journey-glow--bottom" />
        <div className="si-journey-grain" />
      </div>

      <header className="device-safe-top relative z-30 flex shrink-0 items-center justify-between px-5 pt-2">
        <div className="flex flex-col leading-none">
          <span className="text-[11px] font-bold tracking-[0.22em] text-[#DDF69C]">SKILLINF</span>
          <span className="mt-1 text-[9px] font-medium tracking-[0.18em] text-[#A9BEA1]">YOUR NEXT CHAPTER</span>
        </div>
        <button
          type="button"
          onClick={enterHome}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#DDF69C]/25 bg-[#0B2B1E]/75 px-4 text-[12px] font-semibold text-[#DDF69C] backdrop-blur-md transition-colors hover:bg-[#174832] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9ED49]"
          aria-label="Skip the SkillINF introduction and enter Home"
        >
          Skip <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </header>

      <main className="relative flex min-h-0 flex-1 flex-col items-center justify-center px-5 pb-5 pt-2 text-center">
        <motion.div
          aria-hidden="true"
          initial={reducedMotion ? { opacity: 0.22 } : { opacity: 0, x: 46 }}
          animate={{ opacity: 0.2, x: 0 }}
          transition={{ delay: reducedMotion ? 0 : 0.28, duration: reducedMotion ? 0.01 : 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-x-[-18%] top-[11%] overflow-hidden whitespace-nowrap font-black tracking-[-0.055em] text-[#DDF69C]"
        >
          <div className="si-journey-marquee si-journey-marquee--top">
            {[...welcomeWords, ...welcomeWords].map((word, index) => (
              <span key={`${word}-${index}`}>{word}<i> · </i></span>
            ))}
          </div>
        </motion.div>

        <motion.div
          key="journey-globe"
          initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.18, y: 38 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: reducedMotion ? 0 : 0.16, duration: reducedMotion ? 0.01 : 1.28, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mb-[-16px] aspect-square w-[min(66vw,252px,31dvh)] shrink-0"
        >
          <motion.div
            aria-hidden="true"
            className="absolute -inset-[13%] rounded-full border border-[#B9ED49]/20"
            animate={reducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
          >
            <span className="absolute left-[12%] top-[17%] h-2 w-2 rounded-full bg-[#DDF69C] shadow-[0_0_18px_5px_rgba(185,237,73,.45)]" />
            <span className="absolute bottom-[12%] right-[16%] h-1.5 w-1.5 rounded-full bg-[#8EBE55] shadow-[0_0_14px_4px_rgba(185,237,73,.35)]" />
          </motion.div>
          <motion.div
            className="absolute inset-0"
            animate={reducedMotion ? undefined : { rotate: [0, 1.8, 0, -1.8, 0], y: [0, -5, 0] }}
            transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img
              src="/assets/transition/skillinf-globe.svg"
              alt="A luminous green globe with a subtle infinity mark"
              className="h-full w-full select-none drop-shadow-[0_22px_34px_rgba(0,0,0,.38)]"
              draggable={false}
              decoding="async"
            />
          </motion.div>
        </motion.div>

        <motion.section
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reducedMotion ? 0 : 1.16, duration: reducedMotion ? 0.01 : 0.78, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 mt-1 flex w-full max-w-[340px] flex-col items-center"
        >
          <span className="mb-2 text-[9px] font-semibold tracking-[0.28em] text-[#B9ED49]">A WORLD OF POSSIBILITIES</span>
          <h1 className="font-editorial text-[clamp(33px,9vw,42px)] leading-[1.02] tracking-[-0.035em] text-[#F5F2E8]">
            Your next chapter<br />
            starts <span className="text-[#B9ED49]">here.</span>
          </h1>
          <p className="mt-3 max-w-[290px] text-[13px] leading-[1.55] text-[#C7D8C0]">
            Discover what you can do. Build what you can show.
          </p>
        </motion.section>

        <motion.div
          aria-label="Explore, learn, build, connect and showcase"
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reducedMotion ? 0 : 1.8, duration: reducedMotion ? 0.01 : 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 mt-6 w-full overflow-hidden border-y border-[#DDF69C]/15 py-2.5"
        >
          <div className="si-journey-marquee si-journey-marquee--pillars">
            {[...revealWords, ...revealWords].map((word, index) => (
              <span key={`${word}-${index}`}>{word}<i> / </i></span>
            ))}
          </div>
        </motion.div>
      </main>

      <footer className="device-safe-bottom relative z-30 shrink-0 px-5 pb-5 pt-1">
        <motion.button
          type="button"
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reducedMotion ? 0 : 2.05, duration: reducedMotion ? 0.01 : 0.48, ease: [0.22, 1, 0.36, 1] }}
          onClick={enterHome}
          className="flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full bg-[#B9ED49] px-5 text-[14px] font-bold text-[#071F16] shadow-[0_10px_30px_rgba(185,237,73,.15)] transition-[transform,background-color] duration-150 hover:bg-[#CEF378] active:scale-[0.985] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F2E8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071F16]"
        >
          Enter SkillINF <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </motion.button>
        <p className="mt-2 text-center text-[10px] tracking-[0.08em] text-[#A9BEA1]">LEARN. BUILD. GROW.</p>
      </footer>
    </div>
  );
};

export default JourneyRevealScreen;
