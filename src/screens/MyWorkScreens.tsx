import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Clock,
  FileText,
  Hand,
  Link2,
  Lock,
  Maximize2,
  PanelsTopLeft,
  Paperclip,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { LearningTrackCard } from '@/components/cards';
import { InfiCharacter } from '@/components/InfiCharacter';
import { ScreenHeader } from '@/components/ScreenHeader';
import {
  BottomSheet,
  Button,
  FormField,
  ProgressBar,
  SectionHeader,
  StatusBadge,
} from '@/components/ui/Primitives';
import {
  CARD_ART_ASSETS,
  LEARNING_DIAGRAM_ASSETS,
  PROJECT_ART_ASSETS,
  SUBMISSION_ART_ASSETS,
} from '@/data/assets';
import {
  ACTIVE_MODULES,
  INTERNSHIP_PROGRAMS,
  PROJECT_BRIEF_DATA,
  SAMPLE_REVIEWS,
} from '@/data/mockData';
import { useAppState } from '@/state/AppStateContext';
import {
  extractUrlHost,
  SPEC_ALLOWED_EXTENSIONS,
  validateHttpUrl,
  validateLocalFile,
} from '@/utils/formValidation';

/* ------------------------- 12. My Work Overview ------------------------- */
export const MyWorkScreen: React.FC = () => {
  const {
    unreadCount,
    navigate,
    lessons,
    tasks,
    toggleTask,
    reviewOutcome,
  } = useAppState();

  const completedLessons = lessons.filter((l) => l.status === 'completed').length;
  const pct = Math.round((completedLessons / Math.max(1, lessons.length)) * 100);
  const currentLesson =
    lessons.find((l) => l.status === 'current') ?? lessons[lessons.length - 1];
  const reviewData = reviewOutcome === 'pending' ? null : SAMPLE_REVIEWS[reviewOutcome];

  const getTaskIcon = (targetScreen: string) => {
    if (targetScreen === 'lesson-detail') return BookOpen;
    if (targetScreen === 'project-brief') return ClipboardCheck;
    return PanelsTopLeft;
  };

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        title="My Work"
        subtitle="UI/UX Design Internship · Week 2"
        unreadNotifications={unreadCount}
        onOpenNotifications={() => navigate('notifications')}
      />

      <main className="device-screen__content px-4 pt-3.5">
        {/* 1. Active Learning Workspace (Custom 3D UI visual, no mascot, View all lessons link outside card) */}
        <section aria-label="Current learning workspace">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h2 className="text-[14px] font-semibold text-[#0B2B1E]">
              Current workspace
            </h2>
            <button
              type="button"
              onClick={() => navigate('learning-module')}
              className="inline-flex min-h-[36px] items-center gap-1 text-[13px] font-semibold text-[#1D6844] hover:underline cursor-pointer"
            >
              <span>View all lessons</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <article data-guide-target="active-workspace" className="si-card-featured si-dark-surface overflow-hidden rounded-[24px] p-4 min-[375px]:px-[18px] min-[375px]:py-[18px] text-[#F5F2E8]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.03em] text-[#DDF69C]">
              ACTIVE WORKSPACE · WEEK 2
            </p>
            <div className="mt-1.5 flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h3 className="si-h2 text-[#F5F2E8]">
                  {ACTIVE_MODULES[0].title}
                </h3>
                <p className="mt-1 text-[12.5px] text-[#C7D8C0]">
                  {completedLessons} of {lessons.length} lessons completed
                </p>
              </div>

              <div className="h-[74px] w-[96px] min-[380px]:h-[80px] min-[380px]:w-[106px] shrink-0 overflow-hidden rounded-[14px] border border-[#DDF69C]/16 bg-[#0B2B1E]">
                <img
                  src={CARD_ART_ASSETS.learning.designSystemHierarchy}
                  alt="Design systems mobile UI hierarchy 3D visual"
                  width={640}
                  height={480}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#DDF69C]/14 pt-3.5">
              <div className="min-w-[112px] flex-1">
                <div className="mb-1 flex items-center justify-between gap-2 text-[12px] text-[#B9C8B2]">
                  <span>Module progress</span>
                  <span className="font-mono-num shrink-0 font-semibold text-[#DDF69C]">
                    {pct}%
                  </span>
                </div>
                <ProgressBar
                  value={pct}
                  dark
                  label={ACTIVE_MODULES[0].title}
                />
              </div>

              <button
                type="button"
                onClick={() => navigate('lesson-detail', currentLesson?.id)}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#B9ED49] px-3.5 min-[380px]:px-4 text-[13px] min-[380px]:text-[13.5px] font-semibold text-[#071F16] transition-transform duration-150 active:scale-[0.98] hover:bg-[#CEF378] cursor-pointer"
              >
                <span>Continue lesson</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </article>
        </section>

        {/* 2. Project & Review (Elevated directly below Active Workspace) */}
        <section data-guide-target="project-review" className="mt-5" aria-label="Project and Review">
          <SectionHeader title="Project & Review" />
          <div className="si-card-neutral mt-2 overflow-hidden rounded-[20px] divide-y divide-[#0B2B1E]/10">
            <button
              type="button"
              onClick={() => navigate('project-brief')}
              className="flex w-full items-center gap-3 p-3.5 text-left hover:bg-[#E2EBDD]/40 transition-colors cursor-pointer"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#E2EBDD] text-[#143A2B]">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold leading-snug text-[#0B2B1E]">
                  {PROJECT_BRIEF_DATA.title}
                </p>
                <p className="mt-0.5 text-[12px] text-[#435247]">
                  In progress · Week 2 Deliverable
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-0.5 text-[12.5px] font-semibold text-[#1D6844]">
                <span>View</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('review-feedback')}
              className="flex w-full items-center gap-3 p-3.5 text-left hover:bg-[#E2EBDD]/40 transition-colors cursor-pointer"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#F3EAD2] text-[#6D4C0D]">
                <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold leading-snug text-[#0B2B1E]">
                  Review Feedback
                </p>
                <p className="mt-0.5 text-[12px] text-[#435247]">
                  {reviewData
                    ? reviewOutcome === 'approved'
                      ? 'Approved (Sample)'
                      : `${reviewData.whatToImprove.length} updates suggested`
                    : 'Pending review'}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-0.5 text-[12.5px] font-semibold text-[#1D6844]">
                <span>{reviewData ? 'View' : 'Submit'}</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </div>
        </section>

        {/* 3. This Week's Checklist (Semantic icons, zero empty circle placeholders) */}
        <section data-guide-target="weekly-checklist" className="mt-5 pb-2" aria-label="This week’s checklist">
          <SectionHeader
            title="This week’s checklist"
            actionLabel="Journey"
            onAction={() => navigate('dashboard')}
          />
          <div className="mt-2.5 flex flex-col gap-2.5">
            {tasks.map((task) => {
              const SemanticIcon = getTaskIcon(task.targetScreen);
              return (
                <div
                  key={task.id}
                  className="si-card-neutral flex items-center gap-3 rounded-[18px] p-3"
                >
                  <button
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    aria-label={`Mark "${task.title}" ${task.completed ? 'incomplete' : 'complete'}`}
                    aria-pressed={task.completed}
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] transition-colors cursor-pointer ${
                      task.completed
                        ? 'bg-[#143A2B] text-[#B9ED49]'
                        : 'bg-[#E2EBDD] text-[#143A2B] hover:bg-[#D2DFC9]'
                    }`}
                  >
                    {task.completed ? (
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <SemanticIcon className="h-5 w-5" aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate(task.targetScreen, task.targetId)}
                    className="flex min-w-0 flex-1 items-center justify-between gap-2 text-left cursor-pointer"
                  >
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-[13.5px] font-semibold leading-snug ${
                          task.completed
                            ? 'text-[#55645A] line-through'
                            : 'text-[#0B2B1E]'
                        }`}
                      >
                        {task.title}
                      </p>
                      <p className="mt-0.5 text-[12px] text-[#435247]">
                        {task.completed ? 'Completed' : task.meta}
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[#55645A]" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};

/* ------------------------- 13. Learning Module -------------------------- */
export const LearningModuleScreen: React.FC = () => {
  const { goBack, lessons, navigate, reducedMotion } = useAppState();
  const completedCount = lessons.filter((l) => l.status === 'completed').length;
  const currentLesson =
    lessons.find((l) => l.status === 'current') ?? lessons[lessons.length - 1];

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title="Module 2"
        subtitle={ACTIVE_MODULES[0].title}
      />

      <main className="device-screen__content px-4 pt-3">
        <div data-guide-target="module-progress" className="si-mint-panel rounded-[22px] p-4">
          <p className="text-[12px] font-semibold text-[#2F6545]">
            {ACTIVE_MODULES[0].weekLabel}
          </p>
          <p className="mt-1 text-[14px] leading-relaxed text-[#18251E]">
            {ACTIVE_MODULES[0].description}
          </p>
          <div className="mt-3 flex items-center justify-between text-[12px] font-semibold text-[#143A2B]">
            <span>Completion</span>
            <span className="font-mono-num">
              {completedCount}/{lessons.length} lessons
            </span>
          </div>
          <ProgressBar
            value={Math.round((completedCount / Math.max(1, lessons.length)) * 100)}
            className="mt-1.5"
            reducedMotion={reducedMotion}
          />
        </div>

        <ol data-guide-target="lesson-list" className="mt-4 flex flex-col gap-2.5 pb-2">
          {lessons.map((lesson, idx) => {
            const isCompleted = lesson.status === 'completed';
            const isCurrent = lesson.status === 'current';
            return (
              <li key={lesson.id}>
                <button
                  type="button"
                  onClick={() => navigate('lesson-detail', lesson.id)}
                  className={`si-hover-lift flex w-full items-start gap-3 rounded-[20px] border p-4 text-left cursor-pointer ${
                    isCurrent
                      ? 'border-[#143A2B] bg-[#F8F7F0] shadow-[0_10px_26px_rgba(16,48,34,0.09)]'
                      : 'border-[#143A2B]/12 bg-[#F8F7F0]'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                      isCompleted
                        ? 'bg-[#143A2B] text-[#C9EC50]'
                        : isCurrent
                          ? 'bg-[#C9EC50] text-[#0B241A]'
                          : 'bg-[#E3EBDD] text-[#55645A]'
                    }`}
                    aria-hidden="true"
                  >
                    {isCompleted ? (
                      <Check className="h-4 w-4" />
                    ) : isCurrent ? (
                      <BookOpen className="h-4 w-4" />
                    ) : (
                      <Lock className="h-4 w-4" />
                    )}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-num text-[11.5px] font-semibold text-[#43564A]">
                        Lesson {idx + 1} · {lesson.durationMinutes} min
                      </span>
                      {isCurrent ? (
                        <StatusBadge tone="lime">Up next</StatusBadge>
                      ) : (
                        <span
                          className={`text-[11.5px] font-semibold ${
                            isCompleted ? 'text-[#1D6844]' : 'text-[#55645A]'
                          }`}
                        >
                          {isCompleted ? 'Completed' : 'Previewable'}
                        </span>
                      )}
                    </div>
                    <h2 className="font-display mt-1.5 text-[15.5px] font-bold text-[#143A2B]">
                      {lesson.title}
                    </h2>
                    <p className="mt-1 text-[13px] text-[#43564A]">{lesson.summary}</p>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-3 pb-2">
          <Button
            variant="primary"
            fullWidth
            onClick={() => navigate('lesson-detail', currentLesson?.id)}
          >
            Open {currentLesson?.status === 'completed' ? 'lesson' : 'next lesson'}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        {/* Unstarted Learning Track Card (Clean exploration without 0% bar clutter) */}
        <section className="mt-5 pb-2" aria-label="Explore next learning track">
          <SectionHeader title="Explore another guided track" />
          <div className="mt-2.5">
            <LearningTrackCard
              title={INTERNSHIP_PROGRAMS[1].title}
              description={INTERNSHIP_PROGRAMS[1].outcome}
              durationWeeks={INTERNSHIP_PROGRAMS[1].durationWeeks}
              artworkSrc={CARD_ART_ASSETS.learning.guidedTracks}
              onExplore={() => navigate('internship-detail', INTERNSHIP_PROGRAMS[1].id)}
              reducedMotion={reducedMotion}
            />
          </div>
        </section>
      </main>
    </div>
  );
};

/* -------------------------- 14. Lesson Detail --------------------------- */
const LESSON_ICON_MAP = {
  'safe-area': ShieldCheck,
  thumb: Hand,
  touch: Maximize2,
  contrast: PanelsTopLeft,
  badge: ClipboardCheck,
  state: BookOpen,
} as const;

export const LessonDetailScreen: React.FC<{ lessonId?: string }> = ({ lessonId }) => {
  const { goBack, lessons, completeLesson, navigate, openInfiSheet, reducedMotion } = useAppState();
  const lessonIndex = Math.max(
    0,
    lessons.findIndex((l) => (lessonId ? l.id === lessonId : l.status === 'current')),
  );
  const lesson = lessons[lessonIndex] ?? lessons[0];
  const nextLesson = lessons[lessonIndex + 1];

  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [showWhy, setShowWhy] = useState(false);
  const isCompleted = lesson.status === 'completed';
  const progressPct = Math.round(((lessonIndex + (isCompleted ? 1 : 0.45)) / Math.max(1, lessons.length)) * 100);

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title="Lesson"
        subtitle={`${lesson.durationMinutes} min · Lesson ${lessonIndex + 1} of ${lessons.length}`}
      />
      <div className="px-4 pb-1">
        <ProgressBar
          value={progressPct}
          label={`Lesson ${lessonIndex + 1} of ${lessons.length}`}
          reducedMotion={reducedMotion}
        />
      </div>

      <main className="device-screen__content flex-1 px-4 pt-3 pb-6">
        {/* Active lesson state & editorial title */}
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge tone={isCompleted ? 'success' : 'lime'}>
            {isCompleted ? 'Completed' : 'Active lesson'}
          </StatusBadge>
        </div>

        <h1 className="font-editorial mt-2 text-[28px] font-normal leading-[1.1] tracking-[-0.02em] text-[#0B2B1E]">
          {lesson.title}
        </h1>

        {/* Concise learning objective (1–2 sentences) */}
        <p className="mt-2 text-[14.5px] leading-[1.55] text-[#435247]">
          {lesson.learningObjective ?? lesson.summary}
        </p>

        {/* Single explanatory visual diagram with HTML/React legend labels */}
        <figure
          data-guide-target="lesson-content"
          className="mt-4 overflow-hidden rounded-[20px] border border-[#0B2B1E]/10 bg-[#E6EFE4]/75 p-3"
          aria-label="Mobile safe-area and touch-target diagram"
        >
          <img
            src={LEARNING_DIAGRAM_ASSETS.mobileLayoutSafeAreas}
            alt="Diagram illustrating top safe-area clearance, card spacing bounds, and a 48px primary button in the lower thumb zone."
            width={900}
            height={620}
            className="mx-auto max-h-[172px] w-full object-contain"
          />
          <figcaption className="mt-2.5 grid grid-cols-3 gap-1.5 text-center text-[12px] font-medium text-[#1D6844]">
            <span className="rounded-full bg-[#F9F7F0] px-2 py-1">Safe-area inset</span>
            <span className="rounded-full bg-[#F9F7F0] px-2 py-1">Thumb reach</span>
            <span className="rounded-full bg-[#F9F7F0] px-2 py-1">≥48px target</span>
          </figcaption>
        </figure>

        {/* Three distinct Key Ideas */}
        <section data-guide-target="lesson-key-points" className="mt-4" aria-label="Key ideas">
          <h2 className="si-h4 text-[#0B2B1E]">Key ideas</h2>
          <div className="mt-2 flex flex-col gap-2">
            {(lesson.keyIdeas ?? []).map((idea) => {
              const Icon = LESSON_ICON_MAP[idea.icon] ?? BookOpen;
              return (
                <article
                  key={idea.id}
                  className="flex items-start gap-3 rounded-[16px] border border-[#0B2B1E]/10 bg-[#FBFAF4] px-3.5 py-3"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-[#E6EFE4] text-[#1D6844]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[14px] font-semibold leading-[1.3] text-[#0B2B1E]">
                      {idea.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] leading-[1.45] text-[#435247]">
                      {idea.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Single practical comparison callout + inline Ask Infi */}
        {lesson.exampleCallout && (
          <section
            className="mt-4 rounded-[18px] border border-[#0B2B1E]/10 bg-[#FBFAF4] p-3.5"
            aria-label={lesson.exampleCallout.title}
          >
            <h2 className="si-h4 text-[#0B2B1E]">{lesson.exampleCallout.title}</h2>
            <div className="mt-2.5 flex flex-col gap-2">
              <div className="flex items-start gap-2 rounded-[12px] bg-[#E6EFE4]/70 px-3 py-2 text-[13px] text-[#0B2B1E]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D6844]" aria-hidden="true" />
                <div>
                  <span className="font-semibold">{lesson.exampleCallout.goodLabel}: </span>
                  <span className="text-[#435247]">{lesson.exampleCallout.goodDetail}</span>
                </div>
              </div>
              <div className="flex items-start gap-2 rounded-[12px] bg-[#F3EAD2]/65 px-3 py-2 text-[13px] text-[#6D4C0D]">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <div>
                  <span className="font-semibold">{lesson.exampleCallout.avoidLabel}: </span>
                  <span className="text-[#5C4415]">{lesson.exampleCallout.avoidDetail}</span>
                </div>
              </div>
            </div>

            {lesson.exampleCallout.whyItMatters && (
              <div className="mt-2.5">
                <button
                  type="button"
                  aria-expanded={showWhy}
                  onClick={() => setShowWhy((v) => !v)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-semibold text-[#1D6844] cursor-pointer"
                >
                  <span>Why it matters</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-150 ${showWhy ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                {showWhy && (
                  <p className="mt-1 rounded-[12px] bg-[#F5F2E8] px-3 py-2 text-[13px] leading-[1.5] text-[#435247]">
                    {lesson.exampleCallout.whyItMatters}
                  </p>
                )}
              </div>
            )}
          </section>
        )}

        {/* Inline non-overlapping Ask Infi action */}
        <div className="mt-3 flex items-center justify-between gap-2 rounded-[16px] border border-[#0B2B1E]/10 bg-[#E6EFE4]/75 px-3.5 py-2">
          <span className="text-[13px] font-medium text-[#0B2B1E]">Stuck on this layout principle?</span>
          <button
            type="button"
            onClick={() => openInfiSheet(`Explain "${lesson.title}" in simpler words.`)}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full bg-[#0B2B1E] px-3.5 text-[12.5px] font-semibold text-[#B9ED49] hover:bg-[#123D2C] cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Ask Infi
          </button>
        </div>

        {/* Quick Self-check */}
        <section className="si-ivory-card mt-4 rounded-[18px] p-3.5" aria-label="Quick self-check">
          <p className="text-[12.5px] font-semibold text-[#1D6844]">Quick check</p>
          <p className="mt-0.5 text-[14px] font-semibold text-[#0B2B1E]">
            {lesson.selfCheckQuestion}
          </p>
          <div className="mt-2.5 flex flex-col gap-2">
            {lesson.selfCheckOptions.map((opt, idx) => {
              const picked = selectedChoice === idx;
              const isCorrect = idx === lesson.selfCheckCorrectIndex;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSelectedChoice(idx)}
                  aria-pressed={picked}
                  className={`min-h-[44px] rounded-[12px] border px-3 py-2 text-left text-[13px] font-medium transition-colors cursor-pointer ${
                    picked
                      ? isCorrect
                        ? 'border-[#1D6844] bg-[#DFF0D3] text-[#0B2B1E]'
                        : 'border-[#7F2F23]/35 bg-[#F4E4DF] text-[#7F2F23]'
                      : 'border-[#0B2B1E]/12 bg-[#F5F2E8] text-[#18251E]'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {selectedChoice !== null && (
            <p className="mt-2 text-[12.5px] font-medium text-[#1D6844]">
              {selectedChoice === lesson.selfCheckCorrectIndex
                ? 'Correct — clear safe-area margins keep actions accessible.'
                : 'Not quite — aim for unobstructed targets above floating bars.'}
            </p>
          )}
        </section>
      </main>

      {/* Non-overlapping sticky footer above FloatingNav */}
      <div data-guide-target="lesson-next" className="shrink-0 border-t border-[#0B2B1E]/10 bg-[#F3F1E7]/96 px-4 pt-2.5 pb-[calc(82px+env(safe-area-inset-bottom,0px))]">
        <Button
          variant={isCompleted && !nextLesson ? 'secondary' : 'primary'}
          fullWidth
          onClick={() => {
            if (!isCompleted) {
              completeLesson(lesson.id);
            }
            if (nextLesson) {
              navigate('lesson-detail', nextLesson.id);
            } else {
              navigate('learning-module');
            }
          }}
        >
          <span>
            {isCompleted
              ? nextLesson
                ? 'Next lesson'
                : 'Back to module'
              : nextLesson
                ? 'Complete & next lesson'
                : 'Mark lesson complete'}
          </span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
};

/* -------------------------- 15. Project Brief --------------------------- */
export const ProjectBriefScreen: React.FC = () => {
  const { goBack, navigate, reviewOutcome, openInfiSheet, reducedMotion } = useAppState();
  const [sampleOpen, setSampleOpen] = useState(false);

  const activeReview =
    reviewOutcome === 'pending' ? null : SAMPLE_REVIEWS[reviewOutcome];
  const feedbackSubtitle = activeReview
    ? reviewOutcome === 'approved'
      ? 'Approved (Sample)'
      : `${activeReview.whatToImprove.length} updates suggested`
    : 'Pending review — submit work first';

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title="Project Brief"
        subtitle={`${PROJECT_BRIEF_DATA.programTitle} · ${PROJECT_BRIEF_DATA.weekLabel}`}
      />

      <main className="device-screen__content flex-1 px-4 pt-3 pb-6">
        {/* 1. Compact Header Card + Single Workspace Illustration + 1-Sentence Objective */}
        <article data-guide-target="project-objective" className="si-card-featured si-dark-surface overflow-hidden rounded-[22px] border border-[#B9ED49]/18 bg-[#0B2B1E] p-4 text-[#F5F2E8]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <StatusBadge tone="lime">{PROJECT_BRIEF_DATA.weekLabel}</StatusBadge>
                <span className="text-[12px] font-medium text-[#C7D8C0]">
                  {PROJECT_BRIEF_DATA.statusLabel}
                </span>
              </div>
              <h1 className="font-editorial mt-1.5 text-[24px] leading-[1.12] text-[#F5F2E8]">
                {PROJECT_BRIEF_DATA.title}
              </h1>
            </div>
            <div className="h-[68px] w-[96px] shrink-0 overflow-hidden rounded-[12px] border border-[#DDF69C]/16 bg-[#E6EFE4]">
              <img
                src={PROJECT_ART_ASSETS.briefWorkspace}
                alt="Mobile workspace wireframe reference illustration"
                width={192}
                height={136}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <p className="mt-2 text-[13.5px] leading-[1.48] text-[#D4E1CD]">
            {PROJECT_BRIEF_DATA.scope}
          </p>
        </article>

        {/* 2. Required Deliverables Checklist with Honest Item Statuses */}
        <section data-guide-target="project-deliverables" className="mt-4" aria-label="Required deliverables">
          <h2 className="si-h4 text-[#0B2B1E]">Required deliverables</h2>
          <div className="mt-2 divide-y divide-[#0B2B1E]/10 rounded-[18px] border border-[#0B2B1E]/10 bg-[#FBFAF4]">
            {PROJECT_BRIEF_DATA.deliverables.map((item) => {
              const isReady = item.status === 'Ready';
              return (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-3 px-3.5 py-3"
                >
                  <div className="flex min-w-0 items-start gap-2.5">
                    {isReady ? (
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1D6844]"
                        aria-hidden="true"
                      />
                    ) : (
                      <Clock
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#6D4C0D]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="text-[13.5px] leading-[1.4] text-[#18251E]">
                      {item.label}
                    </span>
                  </div>
                  <span
                    className={
                      isReady
                        ? 'shrink-0 rounded-full bg-[#E6EFE4] px-2.5 py-0.5 text-[12px] font-semibold text-[#1D6844]'
                        : 'shrink-0 rounded-full bg-[#F3EAD2] px-2.5 py-0.5 text-[12px] font-semibold text-[#6D4C0D]'
                    }
                  >
                    {item.status}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. Scannable Acceptance Criteria / Rubric (No nested cards-in-cards) */}
        <section data-guide-target="project-rubric" className="mt-4" aria-label="Acceptance criteria">
          <h2 className="si-h4 text-[#0B2B1E]">Acceptance criteria</h2>
          <div className="mt-2 divide-y divide-[#0B2B1E]/10 rounded-[18px] border border-[#0B2B1E]/10 bg-[#E6EFE4]/55">
            {PROJECT_BRIEF_DATA.rubric.map((r) => (
              <div key={r.criterion} className="px-3.5 py-3">
                <p className="text-[13.5px] font-semibold text-[#0B2B1E]">{r.criterion}</p>
                <p className="mt-0.5 text-[13px] leading-[1.4] text-[#435247]">{r.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Secondary Resources Row Group (View sample + Review feedback) */}
        <section className="mt-4 pb-2" aria-label="Examples and feedback">
          <div className="flex items-center justify-between gap-2">
            <h2 className="si-h4 text-[#0B2B1E]">Examples & feedback</h2>
            <button
              type="button"
              onClick={() => openInfiSheet('Give me project guidance for Mobile Learning Workspace Flow.')}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-full px-2.5 text-[12.5px] font-semibold text-[#1D6844] hover:bg-[#E2EBDD] cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Ask Infi
            </button>
          </div>

          <div className="mt-1.5 divide-y divide-[#0B2B1E]/10 overflow-hidden rounded-[18px] border border-[#0B2B1E]/10 bg-[#FBFAF4]">
            <button
              type="button"
              onClick={() => setSampleOpen(true)}
              className="flex min-h-[54px] w-full items-center gap-3 px-3.5 py-3 text-left hover:bg-[#E6EFE4]/45 transition-colors cursor-pointer"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-[#E6EFE4] text-[#1D6844]">
                <FileText className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold text-[#0B2B1E]">View sample</p>
                <p className="text-[12px] text-[#536258]">Inspect expected screen flow & states</p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#536258]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => navigate('review-feedback')}
              className="flex min-h-[54px] w-full items-center gap-3 px-3.5 py-3 text-left hover:bg-[#E6EFE4]/45 transition-colors cursor-pointer"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-[#F3EAD2] text-[#6D4C0D]">
                <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold text-[#0B2B1E]">Review feedback</p>
                <p className="text-[12px] text-[#536258]">{feedbackSubtitle}</p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#536258]" aria-hidden="true" />
            </button>
          </div>
        </section>
      </main>

      {/* Persistent non-overlapping Primary Action Footer */}
      <div className="shrink-0 border-t border-[#0B2B1E]/10 bg-[#F3F1E7]/96 px-4 pt-2.5 pb-[calc(82px+env(safe-area-inset-bottom,0px))]">
        <Button
          variant="primary"
          fullWidth
          onClick={() => navigate('project-submission')}
        >
          <span>Submit project</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>

      <BottomSheet
        open={sampleOpen}
        onOpenChange={setSampleOpen}
        title="Sample Deliverable Structure"
        description="Week 2 reference checklist (Demo)"
        reducedMotion={reducedMotion}
      >
        <div className="flex flex-col gap-3">
          <div className="overflow-hidden rounded-[16px] border border-[#0B2B1E]/10 bg-[#E6EFE4]/60 p-3">
            <img
              src={PROJECT_ART_ASSETS.briefWorkspace}
              alt="Sample mobile deliverable layout"
              width={1200}
              height={660}
              className="max-h-[150px] w-full object-contain"
            />
          </div>
          <p className="text-[13.5px] leading-[1.5] text-[#435247]">
            {PROJECT_BRIEF_DATA.sampleSummary}
          </p>
          <Button variant="primary" fullWidth onClick={() => setSampleOpen(false)}>
            Got it
          </Button>
        </div>
      </BottomSheet>
    </div>
  );
};

/* ------------------------ 16. Project Submission ------------------------ */
type UploadVisualState = 'empty' | 'uploading' | 'uploaded' | 'error';

export const ProjectSubmissionScreen: React.FC = () => {
  const { goBack, submission, submitProject, navigate, reducedMotion } = useAppState();
  const [repoOrDesignUrl, setRepoOrDesignUrl] = useState(submission.repoOrDesignUrl);
  const [demoUrl, setDemoUrl] = useState(submission.demoUrl);
  const [attachmentName, setAttachmentName] = useState(submission.attachmentName);
  const [attachmentSizeLabel, setAttachmentSizeLabel] = useState(
    submission.attachmentSizeLabel ?? '',
  );
  const [uploadState, setUploadState] = useState<UploadVisualState>(
    submission.attachmentName ? 'uploaded' : 'empty',
  );
  const [uploadProgress, setUploadProgress] = useState<number>(
    submission.attachmentName ? 100 : 0,
  );
  const [uploadError, setUploadError] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [reflection, setReflection] = useState(submission.reflection);
  const [touched, setTouched] = useState({
    repo: false,
    demo: false,
    reflection: false,
  });
  const [submittedDone, setSubmittedDone] = useState(false);

  const repoInputRef = useRef<HTMLInputElement | null>(null);
  const demoInputRef = useRef<HTMLInputElement | null>(null);
  const reflectionRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const uploadTimersRef = useRef<number[]>([]);

  const clearUploadTimers = () => {
    uploadTimersRef.current.forEach((id) => window.clearTimeout(id));
    uploadTimersRef.current = [];
  };

  useEffect(() => {
    return () => clearUploadTimers();
  }, []);

  const repoError = touched.repo
    ? validateHttpUrl(repoOrDesignUrl, {
        required: true,
        label: 'Figma or repository URL',
      })
    : undefined;
  const demoError = touched.demo
    ? validateHttpUrl(demoUrl, {
        required: false,
        label: 'preview URL',
      })
    : undefined;
  const trimmedReflection = reflection.trim();
  const reflectionError =
    touched.reflection && trimmedReflection.length < 10
      ? 'Write at least 10 characters explaining your design decisions.'
      : undefined;

  const repoHost = extractUrlHost(repoOrDesignUrl);
  const demoHost = extractUrlHost(demoUrl);

  const beginSimulatedUpload = (name: string, sizeLabel: string) => {
    clearUploadTimers();
    setUploadError('');
    setAttachmentName(name);
    setAttachmentSizeLabel(sizeLabel);
    if (reducedMotion) {
      setUploadProgress(100);
      setUploadState('uploaded');
      return;
    }
    setUploadState('uploading');
    setUploadProgress(24);
    const t1 = window.setTimeout(() => setUploadProgress(72), 140);
    const t2 = window.setTimeout(() => {
      setUploadProgress(100);
      setUploadState('uploaded');
    }, 320);
    uploadTimersRef.current = [t1, t2];
  };

  const handlePickedFile = (file: File) => {
    const validation = validateLocalFile(file, SPEC_ALLOWED_EXTENSIONS);
    if (!validation.ok) {
      clearUploadTimers();
      setAttachmentName('');
      setAttachmentSizeLabel('');
      setUploadProgress(0);
      setUploadError(validation.error);
      setUploadState('error');
      return;
    }

    beginSimulatedUpload(file.name, validation.sizeLabel);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Reset input value so selecting the same file again triggers onChange cleanly.
    event.target.value = '';
    if (!file) return;
    handlePickedFile(file);
  };

  const handleRemoveFile = () => {
    clearUploadTimers();
    setAttachmentName('');
    setAttachmentSizeLabel('');
    setUploadProgress(0);
    setUploadError('');
    setUploadState('empty');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextRepoErr = validateHttpUrl(repoOrDesignUrl, {
      required: true,
      label: 'Figma or repository URL',
    });
    const nextDemoErr = validateHttpUrl(demoUrl, {
      required: false,
      label: 'preview URL',
    });
    const nextReflectionErr =
      trimmedReflection.length < 10
        ? 'Write at least 10 characters explaining your design decisions.'
        : undefined;

    setTouched({ repo: true, demo: true, reflection: true });

    if (nextRepoErr) {
      repoInputRef.current?.focus();
      return;
    }
    if (nextDemoErr) {
      demoInputRef.current?.focus();
      return;
    }
    if (nextReflectionErr) {
      reflectionRef.current?.focus();
      return;
    }
    if (uploadState === 'uploading') {
      return;
    }

    submitProject({
      projectId: submission.projectId,
      title: submission.title,
      repoOrDesignUrl: repoOrDesignUrl.trim(),
      demoUrl: demoUrl.trim(),
      attachmentName: uploadState === 'uploaded' ? attachmentName : '',
      attachmentSizeLabel: uploadState === 'uploaded' ? attachmentSizeLabel : '',
      reflection: trimmedReflection,
      submittedAt: 'Submitted just now (Demo)',
    });
    setSubmittedDone(true);
  };

  const inputBaseClass =
    'min-h-[48px] w-full min-w-0 rounded-[14px] border bg-[#F8F7F0] px-3.5 text-[16px] text-[#18251E] overflow-hidden text-ellipsis focus:outline-none focus-visible:ring-2 focus-visible:ring-[#143A2B]';

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title="Submit your project"
        subtitle="Share your work for review"
      />

      <main className="device-screen__content flex-1 min-h-0 overflow-x-hidden px-4 pt-3 pb-4">
        {submittedDone ? (
          <div className="si-ivory-card flex flex-col items-center rounded-[26px] p-5 text-center">
            <InfiCharacter
              pose="celebrate"
              size="lg"
              reducedMotion={reducedMotion}
              decorative
            />
            <StatusBadge tone="success" className="mt-3">
              Submitted (Demo)
            </StatusBadge>
            <h2 className="si-editorial-h1 mt-2.5 text-[#0B2B1E]">
              Project sent for review
            </h2>
            <p className="mt-1.5 text-[14px] leading-[1.45] text-[#43564A]">
              Your prototype link and reflection are saved in this local session. Inspect the
              sample review rubric next.
            </p>

            <div className="mt-4 w-full rounded-[16px] border border-[#0B2B1E]/10 bg-[#E6EFE4]/55 p-3 text-left">
              <div className="flex items-center gap-2 text-[12px] font-semibold text-[#143A2B]">
                <Link2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="min-w-0 truncate">
                  {repoHost ? `${repoHost} link attached` : 'Deliverable link attached'}
                </span>
              </div>
              {uploadState === 'uploaded' && attachmentName && (
                <div className="mt-1.5 flex items-center gap-2 text-[12px] text-[#435247]">
                  <Paperclip className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 truncate">
                    {attachmentName}
                    {attachmentSizeLabel ? ` · ${attachmentSizeLabel}` : ''}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-5 flex w-full flex-col gap-2.5">
              <Button
                variant="primary"
                fullWidth
                onClick={() => navigate('review-feedback')}
              >
                View review feedback
              </Button>
              <Button
                variant="secondary"
                fullWidth
                onClick={() => setSubmittedDone(false)}
              >
                Edit submission
              </Button>
            </div>
          </div>
        ) : (
          <form
            id="project-submission-form"
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-4 pb-2"
          >
            {/* Context Milestone Strip */}
            <div className="si-mint-panel flex items-center justify-between gap-2 rounded-[16px] px-3.5 py-2.5">
              <div className="min-w-0 flex-1">
                <p className="text-[12px] font-semibold tracking-wider text-[#2F6545] uppercase">
                  {PROJECT_BRIEF_DATA.weekLabel} milestone
                </p>
                <p className="truncate text-[13.5px] font-semibold text-[#0B2B1E]">
                  {submission.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('project-brief')}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-full border border-[#143A2B]/14 bg-[#F8F7F0] px-3 text-[12.5px] font-semibold text-[#143A2B] hover:bg-[#E3EBDD] cursor-pointer"
              >
                <span>Brief</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* 1. Primary Link */}
            <div data-guide-target="submission-details">
              <FormField
                id="proj-link"
                label="Figma or repository URL *"
                error={repoError}
                hint={
                  !repoError && repoHost
                    ? `Valid https link · ${repoHost}`
                    : 'Required · Full URL starting with https:// or http://'
                }
              >
                <input
                  ref={repoInputRef}
                  id="proj-link"
                  type="url"
                  inputMode="url"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  required
                  aria-invalid={Boolean(repoError)}
                  aria-describedby={repoError ? 'proj-link-error' : 'proj-link-hint'}
                  value={repoOrDesignUrl}
                  onChange={(e) => setRepoOrDesignUrl(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, repo: true }))}
                  placeholder="https://figma.com/file/..."
                  className={`${inputBaseClass} ${
                    repoError ? 'border-[#7F2F23]/65' : 'border-[#143A2B]/18'
                  }`}
                />
              </FormField>
            </div>

            {/* 2. Optional Interactive Preview Link */}
            <FormField
              id="proj-demo"
              label="Interactive preview URL (optional)"
              error={demoError}
              hint={
                !demoError && demoHost
                  ? `Preview link ready · ${demoHost}`
                  : 'Optional · Live Vercel preview or prototype link'
              }
            >
              <input
                ref={demoInputRef}
                id="proj-demo"
                type="url"
                inputMode="url"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                aria-invalid={Boolean(demoError)}
                aria-describedby={demoError ? 'proj-demo-error' : 'proj-demo-hint'}
                value={demoUrl}
                onChange={(e) => setDemoUrl(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, demo: true }))}
                placeholder="https://preview.example.com/..."
                className={`${inputBaseClass} ${
                  demoError ? 'border-[#7F2F23]/65' : 'border-[#143A2B]/18'
                }`}
              />
            </FormField>

            {/* 3. Supporting file attachment card: native mobile picker + progressive pointer drop */}
            <section
              data-guide-target="submission-upload"
              aria-label="Supporting specs attachment"
              onDragOver={(e) => {
                e.preventDefault();
                if (!dragActive) setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                const droppedFile = e.dataTransfer?.files?.[0];
                if (droppedFile) handlePickedFile(droppedFile);
              }}
              className={`rounded-[20px] border p-4 transition-colors ${
                uploadState === 'error'
                  ? 'border-[#7F2F23]/40 bg-[#F7ECE8]'
                  : dragActive
                    ? 'border-[#1D6844] bg-[#E3EBDD]/85'
                    : 'border-[#0B2B1E]/12 bg-[#FAF9F2]'
              }`}
            >
              <input
                ref={fileInputRef}
                id="proj-file-upload"
                type="file"
                accept={SPEC_ALLOWED_EXTENSIONS.join(',')}
                className="hidden"
                aria-hidden="true"
                tabIndex={-1}
                onChange={handleFileChange}
              />

              {uploadState === 'empty' && (
                <div>
                  <div className="flex items-center gap-3.5 min-[390px]:gap-4">
                    <div className="flex h-[76px] w-[90px] min-[390px]:h-[84px] min-[390px]:w-[100px] shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-[#0B2B1E]/8 bg-[#E3EBDD]/65 p-1.5">
                      <img
                        src={SUBMISSION_ART_ASSETS.uploadIllustration}
                        alt=""
                        aria-hidden="true"
                        width={720}
                        height={460}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-[14px] font-semibold leading-tight text-[#0B2B1E]">
                          Supporting file
                        </p>
                        <span className="inline-flex items-center rounded-full border border-[#0B2B1E]/10 bg-[#F3F1E7] px-2 py-0.5 text-[11px] font-medium leading-none text-[#536258]">
                          Optional
                        </span>
                      </div>
                      <p className="mt-1 text-[12.5px] leading-[1.35] text-[#35463B]">
                        Add a brief, PDF or design reference.
                      </p>
                      <p className="mt-1 text-[12px] leading-[1.3] text-[#536258]">
                        PDF, FIG, ZIP or PNG · Up to 10 MB
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#0B2B1E]/8 pt-3">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#0B2B1E] px-4 text-[13px] font-semibold text-[#F5F2E8] transition-colors hover:bg-[#143A2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#143A2B]"
                    >
                      <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Choose file</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        beginSimulatedUpload('mobile-workspace-specs.pdf', '420 KB')
                      }
                      aria-label="Use sample PDF file (Demo)"
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#0B2B1E]/16 bg-[#F3F1E7] px-3.5 text-[12.5px] font-semibold text-[#143A2B] transition-colors hover:bg-[#E3EBDD]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#143A2B]"
                    >
                      Use sample PDF (Demo)
                    </button>
                  </div>
                </div>
              )}

              {uploadState === 'uploading' && (
                <div>
                  <div className="flex items-center justify-between gap-2.5">
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-semibold text-[#0B2B1E]">
                        Preparing local attachment (Demo)…
                      </p>
                      <p
                        title={attachmentName}
                        className="font-mono-num truncate text-[12px] text-[#43564A]"
                      >
                        {attachmentName} · {attachmentSizeLabel}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveFile}
                      className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center rounded-full border border-[#0B2B1E]/12 bg-[#F3F1E7] px-3 text-[12px] font-semibold text-[#143A2B] hover:bg-[#E3EBDD]/70"
                    >
                      Cancel
                    </button>
                  </div>
                  <ProgressBar
                    value={uploadProgress}
                    label="Local file preparation progress"
                    className="mt-2.5"
                    reducedMotion={reducedMotion}
                  />
                </div>
              )}

              {uploadState === 'uploaded' && (
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#0B2B1E] text-[#B9ED49]">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        title={attachmentName}
                        className="truncate text-[13.5px] font-semibold text-[#0B2B1E]"
                      >
                        {attachmentName}
                      </p>
                      <p className="mt-0.5 text-[12px] text-[#43564A]">
                        {attachmentSizeLabel || 'Ready'} · Added locally (Demo)
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleRemoveFile}
                    aria-label={`Remove ${attachmentName}`}
                    className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#0B2B1E]/14 bg-[#F3F1E7] text-[#143A2B] transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#143A2B]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}

              {uploadState === 'error' && (
                <div>
                  <div className="flex items-start gap-2.5 text-[#7F2F23]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[13.5px] font-semibold">File couldn’t be attached</p>
                      <p className="mt-0.5 break-words text-[12px] leading-[1.4]">{uploadError}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#7F2F23]/25 bg-[#FAF8F2] px-3.5 text-[12.5px] font-semibold text-[#7F2F23] hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7F2F23]"
                    >
                      Try another file
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        beginSimulatedUpload('mobile-workspace-specs.pdf', '420 KB')
                      }
                      aria-label="Use sample PDF file (Demo)"
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#0B2B1E]/14 bg-[#FAF8F2] px-3 text-[12px] font-semibold text-[#143A2B] hover:bg-white"
                    >
                      Use sample PDF (Demo)
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* 4. Reflection & Reviewer Note */}
            <FormField
              id="proj-reflection"
              label="Reviewer note / reflection *"
              error={reflectionError}
              hint={`${trimmedReflection.length} / 300 chars · Min 10 characters`}
            >
              <textarea
                ref={reflectionRef}
                id="proj-reflection"
                rows={3}
                maxLength={300}
                required
                aria-invalid={Boolean(reflectionError)}
                aria-describedby={
                  reflectionError ? 'proj-reflection-error' : 'proj-reflection-hint'
                }
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, reflection: true }))}
                placeholder="Summarise spacing choices, edge cases tested, and one question for your reviewer..."
                className={`min-h-[92px] w-full resize-none rounded-[14px] border bg-[#F8F7F0] p-3 text-[16px] leading-[1.45] text-[#18251E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#143A2B] ${
                  reflectionError ? 'border-[#7F2F23]/65' : 'border-[#143A2B]/18'
                }`}
              />
            </FormField>
          </form>
        )}
      </main>

      {!submittedDone && (
        <div data-guide-target="submission-submit" className="shrink-0 border-t border-[#0B2B1E]/10 bg-[#F3F1E7]/96 px-4 pt-2.5 pb-[calc(82px+env(safe-area-inset-bottom,0px))]">
          <Button
            type="submit"
            form="project-submission-form"
            variant="primary"
            fullWidth
            disabled={uploadState === 'uploading'}
          >
            {uploadState === 'uploading' ? 'Uploading local file…' : 'Submit for review'}
          </Button>
        </div>
      )}
    </div>
  );
};

/* ------------------------- 17. Review Feedback -------------------------- */
export const ReviewFeedbackScreen: React.FC = () => {
  const { goBack, reviewOutcome, setReviewOutcome, navigate, openInfiSheet } =
    useAppState();
  const review = reviewOutcome === 'pending' ? null : SAMPLE_REVIEWS[reviewOutcome];
  const isApproved = reviewOutcome === 'approved';
  const isPending = reviewOutcome === 'pending';

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title="Review Feedback"
        subtitle={review?.reviewerLabel ?? 'Skillinf Design Review · Sample'}
      />

      <main className="device-screen__content px-4 pt-3">
        {/* Summary card without oversized mascot push */}
        <article data-guide-target="feedback-summary" className="si-ivory-card rounded-[20px] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <StatusBadge
              tone={isPending ? 'neutral' : isApproved ? 'success' : 'warning'}
              icon={
                isPending ? (
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                ) : isApproved ? (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                )
              }
            >
              {isPending
                ? 'Pending review'
                : isApproved
                  ? 'Approved (Sample)'
                  : `${review?.whatToImprove.length ?? 2} updates suggested`}
            </StatusBadge>
            <span className="text-[12px] text-[#536258]">
              {review?.reviewedAt ?? 'Awaiting submission review'}
            </span>
          </div>

          <h1 className="font-editorial mt-2 text-[24px] leading-[1.15] text-[#0B2B1E]">
            {isPending
              ? 'No feedback recorded yet'
              : isApproved
                ? 'Milestone accepted'
                : 'Solid structure — two spacing refinements'}
          </h1>
          <p className="mt-1 text-[13px] leading-[1.45] text-[#435247]">
            {isPending
              ? 'Submit your workspace prototype link first to receive structured feedback notes.'
              : review?.actionableHint}
          </p>
        </article>

        {!isPending && review && (
          <section className="mt-4 flex flex-col gap-3">
            <div className="si-ivory-card rounded-[18px] p-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#1D6844]" aria-hidden="true" />
                <h2 className="si-h4 text-[#0B2B1E]">What works</h2>
              </div>
              <ul className="mt-2.5 flex flex-col gap-2">
                {review.whatWorked.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[13.5px] leading-[1.45] text-[#18251E]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1D6844]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="si-ivory-card rounded-[18px] p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-[#6D4C0D]" aria-hidden="true" />
                  <h2 className="si-h4 text-[#0B2B1E]">What to improve</h2>
                </div>
                {!isApproved && (
                  <button
                    type="button"
                    onClick={() => openInfiSheet('Help me improve my submission based on the review feedback.')}
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-full px-2.5 text-[12.5px] font-semibold text-[#1D6844] hover:bg-[#E2EBDD] cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Ask Infi
                  </button>
                )}
              </div>
              <ul className="mt-2 flex flex-col gap-2">
                {review.whatToImprove.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[13.5px] leading-[1.45] text-[#18251E]">
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#6D4C0D]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <div data-guide-target="feedback-actions" className="mt-4 flex flex-col gap-2.5">
          <Button
            variant="primary"
            fullWidth
            onClick={() =>
              navigate(isApproved ? 'certificates' : 'project-submission')
            }
          >
            <span>
              {isPending
                ? 'Submit project'
                : review?.nextActionLabel ?? 'Update & Resubmit'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        {/* Prototype outcome previewer with >=44px controls */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[16px] border border-[#0B2B1E]/10 bg-[#E6EFE4]/60 p-2.5">
          <span className="pl-1 text-[12px] font-semibold text-[#435247]">
            Preview state:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { key: 'revision-requested', label: 'Needs update' },
                { key: 'approved', label: 'Approved' },
                { key: 'pending', label: 'Pending' },
              ] as const
            ).map(({ key, label }) => {
              const active = reviewOutcome === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setReviewOutcome(key)}
                  aria-pressed={active}
                  className={`min-h-[44px] rounded-full px-3 text-[12px] font-semibold cursor-pointer ${
                    active
                      ? 'bg-[#0B2B1E] text-[#B9ED49]'
                      : 'bg-[#F9F7F0] text-[#435247] hover:bg-[#E2EBDD]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};
