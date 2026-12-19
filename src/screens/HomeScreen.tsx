import React, { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { ContinueLearningOverlay } from '@/components/ContinueLearningOverlay';
import { ExploreMoreCards } from '@/components/ExploreMoreCards';
import {
  EventBannerCarousel,
  InternshipListItem,
  QuickAccessTile,
} from '@/components/cards';
import { getHomeTrackCover, QUICK_ACCESS_ICON_ASSETS } from '@/data/assets';
import { ACTIVE_MODULES, INTERNSHIP_PROGRAMS, SAMPLE_EVENTS } from '@/data/mockData';
import { useAppState } from '@/state/AppStateContext';
import { cn } from '@/utils/cn';
import { resolveHomeState } from '@/utils/homeState';
import { warmRouteBundle } from '@/utils/routeLoaders';

/**
 * 06. Home Screen — Single Data-Driven Architecture (v16)
 * Shared: Centered original logo, full-width 1.62:1 event carousel, 2x2 Quick Access,
 * neutral Recommended Track.
 * Active state: Textured floating Continue dock fixed above BottomNav.
 * No-active state: Conditional Explore More illustrated cards + natural scroll rhythm.
 */
export const HomeScreen: React.FC = () => {
  const {
    student,
    navigate,
    hasActiveLearning,
    activeLearningProgram,
    lessons,
    reducedMotion,
  } = useAppState();

  const homeEvents = useMemo(() => {
    const order = ['evt-ai-weekend', 'evt-build-sprint', 'evt-design-jam'];
    return [...SAMPLE_EVENTS].sort((a, b) => {
      const ia = order.indexOf(a.id);
      const ib = order.indexOf(b.id);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
  }, []);

  const preferredInterest =
    student.interests.includes('AI & ML')
      ? 'AI & ML'
      : student.interests.find((d) => d !== 'UI/UX Design') ?? student.interests[0] ?? 'AI & ML';
  const recommendedTrack =
    INTERNSHIP_PROGRAMS.find((p) => p.domain === preferredInterest) ?? INTERNSHIP_PROGRAMS[1];
  const recommendedCover = getHomeTrackCover(recommendedTrack.domain);
  const recommendedOutcome =
    recommendedTrack.domain === 'AI & ML'
      ? 'Build & evaluate AI models.'
      : recommendedTrack.outcome;

  const activeModule = useMemo(() => {
    if (!activeLearningProgram) return undefined;
    return (
      ACTIVE_MODULES.find((m) => m.programId === activeLearningProgram.id) ?? ACTIVE_MODULES[0]
    );
  }, [activeLearningProgram]);

  const currentLesson =
    lessons.find((l) => l.status === 'current') ?? lessons[lessons.length - 1];

  const homeState = resolveHomeState(
    hasActiveLearning && activeLearningProgram && activeModule && currentLesson
      ? {
          trackName:
            activeLearningProgram.domain ?? activeLearningProgram.title.replace(/\s+Track$/, ''),
          moduleNumber: activeModule.id.match(/\d+/)?.[0]?.padStart(2, '0') ?? '02',
          lessonId: currentLesson.id,
          href: `?screen=lesson-detail&lesson=${currentLesson.id}`,
          isComplete: !hasActiveLearning,
        }
      : null,
  );
  const isActiveLearningState = homeState === 'active-learning';

  return (
    <div
      className={cn(
        'device-screen flex flex-col bg-[#F6F3E8]',
        isActiveLearningState && 'device-screen--has-continue-overlay',
      )}
    >
      <main className="device-screen__content--home device-safe-top no-scrollbar px-5 pt-2">
        {/* 1. Compact Centered Original Skillinf Identity */}
        <header className="flex shrink-0 items-center justify-center py-0.5">
          <BrandMark variant="compact" className="[&_img]:h-[30px]" />
        </header>

        {/* 2. Full-Width Scroll-Snap Event Carousel (1.62:1 target, no arrows/dots) */}
        <EventBannerCarousel
          events={homeEvents}
          onOpenEvent={(evt) => navigate('event-detail', evt.id)}
          onExploreEvents={() => navigate('events')}
          reducedMotion={reducedMotion}
        />

        {/* 3. Four Quick-Access Destinations */}
        <section data-guide-target="quick-access" aria-label="Quick access" className="shrink-0">
          <h2 className="text-[14px] font-semibold leading-tight text-[#15241C]">
            Quick access
          </h2>
          <div className="mt-2 grid grid-cols-[repeat(2,minmax(0,1fr))] gap-2.5">
            {[
              {
                label: 'Internships',
                illustration: QUICK_ACCESS_ICON_ASSETS.internships,
                href: '?screen=internship-results',
                onIntent: () => warmRouteBundle('internship-results'),
                onClick: () => navigate('internship-results'),
              },
              {
                label: 'Projects',
                illustration: QUICK_ACCESS_ICON_ASSETS.projects,
                href: '?screen=project-brief',
                onIntent: () => warmRouteBundle('project-brief'),
                onClick: () => navigate('project-brief'),
              },
              {
                label: 'Events',
                illustration: QUICK_ACCESS_ICON_ASSETS.events,
                href: '?screen=events',
                onIntent: () => warmRouteBundle('events'),
                onClick: () => navigate('events'),
              },
              {
                label: 'Certificates',
                illustration: QUICK_ACCESS_ICON_ASSETS.certificates,
                href: '?screen=certificates',
                onIntent: () => warmRouteBundle('certificates'),
                onClick: () => navigate('certificates'),
              },
            ].map(({ label, illustration, href, onIntent, onClick }) => (
              <QuickAccessTile
                key={label}
                label={label}
                illustration={illustration}
                href={href}
                onClick={onClick}
                onIntent={onIntent}
              />
            ))}
          </div>
        </section>

        {/* 4. Neutral Recommended Track Discovery Card */}
        <section data-guide-target="recommended-track" aria-label="Recommended track" className="shrink-0">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[14px] font-semibold leading-tight text-[#15241C]">
              Recommended track
            </h2>
            <a
              href="?screen=internship-results"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                navigate('internship-results');
              }}
              className="-my-2 inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-full px-1 text-[13px] font-semibold text-[#15533A] hover:underline cursor-pointer"
            >
              <span>View all</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
          <div className="mt-1.5">
            <InternshipListItem
              program={recommendedTrack}
              description={recommendedOutcome}
              imageSrc={recommendedCover}
              href={`?screen=internship-detail&id=${recommendedTrack.id}`}
              onOpen={() => navigate('internship-detail', recommendedTrack.id)}
              reducedMotion={reducedMotion}
              compactHome
            />
          </div>
        </section>

        {/* 5. No-Active-Learning Illustrated Discovery Cards */}
        {homeState === 'no-active-learning' && (
          <ExploreMoreCards
            onOpenTracks={() => navigate('internship-results')}
            onOpenProjects={() => navigate('project-brief')}
          />
        )}
      </main>

      {/* 6. Textured Continue Dock (only when active learning is present & incomplete) */}
      <ContinueLearningOverlay />
    </div>
  );
};
