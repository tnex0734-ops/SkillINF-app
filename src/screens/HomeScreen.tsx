import React from 'react';
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  CalendarDays,
  ChevronRight,
  FolderKanban,
} from 'lucide-react';
import { InfiCharacter } from '@/components/InfiCharacter';
import { SAMPLE_EVENTS, INTERNSHIP_PROGRAMS } from '@/data/mockData';
import { ProgressBar, StatusBadge } from '@/components/ui/Primitives';
import { useAppState } from '@/state/AppStateContext';

/**
 * 06. Home Screen — Compact One-Viewport Editorial Composition
 * Fits completely within 360x800 & 390x844 (and scaled desktop 1366x768)
 * with ZERO vertical scrolling and zero top-navbar clutter.
 */
export const HomeScreen: React.FC = () => {
  const {
    student,
    navigate,
    switchTab,
    lessons,
    reducedMotion,
    registeredEventIds,
  } = useAppState();

  const completedCount = lessons.filter((l) => l.status === 'completed').length;
  const progressPct = Math.round((completedCount / Math.max(1, lessons.length)) * 100);
  const currentLesson =
    lessons.find((l) => l.status === 'current') ?? lessons[lessons.length - 1];

  const featuredEvent = SAMPLE_EVENTS[0];
  const recommendedTrack = INTERNSHIP_PROGRAMS[1];
  const isEventRegistered = registeredEventIds.includes(featuredEvent.id);

  const initials = student.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="device-screen flex flex-col bg-[#F5F2E8]">
      <main className="device-screen__content--home device-safe-top px-4 pt-3">
        {/* 1. Calm Content-Area Greeting (zero navbar clutter) */}
        <header className="flex items-center justify-between gap-3 pt-1">
          <div className="min-w-0">
            <h1 className="si-editorial-h1 text-[#0B2B1E]">
              Good morning, {student.name.split(' ')[0]}.
            </h1>
            <p className="mt-0.5 text-[12.5px] font-medium text-[#435247]">
              UI/UX Design Internship · Week 2
            </p>
          </div>
          <button
            type="button"
            onClick={() => switchTab('profile')}
            aria-label={`Open ${student.name} profile`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#0B2B1E]/14 bg-[#0B2B1E] text-[12.5px] font-bold text-[#B9ED49] hover:bg-[#123D2C] cursor-pointer"
          >
            {initials}
          </button>
        </header>

        {/* 2. Compact Rectangular Active-Track Card (zero text truncation) */}
        <section aria-label="Current learning track">
          <div className="si-hero-gloss si-dark-surface rounded-[20px] px-4 py-3 text-[#F5F2E8]">
            <div className="flex items-start justify-between gap-2.5">
              <div className="min-w-0 flex-1">
                <p className="text-[12px] font-semibold text-[#DDF69C]">
                  UI/UX Design Internship · Module 2
                </p>
                <h2 className="mt-1 text-[15px] font-semibold leading-snug text-[#F5F2E8]">
                  {currentLesson?.title ?? 'Mobile Layout, Safe Areas & Touch Targets'}
                </h2>
              </div>
              <InfiCharacter
                pose="working"
                size="xs"
                ambient="idle"
                reducedMotion={reducedMotion}
                decorative
              />
            </div>

            <div className="mt-2.5 flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center justify-between text-[12px] text-[#B9C8B2]">
                  <span>Module progress</span>
                  <span className="font-mono-num font-semibold text-[#DDF69C]">
                    {progressPct}%
                  </span>
                </div>
                <ProgressBar
                  value={progressPct}
                  dark
                  label="Module 2 progress"
                  reducedMotion={reducedMotion}
                />
              </div>

              <button
                type="button"
                onClick={() => navigate('lesson-detail', currentLesson?.id)}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full bg-[#B9ED49] px-3.5 text-[13px] font-semibold text-[#071F16] transition-transform duration-150 active:scale-[0.98] hover:bg-[#CEF378] cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* 3. Four Quick-Access Destinations (Icon + Heading only) */}
        <section aria-label="Quick access">
          <h2 className="text-[14px] font-semibold text-[#0B2B1E]">
            Quick access
          </h2>
          <div className="mt-1.5 grid grid-cols-2 gap-2">
            {[
              {
                label: 'Internships',
                Icon: BriefcaseBusiness,
                onClick: () => navigate('internship-results'),
              },
              {
                label: 'Projects',
                Icon: FolderKanban,
                onClick: () => navigate('project-brief'),
              },
              {
                label: 'Events',
                Icon: CalendarDays,
                onClick: () => navigate('events'),
              },
              {
                label: 'Certificates',
                Icon: Award,
                onClick: () => navigate('certificates'),
              },
            ].map(({ label, Icon, onClick }) => (
              <button
                key={label}
                type="button"
                onClick={onClick}
                className="si-ivory-card si-hover-lift flex min-h-[48px] items-center gap-2.5 max-[359px]:gap-2 rounded-[16px] px-3 max-[359px]:px-2.5 py-2 text-left active:scale-[0.98] cursor-pointer"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E2EBDD] text-[#0B2B1E]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="truncate text-[13.5px] max-[359px]:text-[12.5px] font-semibold text-[#0B2B1E]">
                  {label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* 4. Recommended Track (Title + 1-line description + neutral duration pill) */}
        <section aria-label="Recommended track">
          <h2 className="text-[14px] font-semibold text-[#0B2B1E]">
            Recommended track
          </h2>
          <button
            type="button"
            onClick={() => navigate('internship-detail', recommendedTrack.id)}
            className="si-ivory-card si-hover-lift mt-1.5 flex w-full items-center justify-between gap-2.5 rounded-[18px] px-3.5 py-2.5 text-left active:scale-[0.99] cursor-pointer"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="truncate text-[14px] font-semibold text-[#0B2B1E]">
                  {recommendedTrack.title}
                </h3>
                <span className="font-mono-num shrink-0 rounded-full bg-[#E2EBDD] px-2 py-0.5 text-[12px] font-medium text-[#1C241E]">
                  {recommendedTrack.durationWeeks} wks
                </span>
              </div>
              <p className="mt-0.5 truncate text-[12px] text-[#435247]">
                Train and evaluate an ML prediction pipeline.
              </p>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-[#536258]" aria-hidden="true" />
          </button>
        </section>

        {/* 5. Upcoming Event (Elevated surface, no Demo badge, accurate prize wording) */}
        <section aria-label="Upcoming event">
          <h2 className="text-[14px] font-semibold text-[#0B2B1E]">
            Upcoming event
          </h2>
          <button
            type="button"
            onClick={() => navigate('event-detail', featuredEvent.id)}
            className="si-elevated-card si-hover-lift mt-1.5 flex w-full items-center justify-between gap-2.5 rounded-[18px] px-3.5 py-2.5 text-left active:scale-[0.99] cursor-pointer"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="truncate text-[14.5px] font-semibold text-[#0B2B1E]">
                  {featuredEvent.title}
                </h3>
                {isEventRegistered && <StatusBadge tone="success">Registered</StatusBadge>}
              </div>
              <p className="mt-0.5 truncate text-[12px] text-[#435247]">
                Weekend Sprint (24 hrs) · {featuredEvent.mode}
              </p>
              <p className="mt-0.5 truncate text-[12px] font-medium text-[#1D6844]">
                {featuredEvent.prizeLabel ?? 'Prize details to be announced'}
              </p>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-[#536258]" aria-hidden="true" />
          </button>
        </section>
      </main>
    </div>
  );
};
