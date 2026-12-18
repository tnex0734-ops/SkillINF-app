import React, { useId } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { SpotlightRect } from '@/hooks/useDesktopGuide';
import { siDuration, siEase } from '@/motion/presets';

export interface DesktopGuideOverlayProps {
  visible: boolean;
  spotlightRect: SpotlightRect | null;
  reducedMotion: boolean;
}

/**
 * Bounded desktop-only walkthrough spotlight rendered strictly inside `.device-shell`.
 * All pointer events pass cleanly through so users can still click/tap the highlighted control.
 */
export const DesktopGuideOverlay: React.FC<DesktopGuideOverlayProps> = ({
  visible,
  spotlightRect,
  reducedMotion,
}) => {
  const rawMaskId = useId();
  const maskId = `si-guide-mask-${rawMaskId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="si-desktop-guide-overlay"
          aria-hidden="true"
          data-testid="desktop-guide-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reducedMotion ? 0.01 : siDuration.micro,
            ease: siEase.out,
          }}
          className="pointer-events-none absolute inset-0 z-[48] overflow-hidden rounded-[36px]"
        >
          {spotlightRect ? (
            <>
              <svg
                className="absolute inset-0 h-full w-full"
                width="100%"
                height="100%"
                focusable="false"
              >
                <defs>
                  <mask id={maskId}>
                    <rect x="0" y="0" width="100%" height="100%" fill="white" />
                    <rect
                      x={spotlightRect.left}
                      y={spotlightRect.top}
                      width={spotlightRect.width}
                      height={spotlightRect.height}
                      rx={16}
                      ry={16}
                      fill="black"
                    />
                  </mask>
                </defs>
                <rect
                  x="0"
                  y="0"
                  width="100%"
                  height="100%"
                  fill="rgba(7, 31, 22, 0.42)"
                  mask={`url(#${maskId})`}
                />
              </svg>

              <motion.div
                data-testid="desktop-guide-spotlight-ring"
                initial={
                  reducedMotion
                    ? false
                    : {
                        left: spotlightRect.left,
                        top: spotlightRect.top,
                        width: spotlightRect.width,
                        height: spotlightRect.height,
                        opacity: 0.5,
                      }
                }
                animate={{
                  left: spotlightRect.left,
                  top: spotlightRect.top,
                  width: spotlightRect.width,
                  height: spotlightRect.height,
                  opacity: 1,
                }}
                transition={{
                  duration: reducedMotion ? 0.01 : siDuration.state,
                  ease: siEase.smoothOut,
                }}
                className="absolute rounded-[16px] border-2 border-[#B9ED49] shadow-[0_0_0_4px_rgba(185,237,73,0.22),0_10px_28px_rgba(7,31,22,0.32)]"
              />
            </>
          ) : (
            <div className="absolute inset-0 bg-[#071F16]/14" />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
