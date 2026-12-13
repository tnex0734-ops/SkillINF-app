import React, { useMemo, useState } from 'react';
import { CalendarDays, CheckCircle2, Globe2, Users } from 'lucide-react';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Button, FilterChip, StatusBadge } from '@/components/ui/Primitives';
import { ILLUSTRATION_ASSETS } from '@/data/assets';
import { SAMPLE_EVENTS } from '@/data/mockData';
import { useAppState } from '@/state/AppStateContext';
import type { SkillinfEvent } from '@/types/skillinf';

/* --------------------- 18. Events & Hackathons List --------------------- */
export const EventsScreen: React.FC = () => {
  const { goBack, navigate, registeredEventIds } = useAppState();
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
        <div className="si-mint-panel flex items-center gap-3 rounded-[22px] p-3.5">
          <img
            src={ILLUSTRATION_ASSETS.hackathonEvent}
            alt=""
            aria-hidden="true"
            className="h-16 w-20 shrink-0 rounded-[14px] bg-[#F8F7F0] object-contain p-1"
          />
          <div className="min-w-0">
            <StatusBadge tone="demo">Sample events</StatusBadge>
            <p className="mt-1.5 text-[13px] leading-snug text-[#18251E]">
              Dates, deadlines, and formats below are labelled sample content for this
              prototype.
            </p>
          </div>
        </div>

        <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 py-1">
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

        <div className="mt-3 flex flex-col gap-3 pb-2">
          {filtered.map((evt) => {
            const registered = registeredEventIds.includes(evt.id);
            return (
              <button
                key={evt.id}
                type="button"
                onClick={() => navigate('event-detail', evt.id)}
                className="si-ivory-card si-hover-lift rounded-[22px] p-4 text-left cursor-pointer"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <StatusBadge tone="demo">Demo event</StatusBadge>
                    <span className="rounded-full bg-[#E3EBDD] px-2.5 py-0.5 text-[11px] font-semibold text-[#143A2B]">
                      {evt.category}
                    </span>
                  </div>
                  {registered && <StatusBadge tone="success">Registered</StatusBadge>}
                </div>

                <h2 className="font-display mt-2.5 text-[17px] font-bold text-[#143A2B]">
                  {evt.title}
                </h2>
                <p className="mt-1 text-[13.5px] leading-snug text-[#43564A]">
                  {evt.summary}
                </p>

                <div className="mt-3 flex flex-wrap gap-3 border-t border-[#143A2B]/8 pt-2.5 text-[12px] font-medium text-[#43564A]">
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays className="h-3.5 w-3.5 text-[#2F6545]" aria-hidden="true" />
                    {evt.dateLabel}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-[#2F6545]" aria-hidden="true" />
                    {evt.teamSize}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Globe2 className="h-3.5 w-3.5 text-[#1D6844]" aria-hidden="true" />
                    {evt.mode}
                  </span>
                </div>
                <p className="mt-2 text-[12px] font-medium text-[#1D6844]">
                  {evt.prizeLabel ?? 'Prize details to be announced'}
                </p>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
};

/* --------------------------- 19. Event Detail --------------------------- */
export const EventDetailScreen: React.FC<{ eventId?: string }> = ({ eventId }) => {
  const { goBack, registeredEventIds, toggleRegisterEvent, switchTab } = useAppState();
  const evt = SAMPLE_EVENTS.find((e) => e.id === eventId) ?? SAMPLE_EVENTS[0];
  const registered = registeredEventIds.includes(evt.id);

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title={evt.category}
        subtitle="Demo event details"
      />

      <main className="device-screen__content px-4 pt-3">
        <div className="si-hero-gloss si-dark-surface rounded-[26px] p-4.5 text-[#F3F1E7]">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge tone="lime">Demo event</StatusBadge>
            {registered && (
              <StatusBadge tone="success">Spot reserved (Demo)</StatusBadge>
            )}
          </div>
          <h2 className="si-editorial-h1 mt-2.5 text-[#F5F2E8]">{evt.title}</h2>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#DDF69C]/90">
            {evt.summary}
          </p>
          <div className="mt-3.5 grid grid-cols-2 gap-2 rounded-[16px] bg-[#F5F2E8]/10 p-3 text-[12px]">
            <div>
              <p className="text-[#B9C8B2]">Schedule</p>
              <p className="font-semibold text-[#F5F2E8]">{evt.dateLabel}</p>
            </div>
            <div>
              <p className="text-[#B9C8B2]">Team size</p>
              <p className="font-semibold text-[#F5F2E8]">{evt.teamSize}</p>
            </div>
            <div>
              <p className="text-[#B9C8B2]">Format</p>
              <p className="font-semibold text-[#F5F2E8]">{evt.mode}</p>
            </div>
            <div>
              <p className="text-[#B9C8B2]">Prize pool</p>
              <p className="font-semibold text-[#DDF69C]">
                {evt.prizeLabel ?? 'Prize details to be announced'}
              </p>
            </div>
          </div>
        </div>

        <section className="mt-4 flex flex-col gap-3">
          <div className="si-ivory-card rounded-[20px] p-4">
            <h3 className="font-display text-[15px] font-bold text-[#143A2B]">
              Sample timeline
            </h3>
            <ul className="mt-2.5 flex flex-col gap-2.5">
              {evt.timeline.map((item) => (
                <li key={item.time} className="flex items-start gap-3 text-[13.5px]">
                  <span className="font-mono-num shrink-0 rounded-full bg-[#E3EBDD] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#143A2B]">
                    {item.time}
                  </span>
                  <span className="text-[#18251E]">{item.step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="si-ivory-card rounded-[20px] p-4">
            <h3 className="font-display text-[15px] font-bold text-[#143A2B]">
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

        <div className="mt-5 flex flex-col gap-2.5 pb-2">
          <Button
            variant={registered ? 'secondary' : 'primary'}
            fullWidth
            onClick={() => toggleRegisterEvent(evt.id)}
          >
            {registered ? 'Cancel registration (Demo)' : 'Register for event (Demo)'}
          </Button>
          <Button variant="ghost" fullWidth onClick={() => switchTab('connect')}>
            Find a teammate on Skillinf Connect
          </Button>
        </div>
      </main>
    </div>
  );
};
