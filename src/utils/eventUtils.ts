import type { EventRegistrationState, SkillinfEvent } from '@/types/skillinf';

/**
 * Resolves effective event registration state from prototype toggles without
 * inventing external registration counts or synthetic deadlines.
 */
export function resolveEventRegistrationState(
  event: SkillinfEvent,
  registeredEventIds: string[],
  closedEventIds: string[] = [],
): EventRegistrationState {
  if (event.registrationState === 'closed' || closedEventIds.includes(event.id)) {
    return 'closed';
  }
  if (registeredEventIds.includes(event.id) || event.registrationState === 'registered') {
    return 'registered';
  }
  return 'open';
}

/**
 * Computes a truthful registration countdown strictly from `registrationDeadline - now`.
 * Returns `null` when no valid future ISO deadline exists. Never derives countdown from duration.
 */
export function formatRegistrationCountdown(
  registrationDeadline?: string,
  nowMs: number = Date.now(),
): string | null {
  if (!registrationDeadline) return null;
  const targetMs = Date.parse(registrationDeadline);
  if (!Number.isFinite(targetMs)) return null;
  const diffMs = targetMs - nowMs;
  if (diffMs <= 0) return null;

  const totalMinutes = Math.floor(diffMs / 60_000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const mins = totalMinutes % 60;

  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${mins}m`;
  return `${Math.max(1, mins)}m`;
}

export function getEventPrimaryCtaLabel(
  state: EventRegistrationState,
  customLabel?: string,
): string {
  if (state === 'closed') return 'Registration closed';
  if (state === 'registered') return 'View event';
  return customLabel ?? 'Register';
}

/**
 * Resolves a verified calendar date string for Home event banners.
 * Formats `startsAt` / `endsAt` when present, passes through non-sample/non-demo
 * date labels, and returns `null` when only prototype sample placeholders exist so
 * Home never prints sample labels or invented calendar dates.
 */
export function getVerifiedBannerEventDate(event: SkillinfEvent): string | null {
  if (event.startsAt) {
    const startMs = Date.parse(event.startsAt);
    if (Number.isFinite(startMs)) {
      const startDate = new Date(startMs);
      const startFormatted = startDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });
      if (event.endsAt) {
        const endMs = Date.parse(event.endsAt);
        if (Number.isFinite(endMs) && endMs > startMs) {
          const endDate = new Date(endMs);
          if (startDate.getMonth() === endDate.getMonth()) {
            return `${startFormatted} – ${endDate.getDate()}`;
          }
          const endFormatted = endDate.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
          });
          return `${startFormatted} – ${endFormatted}`;
        }
      }
      return startFormatted;
    }
  }

  const label = event.dateLabel?.trim();
  if (
    !label ||
    /\b(sample|demo|tbd|placeholder|saturday session|weekend sprint|thursday session)\b/i.test(
      label,
    )
  ) {
    return null;
  }
  return label;
}

/**
 * Returns verified prize details strictly when confirmed in event data; omits TBA/sample placeholders.
 */
export function getVerifiedBannerPrize(event: SkillinfEvent): string | null {
  const prize = event.prizeLabel?.trim();
  if (
    !prize ||
    /\b(to be announced|tba|sample|demo|pending|none|placeholder)\b/i.test(prize)
  ) {
    return null;
  }
  return prize;
}
