import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CardMedia, CardShell } from '@/components/cards/CardShell';
import { InfiCharacter } from '@/components/InfiCharacter';
import { Button, ProgressBar, StatusBadge } from '@/components/ui/Primitives';
import { CARD_ART_ASSETS, getProjectCardArt } from '@/data/assets';
import type { DomainTag } from '@/types/skillinf';

/* ------------------------ C1. Active Learning Card ------------------------ */
interface ActiveLearningCardProps {
  programLabel: string;
  moduleTag?: string;
  lessonTitle: string;
  progressPct: number;
  progressText?: string;
  onContinue: () => void;
  onSecondaryAction?: () => void;
  secondaryLabel?: string;
  reducedMotion?: boolean;
  compactHome?: boolean;
}

export const ActiveLearningCard: React.FC<ActiveLearningCardProps> = ({
  programLabel,
  moduleTag,
  lessonTitle,
  progressPct,
  progressText,
  onContinue,
  onSecondaryAction,
  secondaryLabel,
  reducedMotion = false,
  compactHome = false,
}) => {
  if (compactHome) {
    // Thumb-zone Home continuation card: visually secondary to top Featured Event hero
    return (
      <CardShell
        variant="soft"
        className="rounded-[20px] border-[#0B2B1E]/14 bg-[#E6EFE4] px-3.5 py-2.5 text-[#0B2B1E]"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.02em] text-[#1D6844]">
              <span className="si-active-eyebrow min-w-0 truncate">{programLabel}</span>
              {moduleTag && (
                <span className="si-active-moduletag font-mono-num shrink-0 whitespace-nowrap rounded-full bg-[#0B2B1E]/10 px-2 py-0.5 text-[12px] font-semibold text-[#0B2B1E]">
                  {moduleTag}
                </span>
              )}
            </div>
            <h2 className="mt-0.5 text-[14px] font-semibold leading-[1.22] text-[#0B2B1E]">
              {lessonTitle}
            </h2>
            <div className="mt-1.5 flex items-center gap-2">
              <div className="min-w-0 flex-1">
                <ProgressBar value={progressPct} label={programLabel} reducedMotion={reducedMotion} />
              </div>
              <span className="font-mono-num shrink-0 text-[12px] font-semibold text-[#1D6844]">
                {progressPct}%
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onContinue}
            className="si-continue-btn inline-flex min-h-[44px] min-w-[108px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#0B2B1E] px-4 text-[13.5px] font-semibold text-[#F5F2E8] transition-transform duration-150 hover:bg-[#123D2C] active:scale-[0.98] cursor-pointer"
          >
            <span>Continue</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </CardShell>
    );
  }

  return (
    <CardShell variant="featured" className="rounded-[24px] p-[18px]">
      <div className="flex items-center justify-between gap-2">
        <p className="si-active-eyebrow min-w-0 truncate text-[12px] font-semibold uppercase tracking-[0.03em] text-[#DDF69C]">
          {programLabel}
        </p>
        {moduleTag && (
          <span className="si-active-moduletag font-mono-num shrink-0 whitespace-nowrap rounded-full bg-[#F5F2E8]/12 px-2 py-0.5 text-[12px] font-semibold tracking-[0.02em] text-[#DDF69C]">
            {moduleTag}
          </span>
        )}
      </div>

      <div className="mt-2.5 flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h2 className="si-h2 text-[#F5F2E8]">{lessonTitle}</h2>
          {progressText && (
            <p className="mt-1 text-[12.5px] text-[#C7D8C0]">{progressText}</p>
          )}
        </div>

        <InfiCharacter
          pose="working"
          size="sm"
          ambient="idle"
          reducedMotion={reducedMotion}
          decorative
        />
      </div>

      <div className="mt-3">
        <div className="mb-1 flex items-center justify-between gap-2 text-[12px] text-[#B9C8B2]">
          <span className="truncate">Module progress</span>
          <span className="font-mono-num shrink-0 font-semibold text-[#DDF69C]">
            {progressPct}%
          </span>
        </div>
        <ProgressBar value={progressPct} dark label={programLabel} reducedMotion={reducedMotion} />
      </div>

      <div className="mt-3.5 flex items-center gap-2">
        <Button variant="primary" size="sm" className="flex-1" onClick={onContinue}>
          Continue lesson
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
        {onSecondaryAction && secondaryLabel && (
          <Button variant="secondary" size="sm" onClick={onSecondaryAction}>
            {secondaryLabel}
          </Button>
        )}
      </div>
    </CardShell>
  );
};

