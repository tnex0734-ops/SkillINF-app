import React from 'react';
import { cn } from '@/utils/cn';

interface IPhoneStatusBarProps {
  /** 'dark' renders warm ivory glyphs for dark hero screens; 'light' renders deep forest glyphs. */
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Authentic 390:844 iPhone Dynamic Island status bar displayed exclusively in
 * desktop phone-frame presentation mode (automatically hidden on mobile/touch
 * viewports via CSS so real devices never show duplicate status bars).
 */
export const IPhoneStatusBar: React.FC<IPhoneStatusBarProps> = ({
  tone = 'light',
  className,
}) => {
  const isDark = tone === 'dark';

  return (
    <div
      aria-hidden="true"
      data-iphone-statusbar={tone}
      className={cn(
        'si-iphone-statusbar pointer-events-none absolute top-0 right-0 left-0 z-40 flex h-[34px] select-none items-center justify-between px-5 pt-1',
        isDark ? 'text-[#F5F2E8]' : 'text-[#0B2B1E]',
        className,
      )}
    >
      {/* Leading iOS reference clock */}
      <span className="min-w-[44px] font-sans text-[13px] font-semibold tracking-[-0.02em] leading-none tabular-nums">
        9:41
      </span>

      {/* Centered Dynamic Island hardware capsule with TrueDepth lens */}
      <div
        className={cn(
          'flex h-[22px] w-[88px] shrink-0 items-center justify-end rounded-full bg-[#050C09] pr-[7px]',
          isDark
            ? 'shadow-[inset_0_0_0_1px_rgba(245,242,232,0.12),0_2px_6px_rgba(0,0,0,0.4)]'
            : 'shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06),0_1px_4px_rgba(7,31,22,0.18)]',
        )}
      >
        <span className="relative flex h-[9px] w-[9px] items-center justify-center rounded-full bg-[#0D1E17] ring-1 ring-[#2B5342]/50">
          <span className="h-[2.5px] w-[2.5px] -translate-x-[1px] -translate-y-[1px] rounded-full bg-[#8CC7A8]/60" />
        </span>
      </div>

      {/* Trailing iOS connectivity & battery cluster */}
      <div className="flex min-w-[44px] items-center justify-end gap-[5px]">
        {/* Cellular signal (4 full bars) */}
        <svg
          width="15"
          height="10"
          viewBox="0 0 15 10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
        >
          <rect x="0" y="6.5" width="2.4" height="3.5" rx="0.8" fill="currentColor" />
          <rect x="3.8" y="4.5" width="2.4" height="5.5" rx="0.8" fill="currentColor" />
          <rect x="7.6" y="2.3" width="2.4" height="7.7" rx="0.8" fill="currentColor" />
          <rect x="11.4" y="0" width="2.4" height="10" rx="0.8" fill="currentColor" />
        </svg>

        {/* Wi-Fi indicator */}
        <svg
          width="14"
          height="10"
          viewBox="0 0 14 10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
        >
          <path
            d="M1.1 3.1C4.35 0.25 9.65 0.25 12.9 3.1"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M3.35 5.45C5.38 3.65 8.62 3.65 10.65 5.45"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="7" cy="8.25" r="1.25" fill="currentColor" />
        </svg>

        {/* Battery indicator (100% charged) */}
        <svg
          width="22"
          height="11"
          viewBox="0 0 22 11"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
        >
          <rect
            x="0.6"
            y="0.6"
            width="18.3"
            height="9.8"
            rx="2.6"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.1"
          />
          <rect x="2.1" y="2.1" width="15.3" height="6.8" rx="1.4" fill="currentColor" />
          <path
            d="M20.2 3.7C20.9 3.7 21.4 4.45 21.4 5.5C21.4 6.55 20.9 7.3 20.2 7.3V3.7Z"
            fill="currentColor"
            fillOpacity="0.48"
          />
        </svg>
      </div>
    </div>
  );
};
