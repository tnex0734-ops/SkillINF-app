import React from 'react';
import { Check } from 'lucide-react';
import { DOMAIN_ILLUSTRATION_ASSETS } from '@/data/assets';
import type { DomainTag } from '@/types/skillinf';
import { cn } from '@/utils/cn';

interface SkillSelectionCardProps {
  domain: DomainTag;
  selected: boolean;
  onToggle: (domain: DomainTag) => void;
  reducedMotion?: boolean;
}

/**
 * Onboarding Step 1 domain tile featuring transparent domain-specific Infi artwork,
 * neutral warm ivory unselected state, restrained mint + forest selected feedback,
 * and WCAG-compliant aria-pressed button semantics.
 */
export const SkillSelectionCard: React.FC<SkillSelectionCardProps> = ({
  domain,
  selected,
  onToggle,
  reducedMotion = false,
}) => {
  const illustration = DOMAIN_ILLUSTRATION_ASSETS[domain];

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => onToggle(domain)}
      className={cn(
        'group relative flex min-h-[112px] w-full flex-col items-center justify-between rounded-[22px] border px-2.5 py-3 text-center',
        'transition-[background-color,border-color,box-shadow,transform] duration-150 ease-out active:scale-[0.98] cursor-pointer',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D6844]',
        selected
          ? 'border-[#174832] bg-[#E3EBDD] ring-1 ring-[#174832]/18 shadow-[0_6px_16px_rgba(11,43,30,0.08)]'
          : 'border-[#D8DED0] bg-[#FBFAF4] hover:border-[#A8BBA3] hover:bg-[#F5F2E8]',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute top-2.5 right-2.5 grid h-5 w-5 place-items-center rounded-full border transition-colors duration-150',
          selected
            ? 'border-[#174832] bg-[#174832] text-[#B9E84C]'
            : 'border-[#CBD4C6] bg-[#F5F2E8] text-transparent',
        )}
      >
        <Check className="h-3 w-3 stroke-[2.75]" />
      </span>

      <img
        src={illustration}
        alt=""
        aria-hidden="true"
        width={156}
        height={128}
        className={cn(
          'h-[64px] w-[78px] object-contain',
          !reducedMotion && 'transition-transform duration-150 ease-out group-active:scale-95',
        )}
      />

      <span className="mt-1.5 text-[13.5px] font-semibold leading-tight text-[#18241E]">
        {domain}
      </span>
    </button>
  );
};
