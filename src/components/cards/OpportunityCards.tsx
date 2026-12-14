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
          <span className="font-mono-num text-[12px] font-semibold text-[#DDF69C]">
            {program.durationWeeks} weeks · {program.level}
          </span>
          {appStatus && appStatus !== 'not-applied' && (
            <StatusBadge tone={appStatus === 'accepted' ? 'success' : 'lime'}>
              {appStatus === 'accepted'
                ? 'Accepted (Demo)'
                : appStatus === 'under-review'
                  ? 'Under review'
                  : 'Applied'}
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
  appStatus?: ApplicationStatus;
  onToggleSave: () => void;
  onOpen: () => void;
  reducedMotion?: boolean;
}

export const InternshipCard: React.FC<InternshipCardProps> = ({
  program,
  saved,
  appStatus,
  onToggleSave,
  onOpen,
  reducedMotion = false,
}) => {
  const artUrl = getDomainCardArt(program.domain);

  return (
    <CardShell variant="image-led" interactive className="group">
      <div className="relative">
        <CardMedia
          src={artUrl}
          alt={`${program.domain} illustration`}
          aspect="compact"
          reducedMotion={reducedMotion}
          badge={
            <span className="inline-flex items-center rounded-full border border-[#0B2B1E]/12 bg-[#F9F7F0]/94 px-2.5 py-0.5 text-[12px] font-semibold text-[#0B2B1E] shadow-xs">
              {program.domain}
            </span>
          }
        />

        <button
          type="button"
          onClick={onToggleSave}
          aria-label={saved ? `Remove ${program.title} from saved` : `Save ${program.title}`}
          aria-pressed={saved}
          className="absolute top-2.5 right-2.5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0B2B1E]/12 bg-[#F9F7F0]/94 text-[#0B2B1E] shadow-xs hover:bg-[#E2EBDD] cursor-pointer"
        >
          <Bookmark
            className={`h-4 w-4 ${saved ? 'fill-[#0B2B1E]' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <button
        type="button"
        onClick={onOpen}
        className="block w-full p-4 text-left cursor-pointer"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-num text-[12px] font-semibold text-[#1D6844]">
            {program.durationWeeks} weeks
          </span>
          {appStatus && appStatus !== 'not-applied' ? (
            <StatusBadge tone={appStatus === 'accepted' ? 'success' : 'warning'}>
              {appStatus === 'accepted'
                ? 'Accepted (Demo)'
                : appStatus === 'under-review'
                  ? 'Under review'
                  : 'Applied'}
            </StatusBadge>
          ) : (
            <span className="text-[12px] font-medium text-[#536258]">
              {program.level}
            </span>
          )}
        </div>

        <h3 className="si-h3 mt-1.5 min-w-0 text-[#0B2B1E] break-words">
          {program.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-[13.5px] leading-snug text-[#435247]">
          {program.outcome}
        </p>

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#0B2B1E]/8 pt-2.5 text-[12.5px] font-semibold text-[#1D6844]">
          <span className="font-normal text-[#536258]">{program.mode}</span>
          <span className="inline-flex shrink-0 items-center gap-1">
            Inspect track
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </button>
    </CardShell>
  );
};

/* --------------------- B2. Compact Horizontal Listing --------------------- */
interface InternshipListItemProps {
  program: InternshipProgram;
  description?: string;
  imageSrc?: string;
  onOpen: () => void;
  reducedMotion?: boolean;
  compactHome?: boolean;
}

export const InternshipListItem: React.FC<InternshipListItemProps> = ({
  program,
  description,
  imageSrc,
  onOpen,
  reducedMotion = false,
  compactHome = false,
}) => {
  const artUrl = compactHome ? imageSrc : imageSrc ?? getDomainCardArt(program.domain);

  if (compactHome) {
    return (
      <CardShell
        variant="neutral"
        interactive
        className="rounded-[20px] border-[#D8DED0] bg-[#FBFAF4] shadow-[0_4px_18px_rgba(18,61,44,0.05)]"
      >
        <button
          type="button"
          onClick={onOpen}
          className="group flex min-w-0 w-full items-center gap-2.5 p-2.5 text-left active:scale-[0.99] cursor-pointer"
        >
          <div className="grid h-[62px] w-[82px] min-[380px]:h-[66px] min-[380px]:w-[88px] shrink-0 place-items-center overflow-hidden rounded-[14px] bg-[#E9EFE3]">
            {artUrl ? (
              <img
                src={artUrl}
                alt={`${program.domain} artwork`}
                className="h-full w-full object-cover object-center scale-[1.06] transition-transform duration-200 ease-out group-hover:scale-[1.08]"
              />
            ) : (
              <Sparkles className="h-5 w-5 text-[#174832]" aria-hidden="true" />
            )}
          </div>

          <div className="min-w-0 flex-1 space-y-0.5">
            <div className="flex min-w-0 items-start justify-between gap-2">
              <h3 className="min-w-0 text-[14px] font-semibold leading-[1.2] text-[#1C2921]">
                {program.title.replace(/\s+Track$/, '')}
              </h3>
              <span className="shrink-0 rounded-full bg-[#E7EDDF] px-2 py-0.5 text-[12px] font-medium leading-none text-[#31543D]">
                {program.durationWeeks} weeks
              </span>
            </div>
            <p className="text-[12.5px] leading-[1.35] text-[#66736A]">
              {description ?? program.outcome}
            </p>
          </div>

          <ArrowRight className="h-4 w-4 shrink-0 text-[#31543D]" aria-hidden="true" />
        </button>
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
