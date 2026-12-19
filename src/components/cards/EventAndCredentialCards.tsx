import React from 'react';
import { ArrowRight, CalendarDays, CheckCircle2, ChevronRight, Clock, Globe2, Lock, Users } from 'lucide-react';
import { CardMedia, CardShell } from '@/components/cards/CardShell';
import { InfiCharacter } from '@/components/InfiCharacter';
import { ProgressBar, StatusBadge } from '@/components/ui/Primitives';
import { Download } from 'lucide-react';
import { CARD_ART_ASSETS, CERTIFICATE_ART_ASSETS, getEventCardArt } from '@/data/assets';
import type { CertificateItem, EventRegistrationState, SkillinfEvent } from '@/types/skillinf';
import { cn } from '@/utils/cn';
import { formatRegistrationCountdown, getEventPrimaryCtaLabel } from '@/utils/eventUtils';

/* --------------------------- E1. Event Card ------------------------------- */
interface EventCardProps {
  event: SkillinfEvent;
  registered?: boolean;
  closed?: boolean;
  coverSrc?: string;
  onOpen: () => void;
  compactHome?: boolean;
  reducedMotion?: boolean;
}

export const EventCard: React.FC<EventCardProps> = ({
  event,
  registered = false,
  closed = false,
  coverSrc,
  onOpen,
  compactHome = false,
  reducedMotion = false,
}) => {
  const artUrl = coverSrc ?? event.cover ?? getEventCardArt(event.category);
  const regState: EventRegistrationState = closed
    ? 'closed'
    : registered || event.registrationState === 'registered'
      ? 'registered'
      : 'open';
  const countdown =
    regState === 'open' ? formatRegistrationCountdown(event.registrationDeadline) : null;
  const ctaLabel = getEventPrimaryCtaLabel(regState, event.ctaLabel);

  if (compactHome) {
    return (
      <CardShell
        variant="soft"
        interactive
        className="rounded-[20px] border-[#D8DED0] bg-[#E8EEE3]"
      >
        <button
          type="button"
          onClick={onOpen}
          className="group flex min-w-0 w-full items-center gap-3 p-2.5 text-left active:scale-[0.99] cursor-pointer"
        >
          <div className="grid h-[58px] w-[74px] shrink-0 place-items-center overflow-hidden rounded-[12px] bg-[#0B2B1E]">
            <img
              src={artUrl}
              alt={`${event.title} cover artwork`}
              width={148}
              height={116}
              className="h-full w-full object-cover object-center transition-transform duration-200 ease-out group-hover:scale-[1.04]"
            />
          </div>
          <div className="min-w-0 flex-1 space-y-0.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="min-w-0 text-[14px] font-semibold leading-[1.2] text-[#1C2921]">
                {event.title}
              </h3>
              {regState === 'registered' && <StatusBadge tone="success">Registered</StatusBadge>}
              {regState === 'closed' && <StatusBadge tone="warning">Closed</StatusBadge>}
            </div>
            <p className="text-[12.5px] leading-[1.3] text-[#435247]">
              {event.dateLabel} · {event.formatLabel}
            </p>
            <p className="text-[12px] font-medium leading-[1.3] tracking-[-0.01em] text-[#1D6844]">
              {countdown
                ? `Registration closes in ${countdown}`
                : event.prizeLabel ?? 'Prize details to be announced'}
            </p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#1D6844]" aria-hidden="true" />
        </button>
      </CardShell>
    );
  }

  return (
    <CardShell variant="image-led" interactive className="group">
      <button type="button" onClick={onOpen} className="block w-full text-left cursor-pointer">
        <div className="relative">
          <CardMedia
            src={artUrl}
            alt={`${event.title} visual`}
            aspect="compact"
            reducedMotion={reducedMotion}
            badge={
              <span className="inline-flex items-center rounded-full border border-[#0B2B1E]/12 bg-[#F9F7F0]/94 px-2.5 py-0.5 text-[12px] font-semibold text-[#0B2B1E]">
                {event.featured ? 'Featured · ' : ''}
                {event.category}
              </span>
            }
          />
          {regState !== 'open' && (
            <div className="pointer-events-none absolute top-2.5 right-2.5 z-10">
              {regState === 'registered' ? (
                <StatusBadge tone="success">Registered</StatusBadge>
              ) : (
                <StatusBadge tone="warning">Closed</StatusBadge>
              )}
            </div>
          )}
        </div>

        <div className="p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-medium text-[#536258]">
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="h-3.5 w-3.5 text-[#1D6844]" aria-hidden="true" />
              {event.dateLabel}
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-[#1D6844]" aria-hidden="true" />
              {event.teamSize}
            </span>
          </div>

          <h2 className="si-h3 mt-1.5 text-[#0B2B1E]">{event.title}</h2>
          <p className="mt-1 line-clamp-2 text-[13.5px] leading-snug text-[#435247]">
            {event.summary}
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#0B2B1E]/8 pt-2.5 text-[12px]">
            <span className="inline-flex items-center gap-1 text-[#536258]">
              <Globe2 className="h-3.5 w-3.5 text-[#1D6844]" aria-hidden="true" />
              {event.formatLabel} · {event.prizeLabel ?? 'Prize details to be announced'}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-[#1D6844]">
              {regState === 'closed' && <Lock className="h-3 w-3" aria-hidden="true" />}
              {ctaLabel}
              {regState !== 'closed' && <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
            </span>
          </div>
          {countdown && (
            <p className="mt-1 text-[12px] font-medium text-[#1D6844]">
              Registration closes in {countdown}
            </p>
          )}
        </div>
      </button>
    </CardShell>
  );
};

/* ------------------------- E2. Hackathon Hero Card ------------------------ */
interface HackathonCardProps {
  event: SkillinfEvent;
  registered: boolean;
  closed?: boolean;
  reducedMotion?: boolean;
}

export const HackathonCard: React.FC<HackathonCardProps> = ({
  event,
  registered,
  closed = false,
  reducedMotion = false,
}) => {
  const regState: EventRegistrationState = closed
    ? 'closed'
    : registered || event.registrationState === 'registered'
      ? 'registered'
      : 'open';
  const countdown =
    regState === 'open' ? formatRegistrationCountdown(event.registrationDeadline) : null;

  return (
    <CardShell variant="featured" className="group">
      <CardMedia
        src={event.cover ?? getEventCardArt(event.category)}
        alt={`${event.title} cover artwork`}
        aspect="wide"
        reducedMotion={reducedMotion}
        badge={
          <span className="inline-flex items-center rounded-full bg-[#071F16]/82 px-2.5 py-1 text-[12px] font-semibold text-[#DDF69C]">
            Demo event · {event.category}
          </span>
        }
      />
      <div className="p-4">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge tone="lime">{event.formatLabel}</StatusBadge>
          {regState === 'registered' && <StatusBadge tone="success">Registered (Demo)</StatusBadge>}
          {regState === 'closed' && <StatusBadge tone="warning">Registration closed</StatusBadge>}
        </div>
        <h2 className="si-h2 mt-2 text-[#F5F2E8]">{event.title}</h2>
        <p className="mt-1 text-[13.5px] leading-relaxed text-[#D4E1CD]">
          {event.summary}
        </p>

        <div className="mt-3.5 grid grid-cols-2 gap-2.5 rounded-[16px] bg-[#F5F2E8]/10 p-3 text-[12px]">
          <div>
            <p className="text-[#B9C8B2]">Schedule</p>
            <p className="font-semibold text-[#F5F2E8]">{event.dateLabel}</p>
          </div>
          <div>
            <p className="text-[#B9C8B2]">Registration</p>
            <p className="font-semibold text-[#F5F2E8]">
              {countdown ? `Registration closes in ${countdown}` : event.deadlineLabel}
            </p>
          </div>
          <div>
            <p className="text-[#B9C8B2]">Team size</p>
            <p className="font-semibold text-[#F5F2E8]">{event.teamSize}</p>
          </div>
          <div>
            <p className="text-[#B9C8B2]">Prize info</p>
            <p className="font-semibold text-[#DDF69C]">
              {event.prizeLabel ?? 'Prize details to be announced'}
            </p>
          </div>
        </div>
      </div>
    </CardShell>
  );
};

/* ------------------------- F. Certificate Mini Card ----------------------- */
interface CertificateMiniCardProps {
  certificate: CertificateItem;
  onOpen: () => void;
  onDownload?: () => void;
  reducedMotion?: boolean;
}

export const CertificateMiniCard: React.FC<CertificateMiniCardProps> = ({
  certificate,
  onOpen,
  onDownload,
  reducedMotion = false,
}) => {
  const isEarned = certificate.status === 'earned-demo';

  if (isEarned) {
    return (
      <CardShell variant="neutral" className="group">
        <button
          type="button"
          onClick={onOpen}
          className="flex w-full cursor-pointer items-center gap-3.5 p-3.5 text-left transition-colors hover:bg-[#F3F1E7]/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D6844]"
        >
          <div className="flex h-[84px] w-[104px] min-[390px]:h-[92px] min-[390px]:w-[116px] shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-[#0B2B1E]/8 bg-[#E3EBDD]/75 p-1.5">
            <img
              src={CERTIFICATE_ART_ASSETS.walletIllustration}
              alt=""
              aria-hidden="true"
              width={720}
              height={460}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <StatusBadge
                tone="success"
                icon={<CheckCircle2 className="h-3 w-3" aria-hidden="true" />}
              >
                Earned
              </StatusBadge>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#536258]" aria-hidden="true" />
            </div>

            <h3 className="mt-1.5 text-[15.5px] font-semibold leading-[1.25] text-[#0B2B1E]">
              {certificate.programTitle}
            </h3>
            <p className="mt-1 text-[12px] leading-[1.35] text-[#435247]">
              {certificate.issuer} · {certificate.issuedDateLabel}
            </p>
          </div>
        </button>

        <div className="flex flex-wrap items-center gap-2 border-t border-[#0B2B1E]/10 bg-[#F5F2E8]/70 px-3 py-2.5">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#0B2B1E] px-3 text-[12.5px] font-semibold text-[#F5F2E8] transition-colors hover:bg-[#143A2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#143A2B]"
          >
            View certificate
          </button>
          {onDownload && (
            <button
              type="button"
              onClick={onDownload}
              aria-label={`Download ${certificate.programTitle} demo PDF`}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#0B2B1E]/16 bg-[#FAF8F2] px-3 text-[12px] font-semibold text-[#1D6844] transition-colors hover:bg-[#E3EBDD]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#143A2B]"
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Demo PDF</span>
            </button>
          )}
        </div>
      </CardShell>
    );
  }

  return (
    <CardShell variant="neutral" interactive className="group">
      <button
        type="button"
        onClick={onOpen}
        className="w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D6844]"
      >
        <div className="flex items-center gap-3 p-3.5">
          <CardMedia
            src={CARD_ART_ASSETS.internships['UI/UX Design']}
            alt={`${certificate.programTitle} track artwork`}
            aspect="thumb"
            reducedMotion={reducedMotion}
            className="h-[68px] w-[84px] rounded-[12px]"
          />

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <StatusBadge
                tone="neutral"
                icon={<Clock className="h-3 w-3" aria-hidden="true" />}
              >
                In progress
              </StatusBadge>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#536258]" aria-hidden="true" />
            </div>

            <h3 className="mt-1.5 text-[15.5px] font-semibold leading-[1.25] text-[#0B2B1E]">
              {certificate.programTitle}
            </h3>
            <p className="mt-0.5 text-[12px] text-[#435247]">
              {certificate.issuer} · {certificate.issuedDateLabel}
            </p>

            <div className="mt-2 flex items-center gap-2">
              <ProgressBar
                value={certificate.progressPct}
                label={`${certificate.programTitle} completion`}
                className="flex-1"
                reducedMotion={reducedMotion}
              />
              <span className="font-mono-num text-[12px] font-semibold text-[#1D6844]">
                {certificate.progressPct}%
              </span>
            </div>
          </div>
        </div>

        <div className="flex min-h-[44px] items-center justify-between border-t border-[#0B2B1E]/10 bg-[#F5F2E8]/55 px-3.5 py-2 text-[13px] font-semibold text-[#1D6844]">
          <span>Continue track</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </div>
      </button>
    </CardShell>
  );
};

/* ------------------------- G. Progress Summary Card ----------------------- */
interface ProgressSummaryCardProps {
  badgeLabel: string;
  title: string;
  subtitle: string;
  progressPct: number;
  reducedMotion?: boolean;
}

export const ProgressSummaryCard: React.FC<ProgressSummaryCardProps> = ({
  badgeLabel,
  title,
  subtitle,
  progressPct,
  reducedMotion = false,
}) => (
  <CardShell variant="progress" className="p-4">
    <div className="flex items-center justify-between gap-3">
      <div className="min-w-0 flex-1">
        <StatusBadge tone="demo">{badgeLabel}</StatusBadge>
        <h2 className="si-h2 mt-2 text-[#0B2B1E]">{title}</h2>
        <p className="mt-0.5 text-[13px] text-[#435247]">{subtitle}</p>
        <div className="mt-2.5 flex items-center gap-2.5">
          <ProgressBar
            value={progressPct}
            label={title}
            className="flex-1"
            reducedMotion={reducedMotion}
          />
          <span className="font-mono-num text-[12px] font-semibold text-[#1D6844]">
            {progressPct}%
          </span>
        </div>
      </div>

      <InfiCharacter
        pose="encourage"
        size="md"
        reducedMotion={reducedMotion}
        decorative
      />
    </div>
  </CardShell>
);

/* ------------------------- H. Quick Access Tile --------------------------- */
interface QuickAccessTileProps {
  label: string;
  illustration?: string;
  icon?: React.ReactNode;
  href?: string;
  onClick: () => void;
  onIntent?: () => void;
  className?: string;
}

export const QuickAccessTile: React.FC<QuickAccessTileProps> = ({
  label,
  illustration,
  icon,
  href,
  onClick,
  onIntent,
  className,
}) => {
  const sharedClassName = cn(
    'si-qa-tile si-hover-lift flex min-h-[50px] min-w-0 w-full items-center gap-2.5 min-[370px]:gap-3 rounded-[16px] border border-[#D8DED0] bg-[#FBFAF4] px-2.5 min-[370px]:px-3.5 py-2 text-left transition-colors duration-150 hover:bg-[#E3EBDD]/55 active:scale-[0.98] cursor-pointer',
    className,
  );

  const innerContent = (
    <>
      {illustration ? (
        <span className="si-qa-icon flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden">
          <img
            src={illustration}
            alt=""
            aria-hidden="true"
            width={32}
            height={32}
            className={cn(
              'h-8 w-8 object-contain',
              illustration.includes('projects-layers') && 'scale-[1.06]',
            )}
          />
        </span>
      ) : (
        <span className="si-qa-icon grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-[#E3EBDD] text-[#0B2B1E]">
          {icon}
        </span>
      )}
      <span className="si-qa-label min-w-0 whitespace-nowrap text-[13.5px] min-[380px]:text-[14.5px] font-semibold leading-none tracking-[-0.01em] text-[#1C2921]">
        {label}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onPointerEnter={onIntent}
        onPointerDown={onIntent}
        onFocus={onIntent}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          onClick();
        }}
        className={sharedClassName}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type="button"
      onPointerEnter={onIntent}
      onPointerDown={onIntent}
      onFocus={onIntent}
      onClick={onClick}
      className={sharedClassName}
    >
      {innerContent}
    </button>
  );
};
