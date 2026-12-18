import React from 'react';
import { ArrowRight, Bookmark, ChevronRight, Sparkles } from 'lucide-react';
import { CardMedia, CardShell } from '@/components/cards/CardShell';
import { Button, StatusBadge } from '@/components/ui/Primitives';
import { getDomainCardArt } from '@/data/assets';
import type { ApplicationStatus, InternshipProgram } from '@/types/skillinf';

/* ---------------------- A. Featured Opportunity Card ---------------------- */
interface FeaturedOpportunityCardProps {
  program: InternshipProgram;
  appStatus?: ApplicationStatus;
  onInspect: () => void;
  onViewAll?: () => void;
  totalTracksCount?: number;
  reducedMotion?: boolean;
}

export const FeaturedOpportunityCard: React.FC<FeaturedOpportunityCardProps> = ({
  program,
  appStatus,
  onInspect,
  onViewAll,
  totalTracksCount,
  reducedMotion = false,
}) => {
  const artUrl = getDomainCardArt(program.domain);

  return (
    <CardShell variant="featured" className="group">
      <CardMedia
        src={artUrl}
        alt={`${program.domain} domain studio visual`}
        aspect="wide"
        reducedMotion={reducedMotion}
        badge={
          <span className="inline-flex items-center rounded-full bg-[#071F16]/82 px-2.5 py-1 text-[12px] font-semibold text-[#DDF69C] backdrop-blur-xs">
            Featured · {program.domain}
          </span>
        }
      />

      <div className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="tabular-nums text-[12px] font-semibold text-[#DDF69C]">
            {program.durationWeeks} weeks · {program.level}
          </span>
          {appStatus && appStatus !== 'not-applied' && appStatus !== 'accepted' && (
            <StatusBadge tone="lime">
              {appStatus === 'under-review' ? 'Under review' : 'Submitted'}
            </StatusBadge>
          )}
        </div>

        <h2 className="si-h2 mt-1.5 text-[#F5F2E8]">{program.title}</h2>
        <p className="mt-1 line-clamp-2 text-[13.5px] leading-snug text-[#D4E1CD]">
          {program.outcome}
        </p>

        <div className="mt-3.5 flex items-center gap-2">
          <Button variant="primary" size="sm" onClick={onInspect}>
            Inspect track
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          {onViewAll && totalTracksCount && (
            <button
              type="button"
              onClick={onViewAll}
              className="min-h-[42px] rounded-full px-3 text-[13px] font-semibold text-[#DDF69C] hover:bg-[#F3F1E7]/10 cursor-pointer"
            >
              All {totalTracksCount} tracks
            </button>
          )}
        </div>
      </div>
    </CardShell>
  );
};

/* ---------------------- B1. Internship Discovery Card --------------------- */
interface InternshipCardProps {
  program: InternshipProgram;
  saved: boolean;
  onToggleSave: () => void;
  onOpen: () => void;
  reducedMotion?: boolean;
  lazy?: boolean;
}

