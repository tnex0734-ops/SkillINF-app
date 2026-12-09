import React from 'react';
import { ArrowLeft, Bell, Sparkles } from 'lucide-react';
import { cn } from '@/utils/cn';

interface ScreenHeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  unreadNotifications?: number;
  onOpenNotifications?: () => void;
  onOpenGuide?: () => void;
  rightSlot?: React.ReactNode;
  leftSlot?: React.ReactNode;
  className?: string;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  subtitle,
  showBack = false,
  onBack,
  unreadNotifications = 0,
  onOpenNotifications,
  onOpenGuide,
  rightSlot,
  leftSlot,
  className,
}) => {
  return (
    <header
      className={cn(
        'device-safe-top flex min-h-[60px] shrink-0 items-center justify-between gap-2 bg-[#F3F1E7]/95 px-4 pt-2 pb-2 border-b border-[#143A2B]/8',
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2.5">
        {showBack && onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F8F7F0] border border-[#143A2B]/14 text-[#143A2B] hover:bg-[#E3EBDD] cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
        {leftSlot}
        {title && (
          <div className="min-w-0">
            <h1 className="font-display truncate text-[19px] font-bold tracking-tight text-[#143A2B]">
              {title}
            </h1>
            {subtitle && (
              <p className="truncate text-[12px] font-medium text-[#43564A]">
                {subtitle}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        {onOpenGuide && (
          <button
            type="button"
            onClick={onOpenGuide}
            aria-label="Open Infi Guide assistant"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#143A2B]/15 bg-[#E3EBDD] px-3 py-1.5 text-[12.5px] font-semibold text-[#143A2B] hover:bg-[#d5e2cc] cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#2F6545]" aria-hidden="true" />
            <span>Infi</span>
          </button>
        )}
        {rightSlot}
        {onOpenNotifications && (
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label={
              unreadNotifications > 0
                ? `Notifications, ${unreadNotifications} unread`
                : 'Notifications'
            }
            className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F8F7F0] border border-[#143A2B]/14 text-[#143A2B] hover:bg-[#E3EBDD] cursor-pointer"
          >
            <Bell className="h-5 w-5" aria-hidden="true" />
            {unreadNotifications > 0 && (
              <span
                className="font-mono-num absolute top-1.5 right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C9EC50] px-1 text-[11px] font-bold text-[#0B241A] ring-2 ring-[#F8F7F0]"
                aria-hidden="true"
              >
                {unreadNotifications}
              </span>
            )}
          </button>
        )}
      </div>
    </header>
  );
};
