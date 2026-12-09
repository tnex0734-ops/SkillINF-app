import React from 'react';
import { Check, CircleDot, Lock, Sparkles } from 'lucide-react';
import { InfiCharacter } from '@/components/InfiCharacter';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Button, ProgressBar, StatusBadge } from '@/components/ui/Primitives';
import { JOURNEY_STAGES } from '@/data/mockData';
import { useAppState } from '@/state/AppStateContext';

/* -------------------- 07. Dashboard / Journey Overview ------------------ */
export const DashboardScreen: React.FC = () => {
  const { goBack, navigate, switchTab, lessons, tasks, reviewOutcome, reducedMotion } =
    useAppState();

  const completedLessons = lessons.filter((l) => l.status === 'completed').length;
  const completedTasks = tasks.filter((t) => t.completed).length;

  const getStageState = (idx: number) => {
    if (idx <= 1) return 'completed';
    if (idx === 2 || idx === 3) return 'active';
    if (idx === 4 && reviewOutcome === 'approved') return 'completed';
    if (idx === 4) return 'active';
    if (idx === 5 && reviewOutcome === 'approved') return 'completed';
    return 'upcoming';
  };

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title="Journey Overview"
        subtitle="UI/UX Design Internship (Demo)"
        onOpenGuide={() => navigate('infi-guide')}
      />

      <main className="device-screen__content px-4 pt-4">
        <div className="si-mint-panel flex items-center justify-between gap-3 rounded-[22px] p-4">
          <div className="min-w-0 flex-1">
            <StatusBadge tone="demo">Sample Progress</StatusBadge>
            <h2 className="font-display mt-2 text-[18px] font-bold text-[#143A2B]">
              You are building Week 2
            </h2>
            <p className="mt-0.5 text-[13px] text-[#43564A]">
              {completedLessons}/{lessons.length} lessons · {completedTasks}/{tasks.length} tasks done
            </p>
            <ProgressBar
              value={Math.round((completedLessons / Math.max(1, lessons.length)) * 100)}
              className="mt-2.5"
              reducedMotion={reducedMotion}
            />
          </div>
          <InfiCharacter
            pose="encourage"
            size="md"
            reducedMotion={reducedMotion}
            decorative
          />
        </div>

        {/* 6-Step Skillinf Path */}
        <section className="mt-5" aria-label="Six-step Skillinf journey">
          <h2 className="font-display text-[17px] font-bold text-[#143A2B]">
            Explore → Certify path
          </h2>
          <ol className="mt-3 flex flex-col gap-2.5">
            {JOURNEY_STAGES.map((stage, idx) => {
              const state = getStageState(idx);
              return (
                <li
                  key={stage.id}
                  className="si-ivory-card flex items-start gap-3 rounded-[18px] p-3.5"
                >
                  <span
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      state === 'completed'
                        ? 'bg-[#143A2B] text-[#C9EC50]'
                        : state === 'active'
                          ? 'bg-[#C9EC50] text-[#0B241A]'
                          : 'bg-[#E3EBDD] text-[#55645A]'
                    }`}
                    aria-hidden="true"
                  >
                    {state === 'completed' ? (
                      <Check className="h-4 w-4" />
                    ) : state === 'active' ? (
                      <CircleDot className="h-4 w-4" />
                    ) : (
                      <Lock className="h-3.5 w-3.5" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-[15px] font-bold text-[#143A2B]">
                        {idx + 1}. {stage.label}
                      </span>
                      <span className="text-[11px] font-semibold text-[#43564A]">
                        {state === 'completed'
                          ? 'Done'
                          : state === 'active'
                            ? 'In progress'
                            : 'Next'}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[13px] text-[#43564A]">{stage.shortNote}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <div className="mt-5 flex flex-col gap-2.5 pb-2">
          <Button variant="primary" fullWidth onClick={() => switchTab('my-work')}>
            Open My Work workspace
          </Button>
          <Button variant="secondary" fullWidth onClick={() => navigate('infi-guide')}>
            <Sparkles className="h-4 w-4 text-[#2F6545]" aria-hidden="true" />
            Ask Infi what to do next
          </Button>
        </div>
      </main>
    </div>
  );
};
