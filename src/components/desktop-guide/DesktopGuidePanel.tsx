import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Info,
  PanelRightClose,
  PanelRightOpen,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { DESKTOP_GUIDE_ASSETS, INFI_POSE_ASSETS } from '@/data/assets';
import type { DesktopGuideController } from '@/hooks/useDesktopGuide';
import { siDuration, siEase } from '@/motion/presets';

export interface DesktopGuidePanelProps {
  guideController: DesktopGuideController;
  onResetDemo: () => void;
  reducedMotion: boolean;
  /** 'rail' = permanent wide-desktop right rail; 'drawer' = compact-desktop overlay sheet. */
  variant?: 'rail' | 'drawer';
}

type GuidePoseKey = 'welcome' | 'explaining' | 'thinking' | 'celebrating';

const GUIDE_POSE_FALLBACK: Record<GuidePoseKey, { primary: string; png: string; mascot: string }> = {
  welcome: {
    primary: DESKTOP_GUIDE_ASSETS.poses.welcome,
    png: DESKTOP_GUIDE_ASSETS.poses.welcomeFallback,
    mascot: INFI_POSE_ASSETS.wave,
  },
  explaining: {
    primary: DESKTOP_GUIDE_ASSETS.poses.explaining,
    png: DESKTOP_GUIDE_ASSETS.poses.explainingFallback,
    mascot: INFI_POSE_ASSETS.idea,
  },
  thinking: {
    primary: DESKTOP_GUIDE_ASSETS.poses.thinking,
    png: DESKTOP_GUIDE_ASSETS.poses.thinkingFallback,
    mascot: INFI_POSE_ASSETS.thinking,
  },
  celebrating: {
    primary: DESKTOP_GUIDE_ASSETS.poses.celebrating,
    png: DESKTOP_GUIDE_ASSETS.poses.celebratingFallback,
    mascot: INFI_POSE_ASSETS.celebrate,
  },
};

