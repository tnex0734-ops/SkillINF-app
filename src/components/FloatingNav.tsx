import React from 'react';
import { motion } from 'motion/react';
import { Compass, House, Layers, UserRound, Users } from 'lucide-react';
import { siSpring } from '@/motion/presets';
import type { RootTab } from '@/types/skillinf';
import { cn } from '@/utils/cn';
import { warmTabBundles } from '@/utils/routeLoaders';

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
      className="floating-nav si-dark-surface flex items-center justify-between gap-1 rounded-full bg-[#0B2B1E] p-1.5 shadow-[0_16px_36px_rgba(3,22,14,0.3)] border border-[#F5F2E8]/12"
    >
      {NAV_ITEMS.map(({ id, label, Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            type="button"
            onPointerEnter={() => warmTabBundles(id)}
            onPointerDown={() => warmTabBundles(id)}
            onFocus={() => warmTabBundles(id)}
            onClick={() => onSelectTab(id)}
            aria-current={isActive ? 'page' : undefined}
            aria-label={label}
            className={cn(
              'relative flex min-h-[48px] items-center justify-center rounded-full transition-colors duration-150 active:scale-[0.96] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B9ED49]',
              isActive
                ? 'shrink-0 px-3 text-[#071F16]'
                : 'min-w-[38px] flex-1 px-1 text-[#B9C8B2] hover:text-[#F5F2E8]',
            )}
          >
            {isActive && (
              <motion.span
                layoutId="skillinf-active-nav-pill"
                transition={reducedMotion ? { duration: 0.01 } : siSpring.navigation}
                className="absolute inset-0 rounded-full bg-[#B9ED49]"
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
                className="absolute top-2.5 right-2.5 z-10 h-2 w-2 rounded-full bg-[#B9ED49]"
                aria-hidden="true"
              />
            )}
          </button>
        );
      })}
    </nav>
  );
};
