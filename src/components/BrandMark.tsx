import React from 'react';
import { Sparkles } from 'lucide-react';
import { cn } from '@/utils/cn';

interface BrandMarkProps {
  variant?: 'splash' | 'compact';
  dark?: boolean;
  className?: string;
}

/**
 * Official Skillinf logo placeholder.
 * Intentionally avoids fabricating or approximating an official logo mark
 * until assets/brand/skillinf-logo.svg is supplied.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'compact',
  dark = false,
  className,
}) => {
  if (variant === 'splash') {
    return (
      <div
        className={cn(
          'inline-flex flex-col items-center gap-1.5 rounded-[20px] border border-dashed px-5 py-3.5 text-center',
          dark
            ? 'border-[#C9EC50]/45 bg-[#143A2B]/85 text-[#F3F1E7]'
            : 'border-[#143A2B]/25 bg-[#F8F7F0]/90 text-[#143A2B]',
          className,
        )}
        aria-label="Official Skillinf logo placeholder area"
      >
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold',
              dark ? 'bg-[#C9EC50] text-[#0B241A]' : 'bg-[#143A2B] text-[#C9EC50]',
            )}
            aria-hidden="true"
          >
            S
          </span>
          <span className="font-display text-xl font-bold tracking-tight">Skillinf</span>
        </div>
        <span
          className={cn(
            'text-[11.5px] font-medium leading-snug',
            dark ? 'text-[#D4E1CD]' : 'text-[#43564A]',
          )}
        >
          Official Logo Placeholder
          <br />
          <span className="font-mono-num text-[11px] opacity-90">
            assets/brand/skillinf-logo.svg
          </span>
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-dashed px-3 py-1.5',
        dark
          ? 'border-[#C9EC50]/40 bg-[#143A2B]/85 text-[#F3F1E7]'
          : 'border-[#143A2B]/22 bg-[#F8F7F0] text-[#143A2B]',
        className,
      )}
      title="Official Skillinf logo placeholder"
    >
      <Sparkles className="h-3.5 w-3.5 text-[#2F6545]" aria-hidden="true" />
      <span className="font-display text-xs font-bold tracking-tight">Skillinf</span>
      <span className="text-[11px] font-medium text-[#55645A]">Logo Slot</span>
    </div>
  );
};
