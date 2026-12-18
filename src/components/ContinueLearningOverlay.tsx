import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { HOME_OVERLAY_ASSETS } from '@/data/assets';
import { ACTIVE_MODULES } from '@/data/mockData';
import { siEase } from '@/motion/presets';
import { useAppState } from '@/state/AppStateContext';

/**
 * Compact textured resume dock anchored strictly above BottomNav when an active,
 * incomplete learning module exists. Contains only the book icon well, active
 * track/module context, and primary Continue button.
 */
export const ContinueLearningOverlay: React.FC = () => {
  const {
    currentRoute,
    hasActiveLearning,
    activeLearningProgram,
    lessons,
    navigate,
    reducedMotion,
  } = useAppState();

  if (currentRoute.screen !== 'home' || !hasActiveLearning || !activeLearningProgram) {
    return null;
  }

  const activeModule =
    ACTIVE_MODULES.find((m) => m.programId === activeLearningProgram.id) ?? ACTIVE_MODULES[0];
  const currentLesson =
    lessons.find((l) => l.status === 'current') ?? lessons[lessons.length - 1];

  const trackName = activeLearningProgram.domain ?? activeLearningProgram.title.replace(/\s+Track$/, '');
  const compactTrackName = trackName.replace(/\s+Design$/i, '');
  const moduleNumber = activeModule?.id.match(/\d+/)?.[0]?.padStart(2, '0') ?? '02';
  const fullContextLabel = `${trackName} · Module ${moduleNumber}`;

  return (
    <motion.aside
      key="continue-learning-overlay"
      data-continue-overlay="visible"
      data-guide-target="continue-learning"
      aria-label={`Continue active learning: ${fullContextLabel}`}
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0.01 : 0.18, ease: siEase.smoothOut }}
      className="si-continue-overlay pointer-events-none absolute right-[14px] left-[14px] z-25 mx-auto max-w-[420px]"
    >
      <div
        className="pointer-events-auto relative flex min-h-[68px] items-center justify-between gap-2.5 overflow-hidden rounded-[22px] border border-[#B9ED49]/18 py-2 pr-2.5 pl-3 text-[#F6F3E8] shadow-[0_12px_28px_rgba(4,31,22,0.22)]"
        style={{
          backgroundColor: '#08291E',
          backgroundImage: `url('${HOME_OVERLAY_ASSETS.continueDockTextureSvg}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <a
          href={`?screen=my-work`}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            navigate('my-work');
          }}
          aria-label={`Open workspace for ${fullContextLabel}`}
          className="relative z-10 flex min-h-[46px] min-w-0 flex-1 items-center gap-2.5 text-left active:scale-[0.99]"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[12px] bg-[#B9ED49]/12 text-[#B9ED49]">
            <BookOpen className="h-[19px] w-[19px]" aria-hidden="true" />
          </span>
          <span className="truncate text-[13px] min-[375px]:text-[13.5px] font-semibold leading-[1.25] text-[#F6F3E8]">
            <span className="si-dock-full">{fullContextLabel}</span>
            <span className="si-dock-compact">{`${compactTrackName} · Module ${moduleNumber}`}</span>
            <span className="si-dock-tight">{`${compactTrackName} · Mod ${moduleNumber}`}</span>
          </span>
        </a>

        <a
          href={`?screen=lesson-detail&lesson=${currentLesson?.id ?? 'lesson-mobile-layout'}`}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            navigate('lesson-detail', currentLesson?.id);
          }}
          aria-label={`Continue ${fullContextLabel}`}
          className="relative z-10 inline-flex min-h-[46px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#B9ED49] px-[18px] text-[13.5px] font-semibold leading-none text-[#10271B] transition-transform duration-150 hover:bg-[#CEF378] active:scale-[0.97]"
        >
          <span>Continue</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </motion.aside>
  );
};
