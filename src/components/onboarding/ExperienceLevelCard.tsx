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
      'group flex min-h-[104px] w-full items-center gap-3.5 rounded-[22px] border p-3 text-left',
      'transition-[background-color,border-color,box-shadow,transform] duration-150 ease-out active:scale-[0.99] cursor-pointer',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D6844]',
      selected
        ? 'border-[#174832] bg-[#174832] text-[#F5F2E8] shadow-[0_8px_24px_rgba(11,43,30,0.14)]'
        : 'border-[#D8DED0] bg-[#FBFAF4] text-[#18241E] hover:border-[#A8BBA3] hover:bg-[#E3EBDD]/70',
    )}
  >
    <span className="h-[62px] w-[96px] shrink-0 overflow-hidden rounded-[14px] bg-[#F5F2E8]">
      <img
        src={option.illustration}
        alt=""
        aria-hidden="true"
        width={192}
        height={124}
        className={cn(
          'h-full w-full object-cover',
          !reducedMotion && 'transition-transform duration-150 ease-out group-active:scale-[0.98]',
        )}
      />
    </span>

    <span className="min-w-0 flex-1">
      <span className="block text-[15.5px] font-semibold leading-tight">
        {option.id}
      </span>
      <span
        className={cn(
          'mt-1 block text-[13px] leading-[1.4]',
          selected ? 'text-[#E3EBDD]' : 'text-[#536258]',
        )}
      >
        {option.description}
      </span>
    </span>

    <span
      aria-hidden="true"
      className={cn(
        'grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-colors duration-150',
        selected
          ? 'border-[#B9E84C] bg-[#B9E84C] text-[#0B2B1E]'
          : 'border-[#CBD4C6] bg-[#F5F2E8] text-transparent',
      )}
    >
      <Check className="h-3.5 w-3.5 stroke-[2.75]" />
    </span>
  </button>
);
