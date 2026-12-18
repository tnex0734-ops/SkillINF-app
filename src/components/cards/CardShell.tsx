import React, { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { cn } from '@/utils/cn';

export type CardSurfaceVariant =
  | 'neutral'
  | 'soft'
  | 'image-led'
  | 'featured'
  | 'dark'
  | 'progress'
  | 'credential';

const VARIANT_CLASSES: Record<CardSurfaceVariant, string> = {
  neutral: 'si-card-neutral',
  soft: 'si-card-soft',
  'image-led': 'si-card-image-led',
  featured: 'si-card-featured si-dark-surface text-[#F5F2E8]',
  dark: 'si-card-dark si-dark-surface text-[#F5F2E8]',
  progress: 'si-card-progress',
  credential: 'si-card-credential',
};

interface CardShellProps {
  variant?: CardSurfaceVariant;
  interactive?: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * Shared tonal surface wrapper enforcing consistent Skillinf radii,
 * single elevation rule, and zero mixed theme tokens across all card families.
 */
export const CardShell: React.FC<CardShellProps> = ({
  variant = 'neutral',
  interactive = false,
  className,
  children,
}) => (
  <article
    className={cn(
      'rounded-[22px] overflow-hidden',
      VARIANT_CLASSES[variant],
      interactive && 'si-hover-lift',
      className,
    )}
  >
    {children}
  </article>
);

interface CardMediaProps {
  src: string;
  alt: string;
  aspect?: 'wide' | 'compact' | 'thumb';
  badge?: React.ReactNode;
  reducedMotion?: boolean;
  loading?: 'lazy' | 'eager';
  className?: string;
}

/**
 * Reserved-ratio card image container with gentle load reveal and graceful
 * non-broken fallback when artwork fails to load offline.
 */
export const CardMedia: React.FC<CardMediaProps> = ({
  src,
  alt,
  aspect = 'wide',
  badge,
  reducedMotion = false,
  loading = 'eager',
  className,
}) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setFailed(true);
    }
  }, [src]);

  const aspectClass =
    aspect === 'thumb'
      ? 'h-[60px] w-[82px] shrink-0 rounded-[14px]'
      : aspect === 'compact'
        ? 'h-[126px] w-full'
        : 'h-[148px] w-full';

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-[#E2EBDD]/75',
        aspectClass,
        className,
      )}
    >
      {!failed ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={aspect === 'thumb' ? 164 : 640}
          height={aspect === 'thumb' ? 120 : 360}
          loading={loading}
          onError={() => setFailed(true)}
          className={cn(
            'h-full w-full object-cover opacity-100',
            !reducedMotion &&
              'transition-transform duration-300 ease-out group-hover:scale-[1.02]',
          )}
        />
      ) : (
        <div
          data-card-media-fallback="true"
          className="flex h-full w-full flex-col items-center justify-center gap-1 bg-[radial-gradient(circle_at_30%_30%,#DDF69C_0%,#1D6844_55%,#0B2B1E_100%)] px-2 text-center text-[#F5F2E8]"
        >
          <Sparkles className="h-5 w-5 opacity-85" aria-hidden="true" />
          <span className="sr-only">Media preview unavailable</span>
        </div>
      )}

      {badge && (
        <div className="pointer-events-none absolute top-2.5 left-2.5 z-10">
          {badge}
        </div>
      )}
    </div>
  );
};
