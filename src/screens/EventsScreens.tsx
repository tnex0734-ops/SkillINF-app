import React, { useMemo, useState } from 'react';
import { CheckCircle2, Lock } from 'lucide-react';
import { EventCard, HackathonCard } from '@/components/cards';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Button, FilterChip } from '@/components/ui/Primitives';
import { SAMPLE_EVENTS } from '@/data/mockData';
import { useAppState } from '@/state/AppStateContext';
import type { SkillinfEvent } from '@/types/skillinf';
import { resolveEventRegistrationState } from '@/utils/eventUtils';

/* --------------------- 18. Events & Hackathons List --------------------- */
export const EventsScreen: React.FC = () => {
  const { goBack, navigate, registeredEventIds, closedEventIds, reducedMotion } = useAppState();
  const [category, setCategory] = useState<
    'All' | SkillinfEvent['category']
  >('All');

  const filtered = useMemo(
    () =>
      category === 'All'
        ? SAMPLE_EVENTS
        : SAMPLE_EVENTS.filter((e) => e.category === category),
    [category],
  );

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title="Events & Hackathons"
        subtitle="Explicit demo catalogue"
      />

      <main className="device-screen__content px-4 pt-3">
        <p className="si-caption text-[#435247]">
          Sample dates, formats, and schedules for prototype exploration.
        </p>

        <div data-guide-target="event-filters" className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 py-1">
          {(['All', 'Hackathons', 'Workshops', 'Feedback Jams'] as const).map((cat) => (
            <FilterChip
              key={cat}
              selected={category === cat}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </FilterChip>
          ))}
        </div>

        <div data-guide-target="event-list" className="mt-3 flex flex-col gap-3 pb-2">
          {filtered.map((evt) => (
            <EventCard
              key={evt.id}
              event={evt}
              registered={registeredEventIds.includes(evt.id)}
              closed={closedEventIds.includes(evt.id)}
              onOpen={() => navigate('event-detail', evt.id)}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

/* --------------------------- 19. Event Detail --------------------------- */
export const EventDetailScreen: React.FC<{ eventId?: string }> = ({ eventId }) => {
  const {
    goBack,
    registeredEventIds,
    closedEventIds,
    toggleRegisterEvent,
    toggleEventClosedDemo,
    switchTab,
    reducedMotion,
  } = useAppState();
  const evt = SAMPLE_EVENTS.find((e) => e.id === eventId) ?? SAMPLE_EVENTS[0];
  const regState = resolveEventRegistrationState(evt, registeredEventIds, closedEventIds);
  const registered = regState === 'registered';
  const closed = regState === 'closed';

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title={evt.category}
        subtitle="Demo event details"
      />

      <main className="device-screen__content px-4 pt-3">
        <div data-guide-target="event-overview">
          <HackathonCard
            event={evt}
            registered={registered}
            closed={closed}
            reducedMotion={reducedMotion}
          />
        </div>

        <section data-guide-target="event-schedule" className="mt-4 flex flex-col gap-3">
          <div className="si-ivory-card rounded-[20px] p-4">
            <h3 className="si-h4 text-[#143A2B]">
              Sample timeline
            </h3>
            <ul className="mt-2.5 flex flex-col gap-2.5">
              {evt.timeline.map((item) => (
                <li key={item.time} className="flex items-start gap-3 text-[13.5px]">
                  <span className="font-mono-num shrink-0 rounded-full bg-[#E3EBDD] px-2.5 py-0.5 text-[12px] font-semibold text-[#143A2B]">
                    {item.time}
                  </span>
                  <span className="text-[#18251E]">{item.step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="si-ivory-card rounded-[20px] p-4">
            <h3 className="si-h4 text-[#143A2B]">
              Eligibility & deliverables
            </h3>
            <p className="mt-1 text-[13.5px] text-[#43564A]">{evt.eligibility}</p>
            <ul className="mt-2.5 flex flex-col gap-1.5">
              {evt.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2 text-[13.5px] text-[#18251E]">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2F6545]"
                    aria-hidden="true"
                  />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div data-guide-target="event-register" id="event-register-action" className="mt-5 flex flex-col gap-2.5 pb-2">
          <Button
            variant={closed ? 'secondary' : registered ? 'secondary' : 'primary'}
            fullWidth
            disabled={closed}
            onClick={() => toggleRegisterEvent(evt.id)}
          >
            {closed && <Lock className="h-4 w-4" aria-hidden="true" />}
            {closed
              ? 'Registration closed'
              : registered
                ? 'Cancel registration (Demo)'
                : 'Register for event (Demo)'}
          </Button>
          <Button variant="ghost" fullWidth onClick={() => switchTab('connect')}>
            Find a teammate on Skillinf Connect
          </Button>

          <div className="mt-1 flex items-center justify-between gap-2 rounded-[14px] border border-[#0B2B1E]/10 bg-[#E6EFE4]/70 px-3 py-2 text-[12px] text-[#435247]">
            <span>Demo preview state:</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-pressed={!closed}
                onClick={() => {
                  if (closed) toggleEventClosedDemo(evt.id);
                }}
                className={
                  !closed
                    ? 'min-h-[44px] rounded-full bg-[#0B2B1E] px-3.5 text-[12px] font-semibold text-[#F5F2E8] cursor-pointer'
                    : 'min-h-[44px] rounded-full bg-[#F9F7F0] px-3.5 text-[12px] font-semibold text-[#435247] cursor-pointer'
                }
              >
                Open
              </button>
              <button
                type="button"
                aria-pressed={closed}
                onClick={() => {
                  if (!closed) toggleEventClosedDemo(evt.id);
                }}
                className={
                  closed
                    ? 'min-h-[44px] rounded-full bg-[#0B2B1E] px-3.5 text-[12px] font-semibold text-[#F5F2E8] cursor-pointer'
                    : 'min-h-[44px] rounded-full bg-[#F9F7F0] px-3.5 text-[12px] font-semibold text-[#435247] cursor-pointer'
                }
              >
                Closed
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
