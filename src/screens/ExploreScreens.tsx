import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CalendarDays,
  CheckCircle2,
  Clock,
  FileCheck,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { InfiCharacter } from '@/components/InfiCharacter';
import { ScreenHeader } from '@/components/ScreenHeader';
import {
  Button,
  EmptyState,
  FilterChip,
  SectionHeader,
  SkeletonCard,
  StatusBadge,
} from '@/components/ui/Primitives';
import { ILLUSTRATION_ASSETS } from '@/data/assets';
import { DOMAIN_OPTIONS, INTERNSHIP_PROGRAMS, SAMPLE_EVENTS } from '@/data/mockData';
import { useAppState } from '@/state/AppStateContext';
import type { ApplicationStatus, DomainTag, InternshipProgram } from '@/types/skillinf';

/* -------------------------- Shared Program Card ------------------------- */
const ProgramCard: React.FC<{
  program: InternshipProgram;
  saved: boolean;
  appStatus?: ApplicationStatus;
  onToggleSave: () => void;
  onOpen: () => void;
}> = ({ program, saved, appStatus, onToggleSave, onOpen }) => (
  <article className="si-ivory-card si-hover-lift rounded-[22px] p-4">
    <div className="flex items-start justify-between gap-2">
      <div className="flex flex-wrap items-center gap-1.5">
        <StatusBadge tone="demo">{program.domain}</StatusBadge>
        <span className="font-mono-num rounded-full bg-[#E3EBDD] px-2.5 py-0.5 text-[11px] font-semibold text-[#143A2B]">
          {program.durationWeeks} weeks
        </span>
        {appStatus && appStatus !== 'not-applied' && (
          <StatusBadge tone={appStatus === 'accepted' ? 'success' : 'warning'}>
            {appStatus === 'accepted'
              ? 'Accepted (Demo)'
              : appStatus === 'under-review'
                ? 'Under review'
                : 'Applied'}
          </StatusBadge>
        )}
      </div>

      <button
        type="button"
        onClick={onToggleSave}
        aria-label={saved ? `Remove ${program.title} from saved` : `Save ${program.title}`}
        aria-pressed={saved}
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#143A2B]/12 bg-[#F3F1E7] text-[#143A2B] hover:bg-[#E3EBDD] cursor-pointer"
      >
        <Bookmark
          className={`h-4 w-4 ${saved ? 'fill-[#143A2B]' : ''}`}
          aria-hidden="true"
        />
      </button>
    </div>

    <button type="button" onClick={onOpen} className="mt-2 block w-full text-left cursor-pointer">
      <h3 className="font-display text-[17px] font-bold leading-snug text-[#143A2B]">
        {program.title}
      </h3>
      <p className="mt-1 text-[13.5px] leading-snug text-[#43564A]">{program.outcome}</p>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#143A2B]/8 pt-2.5 text-[12px] text-[#43564A]">
        <span>
          {program.level} · {program.mode}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#143A2B]">
          Details
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </button>
  </article>
);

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
    unreadCount,
    navigate,
  } = useAppState();

  const featured = INTERNSHIP_PROGRAMS[0];
  const quickList = useMemo(() => {
    return INTERNSHIP_PROGRAMS.filter((p) =>
      exploreDomain === 'All' ? true : p.domain === exploreDomain,
    ).slice(0, 3);
  }, [exploreDomain]);

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        title="Explore"
        subtitle="Internships, domains & events"
        unreadNotifications={unreadCount}
        onOpenNotifications={() => navigate('notifications')}
        onOpenGuide={() => navigate('infi-guide')}
      />

      <main className="device-screen__content px-4 pt-3">
        {/* Search Entry */}
        <form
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
              placeholder="Search Python, UI/UX, AI..."
              className="min-h-[48px] w-full rounded-full border border-[#143A2B]/14 bg-[#F8F7F0] pr-10 pl-10 text-[16px] text-[#18251E] placeholder:text-[#5E6D63]"
            />
            {exploreQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setExploreQuery('')}
                className="absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[#43564A] hover:bg-[#E3EBDD] cursor-pointer"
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
          className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 py-1"
          role="group"
          aria-label="Filter by domain"
        >
          {(['All', ...DOMAIN_OPTIONS] as (DomainTag | 'All')[]).map((domain) => (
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
        <section className="mt-4" aria-label="Featured programme">
          <div className="si-hero-gloss si-dark-surface rounded-[26px] p-4.5 text-[#F3F1E7]">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#C9EC50]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#D8F36F]">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Featured Track · Demo
              </span>
              <span className="font-mono-num text-[12px] font-semibold text-[#D8F36F]">
                {featured.durationWeeks} weeks
              </span>
            </div>
            <h2 className="font-display mt-2.5 text-[19px] font-bold">{featured.title}</h2>
            <p className="mt-1 text-[13px] leading-snug text-[#D4E1CD]">{featured.outcome}</p>
            <div className="mt-4 flex items-center gap-2">
              <Button
                variant="primary"
                size="sm"
                onClick={() => navigate('internship-detail', featured.id)}
              >
                Inspect track
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <button
                type="button"
                onClick={() => navigate('internship-results')}
                className="min-h-[42px] rounded-full px-3 text-[13px] font-semibold text-[#D8F36F] hover:bg-[#F3F1E7]/10 cursor-pointer"
              >
                All {INTERNSHIP_PROGRAMS.length} tracks
              </button>
            </div>
          </div>
        </section>

        {/* Events & Hackathons Entry (Lives inside Explore) */}
        <section className="mt-5" aria-label="Events and hackathons">
          <SectionHeader
            title="Events & hackathons"
            actionLabel="View all"
            onAction={() => navigate('events')}
          />
          <button
            type="button"
            onClick={() => navigate('events')}
            className="si-mint-panel mt-2.5 flex w-full items-center gap-3.5 rounded-[22px] p-3.5 text-left hover:border-[#143A2B]/20 cursor-pointer"
          >
            <img
              src={ILLUSTRATION_ASSETS.hackathonEvent}
              alt=""
              aria-hidden="true"
              className="h-16 w-20 shrink-0 rounded-[14px] bg-[#F8F7F0] object-contain p-1"
            />
            <div className="min-w-0 flex-1">
              <StatusBadge tone="demo">{SAMPLE_EVENTS.length} Sample Events</StatusBadge>
              <h3 className="font-display mt-1.5 text-[15.5px] font-bold text-[#143A2B]">
                Build Sprints & Feedback Jams
              </h3>
              <p className="mt-0.5 text-[12.5px] text-[#43564A]">
                Demo community events — team up via Skillinf Connect.
              </p>
            </div>
            <CalendarDays className="h-5 w-5 shrink-0 text-[#2F6545]" aria-hidden="true" />
          </button>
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
            {quickList.map((program) => (
              <ProgramCard
                key={program.id}
                program={program}
                saved={savedProgramIds.includes(program.id)}
                appStatus={applications[program.id]}
                onToggleSave={() => toggleSaveProgram(program.id)}
                onOpen={() => navigate('internship-detail', program.id)}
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
    savedProgramIds,
    toggleSaveProgram,
    applications,
    navigate,
    reducedMotion,
  } = useAppState();

  const [sortBy, setSortBy] = useState<'recommended' | 'shortest' | 'longest'>('recommended');
  const [savedOnly, setSavedOnly] = useState(false);
  const [simulatingLoad, setSimulatingLoad] = useState(false);

  const filtered = useMemo(() => {
    const q = exploreQuery.trim().toLowerCase();
    const list = INTERNSHIP_PROGRAMS.filter((p) => {
      if (exploreDomain !== 'All' && p.domain !== exploreDomain) return false;
      if (savedOnly && !savedProgramIds.includes(p.id)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.domain.toLowerCase().includes(q) ||
        p.outcome.toLowerCase().includes(q) ||
        p.skills.some((s) => s.toLowerCase().includes(q))
      );
    });

    if (sortBy === 'shortest') return [...list].sort((a, b) => a.durationWeeks - b.durationWeeks);
    if (sortBy === 'longest') return [...list].sort((a, b) => b.durationWeeks - a.durationWeeks);
    return list;
  }, [exploreQuery, exploreDomain, savedOnly, savedProgramIds, sortBy]);

  const triggerLoadingPreview = () => {
    setSimulatingLoad(true);
    window.setTimeout(() => setSimulatingLoad(false), 450);
  };

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title="Internship tracks"
        subtitle={`${filtered.length} sample programmes`}
        rightSlot={
          <button
            type="button"
            onClick={triggerLoadingPreview}
            className="min-h-[40px] rounded-full bg-[#E3EBDD] px-3 text-[12px] font-semibold text-[#143A2B] cursor-pointer"
          >
            Refresh
          </button>
        }
      />

      <main className="device-screen__content px-4 pt-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#43564A]"
            aria-hidden="true"
          />
          <input
            type="search"
            enterKeyHint="search"
            aria-label="Filter internship results"
            value={exploreQuery}
            onChange={(e) => setExploreQuery(e.target.value)}
            placeholder="Search role, domain, skill..."
            className="min-h-[48px] w-full rounded-full border border-[#143A2B]/14 bg-[#F8F7F0] pr-10 pl-10 text-[16px] text-[#18251E]"
          />
          {exploreQuery && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setExploreQuery('')}
              className="absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[#43564A] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="no-scrollbar -mx-4 mt-2.5 flex gap-2 overflow-x-auto px-4 py-1">
          <FilterChip selected={savedOnly} onClick={() => setSavedOnly((v) => !v)}>
            Saved ({savedProgramIds.length})
          </FilterChip>
          {(['All', ...DOMAIN_OPTIONS] as (DomainTag | 'All')[]).map((d) => (
            <FilterChip
              key={d}
              selected={exploreDomain === d}
              onClick={() => setExploreDomain(d)}
            >
              {d}
            </FilterChip>
          ))}
        </div>

        {/* Sort row */}
        <div className="mt-2.5 flex items-center justify-between gap-2">
          <span className="text-[12px] font-medium text-[#43564A]">
            Durations vary by track (4–10 wks)
          </span>
          <label className="flex items-center gap-1.5 text-[12px] font-semibold text-[#143A2B]">
            <span>Sort:</span>
            <select
              aria-label="Sort internship tracks"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="min-h-[36px] rounded-full border border-[#143A2B]/16 bg-[#F8F7F0] px-2.5 text-[12px] font-semibold text-[#143A2B]"
            >
              <option value="recommended">Recommended</option>
              <option value="shortest">Shortest first</option>
              <option value="longest">Longest first</option>
            </select>
          </label>
        </div>

        <div className="mt-3 flex flex-col gap-3 pb-2">
          {simulatingLoad ? (
            <>
              <SkeletonCard />
              <SkeletonCard />
            </>
          ) : filtered.length > 0 ? (
            filtered.map((program) => (
              <ProgramCard
                key={program.id}
                program={program}
                saved={savedProgramIds.includes(program.id)}
                appStatus={applications[program.id]}
                onToggleSave={() => toggleSaveProgram(program.id)}
                onOpen={() => navigate('internship-detail', program.id)}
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
                setSavedOnly(false);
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
    applyToProgram,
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
        {/* Hero */}
        <div className="si-hero-gloss si-dark-surface rounded-[26px] p-4.5 text-[#F3F1E7]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <StatusBadge tone="lime">{program.durationWeeks} weeks</StatusBadge>
              <h2 className="font-display mt-2.5 text-[21px] leading-tight font-bold">
                {program.title}
              </h2>
              <p className="mt-1.5 text-[13px] text-[#C4D3BE]">
                {program.level} · {program.mode} · Sample listing
              </p>
            </div>
            <img
              src={ILLUSTRATION_ASSETS.internshipOpportunity}
              alt=""
              aria-hidden="true"
              className="h-16 w-20 shrink-0 rounded-[14px] bg-[#F8F7F0] object-contain p-1"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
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

        {/* Sections */}
        <section className="mt-4 flex flex-col gap-3">
          <div className="si-ivory-card rounded-[20px] p-4">
            <h3 className="font-display text-[15px] font-bold text-[#143A2B]">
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
            <h3 className="font-display text-[15px] font-bold text-[#143A2B]">
              Who it is for
            </h3>
            <p className="mt-1 text-[14px] text-[#43564A]">{program.whoIsItFor}</p>
          </div>

          <div className="si-ivory-card rounded-[20px] p-4">
            <h3 className="font-display text-[15px] font-bold text-[#143A2B]">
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
            <h3 className="font-display text-[15px] font-bold text-[#143A2B]">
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

        <div className="mt-5 flex flex-col gap-2.5 pb-2">
          {appStatus === 'not-applied' ? (
            <Button variant="primary" fullWidth onClick={() => applyToProgram(program.id)}>
              Apply now (Demo)
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          ) : (
            <Button
              variant="dark"
              fullWidth
              onClick={() => navigate('application-state', program.id)}
            >
              View application status ({appStatus})
            </Button>
          )}
          <Button variant="secondary" fullWidth onClick={() => navigate('infi-guide')}>
            Ask Infi about this track
          </Button>
        </div>
      </main>
    </div>
  );
};

/* ----------------------- 11. Application State -------------------------- */
export const ApplicationStateScreen: React.FC<{ programId?: string }> = ({ programId }) => {
  const { goBack, applications, cycleApplicationSampleState, switchTab, reducedMotion } =
    useAppState();

  const program =
    INTERNSHIP_PROGRAMS.find((p) => p.id === programId) ?? INTERNSHIP_PROGRAMS[0];
  const currentStatus: ApplicationStatus =
    applications[program.id] && applications[program.id] !== 'not-applied'
      ? applications[program.id]
      : 'submitted';

  const statusConfig = {
    submitted: {
      badge: 'Submitted (Demo)',
      tone: 'lime' as const,
      pose: 'encourage' as const,
      headline: 'Application received in demo',
      explain:
        'Your track goals are logged locally. Next, a mentor reviews cohort timing and sends onboarding access.',
      icon: <FileCheck className="h-5 w-5 text-[#143A2B]" aria-hidden="true" />,
    },
    'under-review': {
      badge: 'Under review (Sample)',
      tone: 'warning' as const,
      pose: 'thinking' as const,
      headline: 'Reviewing track fit & cohort',
      explain:
        'No action needed right now. You can browse Week 1 preparation concepts or meet peers in Connect.',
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

      <main className="device-screen__content px-4 pt-4">
        <div className="si-ivory-card flex flex-col items-center rounded-[26px] p-5 text-center">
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
          <h2 className="font-display mt-3 text-[21px] font-bold text-[#143A2B]">
            {statusConfig.headline}
          </h2>
          <p className="mt-1.5 text-[14px] leading-relaxed text-[#43564A]">
            {statusConfig.explain}
          </p>
        </div>

        {/* Sample state previewer for QA/evaluation */}
        <section className="si-mint-panel mt-4 rounded-[20px] p-4" aria-label="Preview sample application states">
          <p className="text-[13px] font-semibold text-[#2F6545]">
            Preview sample state
          </p>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {(['submitted', 'under-review', 'accepted'] as const).map((stateKey) => (
              <button
                key={stateKey}
                type="button"
                onClick={() => cycleApplicationSampleState(program.id, stateKey)}
                aria-pressed={currentStatus === stateKey}
                className={`min-h-[42px] rounded-full border px-1.5 text-[11.5px] font-semibold whitespace-nowrap cursor-pointer ${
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

        <div className="mt-5 flex flex-col gap-2.5 pb-2">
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
      </main>
    </div>
  );
};
