import React from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AlertTriangle, CheckCircle2, Info, RotateCcw, X } from 'lucide-react';
import { CONTEXTUAL_SCREENS, ContextualInfiFab } from '@/components/ContextualInfiFab';
import { FloatingNav } from '@/components/FloatingNav';
import { IPhoneStatusBar } from '@/components/IPhoneStatusBar';
import { ScreenExplorer } from '@/components/ScreenExplorer';
import { EXPLORER_CATEGORIES } from '@/data/explorerScreens';
import { siEase } from '@/motion/presets';
import { useAppState } from '@/state/AppStateContext';
import { cn } from '@/utils/cn';

const DARK_TOP_SCREENS = new Set([
  'splash',
  'sign-in',
  'create-account',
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
    activeTab,
    switchTab,
    showFloatingNav,
    reducedMotion,
    toast,
    dismissToast,
    matchedPeerIds,
    resetAllDemoData,
  } = useAppState();

  const activeMeta = EXPLORER_CATEGORIES.flatMap((c) =>
    c.items.map((item) => ({ ...item, category: c.title })),
  ).find((item) => {
    if (item.screen !== currentRoute.screen) return false;
    if (item.screen === 'infi-guide') {
      const targetState = guidePreviewState === 'auto' ? 'home' : guidePreviewState;
      return item.guideState === targetState;
    }
    return true;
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
                    transition: { duration: reducedMotion ? 0.01 : 0.35, ease: siEase.smoothOut },
                  }}
                  exit={
                    reducedMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          y: 8,
                          scale: 0.96,
                          transition: { duration: 0.25, ease: siEase.smoothOut },
                        }
                  }
                  className={cn(
                    'absolute left-4 right-4 z-40 flex items-center justify-between gap-2.5 rounded-2xl border px-3.5 py-2.5 text-[13px] font-medium shadow-[0_12px_28px_rgba(3,22,14,0.22)]',
                    showFloatingNav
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
        </div>

        {/* Right: Minimal balanced desktop info panel (desktop >= 1121px only) */}
        <div className="si-meta-slot">
          <aside
            aria-label="Prototype viewport info"
            className="si-dark-surface w-[228px] rounded-[20px] border border-[#DDF69C]/14 bg-[#0B2B1E]/86 p-4 text-[#F5F2E8] shadow-[0_18px_40px_rgba(3,18,12,0.4)]"
          >
            <p className="text-[11px] font-semibold tracking-wide text-[#DDF69C]">
              Active screen
            </p>
            <p className="font-editorial mt-1 text-[22px] leading-tight text-[#F5F2E8]">
              {activeMeta?.label ?? 'Skillinf'}
            </p>
            <p className="mt-0.5 text-[12px] text-[#B9C8B2]">
              {activeMeta?.category ?? 'Prototype'} · 390:844 frame
            </p>

            <div className="mt-3.5 border-t border-[#F5F2E8]/10 pt-3">
              <p className="text-[11.5px] leading-relaxed text-[#B9C8B2]">
                Mobile viewports automatically hide this desktop explorer and render edge-to-edge.
              </p>
              <button
                type="button"
                onClick={resetAllDemoData}
                className="mt-3 inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#DDF69C]/20 bg-[#123D2C] px-3 text-[12px] font-semibold text-[#DDF69C] hover:bg-[#1D6844] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset sample data
              </button>
            </div>
          </aside>
        </div>
      </div>
    </MotionConfig>
  );
};