export const InternshipCard: React.FC<InternshipCardProps> = ({
  program,
  saved,
  onToggleSave,
  onOpen,
  reducedMotion = false,
  lazy = false,
}) => {
  const artUrl = getDomainCardArt(program.domain);

  return (
    <CardShell variant="image-led" interactive className="group relative">
      <button
        type="button"
        onClick={onOpen}
        className="block w-full text-left cursor-pointer"
      >
        <CardMedia
          src={artUrl}
          alt={`${program.domain} illustration`}
          aspect="compact"
          loading={lazy ? 'lazy' : 'eager'}
          reducedMotion={reducedMotion}
          badge={
            <span className="inline-flex items-center rounded-full border border-[#0B2B1E]/12 bg-[#F9F7F0]/94 px-2.5 py-0.5 text-[12px] font-semibold text-[#0B2B1E]">
              {program.domain}
            </span>
          }
        />

        <div className="p-4">
          <p className="font-mono-num text-[12px] font-semibold text-[#1D6844]">
            {program.durationWeeks} weeks
          </p>

          <h3 className="si-h3 mt-1 min-w-0 text-[#0B2B1E] break-words">
            {program.title}
          </h3>

          <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#0B2B1E]/8 pt-2.5 text-[12.5px] font-semibold text-[#1D6844]">
            <span className="font-normal text-[#536258]">{program.mode}</span>
            <span className="inline-flex shrink-0 items-center gap-1">
              Inspect track
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </button>

      <button
        type="button"
        onClick={onToggleSave}
        aria-label={saved ? `Remove ${program.title} from saved` : `Save ${program.title}`}
        aria-pressed={saved}
        className="absolute top-2.5 right-2.5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#0B2B1E]/12 bg-[#F9F7F0]/94 text-[#0B2B1E] hover:bg-[#E2EBDD] cursor-pointer"
      >
        <Bookmark
          className={`h-4 w-4 ${saved ? 'fill-[#0B2B1E]' : ''}`}
          aria-hidden="true"
        />
      </button>
    </CardShell>
  );
};

/* ---------------- B1b. Dark-Plinth Track Showcase Card -------------------- */
interface InternshipTrackShowcaseCardProps {
  program: InternshipProgram;
  onOpen: () => void;
  reducedMotion?: boolean;
  lazy?: boolean;
}

export const InternshipTrackShowcaseCard: React.FC<InternshipTrackShowcaseCardProps> = ({
  program,
  onOpen,
  reducedMotion = false,
  lazy = false,
}) => {
  const artUrl = getDomainCardArt(program.domain);

  return (
    <article className="overflow-hidden rounded-[22px] bg-[#08291E] shadow-[0_12px_28px_rgba(7,31,22,0.12)]">
      <button
        type="button"
        onClick={onOpen}
        className="si-hover-lift group relative block w-full text-left active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B9ED49] cursor-pointer"
      >
        {/* Pure upper domain illustration canvas (~64% of card) */}
        <div className="relative h-[164px] w-full overflow-hidden bg-[#E7ECE2]">
          <img
            src={artUrl}
            alt=""
            aria-hidden="true"
            width={800}
            height={450}
            loading={lazy ? 'lazy' : 'eager'}
            decoding={lazy ? 'async' : 'sync'}
            className={`h-full w-full object-cover object-[50%_38%] ${
              reducedMotion
                ? ''
                : 'transition-transform duration-300 ease-out group-hover:scale-[1.03]'
            }`}
          />
          {/* Smooth upward emerald mist blending the art horizon into the text plinth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-9"
            style={{
              background:
                'linear-gradient(180deg, rgba(8, 41, 30, 0) 0%, rgba(8, 41, 30, 0.36) 52%, #08291E 100%)',
            }}
          />
        </div>

        {/* Lower deep-forest emerald block with crisp white typography */}
        <div
          className="relative px-4 pt-1 pb-4 text-[#F6F3E8]"
          style={{
            background:
              'linear-gradient(162deg, #08291E 0%, #0D3A2A 62%, #071F16 100%)',
          }}
        >
          <div className="flex items-center justify-between gap-2 text-[12px] font-medium leading-[1.3]">
            <span className="text-[#DDF69C]">{program.domain}</span>
            <span className="font-mono-num text-[#E2ECE0]">
              {program.durationWeeks} weeks
            </span>
          </div>

          <h2 className="mt-1 font-editorial text-[24px] font-normal leading-[1.12] tracking-[-0.018em] text-[#FFFFFF]">
            {program.title}
          </h2>

          <div className="mt-2.5 flex items-center justify-between gap-3 border-t border-[#F6F3E8]/14 pt-2.5 text-[12.5px]">
            <span className="truncate text-[#DCE8D8]">{program.mode}</span>
            <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#FFFFFF]">
              <span>Inspect track</span>
              <ArrowRight
                className={`h-3.5 w-3.5 text-[#B9ED49] ${
                  reducedMotion
                    ? ''
                    : 'transition-transform duration-150 ease-out group-hover:translate-x-0.5'
                }`}
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </button>
    </article>
  );
};

