import React from 'react';
import { motion } from 'motion/react';
import { Compass, House, Layers, UserRound, Users } from 'lucide-react';
import { siSpring } from '@/motion/presets';
import type { RootTab } from '@/types/skillinf';
import { cn } from '@/utils/cn';

interface FloatingNavProps {
  activeTab: RootTab;
  onSelectTab: (tab: RootTab) => void;
  connectBadgeCount?: number;
  reducedMotion?: boolean;
}

const NAV_ITEMS: {
  id: RootTab;
  label: string;
  Icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}[] = [
  { id: 'home', label: 'Home', Icon: House },
  { id: 'explore', label: 'Explore', Icon: Compass },
  { id: 'connect', label: 'Connect', Icon: Users },
  { id: 'my-work', label: 'My Work', Icon: Layers },
  { id: 'profile', label: 'Profile', Icon: UserRound },
];

export const FloatingNav: React.FC<FloatingNavProps> = ({
  activeTab,
  onSelectTab,
  connectBadgeCount = 0,
  reducedMotion = false,
}) => {
  return (
    <nav
      aria-label="Primary app navigation"
      className="floating-nav si-dark-surface flex items-center justify-between gap-1 rounded-full bg-[#143A2B] p-1.5 shadow-[0_16px_36px_rgba(7,30,20,0.28)] border border-[#F3F1E7]/12"
    >
      {NAV_ITEMS.map(({ id, label, Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onSelectTab(id)}
            aria-current={isActive ? 'page' : undefined}
            aria-label={label}
            className={cn(
              'relative flex min-h-[48px] items-center justify-center rounded-full transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9EC50]',
              isActive
                ? 'shrink-0 px-3 text-[#0B241A]'
                : 'min-w-[38px] flex-1 px-1 text-[#C4D3BE] hover:text-[#F3F1E7]',
            )}
          >
            {isActive && (
              <motion.span
                layoutId="skillinf-active-nav-pill"
                transition={reducedMotion ? { duration: 0.01 } : siSpring.navigation}
                className="absolute inset-0 rounded-full bg-[#C9EC50]"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              <Icon className="h-[19px] w-[19px] shrink-0" aria-hidden />
              {isActive && (
                <span className="text-[12px] font-bold tracking-tight whitespace-nowrap">
                  {label}
                </span>
              )}
            </span>
            {id === 'connect' && connectBadgeCount > 0 && !isActive && (
              <span
                className="absolute top-2.5 right-2.5 z-10 h-2 w-2 rounded-full bg-[#C9EC50]"
                aria-hidden="true"
              />
            )}
          </button>
        );
      })}
    </nav>
  );
};
