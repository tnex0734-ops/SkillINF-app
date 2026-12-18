import React from 'react';
import { Check } from 'lucide-react';
import type { ExperienceLevelOption } from '@/data/assets';
import type { ExperienceLevel } from '@/types/skillinf';
import { cn } from '@/utils/cn';

interface ExperienceLevelCardProps {
  option: ExperienceLevelOption;
  selected: boolean;
  onSelect: (level: ExperienceLevel) => void;
  reducedMotion?: boolean;
}

/**
 * Onboarding Step 2 illustrated experience choice card.
 * Neutral warm ivory by default; restrained forest green + lime check only when active.
 */
export const ExperienceLevelCard: React.FC<ExperienceLevelCardProps> = ({
  option,
  selected,
  onSelect,
  reducedMotion = false,
}) => (
  <button
    type="button"
    aria-pressed={selected}
    onClick={() => onSelect(option.id)}
    className={cn(
      '@container group flex min-h-[104px] w-full items-center gap-3 rounded-[22px] border p-3 text-left',
      'touch-manipulation select-none [-webkit-tap-highlight-color:transparent] cursor-pointer',
      reducedMotion
        ? 'transition-none'
        : 'transition-[background-color,border-color,transform] duration-150 [transition-timing-function:var(--ease-smooth-out)] active:scale-[0.985]',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D6844]',
      selected
        ? 'border-[#174832] bg-[#174832] text-[#F5F2E8]'
        : 'border-[#D8DED0] bg-[#FBFAF4] text-[#18241E] hover:border-[#8DA08E] hover:bg-[#E3EBDD]/65',
    )}
  >
    <span
      aria-hidden="true"
      className={cn(
        'relative flex aspect-[3/2] w-[88px] @min-[325px]:w-[102px] @min-[350px]:w-[108px] shrink-0 items-center justify-center overflow-hidden rounded-[14px]',
        !reducedMotion &&
          'transition-colors duration-150 [transition-timing-function:var(--ease-smooth-out)]',
        selected ? 'bg-[#F5F2E8]' : 'bg-[#E3EBDD]/60 ring-1 ring-[#174832]/8',
      )}
    >
      {/* Inline SVG scenes embed original Infi PNGs via <image xlink:href>, which browsers block inside <img> tags; <object> preserves the SVG asset and scales cleanly at 3:2. */}
      <object
        type="image/svg+xml"
        data={option.illustration}
        aria-hidden="true"
        tabIndex={-1}
        className={cn(
          'pointer-events-none block h-full w-full select-none object-contain',
          !reducedMotion &&
            'transition-transform duration-150 [transition-timing-function:var(--ease-smooth-out)] group-active:scale-[0.98]',
        )}
      />
    </span>

    <span className="min-w-0 flex-1">
      <span className="block text-[14.5px] @min-[325px]:text-[15.5px] font-semibold leading-tight tracking-[-0.01em]">
        {option.id}
      </span>
      <span
        className={cn(
          'mt-1 block text-[13px] leading-[1.4] text-pretty',
          selected ? 'text-[#E3EBDD]' : 'text-[#536258]',
        )}
      >
        {option.description}
      </span>
    </span>

    <span
      aria-hidden="true"
      className={cn(
        'grid h-6 w-6 shrink-0 place-items-center rounded-full border-[1.5px]',
        !reducedMotion &&
          'transition-[background-color,border-color,transform] duration-150 [transition-timing-function:var(--ease-smooth-out)]',
        selected
          ? 'scale-100 border-[#B9E84C] bg-[#B9E84C] text-[#0B2B1E]'
          : cn('border-[#758777] bg-[#F5F2E8] text-transparent', !reducedMotion && 'scale-95'),
      )}
    >
      <Check className="h-3.5 w-3.5 stroke-[2.75]" />
    </span>
  </button>
);
