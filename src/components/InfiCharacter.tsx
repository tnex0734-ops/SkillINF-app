import React from 'react';
import { motion } from 'motion/react';
import { INFI_POSE_ASSETS } from '@/data/assets';
import { mascotMotion, siEase } from '@/motion/presets';
import type { InfiPose } from '@/types/skillinf';
import { cn } from '@/utils/cn';

interface InfiCharacterProps {
  pose: InfiPose;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  ambient?: 'none' | 'idle' | 'thinking' | 'happy';
  reducedMotion?: boolean;
  alt?: string;
  decorative?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<InfiCharacterProps['size']>, string> = {
  xs: 'h-9 w-9',
  sm: 'h-14 w-14',
  md: 'h-20 w-20',
  lg: 'h-28 w-28',
  xl: 'h-36 w-36',
};

const SIZE_PX: Record<NonNullable<InfiCharacterProps['size']>, number> = {
  xs: 36,
  sm: 56,
  md: 80,
  lg: 112,
  xl: 144,
};

export const InfiCharacter: React.FC<InfiCharacterProps> = ({
  pose,
  size = 'md',
  ambient = 'none',
  reducedMotion = false,
  alt,
  decorative = false,
  className,
}) => {
  const ambientTarget =
    reducedMotion || ambient === 'none'
      ? mascotMotion.reduced
      : ambient === 'idle'
        ? mascotMotion.idle
        : ambient === 'thinking'
          ? mascotMotion.thinking
          : mascotMotion.happy;

  const syncDecode = size === 'lg' || size === 'xl' || pose === 'celebrate' || ambient === 'happy';

  return (
    <motion.div
      key={pose}
      initial={
        reducedMotion || ambient !== 'none'
          ? false
          : { opacity: 1, scale: 0.96 }
      }
      animate={{
        ...ambientTarget,
        opacity: 1,
        scale: 1,
      }}
      transition={{ duration: reducedMotion ? 0.01 : 0.14, ease: siEase.out }}
      className={cn(
        'relative inline-flex shrink-0 select-none items-center justify-center',
        SIZE_CLASSES[size],
        className,
      )}
    >
      <img
        src={INFI_POSE_ASSETS[pose]}
        alt={decorative ? '' : alt ?? `Infi mascot in ${pose} pose`}
        aria-hidden={decorative ? true : undefined}
        width={SIZE_PX[size]}
        height={SIZE_PX[size]}
        decoding={syncDecode ? 'sync' : 'async'}
        className="h-full w-full object-contain drop-shadow-[0_6px_12px_rgba(11,36,26,0.16)]"
        draggable={false}
      />
    </motion.div>
  );
};