/* ----------------------- C2. Unstarted Learning Track --------------------- */
interface LearningTrackCardProps {
  title: string;
  description: string;
  durationWeeks: number;
  artworkSrc?: string;
  onExplore: () => void;
  reducedMotion?: boolean;
}

export const LearningTrackCard: React.FC<LearningTrackCardProps> = ({
  title,
  description,
  durationWeeks,
  artworkSrc = CARD_ART_ASSETS.learning.guidedTracks,
  onExplore,
  reducedMotion = false,
}) => (
  <CardShell variant="image-led" interactive className="group">
    <CardMedia
      src={artworkSrc}
      alt={`${title} guided track artwork`}
      aspect="compact"
      reducedMotion={reducedMotion}
    />
    <div className="p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[12px] font-semibold text-[#1D6844]">
          Guided track
        </span>
        <span className="font-mono-num rounded-full bg-[#E2EBDD] px-2.5 py-0.5 text-[12px] font-semibold text-[#0B2B1E]">
          {durationWeeks} wks
        </span>
      </div>
      <h3 className="si-h3 mt-1.5 text-[#0B2B1E]">{title}</h3>
      <p className="mt-1 line-clamp-2 text-[13.5px] leading-snug text-[#435247]">
        {description}
      </p>
      <button
        type="button"
        onClick={onExplore}
        className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#E2EBDD] px-3.5 text-[12.5px] font-semibold text-[#0B2B1E] hover:bg-[#D2E2C9] cursor-pointer"
      >
        Explore track
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  </CardShell>
);

/* ------------------------ D. Project Showcase Card ------------------------ */
interface ProjectShowcaseCardProps {
  title: string;
  domain: DomainTag;
  techStack: string[];
  statusLabel: string;
  statusTone?: 'success' | 'warning' | 'lime' | 'demo';
  dueLabel?: string;
  compact?: boolean;
  reducedMotion?: boolean;
  actions?: React.ReactNode;
}

export const ProjectShowcaseCard: React.FC<ProjectShowcaseCardProps> = ({
  title,
  domain,
  techStack,
  statusLabel,
  statusTone = 'warning',
  dueLabel,
  compact = false,
  reducedMotion = false,
  actions,
}) => {
  const artUrl = getProjectCardArt(domain);

  if (compact) {
    return (
      <CardShell variant="neutral" className="p-3.5">
        <div className="flex items-start gap-3">
          <CardMedia
            src={artUrl}
            alt={`${domain} project showcase visual`}
            aspect="thumb"
            reducedMotion={reducedMotion}
            className="h-[60px] w-[76px] rounded-[12px]"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <StatusBadge tone={statusTone}>{statusLabel}</StatusBadge>
              {dueLabel && (
                <span className="text-[12px] font-medium text-[#536258]">{dueLabel}</span>
              )}
            </div>
            <h3 className="si-h4 mt-1.5 text-[#0B2B1E] break-words">{title}</h3>
          </div>
        </div>
        {actions && <div className="mt-3">{actions}</div>}
      </CardShell>
    );
  }

  return (
    <CardShell variant="image-led" className="group">
      <CardMedia
        src={artUrl}
        alt={`${domain} project showcase visual`}
        aspect="compact"
        reducedMotion={reducedMotion}
        badge={
          <span className="inline-flex items-center rounded-full border border-[#0B2B1E]/12 bg-[#F9F7F0]/94 px-2.5 py-0.5 text-[12px] font-semibold text-[#0B2B1E]">
            {domain}
          </span>
        }
      />
      <div className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <StatusBadge tone={statusTone}>{statusLabel}</StatusBadge>
          {dueLabel && (
            <span className="text-[12px] font-medium text-[#536258]">{dueLabel}</span>
          )}
        </div>

        <h3 className="si-h3 mt-2 text-[#0B2B1E] break-words">{title}</h3>

        {techStack.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {techStack.slice(0, 2).map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-[#E2EBDD] px-2.5 py-0.5 text-[12px] font-medium text-[#0B2B1E]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {actions && <div className="mt-3.5">{actions}</div>}
      </div>
    </CardShell>
  );
};
