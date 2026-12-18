import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCheck,
  ChevronRight,
  FileCheck,
  MessageCircle,
} from 'lucide-react';
import { ScreenHeader } from '@/components/ScreenHeader';
import { EmptyState, FilterChip } from '@/components/ui/Primitives';
import { useAppState } from '@/state/AppStateContext';
import type { AppNotification } from '@/types/skillinf';

/* -------------------------- 27. Notifications --------------------------- */
export const NotificationsScreen: React.FC = () => {
  const {
    goBack,
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    navigate,
    reducedMotion,
  } = useAppState();

  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const visible = useMemo(
    () =>
      filter === 'unread' ? notifications.filter((n) => n.unread) : notifications,
    [filter, notifications],
  );

  const grouped = useMemo(() => {
    const today = visible.filter((n) => n.group === 'Today');
    const earlier = visible.filter((n) => n.group === 'Earlier');
    return { today, earlier };
  }, [visible]);

  const iconFor = (cat: AppNotification['category']) => {
    if (cat === 'review') return FileCheck;
    if (cat === 'connect') return MessageCircle;
    if (cat === 'certificate') return Award;
    return BookOpen;
  };

  const renderGroup = (title: string, items: AppNotification[]) => {
    if (items.length === 0) return null;
    return (
      <section className="mt-4">
        <h2 className="text-[13px] font-bold text-[#43564A]">
          {title}
        </h2>
        <div className="mt-2 flex flex-col gap-2">
          {items.map((item) => {
            const Icon = iconFor(item.category);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  markNotificationRead(item.id);
                  navigate(item.targetScreen, item.targetId);
                }}
                className={`si-hover-lift flex items-start gap-3 rounded-[20px] border p-3.5 text-left cursor-pointer ${
                  item.unread
                    ? 'border-[#143A2B]/22 bg-[#F8F7F0]'
                    : 'border-[#143A2B]/10 bg-[#F3F1E7]'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    item.unread
                      ? 'bg-[#143A2B] text-[#C9EC50]'
                      : 'bg-[#E3EBDD] text-[#2F6545]'
                  }`}
                  aria-hidden="true"
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {item.unread && (
                        <span
                          className="h-2 w-2 shrink-0 rounded-full bg-[#1D6844]"
                          aria-label="Unread notification"
                        />
                      )}
                      <span className="si-caption font-medium text-[#55645A]">
                        {item.timeAgo}
                      </span>
                      {item.unread && (
                        <span className="text-[11.5px] font-semibold text-[#1D6844]">
                          · Unread
                        </span>
                      )}
                    </div>
                    <ChevronRight className="h-4 w-4 text-[#55645A]" aria-hidden="true" />
                  </div>
                  <p className="font-display mt-1 text-[15px] text-[#143A2B]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[13px] leading-snug text-[#43564A]">
                    {item.body}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    );
  };

  return (
    <div className="device-screen flex flex-col bg-[#F5F2E8]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title="Notifications"
        subtitle={`${unreadCount} unread`}
        rightSlot={
          unreadCount > 0 ? (
            <button
              type="button"
              onClick={markAllNotificationsRead}
              className="inline-flex min-h-[40px] items-center gap-1 rounded-full bg-[#E3EBDD] px-3 text-[12px] font-semibold text-[#143A2B] cursor-pointer"
            >
              <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Mark read</span>
            </button>
          ) : undefined
        }
      />

      <main className="device-screen__content px-4 pt-3 pb-4">
        <div data-guide-target="notification-actions" className="flex gap-2">
          <FilterChip selected={filter === 'all'} onClick={() => setFilter('all')}>
            All ({notifications.length})
          </FilterChip>
          <FilterChip
            selected={filter === 'unread'}
            onClick={() => setFilter('unread')}
          >
            Unread ({unreadCount})
          </FilterChip>
        </div>

        {visible.length === 0 ? (
          <div className="mt-6">
            <EmptyState
              pose="sleep"
              reducedMotion={reducedMotion}
              title="All caught up"
              body="No unread notifications right now. Switch to All to review past updates."
              actionLabel="Show all notifications"
              onAction={() => setFilter('all')}
            />
          </div>
        ) : (
          <div data-guide-target="notification-list">
            {renderGroup('Today', grouped.today)}
            {renderGroup('Earlier', grouped.earlier)}
          </div>
        )}
      </main>
    </div>
  );
};
