import React, { useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Maximize2 } from 'lucide-react';
import { InfiAssistantShell } from '@/components/InfiAssistantShell';
import { BottomSheet } from '@/components/ui/Primitives';
import { GUIDE_CLOUD_ASSETS } from '@/data/assets';
import { siEase } from '@/motion/presets';
import { useAppState } from '@/state/AppStateContext';
import type { ScreenId } from '@/types/skillinf';
import { cn } from '@/utils/cn';
import { getInfiOriginSummary } from '@/utils/infiOriginContext';
import { useDocumentVisible } from '@/utils/useDocumentVisible';

// Floating button only appears on learning/exploration hubs where bottom nav leaves space;
// detail/reading/form screens open the same sheet via inline "Ask Infi" buttons.
export const CONTEXTUAL_SCREENS = new Set<ScreenId>([
  'internship-detail',
  'learning-module',
]);

/**
 * Context-sensitive Infi Guide trigger + unified dark-emerald Assistant Bottom Sheet.
 */
export const ContextualInfiFab: React.FC = () => {
  const {
    currentRoute,
    guideOrigin,
    showFloatingNav,
    reducedMotion,
    infiSheetOpen,
    setInfiSheetOpen,
    expandInfiToFullScreen,
    openInfiSheet,
  } = useAppState();

  const docVisible = useDocumentVisible();
  const shouldShow = CONTEXTUAL_SCREENS.has(currentRoute.screen);
  const originSummary = useMemo(() => getInfiOriginSummary(guideOrigin), [guideOrigin]);
  const animateFab = !reducedMotion && docVisible;

  return (
    <>
      <AnimatePresence>
        {shouldShow && (
          <motion.button
            key="contextual-infi-fab"
            type="button"
            onClick={() => openInfiSheet()}
            aria-label="Open contextual Infi Guide"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 6 }}
            animate={
              animateFab
                ? { opacity: 1, scale: 1, y: [0, -3, 0] }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 6, transition: { duration: 0.25, ease: siEase.smoothOut } }
            }
            transition={
              animateFab
                ? {
                    opacity: { duration: 0.35, ease: siEase.smoothOut },
                    scale: { duration: 0.35, ease: siEase.smoothOut },
                    y: { duration: 3.8, repeat: Infinity, ease: siEase.inOut },
                  }
                : { duration: 0.01 }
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

      {(shouldShow || infiSheetOpen) && (
        <BottomSheet
          open={infiSheetOpen}
          onOpenChange={setInfiSheetOpen}
          variant="dark"
          size="assistant"
          title="Infi Guide"
          description={originSummary.contextLabel}
          reducedMotion={reducedMotion}
          headerActions={
            <button
              type="button"
              onClick={expandInfiToFullScreen}
              aria-label="Expand Infi Guide to full screen"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#DDF69C]/25 bg-[#123D2C] text-[#DDF69C] hover:bg-[#1D6844] cursor-pointer"
            >
              <Maximize2 className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          }
        >
          <InfiAssistantShell mode="sheet" onClose={() => setInfiSheetOpen(false)} />
        </BottomSheet>
      )}
    </>
  );
};
