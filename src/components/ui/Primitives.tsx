import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import {
  AnimatePresence,
  animate,
  motion,
  useDragControls,
  useMotionValue,
  useTransform,
} from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Info,
  Loader2,
  Sparkles,
  X,
} from 'lucide-react';
import { InfiCharacter } from '@/components/InfiCharacter';
import { siDuration, siEase, siSpring } from '@/motion/presets';
import type { InfiPose } from '@/types/skillinf';
import { cn } from '@/utils/cn';

/* -------------------------------- Button -------------------------------- */
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'dark' | 'ghost' | 'danger';
  size?: 'md' | 'sm' | 'icon';
  loading?: boolean;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  disabled,
  className,
  children,
  ...props
}) => {
  const variantClasses = {
    primary:
      'bg-[#B9ED49] text-[#071F16] border border-[#0B2B1E]/15 hover:bg-[#CEF378]',
    secondary:
      'bg-[#F9F7F0] text-[#0B2B1E] border border-[#0B2B1E]/18 hover:bg-[#E2EBDD]',
    dark:
      'bg-[#0B2B1E] text-[#F5F2E8] border border-[#0B2B1E] hover:bg-[#123D2C]',
    ghost:
      'bg-transparent text-[#0B2B1E] border border-transparent hover:bg-[#E2EBDD]/70',
    danger:
      'bg-[#F4E4DF] text-[#7F2F23] border border-[#7F2F23]/25 hover:bg-[#eed6cf]',
  }[variant];

  const sizeClasses = {
    md: 'min-h-[48px] px-5 py-3 text-[15px] font-semibold rounded-full',
    sm: 'min-h-[44px] px-4 py-2 text-[13.5px] font-semibold rounded-full',
    icon: 'h-12 w-12 min-h-[48px] min-w-[48px] p-0 rounded-full',
  }[size];

  return (
    <motion.button
      whileTap={disabled || loading ? undefined : { scale: 0.975 }}
      transition={{ duration: siDuration.press, ease: siEase.out }}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors duration-150 select-none disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer',
        variantClasses,
        sizeClasses,
        fullWidth && 'w-full',
        className,
      )}
      {...(props as React.ComponentProps<typeof motion.button>)}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </motion.button>
  );
};

/* ----------------------------- Filter Chip ------------------------------ */
interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  count?: number;
}

export const FilterChip: React.FC<ChipProps> = ({
  selected = false,
  count,
  className,
  children,
  ...props
}) => (
  <button
    type="button"
    aria-pressed={selected}
    className={cn(
      'inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-[13px] font-medium transition-colors duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap',
      selected
        ? 'border-[#143A2B] bg-[#143A2B] text-[#F3F1E7]'
        : 'border-[#143A2B]/14 bg-[#F8F7F0] text-[#18251E] hover:bg-[#E3EBDD]',
      className,
    )}
    {...props}
  >
    <span className="inline-flex items-center gap-1.5">{children}</span>
    {typeof count === 'number' && (
      <span
        className={cn(
          'font-mono-num rounded-full px-1.5 py-0.5 text-[12px]',
          selected ? 'bg-[#C9EC50] text-[#0B241A]' : 'bg-[#E3EBDD] text-[#43564A]',
        )}
      >
        {count}
      </span>
    )}
  </button>
);

/* ----------------------------- Status Badge ----------------------------- */
export type BadgeTone = 'demo' | 'success' | 'warning' | 'neutral' | 'lime' | 'danger';

interface StatusBadgeProps {
  tone?: BadgeTone;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  tone = 'neutral',
  icon,
  children,
  className,
}) => {
  const toneStyles: Record<BadgeTone, string> = {
    demo: 'bg-[#E3EBDD] text-[#143A2B] border-[#143A2B]/15',
    success: 'bg-[#DFF0D3] text-[#143A2B] border-[#2F6545]/25',
    warning: 'bg-[#F3EAD2] text-[#6D4C0D] border-[#6D4C0D]/22',
    neutral: 'bg-[#F8F7F0] text-[#43564A] border-[#143A2B]/12',
    lime: 'bg-[#C9EC50] text-[#0B241A] border-[#143A2B]/15',
    danger: 'bg-[#F4E4DF] text-[#7F2F23] border-[#7F2F23]/22',
  };

  const defaultIcon =
    tone === 'success' ? (
      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    ) : tone === 'warning' ? (
      <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    ) : tone === 'danger' ? (
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    ) : tone === 'demo' ? (
      <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    ) : tone === 'lime' ? (
      <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    ) : null;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[12px] font-semibold leading-4 whitespace-nowrap',
        toneStyles[tone],
        className,
      )}
    >
      {icon ?? defaultIcon}
      <span className="inline-flex items-center gap-1.5">{children}</span>
    </span>
  );
};

