import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Info, Send } from 'lucide-react';
import { GUIDE_CLOUD_ASSETS, MOTIF_ASSETS } from '@/data/assets';
import { GUIDE_PROMPT_CHIPS } from '@/data/mockData';
import { siDuration, siEase } from '@/motion/presets';
import { useAppState } from '@/state/AppStateContext';

/* --------------------------- 23. Infi Guide ----------------------------- */
export const InfiGuideScreen: React.FC = () => {
  const {
    goBack,
    guideMessages,
    isGuideThinking,
    sendGuidePrompt,
    guidePreviewState,
    navigate,
    reducedMotion,
  } = useAppState();

  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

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

  const handleSend = (text?: string) => {
    const val = (text ?? input).trim();
    if (!val || isGuideThinking) return;
    sendGuidePrompt(val);
    if (!text) setInput('');
    window.setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 80);
  };

  const stateHeadline =
    visualState === 'thinking'
      ? 'Thinking through your module…'
      : visualState === 'speaking'
        ? 'Here is a clear next step.'
        : visualState === 'celebrating'
          ? 'Nice progress on your track.'
          : 'What are we building today?';

  return (
    <div className="device-screen si-dark-surface si-splash-stage flex flex-col text-[#F5F2E8]">
      {/* Dark Minimal Header */}
      <header className="device-safe-top flex min-h-[60px] shrink-0 items-center justify-between gap-2 border-b border-[#F5F2E8]/8 px-4 pt-2 pb-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={goBack}
            aria-label="Go back"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F5F2E8]/16 bg-[#0B2B1E] text-[#F5F2E8] hover:bg-[#123D2C] cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="min-w-0">
            <h1 className="font-editorial truncate text-[24px] leading-none text-[#F5F2E8]">
              Infi Guide
            </h1>
            <p className="mt-0.5 truncate text-[11.5px] font-medium text-[#B9C8B2]">
              UI/UX Design · Week 2 Context
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-full border border-[#DDF69C]/25 bg-[#123D2C] px-2.5 py-1 text-[11px] font-semibold text-[#DDF69C]">
          Prototype AI
        </span>
      </header>

      <main className="device-screen__content device-screen__content--no-nav flex-1 px-4 pt-4 pb-4">
        {/* Centered Cloud Companion Stage */}
        <section
          aria-label="Infi Guide companion"
          className="relative flex flex-col items-center rounded-[26px] border border-[#DDF69C]/14 bg-[#0B2B1E]/72 px-4 pt-5 pb-4 text-center"
        >
          <img
            src={MOTIF_ASSETS.infinityOrbit}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-4 w-48 opacity-20"
          />

          <motion.div
            key={visualState}
            initial={reducedMotion ? false : { opacity: 0.7, scale: 0.94 }}
            animate={
              reducedMotion
                ? { opacity: 1, scale: 1, y: 0 }
                : visualState === 'thinking'
                  ? { opacity: 1, scale: [1, 1.03, 1], y: [0, -3, 0] }
                  : { opacity: 1, scale: 1, y: [0, -5, 0] }
            }
            transition={
              reducedMotion
                ? { duration: 0.01 }
                : {
                    opacity: { duration: 0.22 },
                    scale: { duration: visualState === 'thinking' ? 1.8 : 0.25, repeat: visualState === 'thinking' ? Infinity : 0 },
                    y: { duration: 4.2, repeat: Infinity, ease: siEase.inOut },
                  }
            }
            className="relative z-10 flex h-28 w-28 items-center justify-center"
          >
            <img
              src={cloudImage}
              alt={`Infi cloud companion in ${visualState} state`}
              width={485}
              height={493}
              className="h-full w-full object-contain drop-shadow-[0_12px_26px_rgba(185,237,73,0.18)]"
              draggable={false}
            />
          </motion.div>

          <h2 className="si-editorial-h1 relative z-10 mt-2 text-[#F5F2E8]">
            {stateHeadline}
          </h2>
          <p className="relative z-10 mt-1 flex items-center justify-center gap-1.5 text-[11.5px] text-[#B9C8B2]">
            <Info className="h-3.5 w-3.5 shrink-0 text-[#DDF69C]" aria-hidden="true" />
            <span>Infi Guide is a visual prototype. Responses are sample content.</span>
          </p>
        </section>

        {/* Conversation Thread */}
        <div className="mt-4 flex flex-col gap-3">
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
                  className={`max-w-[90%] rounded-[20px] px-4 py-3 text-[14px] leading-relaxed whitespace-pre-line ${
                    isUser
                      ? 'rounded-br-md bg-[#B9ED49] font-medium text-[#071F16]'
                      : 'rounded-bl-md border border-[#DDF69C]/16 bg-[#123D2C] text-[#F5F2E8]'
                  }`}
                >
                  {msg.text}
                  {msg.actionLink && (
                    <button
                      type="button"
                      onClick={() =>
                        navigate(msg.actionLink!.screen, msg.actionLink!.paramId)
                      }
                      className="mt-2.5 inline-flex min-h-[38px] items-center gap-1 rounded-full bg-[#B9ED49] px-3 py-1.5 text-[12.5px] font-semibold text-[#071F16] cursor-pointer"
                    >
                      <span>{msg.actionLink.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
                <span className="mt-1 px-1 text-[11px] text-[#B9C8B2]">
                  {msg.timestamp}
                </span>
              </motion.div>
            );
          })}

          {visualState === 'thinking' && (
            <div className="inline-flex items-center gap-2 self-start rounded-[18px] border border-[#DDF69C]/16 bg-[#123D2C] px-4 py-2.5 text-[13px] font-medium text-[#DDF69C]">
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
        <section className="mt-4" aria-label="Suggested prompts">
          <p className="text-[12.5px] font-semibold text-[#DDF69C]">
            Contextual prompts
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {GUIDE_PROMPT_CHIPS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => handleSend(prompt)}
                className="min-h-[40px] rounded-full border border-[#DDF69C]/20 bg-[#0B2B1E] px-3.5 py-2 text-left text-[12.5px] font-medium text-[#F5F2E8] hover:bg-[#123D2C] cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Safe-Area Dark Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="device-safe-bottom flex shrink-0 items-center gap-2 border-t border-[#F5F2E8]/10 bg-[#0B2B1E] px-3.5 py-2.5"
      >
        <input
          type="text"
          enterKeyHint="send"
          aria-label="Ask Infi Guide"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about your project or module..."
          className="min-h-[46px] flex-1 rounded-full border border-[#F5F2E8]/16 bg-[#071F16] px-4 text-[16px] text-[#F5F2E8] placeholder:text-[#9BB094]"
        />
        <button
          type="submit"
          aria-label="Send prompt to Infi Guide"
          disabled={!input.trim() || isGuideThinking}
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#B9ED49] text-[#071F16] disabled:opacity-45 cursor-pointer"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
};
