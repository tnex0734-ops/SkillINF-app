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
 * Renders the supplied track-mascot scene inline so the linked original Infi
 * pose PNGs render reliably across all mobile WebViews, iOS Safari, and desktop
 * browsers without `<img src="*.svg">` external-image sandboxing or `<object>` blocking.
 */
const TrackMascotScene: React.FC<{
  level: ExperienceLevel;
  className?: string;
}> = ({ level, className }) => {
  if (level === 'Beginner friendly') {
    return (
      <svg
        viewBox="0 0 360 240"
        fill="none"
        aria-hidden="true"
        data-mascot-asset="/assets/track-mascots/beginner-infi.svg"
        className={className}
      >
        <defs>
          <linearGradient id="si-track-beg-bg" x1="22" y1="20" x2="328" y2="224" gradientUnits="userSpaceOnUse">
            <stop stopColor="#EEF2E6" />
            <stop offset="1" stopColor="#DDE9D4" />
          </linearGradient>
          <linearGradient id="si-track-beg-book" x1="248" y1="131" x2="320" y2="184" gradientUnits="userSpaceOnUse">
            <stop stopColor="#B9ED49" />
            <stop offset="1" stopColor="#78A83D" />
          </linearGradient>
        </defs>
        <ellipse cx="181" cy="213" rx="136" ry="15" fill="#174832" fillOpacity=".08" />
        <circle cx="180" cy="119" r="103" fill="url(#si-track-beg-bg)" />
        <circle cx="180" cy="119" r="89" stroke="#A9BEA1" strokeOpacity=".55" strokeWidth="1.5" strokeDasharray="3 7" />
        <path d="M49 167c20-33 42-41 66-23" stroke="#8EAE72" strokeWidth="3" strokeLinecap="round" />
        <path d="M51 147c-2-15 7-25 22-27-1 15-8 24-22 27Z" fill="#A9CA7A" />
        <path d="M63 162c2-14 12-21 27-20-4 14-13 21-27 20Z" fill="#6B9E49" />
        <image
          href="/assets/mascot/poses/infi-encourage.png"
          x="37"
          y="29"
          width="244"
          height="176"
          preserveAspectRatio="xMidYMid meet"
        />
        <g transform="translate(259 145)">
          <path d="M0 10 29 0l29 10v35L29 56 0 45V10Z" fill="#174832" fillOpacity=".12" />
          <path d="M2 7 29 0l27 8-27 9L2 7Z" fill="#DDF69C" stroke="#174832" strokeWidth="2" strokeLinejoin="round" />
          <path d="M2 7v34l27 10V17L2 7Z" fill="#F5F2E8" stroke="#174832" strokeWidth="2" strokeLinejoin="round" />
          <path d="M29 17v34l27-10V8L29 17Z" fill="url(#si-track-beg-book)" stroke="#174832" strokeWidth="2" strokeLinejoin="round" />
          <path d="M29 18v30" stroke="#174832" strokeOpacity=".6" strokeWidth="1.5" />
          <path d="M9 16l13 5M9 23l13 5" stroke="#8AAA69" strokeWidth="2" strokeLinecap="round" />
        </g>
        <path d="M282 70c5-8 13-11 22-8-3 10-11 13-22 8Z" fill="#B9ED49" />
        <path d="M294 55c3-7 9-10 17-8-2 8-8 11-17 8Z" fill="#6D9D45" />
        <circle cx="303" cy="191" r="4" fill="#B9ED49" />
        <circle cx="318" cy="178" r="2.5" fill="#174832" fillOpacity=".45" />
      </svg>
    );
  }

  if (level === 'Intermediate') {
    return (
      <svg
        viewBox="0 0 360 240"
        fill="none"
        aria-hidden="true"
        data-mascot-asset="/assets/track-mascots/intermediate-infi.svg"
        className={className}
      >
        <defs>
          <linearGradient id="si-track-int-bg" x1="28" y1="18" x2="324" y2="224" gradientUnits="userSpaceOnUse">
            <stop stopColor="#EDF1E6" />
            <stop offset="1" stopColor="#D9E4D6" />
          </linearGradient>
          <linearGradient id="si-track-int-panel" x1="255" y1="45" x2="328" y2="110" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1D6844" />
            <stop offset="1" stopColor="#0B2B1E" />
          </linearGradient>
        </defs>
        <ellipse cx="181" cy="214" rx="137" ry="15" fill="#174832" fillOpacity=".08" />
        <rect x="61" y="26" width="240" height="184" rx="88" fill="url(#si-track-int-bg)" />
        <path d="M85 62h190M75 82h210M83 102h194M96 122h168" stroke="#A9BEA1" strokeOpacity=".45" strokeWidth="1.5" strokeDasharray="3 7" />
        <image
          href="/assets/mascot/poses/infi-working.png"
          x="27"
          y="35"
          width="262"
          height="176"
          preserveAspectRatio="xMidYMid meet"
        />
        <g transform="translate(265 48)">
          <rect x="0" y="0" width="67" height="54" rx="13" fill="url(#si-track-int-panel)" stroke="#B9ED49" strokeOpacity=".8" strokeWidth="2" />
          <path d="m21 19-8 8 8 8M45 19l8 8-8 8M38 16l-8 22" stroke="#DDF69C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="10" r="2" fill="#B9ED49" />
          <circle cx="21" cy="10" r="2" fill="#DDF69C" />
          <circle cx="30" cy="10" r="2" fill="#6EAF58" />
        </g>
        <path d="M294 133h34" stroke="#7EAA61" strokeWidth="2" strokeLinecap="round" />
        <path d="M301 143h26" stroke="#7EAA61" strokeWidth="2" strokeLinecap="round" />
        <circle cx="314" cy="177" r="5" fill="#B9ED49" />
        <circle cx="298" cy="190" r="3" fill="#174832" fillOpacity=".4" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 240"
      fill="none"
      aria-hidden="true"
      data-mascot-asset="/assets/track-mascots/project-infi.svg"
      className={className}
    >
      <defs>
        <linearGradient id="si-track-proj-bg" x1="24" y1="17" x2="336" y2="224" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F1F0E4" />
          <stop offset="1" stopColor="#DCE8D4" />
        </linearGradient>
        <linearGradient id="si-track-proj-board" x1="255" y1="64" x2="325" y2="151" gradientUnits="userSpaceOnUse">
          <stop stopColor="#B9ED49" />
          <stop offset="1" stopColor="#6D9D45" />
        </linearGradient>
      </defs>
      <ellipse cx="181" cy="214" rx="137" ry="15" fill="#174832" fillOpacity=".08" />
      <path d="M65 165c-15-65 31-132 103-143 69-11 133 31 140 99 7 65-38 101-111 101-61 0-117-7-132-57Z" fill="url(#si-track-proj-bg)" />
      <path d="M73 174c33-21 57-26 84-17 38 14 68 12 111-10" stroke="#A9BEA1" strokeWidth="2" strokeDasharray="4 7" />
      <image
        href="/assets/mascot/poses/infi-idea.png"
        x="24"
        y="27"
        width="252"
        height="181"
        preserveAspectRatio="xMidYMid meet"
      />
      <g transform="translate(263 116)">
        <path d="M0 12 28 0l28 12v58L28 82 0 70V12Z" fill="#174832" fillOpacity=".12" />
        <path d="M3 10 28 0l25 10-25 10L3 10Z" fill="#DDF69C" stroke="#174832" strokeWidth="2" strokeLinejoin="round" />
        <path d="M3 10v52l25 10V20L3 10Z" fill="#F5F2E8" stroke="#174832" strokeWidth="2" strokeLinejoin="round" />
        <path d="M28 20v52l25-10V10L28 20Z" fill="url(#si-track-proj-board)" stroke="#174832" strokeWidth="2" strokeLinejoin="round" />
        <path d="m13 35 6 6 11-13" stroke="#174832" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M36 34h10M36 43h10M36 52h7" stroke="#174832" strokeWidth="2" strokeLinecap="round" />
      </g>
      <path d="M302 47 308 35l6 12 12 6-12 6-6 12-6-12-12-6 12-6Z" fill="#B9ED49" fillOpacity=".9" />
      <circle cx="307" cy="190" r="4" fill="#174832" fillOpacity=".35" />
      <circle cx="324" cy="177" r="2.5" fill="#B9ED49" />
    </svg>
  );
};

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
      <TrackMascotScene
        level={option.id}
        className={cn(
          'pointer-events-none block h-full w-full select-none object-contain',
          !reducedMotion &&
            'transition-transform duration-150 [transition-timing-function:var(--ease-smooth-out)] group-active:scale-[0.98]',
        )}
      />
    </span>

    <span className="min-w-0 flex-1">
      <span className="block text-[14px] @min-[325px]:text-[15.5px] font-semibold leading-tight tracking-[-0.01em]">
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