/* ----------------------------- Progress Bar ----------------------------- */
interface ProgressBarProps {
  value: number;
  label?: string;
  dark?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  label,
  dark = false,
  reducedMotion = false,
  className,
}) => {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={cn('w-full', className)}>
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? 'Progress'}
        className={cn(
          'h-2 w-full overflow-hidden rounded-full',
          dark ? 'bg-[#F3F1E7]/18' : 'bg-[#D4E1CD]',
        )}
      >
        <motion.div
          initial={false}
          animate={{ scaleX: clamped / 100 }}
          transition={{
            duration: reducedMotion ? 0.01 : siDuration.route,
            ease: siEase.smoothOut,
          }}
          style={{ transformOrigin: 'left center' }}
          className={cn(
            'h-full w-full rounded-full',
            dark ? 'bg-[#C9EC50]' : 'bg-[#2F6545]',
          )}
        />
      </div>
    </div>
  );
};

/* ---------------------------- Section Header ---------------------------- */
interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  actionLabel,
  onAction,
  className,
}) => (
  <div className={cn('flex items-center justify-between gap-3', className)}>
    <h2 className="font-display text-[17px] font-bold tracking-tight text-[#143A2B]">
      {title}
    </h2>
    {actionLabel && onAction && (
      <button
        type="button"
        onClick={onAction}
        className="inline-flex min-h-[38px] items-center rounded-full px-2.5 text-[13px] font-semibold text-[#2F6545] hover:bg-[#E3EBDD] cursor-pointer"
      >
        {actionLabel}
      </button>
    )}
  </div>
);

/* ----------------------------- Empty State ------------------------------ */
interface EmptyStateProps {
  pose?: InfiPose;
  title: string;
  body: string;
  actionLabel?: string;
  onAction?: () => void;
  reducedMotion?: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  pose = 'sleep',
  title,
  body,
  actionLabel,
  onAction,
  reducedMotion = false,
}) => (
  <div className="si-mint-panel flex flex-col items-center rounded-[24px] px-5 py-7 text-center">
    <InfiCharacter pose={pose} size="lg" reducedMotion={reducedMotion} decorative />
    <h3 className="si-h2 mt-3 text-[#0B2B1E]">{title}</h3>
    <p className="mt-1.5 max-w-[260px] text-[14px] leading-relaxed text-[#435247]">
      {body}
    </p>
    {actionLabel && onAction && (
      <Button variant="secondary" size="sm" onClick={onAction} className="mt-4">
        {actionLabel}
      </Button>
    )}
  </div>
);

