import React from 'react';
import { BRAND_ASSETS } from '@/data/assets';
import { cn } from '@/utils/cn';

interface BrandMarkProps {
  variant?: 'splash' | 'compact';
  dark?: boolean;
  sheen?: boolean;
  className?: string;
}

/**
 * Official Skillinf wordmark + infinity emblem.
 * Preserves the exact supplied artwork proportions (592x237) without tracing,
 * stretching, or recolouring. On dark forest surfaces, frames the transparent
 * mark on a warm ivory backdrop card so dark-emerald lettering stays legible.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'compact',
  dark = false,
  sheen = false,
  className,
}) => {
  if (variant === 'splash') {
    return (
      <div
        className={cn(
          'relative inline-flex items-center justify-center overflow-hidden rounded-[26px] border px-6 py-4 shadow-[0_22px_52px_rgba(3,18,12,0.44)]',
          dark
            ? 'border-[#DDF69C]/45 bg-[#F5F2E8]/96'
            : 'border-[#0B2B1E]/14 bg-[#F9F7F0]',
          sheen && 'si-sheen-sweep',
          className,
        )}
      >
        <picture className="relative z-10 block">
          <source srcSet={BRAND_ASSETS.logoWebp} type="image/webp" />
          <img
            src={BRAND_ASSETS.logoPng}
            alt="Skillinf — Learn. Build. Grow."
            width={592}
            height={237}
            className="h-[74px] w-auto max-w-[216px] object-contain select-none"
            draggable={false}
          />
        </picture>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'inline-flex shrink-0 items-center',
        dark &&
          'rounded-2xl border border-[#DDF69C]/35 bg-[#F5F2E8]/94 px-3 py-1.5 shadow-sm',
        className,
      )}
    >
      <picture className="block">
        <source srcSet={BRAND_ASSETS.logoWebp} type="image/webp" />
        <img
          src={BRAND_ASSETS.logoPng}
          alt="Skillinf"
          width={592}
          height={237}
          className={cn(
            'w-auto object-contain select-none',
            dark ? 'h-[30px]' : 'h-[34px]',
          )}
          draggable={false}
        />
      </picture>
    </div>
  );
};
