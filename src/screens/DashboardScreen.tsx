import React from 'react';
import { Check, CircleDot, Lock, Sparkles } from 'lucide-react';
import { ProgressSummaryCard } from '@/components/cards';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Button } from '@/components/ui/Primitives';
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
      />

      <main className="device-screen__content px-4 pt-4">
        <div data-guide-target="journey-progress">
          <ProgressSummaryCard
          badgeLabel="Sample progress"
          title="You are building Week 2"
          subtitle={`${completedLessons}/${lessons.length} lessons · ${completedTasks}/${tasks.length} tasks done`}
          progressPct={Math.round((completedLessons / Math.max(1, lessons.length)) * 100)}
          reducedMotion={reducedMotion}
        />
        </div>

        {/* 6-Step Skillinf Path — Prioritized Vertical Stepper */}
        <section className="mt-5" aria-label="Six-step Skillinf journey">
          <h2 className="si-h3 text-[#143A2B]">
            Explore → Certify path
          </h2>
          <ol className="relative mt-3 flex flex-col gap-2">
            {JOURNEY_STAGES.map((stage, idx) => {
              const state = getStageState(idx);
              const isPrimaryActive = state === 'active' && idx === 2;
              return (
                <li
                  key={stage.id}
                  data-guide-target={isPrimaryActive ? 'journey-current-stage' : undefined}
                  className={
                    isPrimaryActive
                      ? 'flex items-start gap-3 rounded-[18px] border border-[#174832] bg-[#FAF8F2] p-3.5'
                      : state === 'completed'
                        ? 'flex items-center gap-3 rounded-[14px] bg-[#E3EBDD]/55 px-3 py-2.5'
                        : 'si-card-neutral flex items-start gap-3 rounded-[16px] p-3'
                  }
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                      state === 'completed'
                        ? 'bg-[#143A2B] text-[#C9EC50]'
                        : state === 'active'
                          ? 'bg-[#C9EC50] text-[#0B241A]'
                          : 'bg-[#E3EBDD] text-[#55645A]'
                    }`}
                    aria-hidden="true"
                  >
                    {state === 'completed' ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : state === 'active' ? (
                      <CircleDot className="h-3.5 w-3.5" />
                    ) : (
                      <Lock className="h-3.5 w-3.5" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[14.5px] font-semibold leading-tight ${
                          state === 'completed' ? 'text-[#43564A]' : 'text-[#143A2B]'
                        }`}
                      >
                        {idx + 1}. {stage.label}
                      </span>
                      <span
                        className={`text-[11.5px] font-semibold ${
                          isPrimaryActive ? 'text-[#1D6844]' : 'text-[#55645A]'
                        }`}
                      >
                        {state === 'completed'
                          ? 'Done'
                          : isPrimaryActive
                            ? 'Current step'
                            : state === 'active'
                              ? 'In progress'
                              : 'Next'}
                      </span>
                    </div>
                    {state !== 'completed' && (
                      <p className="mt-1 text-[13px] leading-snug text-[#43564A]">
                        {stage.shortNote}
                      </p>
                    )}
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
