import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Clock,
  FileText,
  Lock,
  PanelsTopLeft,
  Sparkles,
  Upload,
} from 'lucide-react';
import {
  CardMedia,
  LearningTrackCard,
} from '@/components/cards';
import { InfiCharacter } from '@/components/InfiCharacter';
import { ScreenHeader } from '@/components/ScreenHeader';
import {
  Button,
  FormField,
  ProgressBar,
  SectionHeader,
  StatusBadge,
} from '@/components/ui/Primitives';
import { CARD_ART_ASSETS, getProjectCardArt } from '@/data/assets';
import {
  ACTIVE_MODULES,
  INTERNSHIP_PROGRAMS,
  PROJECT_BRIEF_DATA,
  SAMPLE_REVIEWS,
} from '@/data/mockData';
import { useAppState } from '@/state/AppStateContext';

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
  const reviewData = SAMPLE_REVIEWS[reviewOutcome];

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

          <article className="si-card-featured si-dark-surface overflow-hidden rounded-[24px] p-4 min-[375px]:px-[18px] min-[375px]:py-[18px] text-[#F5F2E8]">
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
        <section className="mt-5" aria-label="Project and Review">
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
                      : '1 update suggested'
                    : 'No feedback yet'}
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
        <section className="mt-5 pb-2" aria-label="This week’s checklist">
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
        <div className="si-mint-panel rounded-[22px] p-4">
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

        <ol className="mt-4 flex flex-col gap-2.5 pb-2">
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
export const LessonDetailScreen: React.FC<{ lessonId?: string }> = ({ lessonId }) => {
  const { goBack, lessons, completeLesson, navigate } = useAppState();
  const lesson =
    lessons.find((l) => l.id === lessonId) ??
    lessons.find((l) => l.status === 'current') ??
    lessons[0];

  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const isCompleted = lesson.status === 'completed';

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title="Lesson"
        subtitle={`${lesson.durationMinutes} min reading`}
      />

      <main className="device-screen__content px-5 pt-4">
        {/* Clean editorial typography, no distracting mascot loop while reading */}
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge tone={isCompleted ? 'success' : 'lime'}>
            {isCompleted ? 'Completed' : 'Active lesson'}
          </StatusBadge>
          <span className="font-mono-num inline-flex items-center gap-1 text-[12px] font-medium text-[#435247]">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {lesson.durationMinutes} min
          </span>
        </div>

        <h1 className="si-display-l mt-2.5 text-[#0B2B1E]">
          {lesson.title}
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-[#43564A]">
          {lesson.summary}
        </p>

        <div className="mt-5 flex flex-col gap-4 border-t border-[#143A2B]/10 pt-4">
          {lesson.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="si-h4 text-[#143A2B]">
                {sec.heading}
              </h2>
              <p className="mt-1.5 text-[15px] leading-[1.6] text-[#18251E]">
                {sec.body}
              </p>
            </section>
          ))}
        </div>

        {/* Key Takeaways */}
        <section className="si-mint-panel mt-5 rounded-[20px] p-4" aria-label="Key takeaways">
          <h2 className="si-h4 text-[#143A2B]">
            Key takeaways
          </h2>
          <ul className="mt-2 flex flex-col gap-2">
            {lesson.takeaways.map((tip) => (
              <li key={tip} className="flex items-start gap-2 text-[13.5px] text-[#18251E]">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#2F6545]"
                  aria-hidden="true"
                />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#2F6545]">
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            {lesson.resourceLabel}
          </p>
        </section>

        {/* Quick Self-check */}
        <section className="si-ivory-card mt-4 rounded-[20px] p-4" aria-label="Quick self-check">
          <p className="text-[13px] font-semibold text-[#2F6545]">
            Quick self-check
          </p>
          <p className="mt-1 text-[14.5px] font-semibold text-[#143A2B]">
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
                  className={`min-h-[44px] rounded-[14px] border px-3.5 py-2.5 text-left text-[13.5px] font-medium transition-colors cursor-pointer ${
                    picked
                      ? isCorrect
                        ? 'border-[#2F6545] bg-[#DFF0D3] text-[#143A2B]'
                        : 'border-[#7F2F23]/35 bg-[#F4E4DF] text-[#7F2F23]'
                      : 'border-[#143A2B]/14 bg-[#F3F1E7] text-[#18251E]'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {selectedChoice !== null && (
            <p className="mt-2 text-[13px] font-medium text-[#143A2B]">
              {selectedChoice === lesson.selfCheckCorrectIndex
                ? 'Spot on — that keeps hierarchy and usability clear.'
                : 'Not quite — try the option focused on clarity and safe reach.'}
            </p>
          )}
        </section>

        <div className="mt-5 flex flex-col gap-2.5 pb-12">
          <Button
            variant={isCompleted ? 'secondary' : 'primary'}
            fullWidth
            onClick={() => {
              completeLesson(lesson.id);
              navigate('learning-module');
            }}
          >
            {isCompleted ? 'Completed — Back to Module' : 'Mark lesson complete'}
          </Button>
          <Button variant="ghost" fullWidth onClick={() => navigate('infi-guide')}>
            <Sparkles className="h-4 w-4 text-[#2F6545]" aria-hidden="true" />
            Ask Infi to explain a concept
          </Button>
        </div>
      </main>
    </div>
  );
};

/* -------------------------- 15. Project Brief --------------------------- */
export const ProjectBriefScreen: React.FC = () => {
  const { goBack, navigate } = useAppState();

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title="Project Brief"
        subtitle={PROJECT_BRIEF_DATA.programTitle}
      />

      <main className="device-screen__content px-4 pt-3">
        <div className="si-card-featured si-dark-surface overflow-hidden rounded-[24px] text-[#F5F2E8]">
          <CardMedia
            src={getProjectCardArt('UI/UX Design')}
            alt="UI/UX Design mobile prototype showcase"
            aspect="compact"
            badge={
              <span className="inline-flex items-center rounded-full bg-[#071F16]/82 px-2.5 py-1 text-[11px] font-semibold text-[#DDF69C]">
                {PROJECT_BRIEF_DATA.dueLabel}
              </span>
            }
          />
          <div className="p-4">
            <h2 className="si-h2 text-[#F5F2E8]">{PROJECT_BRIEF_DATA.title}</h2>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#D4E1CD]">
              {PROJECT_BRIEF_DATA.scope}
            </p>
          </div>
        </div>

        <section className="si-ivory-card mt-4 rounded-[20px] p-4">
          <h3 className="si-h4 text-[#143A2B]">
            Required deliverables
          </h3>
          <ul className="mt-2 flex flex-col gap-2">
            {PROJECT_BRIEF_DATA.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-2 text-[13.5px] text-[#18251E]">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#2F6545]"
                  aria-hidden="true"
                />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="si-ivory-card mt-3 rounded-[20px] p-4">
          <h3 className="si-h4 text-[#143A2B]">
            Review rubric
          </h3>
          <div className="mt-2.5 flex flex-col gap-2.5">
            {PROJECT_BRIEF_DATA.rubric.map((r) => (
              <div
                key={r.criterion}
                className="rounded-[14px] bg-[#E3EBDD]/65 p-3"
              >
                <p className="text-[13.5px] font-bold text-[#143A2B]">{r.criterion}</p>
                <p className="mt-0.5 text-[13px] text-[#43564A]">{r.detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[12.5px] font-medium text-[#2F6545]">
            {PROJECT_BRIEF_DATA.exampleNote}
          </p>
        </section>

        <div className="mt-5 flex flex-col gap-2.5 pb-12">
          <Button
            variant="primary"
            fullWidth
            onClick={() => navigate('project-submission')}
          >
            Submit project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button variant="secondary" fullWidth onClick={() => navigate('review-feedback')}>
            View sample review feedback
          </Button>
        </div>
      </main>
    </div>
  );
};

/* ------------------------ 16. Project Submission ------------------------ */
export const ProjectSubmissionScreen: React.FC = () => {
  const { goBack, submission, submitProject, navigate, reducedMotion } = useAppState();
  const [repoOrDesignUrl, setRepoOrDesignUrl] = useState(submission.repoOrDesignUrl);
  const [demoUrl, setDemoUrl] = useState(submission.demoUrl);
  const [attachmentName, setAttachmentName] = useState(submission.attachmentName);
  const [reflection, setReflection] = useState(submission.reflection);
  const [uploadProgress, setUploadProgress] = useState<number>(100);
  const [error, setError] = useState('');
  const [submittedDone, setSubmittedDone] = useState(false);

  const simulateFileSelect = (fileName: string) => {
    setAttachmentName(fileName);
    setUploadProgress(25);
    window.setTimeout(() => setUploadProgress(70), 140);
    window.setTimeout(() => setUploadProgress(100), 300);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!repoOrDesignUrl.trim().startsWith('http')) {
      setError('Enter a valid URL starting with http:// or https://');
      return;
    }
    if (reflection.trim().length < 10) {
      setError('Add a short reflection (at least 10 characters) for your reviewer.');
      return;
    }
    setError('');
    submitProject({
      projectId: submission.projectId,
      title: submission.title,
      repoOrDesignUrl: repoOrDesignUrl.trim(),
      demoUrl: demoUrl.trim(),
      attachmentName,
      reflection: reflection.trim(),
      submittedAt: 'Submitted just now (Demo)',
    });
    setSubmittedDone(true);
  };

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title="Submit Project"
        subtitle={submission.title}
      />

      <main className="device-screen__content px-4 pt-3">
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
            <p className="mt-1.5 text-[14px] text-[#43564A]">
              Your prototype link and reflection are saved in this local session. Inspect the
              sample reviewer feedback next.
            </p>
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
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 pb-2">
            <FormField
              id="proj-link"
              label="Figma or repository URL"
              error={error.includes('URL') ? error : undefined}
            >
              <input
                id="proj-link"
                type="url"
                inputMode="url"
                autoCapitalize="none"
                value={repoOrDesignUrl}
                onChange={(e) => setRepoOrDesignUrl(e.target.value)}
                placeholder="https://figma.com/file/..."
                className="min-h-[48px] w-full rounded-[14px] border border-[#143A2B]/18 bg-[#F8F7F0] px-3.5 text-[16px] text-[#18251E]"
              />
            </FormField>

            <FormField id="proj-demo" label="Interactive preview URL (optional)">
              <input
                id="proj-demo"
                type="url"
                inputMode="url"
                autoCapitalize="none"
                value={demoUrl}
                onChange={(e) => setDemoUrl(e.target.value)}
                placeholder="https://..."
                className="min-h-[48px] w-full rounded-[14px] border border-[#143A2B]/18 bg-[#F8F7F0] px-3.5 text-[16px] text-[#18251E]"
              />
            </FormField>

            {/* Mock File Attachment Field */}
            <div className="si-mint-panel rounded-[18px] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-[#143A2B]">
                    Supporting specs file (Mock upload)
                  </p>
                  <p className="font-mono-num truncate text-[12px] text-[#43564A]">
                    {attachmentName}
                  </p>
                </div>
                <label className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#143A2B]/16 bg-[#F8F7F0] px-3 text-[12px] font-semibold text-[#143A2B] hover:bg-[#E3EBDD]">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Choose</span>
                  <input
                    type="file"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      simulateFileSelect(
                        file ? file.name : 'arjun-mobile-flow-specs-v2.pdf',
                      );
                    }}
                  />
                </label>
              </div>
              <ProgressBar
                value={uploadProgress}
                label="Mock upload progress"
                className="mt-2.5"
                reducedMotion={reducedMotion}
              />
            </div>

            <FormField
              id="proj-reflection"
              label="Reviewer note / reflection"
              error={error.includes('reflection') ? error : undefined}
            >
              <textarea
                id="proj-reflection"
                rows={3}
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
                className="w-full rounded-[14px] border border-[#143A2B]/18 bg-[#F8F7F0] p-3 text-[16px] text-[#18251E]"
              />
            </FormField>

            <Button type="submit" variant="primary" fullWidth>
              Submit for review (Demo)
            </Button>
          </form>
        )}
      </main>
    </div>
  );
};

/* ------------------------- 17. Review Feedback -------------------------- */
export const ReviewFeedbackScreen: React.FC = () => {
  const { goBack, reviewOutcome, setReviewOutcome, navigate, reducedMotion } =
    useAppState();
  const review = SAMPLE_REVIEWS[reviewOutcome];
  const isApproved = reviewOutcome === 'approved';

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title="Review Feedback"
        subtitle={review.reviewerLabel}
      />

      <main className="device-screen__content px-4 pt-3">
        {/* Outcome card */}
        <div className="si-ivory-card flex items-center gap-3.5 rounded-[24px] p-4">
          <InfiCharacter
            pose={isApproved ? 'celebrate' : 'encourage'}
            size="md"
            reducedMotion={reducedMotion}
            decorative
          />
          <div className="min-w-0 flex-1">
            <StatusBadge tone={isApproved ? 'success' : 'warning'}>
              {isApproved ? 'Approved (Sample)' : '1 update suggested'}
            </StatusBadge>
            <h2 className="si-editorial-h1 mt-1.5 text-[#0B2B1E]">
              {isApproved
                ? 'Milestone accepted!'
                : 'Strong structure — one quick spacing fix'}
            </h2>
            <p className="mt-0.5 text-[12px] text-[#43564A]">{review.reviewedAt}</p>
          </div>
        </div>

        <section className="mt-4 flex flex-col gap-3">
          <div className="si-ivory-card rounded-[20px] p-4">
            <h3 className="si-h4 text-[#143A2B]">
              What worked well
            </h3>
            <ul className="mt-2 flex flex-col gap-2">
              {review.whatWorked.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[13.5px] text-[#18251E]">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2F6545]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="si-ivory-card rounded-[20px] p-4">
            <h3 className="si-h4 text-[#143A2B]">
              What to refine
            </h3>
            <ul className="mt-2 flex flex-col gap-2">
              {review.whatToImprove.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[13.5px] text-[#18251E]">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#6D4C0D]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 rounded-[14px] bg-[#E3EBDD]/75 p-3 text-[13px] font-medium text-[#143A2B]">
              Hint: {review.actionableHint}
            </p>
          </div>
        </section>

        <div className="mt-5 flex flex-col gap-2.5">
          <Button
            variant="primary"
            fullWidth
            onClick={() =>
              navigate(isApproved ? 'certificates' : 'project-submission')
            }
          >
            {review.nextActionLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button variant="secondary" fullWidth onClick={() => navigate('infi-guide')}>
            Ask Infi to help plan this update
          </Button>
        </div>

        {/* Quiet bottom prototype outcome inspector */}
        <div className="mt-5 flex items-center justify-between gap-2 rounded-[16px] border border-[#143A2B]/10 bg-[#E3EBDD]/55 p-2.5">
          <span className="pl-1 text-[12px] font-semibold text-[#43564A]">
            Preview state:
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setReviewOutcome('revision-requested')}
              aria-pressed={!isApproved}
              className={`min-h-[34px] rounded-full px-3 text-[12px] font-semibold cursor-pointer ${
                !isApproved
                  ? 'bg-[#143A2B] text-[#C9EC50]'
                  : 'bg-[#F8F7F0] text-[#43564A]'
              }`}
            >
              Needs update
            </button>
            <button
              type="button"
              onClick={() => setReviewOutcome('approved')}
              aria-pressed={isApproved}
              className={`min-h-[34px] rounded-full px-3 text-[12px] font-semibold cursor-pointer ${
                isApproved
                  ? 'bg-[#143A2B] text-[#C9EC50]'
                  : 'bg-[#F8F7F0] text-[#43564A]'
              }`}
            >
              Approved
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};
