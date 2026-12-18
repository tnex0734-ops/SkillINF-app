import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Award, BriefcaseBusiness, Code2, Layers, Users } from 'lucide-react';
import { siEase } from '@/motion/presets';
import { cn } from '@/utils/cn';

interface SplashOffering {
  id: string;
  label: string;
  title: string;
  description: string;
  Icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

const SPLASH_OFFERINGS: SplashOffering[] = [
  {
    id: 'internships',
    label: 'Internships',
    title: 'Project-led internships',
    description: 'Turn your skills into practical experience.',
    Icon: BriefcaseBusiness,
  },
  {
    id: 'learning-tracks',
    label: 'Learning Tracks',
    title: 'Structured learning',
    description: 'Develop relevant skills through guided tracks.',
    Icon: Layers,
  },
  {
    id: 'projects',
    label: 'Projects',
    title: 'Build real projects',
    description: 'Create work that demonstrates your skills.',
    Icon: Code2,
  },
  {
    id: 'events',
    label: 'Events & Hackathons',
    title: 'Build together',
    description: 'Discover events, workshops and hackathons.',
    Icon: Users,
  },
  {
    id: 'certificates',
    label: 'Certificates',
    title: "Show what you've achieved",
    description: 'Keep your learning achievements together.',
    Icon: Award,
  },
];

interface SplashFeatureDeckProps {
  reducedMotion?: boolean;
  onActiveChange?: (index: number) => void;
  className?: string;
}

export const SplashFeatureDeck: React.FC<SplashFeatureDeckProps> = ({
  reducedMotion = false,
  onActiveChange,
  className,
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(true);
  const [docHidden, setDocHidden] = useState(false);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVis = () => setDocHidden(document.visibilityState === 'hidden');
    onVis();
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setInView(entries[0].isIntersecting);
      },
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    onActiveChange?.(activeIndex);
  }, [activeIndex, onActiveChange]);

  const paused = Boolean(reducedMotion || docHidden || !inView);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % SPLASH_OFFERINGS.length);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [paused, activeIndex]);

  const total = SPLASH_OFFERINGS.length;

  const advanceNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section
      ref={hostRef}
      aria-label="Skillinf core capabilities showcase"
      className={cn('mx-auto w-full max-w-[304px]', className)}
    >
      {/* Three-card glass stack stage */}
      <div data-splash-cards-stage className="relative h-[126px] w-full">
        {SPLASH_OFFERINGS.map((card, index) => {
          const offset = (index - activeIndex + total) % total;
          const isFront = offset === 0;
          const isFirstRear = offset === 1;
          const isSecondRear = offset === 2;

          let target: {
            y: number;
            x: number;
            scale: number;
            rotate: number;
            opacity: number;
            zIndex: number;
          };

          if (isFront) {
            target = { y: 0, x: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 30 };
          } else if (isFirstRear) {
            target = { y: 12, x: 9, scale: 0.945, rotate: 1.8, opacity: 0.85, zIndex: 20 };
          } else if (isSecondRear) {
            target = { y: 22, x: -9, scale: 0.89, rotate: -2.0, opacity: 0.62, zIndex: 10 };
          } else if (offset === total - 1) {
            // Just cycled behind cleanly
            target = { y: 26, x: 0, scale: 0.86, rotate: 0, opacity: 0, zIndex: 5 };
          } else {
            target = { y: 24, x: 0, scale: 0.87, rotate: 0, opacity: 0, zIndex: 1 };
          }

          const Icon = card.Icon;
          const isInteractive = isFront;

          return (
            <motion.div
              key={card.id}
              data-splash-card={card.id}
              data-splash-slot={offset}
              aria-hidden={!isFront}
              initial={false}
              animate={{
                y: target.y,
                x: target.x,
                scale: target.scale,
                rotate: target.rotate,
                opacity: target.opacity,
              }}
              transition={
                reducedMotion
                  ? { duration: 0.01 }
                  : {
                      duration: isFront ? 0.62 : 0.56,
                      ease: siEase.smoothOut,
                    }
              }
              style={{
                zIndex: target.zIndex,
                transformOrigin: 'center bottom',
              }}
              onClick={isInteractive ? advanceNext : undefined}
              role={isInteractive ? 'button' : undefined}
              tabIndex={isInteractive ? 0 : undefined}
              aria-label={
                isInteractive
                  ? `${card.title}. ${card.description} Tap to view next capability.`
                  : undefined
              }
              onKeyDown={
                isInteractive
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        advanceNext();
                      }
                    }
                  : undefined
              }
              className={cn(
                'absolute top-0 right-0 left-0 overflow-hidden rounded-[22px] px-4 py-3.5 text-left',
                isFront
                  ? 'border border-[#DDF69C]/34 bg-[linear-gradient(142deg,rgba(29,104,68,0.88)_0%,rgba(18,61,44,0.93)_52%,rgba(9,35,24,0.97)_100%)] shadow-[inset_0_1px_0_rgba(245,255,228,0.32),0_18px_36px_rgba(3,18,12,0.5),0_0_24px_rgba(185,237,73,0.11)] backdrop-blur-md cursor-pointer'
                  : isFirstRear
                    ? 'pointer-events-none border border-[#B9ED49]/22 bg-[linear-gradient(155deg,rgba(18,61,44,0.9)_0%,rgba(11,43,30,0.95)_100%)] shadow-[inset_0_1px_0_rgba(221,246,156,0.14),0_10px_22px_rgba(3,18,12,0.35)]'
                    : 'pointer-events-none border border-[#DDF69C]/14 bg-[#082218]/90 shadow-[0_8px_18px_rgba(3,18,12,0.28)]',
              )}
            >
              {/* Soft lime-emerald glass illumination corner */}
              {isFront && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(185,237,73,0.22),transparent_72%)]"
                />
              )}

              <div className="relative z-10 flex items-center gap-3">
                <div
                  className={cn(
                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border',
                    isFront
                      ? 'border-[#B9ED49]/35 bg-[#B9ED49]/16 text-[#B9ED49] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
                      : 'border-[#DDF69C]/14 bg-[#071F16]/50 text-[#A9BEA1]',
                  )}
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden={true} />
                </div>

                <div className={cn('min-w-0 flex-1 transition-opacity duration-200', isFront ? 'opacity-100' : 'opacity-0')}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-semibold tracking-wide text-[#DDF69C]">
                      {card.label}
                    </span>
                  </div>
                  <h2 className="mt-0.5 truncate text-[15.5px] font-semibold leading-tight text-[#F5F2E8]">
                    {card.title}
                  </h2>
                  <p className="mt-0.5 line-clamp-2 text-[12px] leading-[1.35] text-[#C7D8C0]">
                    {card.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Compact pagination indicators */}
      <div
        className="mx-auto mt-2.5 flex w-fit items-center justify-center gap-0.5"
        role="tablist"
        aria-label="Capabilities preview slides"
      >
        {SPLASH_OFFERINGS.map((card, index) => {
          const active = index === activeIndex;
          return (
            <button
              key={card.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`Show ${card.label}`}
              onClick={() => setActiveIndex(index)}
              className="inline-flex min-h-[26px] min-w-[24px] items-center justify-center px-1 cursor-pointer"
            >
              <span
                className={cn(
                  'block h-1.5 rounded-full transition-[width,background-color] duration-300',
                  active ? 'w-5 bg-[#B9ED49]' : 'w-1.5 bg-[#F5F2E8]/28',
                )}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
};
