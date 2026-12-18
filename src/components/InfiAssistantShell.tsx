import React, { useEffect, useMemo, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Info, Send } from 'lucide-react';
import { GUIDE_CLOUD_ASSETS, MOTIF_ASSETS } from '@/data/assets';
import { siDuration, siEase } from '@/motion/presets';
import { useAppState } from '@/state/AppStateContext';
import type { ScreenId } from '@/types/skillinf';
import { getInfiOriginSummary } from '@/utils/infiOriginContext';
import { useDocumentVisible } from '@/utils/useDocumentVisible';

interface InfiAssistantShellProps {
  mode: 'sheet' | 'full';
  onClose?: () => void;
}

export const InfiAssistantShell: React.FC<InfiAssistantShellProps> = ({
  mode,
  onClose,
}) => {
  const {
    guideOrigin,
    guideMessages,
    isGuideThinking,
    guideDraft,
    setGuideDraft,
    sendGuidePrompt,
    guidePreviewState,
    navigate,
    reducedMotion,
  } = useAppState();

  const docVisible = useDocumentVisible();
  const threadRef = useRef<HTMLDivElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const originMeta = useMemo(() => getInfiOriginSummary(guideOrigin), [guideOrigin]);

  const visualState: 'idle' | 'thinking' | 'speaking' | 'celebrating' =
    guidePreviewState !== 'auto'
      ? guidePreviewState === 'home'
        ? 'idle'
        : guidePreviewState
      : isGuideThinking
        ? 'thinking'
        : guideMessages.length > 1
          ? 'speaking'
          : 'idle';

  const cloudImage = GUIDE_CLOUD_ASSETS[visualState];
  const animateAmbient = !reducedMotion && docVisible;

  const stateHeadline =
    visualState === 'thinking'
      ? 'Thinking through this…'
      : visualState === 'speaking'
        ? 'Here is a clear next step.'
        : visualState === 'celebrating'
          ? 'Nice progress on your track.'
          : originMeta.headline;

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'end' });
  }, [guideMessages.length, isGuideThinking, reducedMotion]);

  const handleSend = (text?: string) => {
    const val = (text ?? guideDraft).trim();
    if (!val || isGuideThinking) return;
    sendGuidePrompt(val);
    if (!text) setGuideDraft('');
  };

  const handleActionLink = (screen: ScreenId, paramId?: string) => {
    if (mode === 'sheet') onClose?.();
    navigate(screen, paramId);
  };

  const bodyContent = (
    <>
      {/* Companion Strip (Sheet = compact banner; Full = centered calm stage) */}
      {mode === 'full' ? (
        <section
          aria-label="Infi Guide companion"
          className="relative flex flex-col items-center rounded-[24px] border border-[#DDF69C]/14 bg-[#0B2B1E]/78 px-4 pt-4 pb-3.5 text-center"
        >
          <img
            src={MOTIF_ASSETS.infinityOrbit}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-3 w-44 opacity-20"
          />

          <motion.div
            key={visualState}
            initial={reducedMotion ? false : { opacity: 0.75, scale: 0.95 }}
            animate={
              animateAmbient
                ? visualState === 'thinking'
                  ? { opacity: 1, scale: [1, 1.03, 1], y: [0, -3, 0] }
                  : { opacity: 1, scale: 1, y: [0, -4, 0] }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={
              animateAmbient
                ? {
                    opacity: { duration: 0.22 },
                    scale: {
                      duration: visualState === 'thinking' ? 1.8 : 0.25,
                      repeat: visualState === 'thinking' ? Infinity : 0,
                    },
                    y: { duration: 4.2, repeat: Infinity, ease: siEase.inOut },
                  }
                : { duration: 0.01 }
            }
            className="relative z-10 flex h-24 w-24 items-center justify-center"
          >
            <img
              src={cloudImage}
              alt={`Infi cloud companion in ${visualState} state`}
              width={485}
              height={493}
              className="h-full w-full object-contain drop-shadow-[0_12px_24px_rgba(185,237,73,0.16)]"
              draggable={false}
            />
          </motion.div>

          <h2 className="si-editorial-h2 relative z-10 mt-1.5 text-[#F5F2E8]">
            {stateHeadline}
          </h2>
          <p className="relative z-10 mt-1 flex items-center justify-center gap-1.5 text-[12px] text-[#B9C8B2]">
            <Info className="h-3.5 w-3.5 shrink-0 text-[#DDF69C]" aria-hidden="true" />
            <span>Simulated local guide · no external AI call</span>
          </p>
        </section>
      ) : (
        <section
          aria-label="Infi Guide status"
          className="flex items-center gap-3 rounded-[18px] border border-[#DDF69C]/14 bg-[#0B2B1E] p-3 text-[#F5F2E8]"
        >
          <motion.img
            src={cloudImage}
            alt={`Infi cloud companion in ${visualState} state`}
            width={44}
            height={44}
            animate={animateAmbient ? { y: [0, -2, 0] } : { y: 0 }}
            transition={
              animateAmbient ? { duration: 3.8, repeat: Infinity, ease: siEase.inOut } : { duration: 0.01 }
            }
            className="h-11 w-11 shrink-0 object-contain"
            draggable={false}
          />
          <div className="min-w-0 flex-1">
            <p className="font-editorial truncate text-[20px] leading-tight text-[#F5F2E8]">
              {stateHeadline}
            </p>
            <p className="mt-0.5 flex items-center gap-1 text-[12px] text-[#B9C8B2]">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#DDF69C]" aria-hidden="true" />
              <span className="truncate">Simulated local guide · demo data</span>
            </p>
          </div>
        </section>
      )}

      {/* Conversation Thread */}
      <div data-guide-target="guide-conversation" className="mt-3.5 flex flex-col gap-3">
        {guideMessages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <motion.div
              key={msg.id}
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0.01 : siDuration.route, ease: siEase.smoothOut }}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[88%] break-words rounded-[20px] px-3.5 py-2.5 text-[14px] leading-[1.48] whitespace-pre-line ${
                  isUser
                    ? 'rounded-br-md bg-[#B9ED49] font-medium text-[#071F16]'
                    : 'rounded-bl-md border border-[#DDF69C]/16 bg-[#123D2C] text-[#F5F2E8]'
                }`}
              >
                {msg.text}
                {msg.actionLink && (
                  <button
                    type="button"
                    onClick={() => handleActionLink(msg.actionLink!.screen, msg.actionLink!.paramId)}
                    className="mt-2.5 inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#B9ED49] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#071F16] cursor-pointer"
                  >
                    <span>{msg.actionLink.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
              <span className="mt-1 px-1 text-[12px] text-[#B9C8B2]">
                {msg.timestamp}
              </span>
            </motion.div>
          );
        })}

        {visualState === 'thinking' && (
          <div
            role="status"
            aria-live="polite"
            className="inline-flex items-center gap-2 self-start rounded-[18px] border border-[#DDF69C]/16 bg-[#123D2C] px-4 py-2.5 text-[13px] font-medium text-[#DDF69C]"
          >
            <span>Preparing guidance</span>
            <span className="inline-flex gap-1" aria-hidden="true">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B9ED49] animate-pulse" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#B9ED49] animate-pulse [animation-delay:160ms]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#B9ED49] animate-pulse [animation-delay:320ms]" />
            </span>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Contextual Prompt Chips */}
      <section data-guide-target="guide-suggestions" className="mt-4" aria-label="Suggested prompts">
        <p className="text-[12px] font-semibold text-[#DDF69C]">Suggested prompts</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {originMeta.chips.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => handleSend(prompt)}
              className="min-h-[44px] max-w-full rounded-[16px] border border-[#DDF69C]/22 bg-[#0B2B1E] px-3.5 py-2 text-left text-[13px] leading-[1.35] font-medium text-[#F5F2E8] hover:bg-[#123D2C] cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>
      </section>
    </>
  );

  const composerBar = (
    <form
      data-guide-target="guide-composer"
      onSubmit={(e) => {
        e.preventDefault();
        handleSend();
      }}
      className="flex shrink-0 items-center gap-2 border-t border-[#F5F2E8]/12 bg-[#0B2B1E] px-3.5 pt-2.5 pb-[calc(12px+var(--si-safe-bottom,0px)+env(safe-area-inset-bottom,0px))]"
    >
      <input
        ref={inputRef}
        type="text"
        enterKeyHint="send"
        aria-label="Ask Infi Guide"
        value={guideDraft}
        onChange={(e) => setGuideDraft(e.target.value)}
        onFocus={() => {
          window.setTimeout(() => {
            endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
          }, 180);
        }}
        placeholder="Ask about this track or task..."
        className="min-h-[46px] min-w-0 flex-1 rounded-full border border-[#F5F2E8]/18 bg-[#071F16] px-4 text-[16px] text-[#F5F2E8] placeholder:text-[#9BB094] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9ED49]"
      />
      <button
        type="submit"
        aria-label="Send prompt to Infi Guide"
        disabled={!guideDraft.trim() || isGuideThinking}
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#B9ED49] text-[#071F16] disabled:opacity-45 cursor-pointer"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );

  if (mode === 'sheet') {
    return (
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
        <div
          ref={threadRef}
          className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain px-4 pt-2 pb-3"
        >
          {bodyContent}
        </div>
        {composerBar}
      </div>
    );
  }

  return (
    <div className="device-screen si-dark-surface si-splash-stage flex flex-col overflow-hidden text-[#F5F2E8]">
      <header className="device-safe-top flex min-h-[60px] shrink-0 items-center justify-between gap-2 border-b border-[#F5F2E8]/10 px-4 pt-2 pb-2">
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Infi Guide and go back"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F5F2E8]/16 bg-[#0B2B1E] text-[#F5F2E8] hover:bg-[#123D2C] cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="min-w-0 flex-1">
            <h1 className="font-editorial truncate text-[24px] leading-none text-[#F5F2E8]">
              Infi Guide
            </h1>
            <p className="mt-0.5 truncate text-[12px] font-medium text-[#B9C8B2]">
              {originMeta.contextLabel}
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-full border border-[#DDF69C]/25 bg-[#123D2C] px-2.5 py-1 text-[12px] font-semibold text-[#DDF69C]">
          Demo
        </span>
      </header>

      <main
        ref={threadRef}
        className="device-screen__content device-screen__content--no-nav min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain px-4 pt-3 pb-4"
      >
        {bodyContent}
      </main>

      {composerBar}
    </div>
  );
};
