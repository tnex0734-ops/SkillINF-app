import React from 'react';
import { ArrowLeft, Bell } from 'lucide-react';
import { cn } from '@/utils/cn';

interface ScreenHeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  unreadNotifications?: number;
  onOpenNotifications?: () => void;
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
  rightSlot,
  leftSlot,
  className,
}) => {
  return (
    <header
      className={cn(
        'device-safe-top flex min-h-[60px] shrink-0 items-center justify-between gap-2 bg-[#F5F2E8]/95 px-4 pt-2 pb-2 border-b border-[#0B2B1E]/8',
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2.5">
        {showBack && onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F9F7F0] border border-[#0B2B1E]/14 text-[#0B2B1E] hover:bg-[#E2EBDD] cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
        {leftSlot}
        {title && (
          <div className="min-w-0">
            <h1 className="font-editorial truncate text-[25px] leading-[1.06] text-[#0B2B1E]">
              {title}
            </h1>
            {subtitle && (
              <p className="truncate text-[12px] font-medium text-[#435247]">
                {subtitle}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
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
            className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F9F7F0] border border-[#0B2B1E]/14 text-[#0B2B1E] hover:bg-[#E2EBDD] cursor-pointer"
          >
            <Bell className="h-5 w-5" aria-hidden="true" />
            {unreadNotifications > 0 && (
              <span
                className="font-mono-num absolute top-1.5 right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#B9ED49] px-1 text-[11px] font-bold text-[#071F16] ring-2 ring-[#F9F7F0]"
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
