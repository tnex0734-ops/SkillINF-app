import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Info, Send } from 'lucide-react';
import { BottomSheet, Button } from '@/components/ui/Primitives';
import { GUIDE_CLOUD_ASSETS } from '@/data/assets';
import { generateSimulatedGuideReply } from '@/data/mockData';
import { siEase } from '@/motion/presets';
import { useAppState } from '@/state/AppStateContext';
import type { ScreenId } from '@/types/skillinf';
import { cn } from '@/utils/cn';

export const CONTEXTUAL_SCREENS = new Set<ScreenId>([
  'internship-detail',
  'learning-module',
  'lesson-detail',
  'project-brief',
  'project-submission',
  'review-feedback',
]);

interface ContextMeta {
  title: string;
  subtitle: string;
  chips: string[];
}

function getContextMeta(screen: ScreenId): ContextMeta {
  switch (screen) {
    case 'internship-detail':
      return {
        title: 'Exploring this internship?',
        subtitle: 'UI/UX & track overview help',
        chips: ['Explain this track scope', 'What project will I build?', 'Weekly time needed'],
      };
    case 'learning-module':
    case 'lesson-detail':
      return {
        title: 'Need clarity on this module?',
        subtitle: 'Module 2 · Safe Areas & Hierarchy',
        chips: ['Explain this module', 'Help me understand the assignment', 'Check key takeaways'],
      };
    case 'project-brief':
    case 'project-submission':
      return {
        title: 'Working on your submission?',
        subtitle: 'Mobile Learning Workspace brief',
        chips: ['Give me project guidance', 'Help me understand the assignment', 'Pre-submit checklist'],
      };
    case 'review-feedback':
      return {
        title: 'Planning your revision?',
        subtitle: 'Reviewer feedback breakdown',
        chips: ['Help me improve my submission', 'Break down reviewer notes', 'Help me write a teammate message'],
      };
    default:
      return {
        title: 'How can Infi help?',
        subtitle: 'Contextual learning guide',
        chips: ['Explain this module', 'Give me project guidance'],
      };
  }
}

/**
 * Context-sensitive Infi Guide trigger + interactive bottom sheet.
 * Renders ONLY on priority learning, project, track, and feedback screens.
 */
export const ContextualInfiFab: React.FC = () => {
  const { currentRoute, showFloatingNav, navigate, reducedMotion } = useAppState();
  const [open, setOpen] = useState(false);
  const [promptInput, setPromptInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [replyText, setReplyText] = useState<string | null>(null);
  const [replyScreen, setReplyScreen] = useState<{ label: string; screen: ScreenId; paramId?: string } | null>(null);

  const shouldShow = CONTEXTUAL_SCREENS.has(currentRoute.screen);
  const ctx = useMemo(() => getContextMeta(currentRoute.screen), [currentRoute.screen]);

  const askInSheet = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || thinking) return;
    setPromptInput('');
    setThinking(true);
    window.setTimeout(() => {
      const res = generateSimulatedGuideReply(trimmed);
      setReplyText(res.text);
      setReplyScreen(res.actionLink ?? null);
      setThinking(false);
    }, 420);
  };

  return (
    <>
      <AnimatePresence>
        {shouldShow && (
          <motion.button
            key="contextual-infi-fab"
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open contextual Infi Guide"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 6 }}
            animate={
              reducedMotion
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 1, scale: 1, y: [0, -3, 0] }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 6, transition: { duration: 0.25, ease: siEase.smoothOut } }
            }
            transition={
              reducedMotion
                ? { duration: 0.01 }
                : {
                    opacity: { duration: 0.35, ease: siEase.smoothOut },
                    scale: { duration: 0.35, ease: siEase.smoothOut },
                    y: { duration: 3.8, repeat: Infinity, ease: siEase.inOut },
                  }
            }
            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
            className={cn(
              'si-dark-surface absolute right-4 z-35 inline-flex h-12 items-center gap-2 rounded-full border border-[#DDF69C]/35 bg-[#0B2B1E] pr-3.5 pl-2 text-[#F5F2E8] shadow-[0_14px_30px_rgba(3,18,12,0.32)] hover:bg-[#123D2C] cursor-pointer',
              showFloatingNav
                ? 'bottom-[calc(86px+env(safe-area-inset-bottom,0px))]'
                : 'bottom-[calc(18px+env(safe-area-inset-bottom,0px))]',
            )}
          >
            <img
              src={GUIDE_CLOUD_ASSETS.idle}
              alt=""
              aria-hidden="true"
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 object-contain"
            />
            <span className="text-[12.5px] font-semibold text-[#DDF69C]">Ask Infi</span>
          </motion.button>
        )}
      </AnimatePresence>

      {shouldShow && (
      <BottomSheet
        open={open}
        onOpenChange={setOpen}
        title={ctx.title}
        description={ctx.subtitle}
        reducedMotion={reducedMotion}
      >
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3 rounded-[18px] bg-[#0B2B1E] p-3 text-[#F5F2E8]">
            <img
              src={thinking ? GUIDE_CLOUD_ASSETS.thinking : replyText ? GUIDE_CLOUD_ASSETS.speaking : GUIDE_CLOUD_ASSETS.idle}
              alt="Infi Guide cloud companion"
              width={48}
              height={48}
              className="h-12 w-12 shrink-0 object-contain"
            />
            <div className="min-w-0">
              <p className="font-editorial text-[20px] leading-tight text-[#F5F2E8]">
                {thinking ? 'Putting together a note…' : replyText ? 'Here is a suggested step' : 'What are we building?'}
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[#B9C8B2]">
                <Info className="h-3 w-3 shrink-0" aria-hidden="true" />
                Prototype assistant · simulated local responses
              </p>
            </div>
          </div>

          {replyText && (
            <div className="rounded-[18px] border border-[#0B2B1E]/14 bg-[#E2EBDD]/65 p-3.5 text-[13.5px] leading-relaxed text-[#1C241E] whitespace-pre-line">
              {replyText}
              {replyScreen && (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    navigate(replyScreen.screen, replyScreen.paramId);
                  }}
                  className="mt-2.5 inline-flex min-h-[36px] items-center gap-1 rounded-full bg-[#B9ED49] px-3 py-1 text-[12px] font-semibold text-[#071F16] cursor-pointer"
                >
                  <span>{replyScreen.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          <div className="flex flex-wrap gap-1.5">
            {ctx.chips.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => askInSheet(chip)}
                className="min-h-[38px] rounded-full border border-[#0B2B1E]/14 bg-[#F5F2E8] px-3 py-1.5 text-[12.5px] font-medium text-[#0B2B1E] hover:bg-[#E2EBDD] cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              askInSheet(promptInput);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              aria-label="Ask contextual Infi Guide"
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              placeholder="Ask about this task..."
              className="min-h-[44px] flex-1 rounded-full border border-[#0B2B1E]/16 bg-[#F5F2E8] px-3.5 text-[16px] text-[#1C241E]"
            />
            <button
              type="submit"
              aria-label="Send contextual question"
              disabled={!promptInput.trim() || thinking}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#B9ED49] text-[#071F16] disabled:opacity-45 cursor-pointer"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <Button
            variant="ghost"
            size="sm"
            fullWidth
            onClick={() => {
              setOpen(false);
              navigate('infi-guide');
            }}
          >
            Open full Infi Guide workspace
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </BottomSheet>
      )}
    </>
  );
};
