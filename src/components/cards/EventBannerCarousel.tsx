import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, CalendarDays, Trophy } from 'lucide-react';
import { HOME_EVENT_BANNER_ASSETS } from '@/data/assets';
import type { SkillinfEvent } from '@/types/skillinf';
import { getVerifiedBannerEventDate, getVerifiedBannerPrize } from '@/utils/eventUtils';

interface EventBannerCarouselProps {
  events: SkillinfEvent[];
  onOpenEvent: (event: SkillinfEvent) => void;
  onExploreEvents?: () => void;
  reducedMotion?: boolean;
}

interface SlideArtPreset {
  src: string;
  objectPosition: string;
}

function getSlideArtPreset(event: SkillinfEvent): SlideArtPreset {
  if (event.id === 'evt-ai-weekend' || event.cover.includes('ai-project-weekend')) {
    return {
      src: HOME_EVENT_BANNER_ASSETS.aiProjectWeekend,
      objectPosition: '80% center',
    };
  }
  if (event.id === 'evt-build-sprint' || event.category === 'Hackathons') {
    return {
      src: HOME_EVENT_BANNER_ASSETS.skillinfBuildSprint,
      objectPosition: '78% center',
    };
  }
  return {
    src: HOME_EVENT_BANNER_ASSETS.designSystemsSprint,
    objectPosition: '78% 44%',
  };
}

