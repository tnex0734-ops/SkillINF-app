import React, { useRef } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AlertTriangle, CheckCircle2, Info, Sparkles, X } from 'lucide-react';
import { CONTEXTUAL_SCREENS, ContextualInfiFab } from '@/components/ContextualInfiFab';
import { DesktopGuideOverlay } from '@/components/desktop-guide/DesktopGuideOverlay';
import { DesktopGuidePanel } from '@/components/desktop-guide/DesktopGuidePanel';
import { FloatingNav } from '@/components/FloatingNav';
import { IPhoneStatusBar } from '@/components/IPhoneStatusBar';
import { ScreenExplorer } from '@/components/ScreenExplorer';
import { useDesktopGuide } from '@/hooks/useDesktopGuide';
import { siDuration, siEase } from '@/motion/presets';
import { useAppState } from '@/state/AppStateContext';
import { cn } from '@/utils/cn';

const DARK_TOP_SCREENS = new Set([
  'splash',
  'sign-in',
  'connection-result',
  'infi-guide',
]);

interface DeviceShellProps {
  children: React.ReactNode;
}

export const DeviceShell: React.FC<DeviceShellProps> = ({ children }) => {
  const {
    currentRoute,
    guidePreviewState,
    hasActiveLearning,
    activeTab,
    switchTab,
    showFloatingNav,
    reducedMotion,
    toast,
    dismissToast,
    matchedPeerIds,
    resetAllDemoData,
  } = useAppState();

  const homeHasVisibleOverlay =
    currentRoute.screen === 'home' && hasActiveLearning;

  const shellRef = useRef<HTMLDivElement | null>(null);

  const guideContextKey = `${currentRoute.screen}:${currentRoute.paramId ?? ''}:${
    hasActiveLearning ? 'learning' : 'empty'
  }:${guidePreviewState}`;

  const desktopGuide = useDesktopGuide({
    screenId: currentRoute.screen,
    activeTab,
    contextKey: guideContextKey,
    shellRef,
    reducedMotion,
  });

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div className={cn('device-stage', reducedMotion && 'si-reduced-motion')}>
        {/* Left: Collapsible Screen Explorer (hidden on mobile viewports via CSS) */}
        <div className="si-explorer-slot">
          <ScreenExplorer />
        </div>

        {/* Center: Primary 390:844 Mobile Frame / Edge-to-Edge App */}
        <div
          ref={shellRef}
          className="device-shell"
          role="application"
          aria-label="Skillinf mobile prototype"
        >
          <div
            className={cn(
              'device-screen',
              CONTEXTUAL_SCREENS.has(currentRoute.screen) && 'device-screen--has-infi-fab',
            )}
          >
            <IPhoneStatusBar
              tone={DARK_TOP_SCREENS.has(currentRoute.screen) ? 'dark' : 'light'}
            />

            {children}

            {/* Context-sensitive floating Infi Guide trigger (learning/project screens only) */}
            <ContextualInfiFab />

            {/* Floating toast above bottom nav */}
            <AnimatePresence>
              {toast && (
                <motion.div
                  key={toast.id}
                  role="status"
                  aria-live="polite"
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: reducedMotion ? 0.01 : 0.18, ease: siEase.out },
                  }}
                  exit={
                    reducedMotion
                      ? { opacity: 0, pointerEvents: 'none', transition: { duration: 0.01 } }
                      : {
                          opacity: 0,
                          y: 8,
                          scale: 0.96,
                          pointerEvents: 'none',
                          transition: { duration: 0.12, ease: siEase.out },
                        }
                  }
                  className={cn(
                    'absolute left-4 right-4 z-40 flex items-center justify-between gap-2.5 rounded-2xl border px-3.5 py-2.5 text-[13px] font-medium shadow-[0_12px_28px_rgba(3,22,14,0.22)]',
                    homeHasVisibleOverlay
                      ? 'bottom-[calc(162px+env(safe-area-inset-bottom))]'
                      : showFloatingNav
                        ? 'bottom-[calc(86px+env(safe-area-inset-bottom))]'
                        : 'bottom-[calc(18px+env(safe-area-inset-bottom))]',
                    toast.tone === 'success'
                      ? 'border-[#B9ED49]/35 bg-[#0B2B1E] text-[#F5F2E8]'
                      : toast.tone === 'warning'
                        ? 'border-[#6D4C0D]/25 bg-[#F3EAD2] text-[#6D4C0D]'
                        : 'border-[#0B2B1E]/18 bg-[#F9F7F0] text-[#0B2B1E]',
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    {toast.tone === 'success' ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B9ED49]" aria-hidden="true" />
                    ) : toast.tone === 'warning' ? (
                      <AlertTriangle className="h-4 w-4 shrink-0 text-[#6D4C0D]" aria-hidden="true" />
                    ) : (
                      <Info className="h-4 w-4 shrink-0 text-[#1D6844]" aria-hidden="true" />
                    )}
                    <span className="truncate">{toast.message}</span>
                  </span>
                  <button
                    type="button"
                    onClick={dismissToast}
                    aria-label="Dismiss notification"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full opacity-75 hover:opacity-100 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {showFloatingNav && (
              <FloatingNav
                activeTab={activeTab}
                onSelectTab={switchTab}
                connectBadgeCount={matchedPeerIds.length}
                reducedMotion={reducedMotion}
              />
            )}

            <div id="si-shell-portal" className="pointer-events-none absolute inset-0 z-50" />
          </div>

          {desktopGuide.guideEnabled && (
            <DesktopGuideOverlay
              visible={desktopGuide.tourStatus === 'active'}
              spotlightRect={desktopGuide.spotlightRect}
              reducedMotion={reducedMotion}
            />
          )}
        </div>

        {/* Right: Contextual Desktop Guide & Overview rail (wide fine-pointer desktop >= 1121px only) */}
        <div className="si-meta-slot">
          {desktopGuide.guideEnabled && desktopGuide.isWideDesktop && (
            <DesktopGuidePanel
              guideController={desktopGuide}
              onResetDemo={resetAllDemoData}
              reducedMotion={reducedMotion}
              variant="rail"
            />
          )}
        </div>

        {/* Compact Desktop (601px-1120px fine pointer): non-blocking Guide trigger + collapsible right drawer */}
        {desktopGuide.guideEnabled && desktopGuide.isCompactDesktop && (
          <>
            {!desktopGuide.drawerOpen && (
              <button
                type="button"
                onClick={desktopGuide.openDrawer}
                aria-expanded={false}
                aria-label="Open Skillinf Guide drawer"
                data-testid="compact-desktop-guide-trigger"
                className="si-guide-compact-trigger fixed top-4 right-4 z-[60] inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#DDF69C]/25 bg-[#0B2B1E]/94 px-3.5 text-[12.5px] font-semibold text-[#F5F2E8] shadow-[0_12px_30px_rgba(4,16,11,0.42)] backdrop-blur-md hover:border-[#B9ED49]/50 hover:bg-[#123D2C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9ED49] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#B9ED49]" aria-hidden="true" />
                <span>Guide</span>
              </button>
            )}

            <AnimatePresence>
              {desktopGuide.drawerOpen && (
                <motion.div
                  key="compact-guide-drawer"
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
                  transition={{
                    duration: reducedMotion ? 0.01 : siDuration.state,
                    ease: siEase.smoothOut,
                  }}
                  data-testid="compact-desktop-guide-drawer"
                  className="si-guide-drawer fixed top-4 right-4 bottom-4 z-[70] w-[304px] max-w-[calc(100vw-24px)] overflow-hidden rounded-[22px] border border-[#F5F2E8]/14 shadow-[0_24px_64px_rgba(3,16,11,0.55)]"
                >
                  <DesktopGuidePanel
                    guideController={desktopGuide}
                    onResetDemo={resetAllDemoData}
                    reducedMotion={reducedMotion}
                    variant="drawer"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </MotionConfig>
  );
};
