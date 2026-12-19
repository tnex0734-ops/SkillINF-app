import React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FEATURE_CARD_ASSETS } from '@/data/assets';
import { siSpring } from '@/motion/presets';
import { cn } from '@/utils/cn';

export interface FeatureDeckItem {
  id: string;
  indexLabel?: string;
  title: string;
  description: string;
  meta?: string;
  image: string;
}

const FEATURE_CARDS: FeatureDeckItem[] = [
  {
    id: 'internships',
    title: 'Internships',
    description: 'Structured programs. Real-world briefs.',
    image: FEATURE_CARD_ASSETS.internships,
  },
  {
    id: 'learning-tracks',
    title: 'Learning Tracks',
    description: 'Build skills with a clear path.',
    image: FEATURE_CARD_ASSETS.learningTracks,
  },
  {
    id: 'projects',
    title: 'Projects',
    description: 'Turn learning into something real.',
    image: FEATURE_CARD_ASSETS.projects,
  },
  {
    id: 'events',
    title: 'Events & Hackathons',
    description: 'Meet challenges. Build with others.',
    image: FEATURE_CARD_ASSETS.events,
  },
  {
    id: 'certificates',
    title: 'Certificates',
    description: 'Make your progress visible.',
    image: FEATURE_CARD_ASSETS.certificates,
  },
];

function getCircularOffset(index: number, active: number, count: number): number {
  let delta = index - active;
  if (delta > count / 2) delta -= count;
  if (delta < -count / 2) delta += count;
  return delta;
}

interface FeatureDeckProps {
  reducedMotion?: boolean;
  className?: string;
}

/**
 * Welcome capability card deck with centered focus and visibly peeking
 * left/right rear cards, spring motion, drag swipe, and keyboard controls.
 */
export const FeatureDeck: React.FC<FeatureDeckProps> = ({
  reducedMotion = false,
  className,
}) => {
  const [active, setActive] = React.useState(0);
  const count = FEATURE_CARDS.length;

  const move = (delta: number) => {
    setActive((prev) => (prev + delta + count) % count);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      move(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      move(-1);
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="What you can do with Skillinf"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={cn(
        'w-full overflow-x-clip focus-visible:outline-2 focus-visible:outline-[#1D6844] rounded-[24px]',
        className,
      )}
    >
      {/* Deck Stage */}
      <div className="relative flex h-[266px] w-full items-center justify-center overflow-x-clip">
        {FEATURE_CARDS.map((card, index) => {
          const offset = getCircularOffset(index, active, count);
          const isFocused = offset === 0;
          const isAdjacent = Math.abs(offset) === 1;
          const isVisible = Math.abs(offset) <= 1;

          // Center card sits at 78% stage width; rear cards visibly fan out from left & right
          const targetX = offset === 0 ? '0%' : offset < 0 ? '-54%' : '54%';
          const targetY = isFocused ? 0 : 12;
          const targetScale = isFocused ? 1 : isAdjacent ? 0.89 : 0.82;
          const targetRotate = reducedMotion ? 0 : offset * 5.2;
          const targetOpacity = isFocused ? 1 : isAdjacent ? 0.9 : 0;

          return (
            <motion.article
              key={card.id}
              aria-hidden={!isFocused}
              onClick={!isFocused && isAdjacent ? () => setActive(index) : undefined}
              drag={isFocused && !reducedMotion ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.42}
              dragMomentum={false}
              onDragEnd={(_, info) => {
                if (info.offset.x < -42 || info.velocity.x < -260) {
                  move(1);
                } else if (info.offset.x > 42 || info.velocity.x > 260) {
                  move(-1);
                }
              }}
              initial={false}
              animate={{
                x: targetX,
                y: targetY,
                scale: targetScale,
                rotate: targetRotate,
                opacity: targetOpacity,
                zIndex: isFocused ? 30 : isAdjacent ? 20 : 10,
              }}
              transition={reducedMotion ? { duration: 0.01 } : siSpring.tactile}
              style={{
                touchAction: 'pan-y',
                pointerEvents: isVisible ? 'auto' : 'none',
              }}
              className={cn(
                'si-dark-surface absolute w-[78%] max-w-[300px] overflow-hidden rounded-[24px] border p-3.5 text-[#F5F2E8] select-none',
                isFocused
                  ? 'border-[#DDF69C]/40 bg-gradient-to-br from-[#174D38] via-[#0E3324] to-[#071F16] shadow-[0_18px_42px_rgba(3,22,14,0.3)] cursor-grab active:cursor-grabbing'
                  : 'border-[#DDF69C]/26 bg-gradient-to-br from-[#123D2C] to-[#082218] shadow-[0_12px_26px_rgba(3,22,14,0.2)] cursor-pointer',
                isFocused && !reducedMotion && 'si-sheen-sweep',
              )}
            >
              {/* Artwork Header */}
              <div className="relative overflow-hidden rounded-[16px] border border-[#DDF69C]/18 bg-[#071F16]">
                <img
                  src={card.image}
                  alt=""
                  aria-hidden="true"
                  width={720}
                  height={520}
                  className="aspect-[16/9] w-full object-cover select-none"
                  draggable={false}
                />
              </div>

              {/* Card Editorial Copy (mounted on centered focused card; height reserved on side peeks) */}
              <div className="mt-3 min-h-[54px] px-0.5" aria-hidden={!isFocused}>
                {isFocused && (
                  <>
                    <h2 className="font-editorial text-[26px] leading-[1.04] tracking-tight text-[#F5F2E8]">
                      {card.title}
                    </h2>
                    <p className="mt-1 text-[13.5px] font-medium leading-snug text-[#DDF69C] text-pretty">
                      {card.description}
                    </p>
                  </>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Explicit Navigation Controls + Swipe Affordance + Pagination Dots */}
      <div className="mt-1 flex flex-col items-center gap-1">
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous capability card"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#0B2B1E]/14 bg-[#F9F7F0] text-[#0B2B1E] hover:bg-[#E2EBDD] active:scale-[0.96] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            className="flex items-center gap-1.5 rounded-full border border-[#0B2B1E]/10 bg-[#F9F7F0]/90 px-3 py-2"
            aria-label={`Card ${active + 1} of ${count}`}
          >
            {FEATURE_CARDS.map((card, i) => {
              const isCurrent = i === active;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show ${card.title}`}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={cn(
                    'h-2 rounded-full transition-[width,background-color] duration-150 ease-out cursor-pointer',
                    isCurrent
                      ? 'w-5 bg-[#0B2B1E]'
                      : 'w-2 bg-[#B9C8B2] hover:bg-[#435247]',
                  )}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Next capability card"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#0B2B1E]/14 bg-[#F9F7F0] text-[#0B2B1E] hover:bg-[#E2EBDD] active:scale-[0.96] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <span className="text-[11px] font-medium text-[#536258]">
          Swipe or tap arrows to explore
        </span>
      </div>
    </section>
  );
};