export const EventBannerCarousel: React.FC<EventBannerCarouselProps> = ({
  events,
  onOpenEvent,
  onExploreEvents,
  reducedMotion = false,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const mouseDragRef = useRef<{
    active: boolean;
    startX: number;
    startScrollLeft: number;
    moved: boolean;
  }>({ active: false, startX: 0, startScrollLeft: 0, moved: false });
  const suppressNextClickRef = useRef(false);

  const total = events.length;
  const currentIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0;
  const isMulti = total > 1;

  const scrollToSlide = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track || total === 0) return;
      const bounded = Math.max(0, Math.min(total - 1, index));
      const slideEls = track.querySelectorAll<HTMLElement>('[data-event-banner-id]');
      const targetLeft = slideEls[bounded]?.offsetLeft ?? bounded * track.clientWidth;
      track.scrollTo({
        left: targetLeft,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
      setActiveIndex(bounded);
    },
    [reducedMotion, total],
  );

  // Re-align scroll offset if viewport resizes so the active banner never lands half-clipped
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !isMulti) return;
    const handleResize = () => {
      const slideEls = track.querySelectorAll<HTMLElement>('[data-event-banner-id]');
      const targetLeft = slideEls[currentIndex]?.offsetLeft ?? currentIndex * track.clientWidth;
      track.scrollTo({ left: targetLeft, behavior: 'auto' });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [currentIndex, isMulti]);

  if (total === 0) {
    return (
      <section aria-label="Upcoming events" className="shrink-0">
        <a
          href="?screen=events"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            onExploreEvents?.();
          }}
          className="flex w-full items-center justify-between gap-3 rounded-[22px] border border-[#0B2B1E]/12 bg-[#FBFAF4] p-4 text-left transition-colors hover:bg-[#EFF4EA] active:scale-[0.99]"
        >
          <div className="min-w-0">
            <h1 className="font-editorial text-[24px] leading-[1.1] text-[#0B2B1E]">
              Upcoming events
            </h1>
            <p className="mt-1 text-[13.5px] text-[#526056]">
              No upcoming events scheduled yet. Browse the catalogue.
            </p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#15533A]" aria-hidden="true" />
        </a>
      </section>
    );
  }

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const slideEls = [...track.querySelectorAll<HTMLElement>('[data-event-banner-id]')];
    if (slideEls.length === 0) return;
    let closestIdx = 0;
    let smallestDist = Infinity;
    slideEls.forEach((el, idx) => {
      const dist = Math.abs(track.scrollLeft - el.offsetLeft);
      if (dist < smallestDist) {
        smallestDist = dist;
        closestIdx = idx;
      }
    });
    if (closestIdx !== activeIndex) {
      setActiveIndex(closestIdx);
    }
  };

  const handleMouseDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !isMulti || !trackRef.current) return;
    mouseDragRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: trackRef.current.scrollLeft,
      moved: false,
    };
    trackRef.current.style.scrollSnapType = 'none';
    trackRef.current.style.scrollBehavior = 'auto';
  };

  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = mouseDragRef.current;
    if (!drag.active || !trackRef.current) return;
    const deltaX = e.clientX - drag.startX;
    if (Math.abs(deltaX) > 6) {
      drag.moved = true;
    }
    trackRef.current.scrollLeft = drag.startScrollLeft - deltaX;
  };

  const finishMouseDrag = () => {
    const drag = mouseDragRef.current;
    if (!drag.active || !trackRef.current) return;
    drag.active = false;
    const track = trackRef.current;
    const deltaFromStart = track.scrollLeft - drag.startScrollLeft;
    let target = currentIndex;
    if (Math.abs(deltaFromStart) > 36) {
      target += deltaFromStart > 0 ? 1 : -1;
    }
    track.style.scrollSnapType = 'x mandatory';
    track.style.scrollBehavior = '';
    scrollToSlide(target);
    if (drag.moved) {
      suppressNextClickRef.current = true;
      window.setTimeout(() => {
        suppressNextClickRef.current = false;
      }, 120);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (!isMulti) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToSlide((currentIndex + 1) % total);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToSlide((currentIndex - 1 + total) % total);
    }
  };

  const renderSlide = (evt: SkillinfEvent, index: number) => {
    const art = getSlideArtPreset(evt);
    const verifiedDate = getVerifiedBannerEventDate(evt);
    const verifiedPrize = getVerifiedBannerPrize(evt);
    const TitleTag = index === currentIndex ? 'h1' : 'h2';

    return (
      <article
        key={evt.id}
        data-event-banner-id={evt.id}
        className="w-full shrink-0 snap-start snap-always"
        style={{ flex: '0 0 100%', minWidth: 0 }}
      >
        <a
          href={`?screen=event-detail&event=${evt.id}`}
          onDragStart={(e) => e.preventDefault()}
          onClick={(e) => {
            if (suppressNextClickRef.current) {
              e.preventDefault();
              return;
            }
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            onOpenEvent(evt);
          }}
          aria-label={`Open ${evt.title} event details`}
          className="si-event-slide-card relative isolate flex aspect-[1.62/1] min-h-[188px] max-h-[226px] w-full items-center overflow-hidden rounded-[22px] bg-[#08291E] text-left text-[#F6F3E8] shadow-[0_12px_28px_rgba(4,31,22,0.16)] transition-transform duration-150 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B9ED49]"
        >
          <img
            src={art.src}
            alt=""
            aria-hidden="true"
            width={1600}
            height={900}
            loading="eager"
            decoding="sync"
            draggable={false}
            style={{ objectPosition: art.objectPosition }}
            className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover select-none"
          />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                'linear-gradient(92deg, rgba(6, 31, 23, 0.90) 0%, rgba(8, 41, 30, 0.68) 46%, rgba(8, 41, 30, 0.16) 72%, rgba(8, 41, 30, 0) 100%)',
            }}
          />

          <span className="relative z-10 flex w-[66%] min-[390px]:w-[62%] max-w-[258px] flex-col items-start gap-1.5 px-[18px] py-3.5 min-[390px]:px-5 min-[390px]:py-4">
            <TitleTag className="font-editorial text-[25px] min-[375px]:text-[28px] min-[400px]:text-[30px] font-normal leading-[1.03] tracking-[-0.02em] text-[#F6F3E8]">
              {evt.title}
            </TitleTag>

            {evt.shortBenefit && (
              <span className="line-clamp-2 text-[13px] min-[390px]:text-[13.5px] leading-[1.32] text-[#DCE6D7]">
                {evt.shortBenefit}
              </span>
            )}

            {(verifiedDate || verifiedPrize) && (
              <span className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-medium leading-[1.28]">
                {verifiedDate && (
                  <span className="inline-flex items-center gap-1.5 text-[#E8F1E3]">
                    <CalendarDays className="h-3.5 w-3.5 shrink-0 text-[#B9ED49]" aria-hidden="true" />
                    <span>{verifiedDate}</span>
                  </span>
                )}
                {verifiedPrize && (
                  <span className="inline-flex items-center gap-1.5 text-[#DDF3A4]">
                    <Trophy className="h-3.5 w-3.5 shrink-0 text-[#B9ED49]" aria-hidden="true" />
                    <span>{verifiedPrize}</span>
                  </span>
                )}
              </span>
            )}
          </span>
        </a>
      </article>
    );
  };

  if (!isMulti) {
    return (
      <section data-guide-target="featured-event" aria-label="Featured upcoming event" className="shrink-0">
        {renderSlide(events[0], 0)}
      </section>
    );
  }

  return (
    <section
      data-guide-target="featured-event"
      aria-label="Featured upcoming events"
      aria-roledescription="carousel"
      aria-description={`Event ${currentIndex + 1} of ${total}: ${events[currentIndex].title}. Swipe horizontally or press Left or Right arrow keys to browse events.`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative shrink-0 rounded-[22px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15533A]"
    >
      <span className="sr-only truncate" aria-live="polite">
        Event {currentIndex + 1} of {total}: {events[currentIndex].title}.
      </span>

      <div
        ref={trackRef}
        data-event-carousel-track="true"
        onScroll={handleScroll}
        onPointerDown={handleMouseDown}
        onPointerMove={handleMouseMove}
        onPointerUp={finishMouseDrag}
        onPointerLeave={finishMouseDrag}
        onPointerCancel={finishMouseDrag}
        className="no-scrollbar flex w-full snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain rounded-[22px] select-none touch-pan-y cursor-grab active:cursor-grabbing"
        style={{
          scrollBehavior: reducedMotion ? 'auto' : 'smooth',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {events.map((evt, idx) => renderSlide(evt, idx))}
      </div>
    </section>
  );
};
