import React from 'react';
import {
  ActiveLearningCard,
  EventCard,
  InternshipListItem,
  QuickAccessTile,
} from '@/components/cards';
import {
  getHomeTrackCover,
  HOME_COVER_ASSETS,
  QUICK_ACCESS_ICON_ASSETS,
} from '@/data/assets';
import { SAMPLE_EVENTS, INTERNSHIP_PROGRAMS } from '@/data/mockData';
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
  const preferredInterest =
    student.interests.includes('AI & ML')
      ? 'AI & ML'
      : student.interests.find((d) => d !== 'UI/UX Design') ?? student.interests[0] ?? 'AI & ML';
  const recommendedTrack =
    INTERNSHIP_PROGRAMS.find((p) => p.domain === preferredInterest) ?? INTERNSHIP_PROGRAMS[1];
  const recommendedCover = getHomeTrackCover(recommendedTrack.domain);
  const recommendedOutcome =
    recommendedTrack.domain === 'AI & ML'
      ? 'Build, train and evaluate models.'
      : recommendedTrack.outcome;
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
          <ActiveLearningCard
            programLabel="UI/UX Design Internship · Module 2"
            lessonTitle={currentLesson?.title ?? 'Mobile Layout, Safe Areas & Touch Targets'}
            progressPct={progressPct}
            onContinue={() => navigate('lesson-detail', currentLesson?.id)}
            reducedMotion={reducedMotion}
            compactHome
          />
        </section>

        {/* 3. Four Quick-Access Destinations (Custom 3D Icons + Headings only) */}
        <section aria-label="Quick access">
          <h2 className="text-[14px] font-semibold text-[#0B2B1E]">
            Quick access
          </h2>
          <div className="mt-1.5 grid grid-cols-2 gap-2">
            {[
              {
                label: 'Internships',
                illustration: QUICK_ACCESS_ICON_ASSETS.internships,
                onClick: () => navigate('internship-results'),
              },
              {
                label: 'Projects',
                illustration: QUICK_ACCESS_ICON_ASSETS.projects,
                onClick: () => navigate('project-brief'),
              },
              {
                label: 'Events',
                illustration: QUICK_ACCESS_ICON_ASSETS.events,
                onClick: () => navigate('events'),
              },
              {
                label: 'Certificates',
                illustration: QUICK_ACCESS_ICON_ASSETS.certificates,
                onClick: () => navigate('certificates'),
              },
            ].map(({ label, illustration, onClick }) => (
              <QuickAccessTile
                key={label}
                label={label}
                illustration={illustration}
                onClick={onClick}
              />
            ))}
          </div>
        </section>

        {/* 4. Recommended Track (Compact Horizontal Image Row) */}
        <section aria-label="Recommended track">
          <h2 className="text-[14px] font-semibold text-[#0B2B1E]">
            Recommended track
          </h2>
          <div className="mt-1.5">
            <InternshipListItem
              program={recommendedTrack}
              description={recommendedOutcome}
              imageSrc={recommendedCover}
              onOpen={() => navigate('internship-detail', recommendedTrack.id)}
              reducedMotion={reducedMotion}
              compactHome
            />
          </div>
        </section>

        {/* 5. Upcoming Event (Compact Image-Led Soft Mint Card) */}
        <section aria-label="Upcoming event">
          <h2 className="text-[14px] font-semibold text-[#0B2B1E]">
            Upcoming event
          </h2>
          <div className="mt-1.5">
            <EventCard
              event={featuredEvent}
              registered={isEventRegistered}
              coverSrc={HOME_COVER_ASSETS.buildSprint}
              onOpen={() => navigate('event-detail', featuredEvent.id)}
              reducedMotion={reducedMotion}
              compactHome
            />
          </div>
        </section>
      </main>
    </div>
  );
};