const InfiGuideMascot: React.FC<{
  poseKey: GuidePoseKey;
  alt: string;
  reducedMotion: boolean;
}> = ({ poseKey, alt, reducedMotion }) => {
  const sources = GUIDE_POSE_FALLBACK[poseKey];
  const [src, setSrc] = useState<string>(sources.primary);

  useEffect(() => {
    setSrc(sources.primary);
  }, [sources.primary]);

  return (
    <div className="relative flex h-[108px] w-full items-center justify-center overflow-hidden rounded-[18px] border border-[#DDF69C]/14 bg-[radial-gradient(circle_at_50%_54%,rgba(221,246,156,0.16),rgba(18,61,44,0.8)_68%,rgba(11,43,30,0.92)_100%)] px-3 py-2">
      <motion.img
        src={src}
        alt={alt}
        width={640}
        height={440}
        onError={() => {
          if (src === sources.primary) {
            setSrc(sources.png);
          } else if (src === sources.png) {
            setSrc(sources.mascot);
          }
        }}
        animate={
          reducedMotion
            ? undefined
            : {
                y: [0, -3, 0],
              }
        }
        transition={
          reducedMotion
            ? undefined
            : {
                duration: 3.4,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
        className="h-[92px] w-auto max-w-full object-contain drop-shadow-[0_10px_18px_rgba(4,16,11,0.42)]"
      />
    </div>
  );
};

export const DesktopGuidePanel: React.FC<DesktopGuidePanelProps> = ({
  guideController,
  onResetDemo,
  reducedMotion,
  variant = 'rail',
}) => {
  const {
    guide,
    tabGuide,
    panelMode,
    tourStatus,
    stepIndex,
    totalSteps,
    currentStep,
    collapsed,
    showDiscoveryHint,
    targetMissing,
    stepHeadingRef,
    panelContainerRef,
    openGuide,
    backToOverview,
    startTour,
    nextStep,
    prevStep,
    skipTour,
    exitTour,
    replayTour,
    toggleCollapsed,
    closeDrawer,
    dismissDiscoveryHint,
  } = guideController;

  if (variant === 'rail' && collapsed) {
    return (
      <div className="pointer-events-auto flex items-center">
        <button
          type="button"
          onClick={toggleCollapsed}
          aria-expanded={false}
          aria-label="Expand Skillinf desktop guide panel"
          className="flex flex-col items-center gap-2 rounded-[18px] border border-[#F5F2E8]/14 bg-[#0B2B1E]/94 px-2.5 py-3 text-[#F5F2E8] shadow-[0_14px_34px_rgba(4,16,11,0.38)] transition-colors hover:border-[#B9ED49]/45 hover:bg-[#123D2C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9ED49] cursor-pointer"
        >
          <PanelRightOpen className="h-4 w-4 text-[#B9ED49]" aria-hidden="true" />
          <span className="[writing-mode:vertical-rl] text-[11px] font-semibold tracking-wider text-[#B9C8B2]">
            Guide
          </span>
        </button>
      </div>
    );
  }

  const introPose: GuidePoseKey =
    guide.screen === 'splash' || guide.screen === 'welcome' || guide.screen === 'home'
      ? 'welcome'
      : 'explaining';

  const isInWalkthrough = panelMode === 'guide' && tourStatus === 'active' && currentStep !== null;
  const isComplete = panelMode === 'guide' && tourStatus === 'complete';

  return (
    <aside
      ref={panelContainerRef}
      aria-label="Skillinf desktop guide and overview"
      data-testid="desktop-guide-panel"
      className={
        variant === 'drawer'
          ? 'flex h-full w-full flex-col overflow-hidden bg-[#0B2B1E] text-[#F5F2E8]'
          : 'si-meta-card pointer-events-auto flex w-[264px] xl:w-[300px] 2xl:w-[318px] max-h-[calc(100dvh-28px)] flex-col overflow-hidden rounded-[22px] border border-[#F5F2E8]/14 bg-[#0B2B1E]/94 text-[#F5F2E8] shadow-[0_18px_48px_rgba(4,16,11,0.45)] backdrop-blur-md'
      }
    >
      {/* Panel Header */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#F5F2E8]/10 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#B9ED49]/24 bg-[#123D2C]">
            <img
              src={DESKTOP_GUIDE_ASSETS.mark}
              alt=""
              aria-hidden="true"
              className="h-4 w-4 object-contain"
            />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[13px] font-semibold leading-tight text-[#F5F2E8]">
              Skillinf Guide
            </p>
            <p className="truncate text-[11px] text-[#B9C8B2]">
              Desktop learning companion
            </p>
          </div>
        </div>

        {variant === 'drawer' ? (
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close Skillinf Guide drawer"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#B9C8B2] hover:bg-[#123D2C] hover:text-[#F5F2E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9ED49] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={toggleCollapsed}
            aria-expanded={true}
            aria-label="Collapse Skillinf desktop guide panel"
            title="Collapse guide panel"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#B9C8B2] hover:bg-[#123D2C] hover:text-[#F5F2E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9ED49] cursor-pointer"
          >
            <PanelRightClose className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Mode Switcher: Overview / Guide */}
      <div className="shrink-0 px-4 pt-3">
        <div
          role="tablist"
          aria-label="Desktop presentation view"
          className="grid grid-cols-2 gap-1 rounded-[12px] border border-[#F5F2E8]/10 bg-[#071F16]/80 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={panelMode === 'overview'}
            onClick={backToOverview}
            className={`min-h-[34px] rounded-[9px] px-2.5 text-[12px] font-semibold transition-colors cursor-pointer ${
              panelMode === 'overview'
                ? 'bg-[#B9ED49] text-[#071F16]'
                : 'text-[#C7D8C0] hover:bg-[#123D2C]/70 hover:text-[#F5F2E8]'
            }`}
          >
            Overview
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={panelMode === 'guide'}
            onClick={openGuide}
            className={`flex min-h-[34px] items-center justify-center gap-1.5 rounded-[9px] px-2.5 text-[12px] font-semibold transition-colors cursor-pointer ${
              panelMode === 'guide'
                ? 'bg-[#B9ED49] text-[#071F16]'
                : 'text-[#C7D8C0] hover:bg-[#123D2C]/70 hover:text-[#F5F2E8]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Guide</span>
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-4 pt-3 pb-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {panelMode === 'overview' && (
            <motion.div
              key={`overview-${guide.screen}`}
              initial={reducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: reducedMotion ? 0.01 : siDuration.micro, ease: siEase.out }}
              className="flex flex-col gap-3"
            >
              {showDiscoveryHint && (
                <div className="flex items-center justify-between gap-2 rounded-[12px] border border-[#B9ED49]/28 bg-[#123D2C]/90 px-3 py-2 text-[11.5px] text-[#DDF69C]">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#B9ED49]" aria-hidden="true" />
                    New · Infi can walk you through screens
                  </span>
                  <button
                    type="button"
                    onClick={dismissDiscoveryHint}
                    aria-label="Dismiss guide hint"
                    className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-[#B9C8B2] hover:text-[#F5F2E8] cursor-pointer"
                  >
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              )}

              {/* Active screen overview */}
              <section
                aria-label="Active screen summary"
                className="rounded-[18px] border border-[#DDF69C]/14 bg-[#103224]/85 p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#DDF69C]">
                    Active screen
                  </span>
                  <span className="rounded-full bg-[#071F16] px-2 py-0.5 text-[10.5px] font-medium text-[#B9C8B2]">
                    {guide.category}
                  </span>
                </div>

                <h2 className="font-editorial mt-1.5 text-[24px] leading-[1.1] text-[#F5F2E8]">
                  {guide.title}
                </h2>
                <p className="mt-1.5 text-[13px] leading-[1.45] text-[#D4E1CD]">
                  {guide.purpose}
                </p>

                <div className="mt-3.5 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={openGuide}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-full bg-[#B9ED49] px-3.5 text-[13px] font-semibold text-[#071F16] transition-colors hover:bg-[#CEF378] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F2E8] cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Explain this screen</span>
                  </button>
                  {totalSteps > 0 && (
                    <button
                      type="button"
                      onClick={startTour}
                      className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-full border border-[#DDF69C]/24 bg-[#071F16]/65 px-3.5 text-[12.5px] font-semibold text-[#F5F2E8] transition-colors hover:bg-[#123D2C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9ED49] cursor-pointer"
                    >
                      <span>Start walkthrough ({totalSteps} steps)</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </section>

              {/* Active root tab quiet context */}
              <section
                aria-label="Current navigation area"
                className="rounded-[16px] border border-[#F5F2E8]/10 bg-[#071F16]/55 p-3.5"
              >
                <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#B9C8B2]">
                  <Compass className="h-3.5 w-3.5 text-[#DDF69C]" aria-hidden="true" />
                  <span>{tabGuide.title} area</span>
                </div>
                <p className="mt-1 text-[12.5px] leading-[1.45] text-[#D4E1CD]">
                  {tabGuide.purpose}
                </p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {tabGuide.highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-[#F5F2E8]/10 bg-[#123D2C]/70 px-2.5 py-0.5 text-[11px] font-medium text-[#DDF69C]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Prototype controls */}
              <div className="flex flex-col gap-2 pt-0.5">
                <p className="text-[11.5px] leading-[1.45] text-[#B9C8B2]">
                  Frontend prototype · Local demo session. Interactions save only in this browser.
                </p>
                <button
                  type="button"
                  onClick={onResetDemo}
                  className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-full border border-[#F5F2E8]/14 bg-[#123D2C] px-3 text-[12px] font-semibold text-[#F5F2E8] hover:border-[#B9ED49]/40 hover:bg-[#174832] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9ED49] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[#B9ED49]" aria-hidden="true" />
                  <span>Reset sample data</span>
                </button>
              </div>
            </motion.div>
          )}

          {panelMode === 'guide' && tourStatus === 'idle' && (
            <motion.div
              key={`intro-${guide.screen}`}
              initial={reducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: reducedMotion ? 0.01 : siDuration.micro, ease: siEase.out }}
              className="flex flex-col gap-3"
            >
              <InfiGuideMascot
                poseKey={introPose}
                alt={`Infi explaining ${guide.title}`}
                reducedMotion={reducedMotion}
              />

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#DDF69C]">
                  {guide.category}
                </p>
                <h2 className="font-editorial mt-0.5 text-[24px] leading-[1.1] text-[#F5F2E8]">
                  {guide.title}
                </h2>
                <p className="mt-1.5 text-[13px] leading-[1.48] text-[#D4E1CD]">
                  {guide.purpose}
                </p>
              </div>

              <div className="rounded-[16px] border border-[#F5F2E8]/10 bg-[#071F16]/60 p-3">
                <p className="text-[11.5px] font-semibold text-[#DDF69C]">What to notice</p>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {guide.lookFor.slice(0, 3).map((point) => (
                    <li key={point} className="flex items-start gap-2 text-[12.5px] leading-[1.4] text-[#F5F2E8]">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B9ED49]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[16px] border border-[#F5F2E8]/10 bg-[#103224]/75 p-3">
                <p className="text-[11.5px] font-semibold text-[#DDF69C]">What you can do next</p>
                <p className="mt-1 text-[12.5px] leading-[1.42] text-[#D4E1CD]">
                  {guide.next}
                </p>
              </div>

              <div className="flex flex-col gap-2 pt-0.5">
                {totalSteps > 0 && (
                  <button
                    type="button"
                    onClick={startTour}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-full bg-[#B9ED49] px-3.5 text-[13px] font-semibold text-[#071F16] hover:bg-[#CEF378] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F2E8] cursor-pointer"
                  >
                    <span>Start walkthrough ({totalSteps} steps)</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={backToOverview}
                  className="inline-flex min-h-[36px] w-full items-center justify-center rounded-full border border-[#F5F2E8]/14 px-3 text-[12px] font-medium text-[#C7D8C0] hover:bg-[#123D2C] hover:text-[#F5F2E8] cursor-pointer"
                >
                  Back to overview
                </button>
              </div>
            </motion.div>
          )}

          {isInWalkthrough && (
            <motion.div
              key={`tour-${guide.screen}-${stepIndex}`}
              initial={reducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: reducedMotion ? 0.01 : siDuration.micro, ease: siEase.out }}
              className="flex flex-col gap-3"
              aria-live="polite"
            >
              {/* Step progress bar + Exit */}
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-num text-[11.5px] font-semibold text-[#DDF69C]">
                  Step {stepIndex + 1} of {totalSteps}
                </span>
                <button
                  type="button"
                  onClick={exitTour}
                  className="inline-flex min-h-[28px] items-center gap-1 rounded-full px-2 text-[11.5px] font-medium text-[#B9C8B2] hover:bg-[#123D2C] hover:text-[#F5F2E8] cursor-pointer"
                >
                  <span>Exit</span>
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>

              <div className="flex gap-1.5" aria-hidden="true">
                {guide.steps.map((step, idx) => (
                  <span
                    key={step.target}
                    className={`h-1 flex-1 rounded-full transition-colors ${
                      idx <= stepIndex ? 'bg-[#B9ED49]' : 'bg-[#F5F2E8]/16'
                    }`}
                  />
                ))}
              </div>

              <InfiGuideMascot
                poseKey={targetMissing ? 'thinking' : 'explaining'}
                alt={
                  targetMissing
                    ? 'Infi noticing a dynamic element that is currently hidden'
                    : `Infi highlighting ${currentStep.title}`
                }
                reducedMotion={reducedMotion}
              />

              <div className="rounded-[18px] border border-[#B9ED49]/26 bg-[#103224]/90 p-3.5">
                <p className="text-[11px] font-medium text-[#B9C8B2]">
                  {guide.title}
                </p>
                <h3
                  ref={stepHeadingRef}
                  tabIndex={-1}
                  className="font-editorial mt-0.5 text-[23px] leading-[1.12] text-[#F5F2E8] focus:outline-none"
                >
                  {currentStep.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.48] text-[#D4E1CD]">
                  {currentStep.body}
                </p>

                {targetMissing && (
                  <div className="mt-2.5 flex items-start gap-2 rounded-[12px] border border-[#DDF69C]/20 bg-[#071F16]/85 p-2.5 text-[12px] leading-[1.4] text-[#DDF69C]">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {currentStep.fallbackHint ??
                        'This section is currently hidden in this state (for example empty or step-specific content) and appears automatically when active.'}
                    </span>
                  </div>
                )}
              </div>

              {/* Navigation actions */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevStep}
                  disabled={stepIndex === 0}
                  className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-full border border-[#F5F2E8]/16 bg-[#071F16]/75 px-3 text-[12.5px] font-semibold text-[#F5F2E8] hover:bg-[#123D2C] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  className="inline-flex min-h-[40px] flex-[1.3] items-center justify-center gap-1.5 rounded-full bg-[#B9ED49] px-3.5 text-[13px] font-semibold text-[#071F16] hover:bg-[#CEF378] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F2E8] cursor-pointer"
                >
                  <span>{stepIndex + 1 >= totalSteps ? 'Finish' : 'Next'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 px-1 text-[11px] text-[#B9C8B2]">
                <button
                  type="button"
                  onClick={skipTour}
                  className="underline-offset-2 hover:text-[#F5F2E8] hover:underline cursor-pointer"
                >
                  Skip tour
                </button>
                <span>← → step · Esc exit</span>
              </div>
            </motion.div>
          )}

          {isComplete && (
            <motion.div
              key={`complete-${guide.screen}`}
              initial={reducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: reducedMotion ? 0.01 : siDuration.micro, ease: siEase.out }}
              className="flex flex-col gap-3"
              aria-live="polite"
            >
              <InfiGuideMascot
                poseKey="celebrating"
                alt={`Infi celebrating finishing the ${guide.title} walkthrough`}
                reducedMotion={reducedMotion}
              />

              <div className="rounded-[18px] border border-[#B9ED49]/28 bg-[#103224]/90 p-3.5 text-left">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#B9ED49]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#B9ED49]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Walkthrough complete</span>
                </div>
                <h2 className="font-editorial mt-2 text-[23px] leading-[1.12] text-[#F5F2E8]">
                  You explored {guide.title}
                </h2>
                <p className="mt-1.5 text-[13px] leading-[1.45] text-[#D4E1CD]">
                  {guide.next}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={replayTour}
                  className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-full bg-[#B9ED49] px-3.5 text-[13px] font-semibold text-[#071F16] hover:bg-[#CEF378] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Replay walkthrough</span>
                </button>
                <button
                  type="button"
                  onClick={backToOverview}
                  className="inline-flex min-h-[38px] w-full items-center justify-center rounded-full border border-[#F5F2E8]/14 px-3 text-[12.5px] font-semibold text-[#F5F2E8] hover:bg-[#123D2C] cursor-pointer"
                >
                  Back to overview
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </aside>
  );
};
