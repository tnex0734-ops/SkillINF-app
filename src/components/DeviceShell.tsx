import React from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { FloatingNav } from '@/components/FloatingNav';
import { useAppState } from '@/state/AppStateContext';
import { siDuration, siEase } from '@/motion/presets';
import { cn } from '@/utils/cn';

interface DeviceShellProps {
  children: React.ReactNode;
}

export const DeviceShell: React.FC<DeviceShellProps> = ({ children }) => {
  const {
    activeTab,
    switchTab,
    showFloatingNav,
    reducedMotion,
    toast,
    dismissToast,
    matchedPeerIds,
  } = useAppState();

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div className={cn('device-stage', reducedMotion && 'si-reduced-motion')}>
        <div
          className="device-shell"
          role="application"
          aria-label="Skillinf mobile prototype"
        >
          <div className="device-screen">
            {children}

            {/* Floating toast above bottom nav */}
            <AnimatePresence>
              {toast && (
                <motion.div
                  key={toast.id}
                  role="status"
                  aria-live="polite"
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: reducedMotion ? 0.01 : siDuration.micro, ease: siEase.smoothOut }}
                  className={cn(
                    'absolute left-4 right-4 z-40 flex items-center justify-between gap-2.5 rounded-2xl border px-3.5 py-2.5 text-[13px] font-medium shadow-[0_12px_28px_rgba(11,36,26,0.22)]',
                    showFloatingNav
                      ? 'bottom-[calc(86px+env(safe-area-inset-bottom))]'
                      : 'bottom-[calc(18px+env(safe-area-inset-bottom))]',
                    toast.tone === 'success'
                      ? 'border-[#C9EC50]/35 bg-[#143A2B] text-[#F3F1E7]'
                      : toast.tone === 'warning'
                        ? 'border-[#6D4C0D]/25 bg-[#F3EAD2] text-[#6D4C0D]'
                        : 'border-[#143A2B]/18 bg-[#F8F7F0] text-[#143A2B]',
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    {toast.tone === 'success' ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C9EC50]" aria-hidden="true" />
                    ) : toast.tone === 'warning' ? (
                      <AlertTriangle className="h-4 w-4 shrink-0 text-[#6D4C0D]" aria-hidden="true" />
                    ) : (
                      <Info className="h-4 w-4 shrink-0 text-[#2F6545]" aria-hidden="true" />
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
      </div>
    </MotionConfig>
  );
};