/* ----------------------- Swipe-Dismiss Bottom Sheet --------------------- */
interface BottomSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  variant?: 'light' | 'dark';
  size?: 'auto' | 'assistant';
  headerActions?: React.ReactNode;
  children: React.ReactNode;
  reducedMotion?: boolean;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  open,
  onOpenChange,
  title,
  description,
  variant = 'light',
  size = 'auto',
  headerActions,
  children,
  reducedMotion = false,
}) => {
  const [portalContainer, setPortalContainer] = React.useState<HTMLElement | null>(null);
  const dragControls = useDragControls();
  const dragY = useMotionValue(0);
  const backdropOpacity = useTransform(dragY, [0, 220], [1, 0.15]);

  React.useEffect(() => {
    setPortalContainer(document.getElementById('si-shell-portal'));
    if (open) dragY.set(0);
  }, [open, dragY]);

  const isDark = variant === 'dark';
  const isAssistant = size === 'assistant';

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount container={portalContainer ?? undefined}>
            <Dialog.Overlay forceMount asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  transition: {
                    duration: reducedMotion ? 0.01 : siDuration.quick,
                    ease: siEase.out,
                  },
                }}
                exit={{
                  opacity: 0,
                  pointerEvents: 'none',
                  transition: {
                    duration: reducedMotion ? 0.01 : siDuration.sheetClose,
                    ease: siEase.out,
                  },
                }}
                style={reducedMotion ? undefined : { opacity: backdropOpacity }}
                className="pointer-events-auto absolute inset-0 z-50 bg-[#071F16]/58"
              />
            </Dialog.Overlay>
            <Dialog.Content forceMount asChild>
              <motion.div
                drag={reducedMotion ? false : 'y'}
                dragControls={dragControls}
                dragListener={false}
                dragConstraints={{ top: 0 }}
                dragElastic={0.2}
                dragMomentum={false}
                style={reducedMotion ? undefined : { y: dragY }}
                onDragEnd={(_, info) => {
                  if (info.offset.y > 76 || info.velocity.y > 320) {
                    onOpenChange(false);
                  } else {
                    animate(dragY, 0, { ...siSpring.dragSettle, velocity: info.velocity.y });
                  }
                }}
                initial={reducedMotion ? { opacity: 0 } : { y: '100%', opacity: 0.96 }}
                animate={{
                  y: 0,
                  opacity: 1,
                  transition: reducedMotion
                    ? { duration: 0.01 }
                    : { duration: siDuration.sheetOpen, ease: siEase.drawer },
                }}
                exit={
                  reducedMotion
                    ? { opacity: 0, pointerEvents: 'none', transition: { duration: 0.01 } }
                    : {
                        y: '100%',
                        opacity: 0.96,
                        pointerEvents: 'none',
                        transition: { duration: siDuration.sheetClose, ease: siEase.out },
                      }
                }
                className={cn(
                  'pointer-events-auto absolute right-0 bottom-0 left-0 z-50 flex flex-col overflow-hidden rounded-t-[26px] shadow-[0_-16px_42px_rgba(7,31,22,0.34)] focus:outline-none',
                  isDark
                    ? 'border-t border-[#B9ED49]/22 bg-[#071F16] text-[#F5F2E8]'
                    : 'border-t border-[#0B2B1E]/15 bg-[#F9F7F0] text-[#0B2B1E]',
                  isAssistant ? 'h-[76%] max-h-[590px] pt-2' : 'px-5 pt-3 pb-[calc(24px+env(safe-area-inset-bottom,0px))]',
                )}
              >
                <div
                  onPointerDown={(e) => {
                    if (!reducedMotion) dragControls.start(e);
                  }}
                  className={cn(
                    'shrink-0 cursor-grab touch-none active:cursor-grabbing',
                    isAssistant ? 'px-4 pb-2.5' : 'pb-1',
                  )}
                >
                  <div
                    className={cn(
                      'mx-auto mb-2.5 h-1 w-10 rounded-full',
                      isDark ? 'bg-[#DDF69C]/35' : 'bg-[#B9C8B2]',
                    )}
                    aria-hidden="true"
                  />
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="min-w-0 flex-1">
                      <Dialog.Title
                        className={cn(
                          'si-h2 truncate',
                          isDark ? 'text-[#F5F2E8]' : 'text-[#0B2B1E]',
                        )}
                      >
                        {title}
                      </Dialog.Title>
                      {description && (
                        <Dialog.Description
                          className={cn(
                            'mt-0.5 truncate text-[12px]',
                            isDark ? 'text-[#B9C8B2]' : 'text-[#43564A]',
                          )}
                        >
                          {description}
                        </Dialog.Description>
                      )}
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      {headerActions}
                      <Dialog.Close asChild>
                        <button
                          type="button"
                          aria-label="Close panel"
                          className={cn(
                            'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full cursor-pointer transition-colors',
                            isDark
                              ? 'border border-[#F5F2E8]/14 bg-[#123D2C] text-[#F5F2E8] hover:bg-[#1D6844]'
                              : 'bg-[#E3EBDD] text-[#143A2B] hover:bg-[#d5e2cc]',
                          )}
                        >
                          <X className="h-5 w-5" aria-hidden="true" />
                        </button>
                      </Dialog.Close>
                    </div>
                  </div>
                </div>
                {isAssistant ? (
                  <div className="flex min-h-0 flex-1 flex-col overflow-hidden">{children}</div>
                ) : (
                  <div className="mt-3 max-h-[65dvh] overflow-y-auto overscroll-contain pr-0.5">
                    {children}
                  </div>
                )}
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
};

/* ------------------------------ Form Field ------------------------------ */
interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}

export const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  error,
  hint,
  children,
}) => (
  <div className="flex flex-col gap-1.5">
    <label htmlFor={id} className="text-[13.5px] font-semibold text-[#143A2B]">
      {label}
    </label>
    {children}
    <div className="min-h-[18px]">
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="si-shake flex items-center gap-1.5 text-[12.5px] font-medium leading-[1.35] text-[#7F2F23]"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[12px] leading-[1.35] text-[#5E6D63]">
          {hint}
        </p>
      ) : null}
    </div>
  </div>
);

/* ---------------------------- Skeleton Card ----------------------------- */
export const SkeletonCard: React.FC = () => (
  <div
    aria-hidden="true"
    className="si-ivory-card rounded-[20px] p-4 animate-pulse"
  >
    <div className="flex items-center justify-between">
      <div className="h-5 w-24 rounded-full bg-[#E3EBDD]" />
      <div className="h-4 w-16 rounded-full bg-[#E3EBDD]" />
    </div>
    <div className="mt-3 h-5 w-3/4 rounded-lg bg-[#E3EBDD]" />
    <div className="mt-2 h-4 w-full rounded-lg bg-[#E3EBDD]/80" />
    <div className="mt-1.5 h-4 w-2/3 rounded-lg bg-[#E3EBDD]/80" />
  </div>
);
