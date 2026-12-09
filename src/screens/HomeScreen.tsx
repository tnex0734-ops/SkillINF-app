import React from 'react';
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  CalendarDays,
  ChevronRight,
  Compass,
  FolderKanban,
} from 'lucide-react';
import { InfiCharacter } from '@/components/InfiCharacter';
import { ScreenHeader } from '@/components/ScreenHeader';
import { ProgressBar, StatusBadge } from '@/components/ui/Primitives';
import { INTERNSHIP_PROGRAMS, SAMPLE_EVENTS } from '@/data/mockData';
import { useAppState } from '@/state/AppStateContext';

/**
 * 06. Home Screen — Strict One-Viewport Composition
 * Fits 360x800, 390x844, 412x915, 1366x768, and 1440x900 with ZERO vertical scroll:
 * 1. Greeting, profile identity & notifications + Infi Guide shortcut
 * 2. Compact horizontal rectangular current-learning card
 * 3. Four quick-access destinations (2x2 grid)
 * 4. Recommended internship opportunity
 * 5. Upcoming event / deadline
 * 6. Floating bottom navigation (rendered by DeviceShell)
 */
export const HomeScreen: React.FC = () => {
  const {
    student,
    unreadCount,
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
  const curatedOpportunity = INTERNSHIP_PROGRAMS[1];
  const isEventRegistered = registeredEventIds.includes(featuredEvent.id);

  const initials = student.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        unreadNotifications={unreadCount}
        onOpenNotifications={() => navigate('notifications')}
        onOpenGuide={() => navigate('infi-guide')}
        leftSlot={
          <button
            type="button"
            onClick={() => switchTab('profile')}
            className="flex min-h-[44px] min-w-0 items-center gap-2.5 rounded-full pr-1.5 text-left cursor-pointer"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#143A2B] text-[12px] font-bold text-[#C9EC50]">
              {initials}
            </span>
            <div className="min-w-0">
              <p className="font-display truncate text-[16px] font-bold leading-tight text-[#143A2B]">
                Hello, {student.name.split(' ')[0]}
              </p>
              <p className="truncate text-[11.5px] font-medium text-[#43564A]">
                Week 2 · UI/UX Design
              </p>
            </div>
          </button>
        }
      />

      <main className="device-screen__content--home px-4 pt-2.5">
        {/* 2. Compact Horizontal Current-Learning Rectangle */}
        <section aria-label="Current learning module">
          <div className="si-hero-gloss si-dark-surface rounded-[22px] px-4 py-3 text-[#F3F1E7]">
            <div className="flex items-center justify-between gap-2.5">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="whitespace-nowrap rounded-full bg-[#C9EC50]/18 px-2.5 py-0.5 text-[11px] font-semibold text-[#D8F36F]">
                    Active · 4-wk track
                  </span>
                </div>
                <h2 className="font-display mt-1.5 truncate text-[16px] font-bold leading-tight">
                  {currentLesson?.title ?? 'Mobile Layout & Safe Areas'}
                </h2>
              </div>

              <InfiCharacter
                pose="working"
                size="sm"
                ambient="idle"
                reducedMotion={reducedMotion}
                decorative
              />
            </div>

            <div className="mt-2 flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center justify-between text-[11px] text-[#C4D3BE]">
                  <span>Module 2</span>
                  <span className="font-mono-num font-semibold text-[#D8F36F]">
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
                className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full bg-[#C9EC50] px-3.5 text-[13px] font-bold text-[#0B241A] transition-transform duration-150 active:scale-[0.98] hover:bg-[#D8F36F] cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* 3. Four Quick-Access Destinations */}
        <section aria-label="Quick destinations">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[15px] font-bold text-[#143A2B]">
              Quick access
            </h2>
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className="inline-flex min-h-[32px] items-center rounded-full px-2 text-[12px] font-semibold text-[#2F6545] hover:bg-[#E3EBDD] cursor-pointer"
            >
              Journey →
            </button>
          </div>
          <div className="mt-1.5 grid grid-cols-2 gap-2">
            {[
              {
                label: 'Internships',
                meta: '6 tracks',
                Icon: BriefcaseBusiness,
                onClick: () => navigate('internship-results'),
              },
              {
                label: 'Projects',
                meta: 'Week 2 brief',
                Icon: FolderKanban,
                onClick: () => navigate('project-brief'),
              },
              {
                label: 'Events',
                meta: 'Demo sprints',
                Icon: CalendarDays,
                onClick: () => navigate('events'),
              },
              {
                label: 'Certificates',
                meta: 'Wallet',
                Icon: Award,
                onClick: () => navigate('certificates'),
              },
            ].map(({ label, meta, Icon, onClick }) => (
              <button
                key={label}
                type="button"
                onClick={onClick}
                className="si-ivory-card si-hover-lift flex min-h-[50px] items-center gap-2.5 rounded-[16px] px-3 py-2 text-left active:scale-[0.98] cursor-pointer"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E3EBDD] text-[#143A2B]">
                  <Icon className="h-[16px] w-[16px]" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block truncate text-[13.5px] font-bold leading-tight text-[#143A2B]">
                    {label}
                  </span>
                  <span className="block truncate text-[11px] font-medium text-[#43564A]">
                    {meta}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 4. Recommended Internship Opportunity */}
        <section aria-label="Recommended internship">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[15px] font-bold text-[#143A2B]">
              Recommended track
            </h2>
            <button
              type="button"
              onClick={() => switchTab('explore')}
              className="inline-flex min-h-[32px] items-center rounded-full px-2 text-[12px] font-semibold text-[#2F6545] hover:bg-[#E3EBDD] cursor-pointer"
            >
              Explore →
            </button>
          </div>
          <button
            type="button"
            onClick={() => navigate('internship-detail', curatedOpportunity.id)}
            className="si-ivory-card si-hover-lift mt-1.5 flex w-full items-center justify-between gap-2.5 rounded-[18px] px-3.5 py-2.5 text-left active:scale-[0.99] cursor-pointer"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <StatusBadge
                  tone="demo"
                  icon={<Compass className="h-3 w-3" aria-hidden="true" />}
                >
                  {curatedOpportunity.domain}
                </StatusBadge>
                <span className="font-mono-num text-[11.5px] font-semibold text-[#2F6545]">
                  {curatedOpportunity.durationWeeks} wks
                </span>
              </div>
              <h3 className="font-display mt-1 truncate text-[15px] font-bold text-[#143A2B]">
                {curatedOpportunity.title}
              </h3>
              <p className="truncate text-[12px] text-[#43564A]">
                Train & evaluate an ML pipeline
              </p>
            </div>
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E3EBDD] text-[#143A2B]">
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        </section>

        {/* 5. Upcoming Event / Deadline */}
        <section aria-label="Upcoming event">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[15px] font-bold text-[#143A2B]">
              Upcoming event
            </h2>
            <button
              type="button"
              onClick={() => navigate('events')}
              className="inline-flex min-h-[32px] items-center rounded-full px-2 text-[12px] font-semibold text-[#2F6545] hover:bg-[#E3EBDD] cursor-pointer"
            >
              All events →
            </button>
          </div>
          <button
            type="button"
            onClick={() => navigate('event-detail', featuredEvent.id)}
            className="si-mint-panel si-hover-lift mt-1.5 flex w-full items-center justify-between gap-2.5 rounded-[18px] px-3.5 py-2.5 text-left active:scale-[0.99] cursor-pointer"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <StatusBadge tone="demo">Demo event</StatusBadge>
                {isEventRegistered && <StatusBadge tone="success">Registered</StatusBadge>}
              </div>
              <h3 className="font-display mt-1 truncate text-[15px] font-bold text-[#143A2B]">
                {featuredEvent.title}
              </h3>
              <p className="truncate text-[12px] text-[#43564A]">
                Weekend Sprint · {featuredEvent.teamSize}
              </p>
            </div>
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F8F7F0] text-[#143A2B]">
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        </section>
      </main>
    </div>
  );
};
