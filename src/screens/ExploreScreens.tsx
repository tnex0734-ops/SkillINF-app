import React, { useMemo } from 'react';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  FileCheck,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  CardMedia,
  EventCard,
  FeaturedOpportunityCard,
  InternshipCard,
  InternshipTrackShowcaseCard,
} from '@/components/cards';
import { InfiCharacter } from '@/components/InfiCharacter';
import { ScreenHeader } from '@/components/ScreenHeader';
import {
  Button,
  EmptyState,
  FilterChip,
  SectionHeader,
  StatusBadge,
} from '@/components/ui/Primitives';
import { getDomainCardArt } from '@/data/assets';
import { INTERNSHIP_PROGRAMS, SAMPLE_EVENTS } from '@/data/mockData';
import { useAppState } from '@/state/AppStateContext';
import type { ApplicationStatus, DomainTag } from '@/types/skillinf';

const TRACK_FILTER_DOMAINS: DomainTag[] = (
  [
    'UI/UX Design',
    'Web Development',
    'AI & ML',
    'Python',
    'Data Science',
    'Data Analytics',
    'Cloud Computing',
    'Cybersecurity',
  ] as DomainTag[]
).filter((domain) => INTERNSHIP_PROGRAMS.some((p) => p.domain === domain));

/* --------------------------- 08. Explore Hub ---------------------------- */
export const ExploreHubScreen: React.FC = () => {
  const {
    exploreQuery,
    setExploreQuery,
    exploreDomain,
    setExploreDomain,
    savedProgramIds,
    toggleSaveProgram,
    applications,
    registeredEventIds,
    unreadCount,
    reducedMotion,
    navigate,
  } = useAppState();

  const featured = INTERNSHIP_PROGRAMS[0];
  const featuredEvent = SAMPLE_EVENTS[0];
  const quickList = useMemo(() => {
    return INTERNSHIP_PROGRAMS.filter((p) =>
      exploreDomain === 'All' ? p.id !== featured.id : p.domain === exploreDomain,
    ).slice(0, 3);
  }, [exploreDomain, featured.id]);

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        title="Explore"
        subtitle="Internships, domains & events"
        unreadNotifications={unreadCount}
        onOpenNotifications={() => navigate('notifications')}
      />

      <main className="device-screen__content px-4 pt-3">
        {/* Search Entry */}
        <form
          data-guide-target="explore-search"
          onSubmit={(e) => {
            e.preventDefault();
            navigate('internship-results');
          }}
          className="relative flex items-center gap-2"
        >
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#43564A]"
              aria-hidden="true"
            />
            <input
              type="search"
              enterKeyHint="search"
              aria-label="Search internships or skills"
              value={exploreQuery}
              onChange={(e) => setExploreQuery(e.target.value)}
              placeholder="Search Python, UI/UX, AI…"
              className={`min-h-[48px] w-full rounded-full border border-[#143A2B]/14 bg-[#F8F7F0] pl-10 text-[16px] text-[#18251E] placeholder:text-[#5E6D63] ${
                exploreQuery ? 'pr-12' : 'pr-4'
              }`}
            />
            {exploreQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setExploreQuery('')}
                className="absolute top-1/2 right-1.5 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-[#43564A] hover:bg-[#E3EBDD] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => navigate('internship-results')}
            aria-label="Open full search and filters"
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#143A2B] text-[#C9EC50] cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>

        {/* Scrollable Domain Chips */}
        <div
          data-guide-target="explore-filters"
          className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 py-1 [mask-image:linear-gradient(to_right,black_0%,black_90%,transparent_100%)]"
          role="group"
          aria-label="Filter by domain"
        >
          {(['All', ...TRACK_FILTER_DOMAINS] as (DomainTag | 'All')[]).map((domain) => (
            <FilterChip
              key={domain}
              selected={exploreDomain === domain}
              onClick={() => setExploreDomain(domain)}
            >
              {domain}
            </FilterChip>
          ))}
        </div>

        {/* Featured Programme Hero */}
        <section data-guide-target="explore-featured" className="mt-4" aria-label="Featured programme">
          <FeaturedOpportunityCard
            program={featured}
            appStatus={applications[featured.id]}
            onInspect={() => navigate('internship-detail', featured.id)}
            onViewAll={() => navigate('internship-results')}
            totalTracksCount={INTERNSHIP_PROGRAMS.length}
            reducedMotion={reducedMotion}
          />
        </section>

        {/* Events & Hackathons Entry (Lives inside Explore) */}
        <section className="mt-5" aria-label="Events and hackathons">
          <SectionHeader
            title="Events & hackathons"
            actionLabel="View all"
            onAction={() => navigate('events')}
          />
          <div className="mt-2.5">
            <EventCard
              event={featuredEvent}
              registered={registeredEventIds.includes(featuredEvent.id)}
              coverSrc={featuredEvent.cover}
              onOpen={() => navigate('events')}
              reducedMotion={reducedMotion}
              compactHome
            />
          </div>
        </section>

        {/* Filtered Tracks Preview */}
        <section className="mt-5 pb-2" aria-label="Internship programmes">
          <SectionHeader
            title={
              exploreDomain === 'All'
                ? 'Varied internship tracks'
                : `${exploreDomain} tracks`
            }
            actionLabel="Filter & sort"
            onAction={() => navigate('internship-results')}
          />
          <div className="mt-2.5 flex flex-col gap-3">
            {quickList.map((program, idx) => (
              <InternshipCard
                key={program.id}
                program={program}
                saved={savedProgramIds.includes(program.id)}
                onToggleSave={() => toggleSaveProgram(program.id)}
                onOpen={() => navigate('internship-detail', program.id)}
                reducedMotion={reducedMotion}
                lazy={idx > 2}
              />
            ))}
            {quickList.length === 0 && (
              <EmptyState
                pose="sleep"
                title="No tracks in this filter yet"
                body="Reset the domain filter to inspect all 6 varied Skillinf demo tracks."
                actionLabel="Show all tracks"
                onAction={() => setExploreDomain('All')}
              />
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

/* ----------------------- 09. Internship Results ------------------------- */
export const InternshipResultsScreen: React.FC = () => {
  const {
    goBack,
    exploreQuery,
    setExploreQuery,
    exploreDomain,
    setExploreDomain,
    navigate,
    reducedMotion,
  } = useAppState();

  const filtered = useMemo(() => {
    const q = exploreQuery.trim().toLowerCase();
    return INTERNSHIP_PROGRAMS.filter((p) => {
      if (exploreDomain !== 'All' && p.domain !== exploreDomain) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.domain.toLowerCase().includes(q) ||
        p.outcome.toLowerCase().includes(q) ||
        p.skills.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [exploreQuery, exploreDomain]);

  const hasActiveFilter = Boolean(exploreQuery.trim()) || exploreDomain !== 'All';

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title="Internship tracks"
      />

      <main className="device-screen__content px-4 pt-3">
        {/* Search */}
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#43564A]"
            aria-hidden="true"
          />
          <input
            type="search"
            enterKeyHint="search"
            aria-label="Search internship tracks"
            value={exploreQuery}
            onChange={(e) => setExploreQuery(e.target.value)}
            placeholder="Search tracks or skills"
            className={`min-h-[48px] w-full rounded-full border border-[#0B2B1E]/16 bg-[#FBFAF4] pl-10 text-[16px] text-[#18251E] placeholder:text-[#536258] transition-colors focus:border-[#1D6844] focus:outline-none focus:ring-2 focus:ring-[#1D6844]/20 ${
              exploreQuery ? 'pr-12' : 'pr-4'
            }`}
          />
          {exploreQuery && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setExploreQuery('')}
              className="absolute top-1/2 right-1.5 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-[#43564A] hover:bg-[#E2EBDD] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Clean Uncluttered Horizontally Scrollable Domain Chips */}
        <div
          data-guide-target="internship-filters"
          role="region"
          aria-label="Filter by domain"
          className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 py-0.5 [mask-image:linear-gradient(to_right,black_0%,black_90%,transparent_100%)]"
        >
          {(['All', ...TRACK_FILTER_DOMAINS] as (DomainTag | 'All')[]).map((d) => (
            <FilterChip
              key={d}
              selected={exploreDomain === d}
              onClick={() => setExploreDomain(d)}
            >
              {d}
            </FilterChip>
          ))}
        </div>

        {/* Minimal Track Count Status Row (No Saved / No Recommended Chrome) */}
        <div className="mt-2.5 flex items-center justify-between gap-2 px-0.5">
          <span className="text-[12.5px] font-medium text-[#536258]">
            {filtered.length} {filtered.length === 1 ? 'track' : 'tracks'}
          </span>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={() => {
                setExploreQuery('');
                setExploreDomain('All');
              }}
              className="-my-2 inline-flex min-h-[44px] items-center rounded-full px-1 text-[12.5px] font-semibold text-[#15533A] hover:underline cursor-pointer"
            >
              Show all
            </button>
          )}
        </div>

        {/* Dark-Plinth Image-Led Showcase Feed */}
        <div data-guide-target="internship-list" className="mt-2.5 flex flex-col gap-3.5 pb-2">
          {filtered.length > 0 ? (
            filtered.map((program, idx) => (
              <InternshipTrackShowcaseCard
                key={program.id}
                program={program}
                onOpen={() => navigate('internship-detail', program.id)}
                reducedMotion={reducedMotion}
                lazy={idx > 2}
              />
            ))
          ) : (
            <EmptyState
              pose="sleep"
              reducedMotion={reducedMotion}
              title="No matching programmes"
              body="Try clearing your search query or switching back to All domains."
              actionLabel="Reset filters"
              onAction={() => {
                setExploreQuery('');
                setExploreDomain('All');
              }}
            />
          )}
        </div>
      </main>
    </div>
  );
};

/* ----------------------- 10. Internship Detail -------------------------- */
export const InternshipDetailScreen: React.FC<{ programId?: string }> = ({ programId }) => {
  const {
    goBack,
    savedProgramIds,
    toggleSaveProgram,
    applications,
    navigate,
  } = useAppState();

  const program =
    INTERNSHIP_PROGRAMS.find((p) => p.id === programId) ?? INTERNSHIP_PROGRAMS[0];
  const saved = savedProgramIds.includes(program.id);
  const appStatus = applications[program.id] ?? 'not-applied';

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title={program.domain}
        subtitle={`${program.durationWeeks}-week demo track`}
        rightSlot={
          <button
            type="button"
            onClick={() => toggleSaveProgram(program.id)}
            aria-label={saved ? 'Remove bookmark' : 'Save programme'}
            aria-pressed={saved}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#143A2B]/14 bg-[#F8F7F0] text-[#143A2B] cursor-pointer"
          >
            <Bookmark
              className={`h-5 w-5 ${saved ? 'fill-[#143A2B]' : ''}`}
              aria-hidden="true"
            />
          </button>
        }
      />

      <main className="device-screen__content px-4 pt-3">
        {/* Hero with domain-matched artwork */}
        <div data-guide-target="internship-overview" className="si-card-featured si-dark-surface overflow-hidden rounded-[26px] text-[#F5F2E8]">
          <CardMedia
            src={getDomainCardArt(program.domain)}
            alt={`${program.domain} programme cover visual`}
            aspect="compact"
            badge={
              <span className="inline-flex items-center rounded-full bg-[#071F16]/82 px-2.5 py-1 text-[11px] font-semibold text-[#DDF69C]">
                {program.durationWeeks} weeks · Sample
              </span>
            }
          />
          <div className="p-4">
            <h2 className="si-h2 text-[#F5F2E8]">{program.title}</h2>
            <p className="mt-1 text-[13px] text-[#C4D3BE]">
              {program.level} · {program.mode}
            </p>

            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {program.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-[#F3F1E7]/12 px-2.5 py-1 text-[11.5px] font-medium text-[#F3F1E7]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sections */}
        <section data-guide-target="internship-outcomes" className="mt-4 flex flex-col gap-3">
          <div className="si-ivory-card rounded-[20px] p-4">
            <h3 className="si-h4 text-[#143A2B]">
              Outcome & Practical Project
            </h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[#43564A]">
              {program.outcome}
            </p>
            <p className="mt-2 rounded-[14px] bg-[#E3EBDD]/75 p-3 text-[13px] font-medium text-[#143A2B]">
              Build deliverable: {program.practicalProject}
            </p>
          </div>

          <div className="si-ivory-card rounded-[20px] p-4">
            <h3 className="si-h4 text-[#143A2B]">
              Who it is for
            </h3>
            <p className="mt-1 text-[14px] text-[#43564A]">{program.whoIsItFor}</p>
          </div>

          <div className="si-ivory-card rounded-[20px] p-4">
            <h3 className="si-h4 text-[#143A2B]">
              Curriculum outline
            </h3>
            <ul className="mt-2 flex flex-col gap-2">
              {program.curriculum.map((row) => (
                <li
                  key={row}
                  className="flex items-start gap-2.5 text-[13.5px] text-[#18251E]"
                >
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#2F6545]"
                    aria-hidden="true"
                  />
                  <span>{row}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="si-mint-panel rounded-[20px] p-4">
            <h3 className="si-h4 text-[#143A2B]">
              Certificate conditions (Sample)
            </h3>
            <ul className="mt-2 flex flex-col gap-1.5">
              {program.certificateConditions.map((cond) => (
                <li
                  key={cond}
                  className="flex items-start gap-2 text-[13.5px] text-[#18251E]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2F6545]"
                    aria-hidden="true"
                  />
                  <span>{cond}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div data-guide-target="internship-apply" className="mt-5 flex flex-col gap-2.5 pb-10">
          {appStatus === 'not-applied' ? (
            <Button
              variant="primary"
              fullWidth
              onClick={() => navigate('internship-apply', program.id)}
            >
              Apply for this track
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          ) : (
            <>
              <Button
                variant="dark"
                fullWidth
                onClick={() => navigate('application-state', program.id)}
              >
                View application status ({appStatus})
              </Button>
              <Button
                variant="secondary"
                fullWidth
                onClick={() => navigate('internship-apply', program.id)}
              >
                Preview track application form
              </Button>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

/* ----------------------- 11. Application State -------------------------- */
export const ApplicationStateScreen: React.FC<{ programId?: string }> = ({ programId }) => {
  const {
    goBack,
    applications,
    submittedApplications,
    cycleApplicationSampleState,
    switchTab,
    reducedMotion,
  } = useAppState();

  const program =
    INTERNSHIP_PROGRAMS.find((p) => p.id === programId) ?? INTERNSHIP_PROGRAMS[0];
  const submittedData = submittedApplications[program.id];
  const currentStatus: ApplicationStatus =
    applications[program.id] && applications[program.id] !== 'not-applied'
      ? applications[program.id]
      : 'submitted';

  const statusConfig = {
    submitted: {
      badge: 'Submitted (Demo)',
      tone: 'lime' as const,
      pose: 'encourage' as const,
      headline: 'Application submitted',
      explain: 'Your application is under review.',
      icon: <FileCheck className="h-5 w-5 text-[#143A2B]" aria-hidden="true" />,
    },
    'under-review': {
      badge: 'Under review (Sample)',
      tone: 'warning' as const,
      pose: 'thinking' as const,
      headline: 'Application submitted',
      explain: 'Your application is under review.',
      icon: <Clock className="h-5 w-5 text-[#6D4C0D]" aria-hidden="true" />,
    },
    accepted: {
      badge: 'Accepted (Sample)',
      tone: 'success' as const,
      pose: 'celebrate' as const,
      headline: 'Welcome to your track!',
      explain:
        'Your learning workspace is open in My Work. Start Module 1 at your own pace and build your first deliverable.',
      icon: <CheckCircle2 className="h-5 w-5 text-[#143A2B]" aria-hidden="true" />,
    },
  }[currentStatus === 'not-applied' ? 'submitted' : currentStatus];

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title="Application status"
        subtitle={program.title}
      />

      <main className="device-screen__content flex flex-col px-4 pt-3">
        <div className="my-auto py-1">
        <div data-guide-target="application-status" className="si-ivory-card flex flex-col items-center rounded-[26px] p-5 text-center">
          <InfiCharacter
            pose={statusConfig.pose}
            size="lg"
            reducedMotion={reducedMotion}
            decorative
          />
          <div className="mt-3">
            <StatusBadge tone={statusConfig.tone} icon={statusConfig.icon}>
              {statusConfig.badge}
            </StatusBadge>
          </div>
          <h2 className="si-editorial-h1 mt-3 text-[#0B2B1E]">
            {statusConfig.headline}
          </h2>
          <p className="mt-1.5 text-[14px] leading-relaxed text-[#43564A]">
            {statusConfig.explain}
          </p>

          {submittedData && (
            <div className="mt-4 w-full rounded-[16px] border border-[#0B2B1E]/10 bg-[#E6EFE4]/55 p-3 text-left text-[12.5px] text-[#435247]">
              <p className="font-semibold text-[#0B2B1E]">
                Submitted summary ({submittedData.experienceLevel})
              </p>
              {submittedData.resumeName && (
                <p className="mt-1 truncate">Resume: {submittedData.resumeName}</p>
              )}
              {(submittedData.githubUrl || submittedData.portfolioUrl) && (
                <p className="mt-0.5 truncate">
                  Link: {submittedData.githubUrl || submittedData.portfolioUrl}
                </p>
              )}
            </div>
          )}
        </div>

        <div data-guide-target="application-next-steps" className="mt-5 flex flex-col gap-2.5">
          {currentStatus === 'accepted' ? (
            <Button variant="primary" fullWidth onClick={() => switchTab('my-work')}>
              Open My Work workspace
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          ) : (
            <Button variant="primary" fullWidth onClick={() => switchTab('connect')}>
              Meet peers while waiting
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}
          <Button variant="secondary" fullWidth onClick={() => switchTab('explore')}>
            Back to Explore
          </Button>
        </div>

        {/* Quiet bottom prototype state previewer */}
        <section
          className="mt-6 rounded-[18px] border border-[#143A2B]/10 bg-[#E3EBDD]/55 p-3"
          aria-label="Preview sample application states"
        >
          <p className="text-[12px] font-semibold text-[#43564A]">
            Preview sample state
          </p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {(['submitted', 'under-review', 'accepted'] as const).map((stateKey) => (
              <button
                key={stateKey}
                type="button"
                onClick={() => cycleApplicationSampleState(program.id, stateKey)}
                aria-pressed={currentStatus === stateKey}
                className={`min-h-[44px] rounded-full border px-1.5 text-[12px] font-semibold whitespace-nowrap cursor-pointer ${
                  currentStatus === stateKey
                    ? 'border-[#143A2B] bg-[#143A2B] text-[#C9EC50]'
                    : 'border-[#143A2B]/14 bg-[#F8F7F0] text-[#18251E]'
                }`}
              >
                {stateKey === 'submitted'
                  ? 'Submitted'
                  : stateKey === 'under-review'
                    ? 'In review'
                    : 'Accepted'}
              </button>
            ))}
          </div>
        </section>
        </div>
      </main>
    </div>
  );
};