/* --------------------- B2. Compact Horizontal Listing --------------------- */
interface InternshipListItemProps {
  program: InternshipProgram;
  description?: string;
  imageSrc?: string;
  href?: string;
  onOpen: () => void;
  reducedMotion?: boolean;
  compactHome?: boolean;
}

export const InternshipListItem: React.FC<InternshipListItemProps> = ({
  program,
  description,
  imageSrc,
  href,
  onOpen,
  reducedMotion = false,
  compactHome = false,
}) => {
  const artUrl = compactHome ? imageSrc : imageSrc ?? getDomainCardArt(program.domain);

  if (compactHome) {
    const compactBody = (
      <>
        <div className="grid h-[58px] w-[74px] shrink-0 place-items-center overflow-hidden rounded-[12px] bg-[#E9EFE3]">
          {artUrl ? (
            <img
              src={artUrl}
              alt={`${program.domain} artwork`}
              width={148}
              height={116}
              className="h-full w-full object-cover object-center scale-[1.06] transition-transform duration-200 ease-out group-hover:scale-[1.08]"
            />
          ) : (
            <Sparkles className="h-5 w-5 text-[#174832]" aria-hidden="true" />
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-0.5">
          <h3 className="text-[14px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#1C2921]">
            {program.title.replace(/\s+Track$/, '')}
          </h3>
          <p className="text-[12.5px] leading-[1.3] text-[#526056]">
            {description ?? program.outcome}
          </p>
          <div className="pt-0.5">
            <span className="inline-flex items-center rounded-full bg-[#E7EDDF] px-2.5 py-0.5 text-[12px] font-medium leading-[1.15] text-[#31543D]">
              {program.durationWeeks} weeks
            </span>
          </div>
        </div>

        <ArrowRight className="h-4 w-4 shrink-0 text-[#31543D]" aria-hidden="true" />
      </>
    );

    return (
      <CardShell
        variant="neutral"
        interactive
        className="rounded-[20px] border-[#D8DED0] bg-[#FBFAF4]"
      >
        {href ? (
          <a
            href={href}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              onOpen();
            }}
            className="si-home-rec-btn group flex min-w-0 w-full items-center gap-3 p-2.5 text-left active:scale-[0.99] cursor-pointer"
          >
            {compactBody}
          </a>
        ) : (
          <button
            type="button"
            onClick={onOpen}
            className="si-home-rec-btn group flex min-w-0 w-full items-center gap-3 p-2.5 text-left active:scale-[0.99] cursor-pointer"
          >
            {compactBody}
          </button>
        )}
      </CardShell>
    );
  }

  return (
    <CardShell variant="neutral" interactive>
      <button
        type="button"
        onClick={onOpen}
        className="group flex w-full items-center gap-3.5 p-3 text-left active:scale-[0.99] cursor-pointer"
      >
        <CardMedia
          src={artUrl ?? getDomainCardArt(program.domain)}
          alt={`${program.domain} illustration`}
          aspect="thumb"
          reducedMotion={reducedMotion}
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-1.5">
            <h3 className="truncate text-[14px] font-semibold text-[#0B2B1E]">
              {program.title}
            </h3>
            <span className="font-mono-num shrink-0 rounded-full bg-[#E2EBDD] px-2 py-0.5 text-[12px] font-semibold text-[#0B2B1E]">
              {program.durationWeeks} wks
            </span>
          </div>
          <p className="mt-0.5 truncate text-[12px] text-[#435247]">
            {description ?? program.outcome}
          </p>
        </div>

        <ChevronRight className="h-4 w-4 shrink-0 text-[#536258]" aria-hidden="true" />
      </button>
    </CardShell>
  );
};
