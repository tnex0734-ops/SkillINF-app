import React, { useRef, useState } from 'react';
import { ArrowUpRight, Info, Send } from 'lucide-react';
import { InfiCharacter } from '@/components/InfiCharacter';
import { ScreenHeader } from '@/components/ScreenHeader';
import { StatusBadge } from '@/components/ui/Primitives';
import { GUIDE_PROMPT_CHIPS } from '@/data/mockData';
import { useAppState } from '@/state/AppStateContext';

/* --------------------------- 23. Infi Guide ----------------------------- */
export const InfiGuideScreen: React.FC = () => {
  const {
    goBack,
    guideMessages,
    isGuideThinking,
    sendGuidePrompt,
    navigate,
    reducedMotion,
  } = useAppState();

  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  const latestInfiPose =
    isGuideThinking
      ? 'thinking'
      : ([...guideMessages].reverse().find((m) => m.sender === 'infi')?.pose ?? 'idle');

  const handleSend = (text?: string) => {
    const val = (text ?? input).trim();
    if (!val || isGuideThinking) return;
    sendGuidePrompt(val);
    if (!text) setInput('');
    window.setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 80);
  };

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title="Infi Guide"
        subtitle="Simulated learning companion"
        rightSlot={<StatusBadge tone="demo">Demo AI</StatusBadge>}
      />

      <main className="device-screen__content device-screen__content--no-nav flex-1 px-4 pt-3 pb-4">
        {/* Companion Identity & Context Banner */}
        <div className="si-mint-panel flex items-center gap-3 rounded-[22px] p-3.5">
          <InfiCharacter
            pose={latestInfiPose}
            size="md"
            ambient={isGuideThinking ? 'thinking' : 'none'}
            reducedMotion={reducedMotion}
            alt="Infi learning guide"
          />
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-bold text-[#143A2B]">
              Context: UI/UX Design · Week 2
            </p>
            <p className="mt-0.5 flex items-start gap-1 text-[11.5px] leading-snug text-[#43564A]">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2F6545]" aria-hidden="true" />
              <span>Prototype assistant: answers are simulated locally, not live AI.</span>
            </p>
          </div>
        </div>

        {/* Message Thread */}
        <div className="mt-4 flex flex-col gap-3">
          {guideMessages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-[20px] px-4 py-3 text-[14px] leading-relaxed whitespace-pre-line ${
                    isUser
                      ? 'rounded-br-md bg-[#143A2B] text-[#F3F1E7]'
                      : 'rounded-bl-md border border-[#143A2B]/12 bg-[#F8F7F0] text-[#18251E]'
                  }`}
                >
                  {msg.text}
                  {msg.actionLink && (
                    <button
                      type="button"
                      onClick={() =>
                        navigate(msg.actionLink!.screen, msg.actionLink!.paramId)
                      }
                      className="mt-2.5 inline-flex min-h-[38px] items-center gap-1 rounded-full bg-[#C9EC50] px-3 py-1.5 text-[12.5px] font-semibold text-[#0B241A] cursor-pointer"
                    >
                      <span>{msg.actionLink.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
                <span className="mt-1 px-1 text-[11px] text-[#55645A]">
                  {msg.timestamp}
                </span>
              </div>
            );
          })}

          {isGuideThinking && (
            <div className="flex items-center gap-2 rounded-[18px] border border-[#143A2B]/12 bg-[#F8F7F0] px-4 py-2.5 text-[13px] font-medium text-[#43564A] self-start">
              <span>Infi is thinking</span>
              <span className="animate-pulse">•••</span>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Suggested Prompts */}
        <section className="mt-5" aria-label="Suggested prompts">
          <p className="text-[13px] font-semibold text-[#43564A]">
            Suggested prompts
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {GUIDE_PROMPT_CHIPS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => handleSend(prompt)}
                className="min-h-[40px] rounded-full border border-[#143A2B]/15 bg-[#F8F7F0] px-3.5 py-2 text-left text-[12.5px] font-medium text-[#143A2B] hover:bg-[#E3EBDD] cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="device-safe-bottom flex shrink-0 items-center gap-2 border-t border-[#143A2B]/10 bg-[#F8F7F0] px-3.5 py-2.5"
      >
        <input
          type="text"
          enterKeyHint="send"
          aria-label="Ask Infi Guide"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Infi anything (demo)..."
          className="min-h-[46px] flex-1 rounded-full border border-[#143A2B]/14 bg-[#F3F1E7] px-4 text-[16px] text-[#18251E] placeholder:text-[#5E6D63]"
        />
        <button
          type="submit"
          aria-label="Send prompt to Infi Guide"
          disabled={!input.trim() || isGuideThinking}
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C9EC50] text-[#0B241A] disabled:opacity-45 cursor-pointer"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
};
