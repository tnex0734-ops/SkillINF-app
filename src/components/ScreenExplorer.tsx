import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Smartphone,
  X,
} from 'lucide-react';
import { EXPLORER_CATEGORIES, type ExplorerEntry } from '@/data/explorerScreens';
import { useAppState } from '@/state/AppStateContext';
import { cn } from '@/utils/cn';
import { warmRouteBundle } from '@/utils/routeLoaders';

export const ScreenExplorer: React.FC = () => {
  const { currentRoute, guidePreviewState, hasActiveLearning, previewFromExplorer } = useAppState();
  const [collapsed, setCollapsed] = useState(false);
  const [query, setQuery] = useState('');
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(EXPLORER_CATEGORIES.map((c) => [c.id, true])),
  );

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return EXPLORER_CATEGORIES;
    return EXPLORER_CATEGORIES.map((cat) => ({
      ...cat,
      items: cat.items.filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          cat.title.toLowerCase().includes(q) ||
          item.screen.toLowerCase().includes(q),
      ),
    })).filter((cat) => cat.items.length > 0);
  }, [query]);

  const allExpanded = EXPLORER_CATEGORIES.every((c) => openCategories[c.id]);

  const toggleAll = () => {
    const next = !allExpanded;
    setOpenCategories(Object.fromEntries(EXPLORER_CATEGORIES.map((c) => [c.id, next])));
  };

  const isItemActive = (item: ExplorerEntry) => {
    if (item.screen !== currentRoute.screen) return false;
    if (item.screen === 'home' && item.learningState) {
      return item.learningState === (hasActiveLearning ? 'active' : 'empty');
    }
    if (item.screen === 'infi-guide') {
      if (guidePreviewState === 'auto') return item.guideState === 'home';
      return item.guideState === guidePreviewState;
    }
    return true;
  };

  if (collapsed) {
    return (
      <aside
        aria-label="Desktop Screen Explorer (collapsed)"
        className="si-dark-surface flex flex-col items-center gap-3 rounded-2xl border border-[#DDF69C]/18 bg-[#0B2B1E]/92 p-2 text-[#F5F2E8] shadow-[0_16px_38px_rgba(3,18,12,0.45)]"
      >
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          aria-label="Expand Screen Explorer"
          title="Expand Screen Explorer"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#123D2C] text-[#DDF69C] hover:bg-[#1D6844] cursor-pointer"
        >
          <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
        </button>
        <span className="font-mono-num text-[11px] font-medium text-[#B9C8B2] [writing-mode:vertical-rl] rotate-180 py-1">
          Screens
        </span>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Desktop Screen Explorer"
      className="si-dark-surface flex h-full max-h-[calc(100dvh-32px)] w-[274px] flex-col overflow-hidden rounded-[22px] border border-[#DDF69C]/18 bg-[#0B2B1E]/94 text-[#F5F2E8] shadow-[0_20px_48px_rgba(3,18,12,0.5)]"
    >
      {/* Explorer Header */}
      <div className="flex items-center justify-between gap-2 border-b border-[#F5F2E8]/10 px-3.5 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#B9ED49] text-[#071F16]">
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[13px] font-semibold leading-tight text-[#F5F2E8]">
              Screen Explorer
            </p>
            <p className="truncate text-[11px] text-[#B9C8B2]">
              Desktop screen guide
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={toggleAll}
            aria-label={allExpanded ? 'Collapse all categories' : 'Expand all categories'}
            title={allExpanded ? 'Collapse all' : 'Expand all'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#B9C8B2] hover:bg-[#123D2C] hover:text-[#F5F2E8] cursor-pointer"
          >
            {allExpanded ? (
              <ChevronsDownUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronsUpDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setCollapsed(true)}
            aria-label="Collapse Screen Explorer"
            title="Collapse panel"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#B9C8B2] hover:bg-[#123D2C] hover:text-[#F5F2E8] cursor-pointer"
          >
            <PanelLeftClose className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="border-b border-[#F5F2E8]/8 px-3 py-2.5">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#B9C8B2]"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search screens"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search screens..."
            className="min-h-[36px] w-full rounded-xl border border-[#F5F2E8]/14 bg-[#071F16] pr-7 pl-8 text-[13px] text-[#F5F2E8] placeholder:text-[#9BB094]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear screen search"
              className="absolute top-1/2 right-1.5 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-[#B9C8B2] hover:text-[#F5F2E8] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Category Tree */}
      <nav
        aria-label="Prototype screen directory"
        className="no-scrollbar flex-1 overflow-y-auto px-2.5 py-2.5"
      >
        <div className="flex flex-col gap-2">
          {filteredCategories.map((cat) => {
            const isOpen = query.trim().length > 0 ? true : Boolean(openCategories[cat.id]);
            return (
              <div key={cat.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenCategories((prev) => ({ ...prev, [cat.id]: !prev[cat.id] }))
                  }
                  className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-[11.5px] font-semibold tracking-wide text-[#DDF69C]/90 hover:bg-[#123D2C]/70 cursor-pointer"
                >
                  <span>{cat.title}</span>
                  {isOpen ? (
                    <ChevronDown className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <ul className="mt-1 flex flex-col gap-0.5 pl-1">
                    {cat.items.map((item) => {
                      const active = isItemActive(item);
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            aria-current={active ? 'page' : undefined}
                            onPointerEnter={() => warmRouteBundle(item.screen)}
                            onPointerDown={() => warmRouteBundle(item.screen)}
                            onFocus={() => warmRouteBundle(item.screen)}
                            onClick={() =>
                              previewFromExplorer(item.screen, {
                                paramId: item.paramId,
                                guideState: item.guideState,
                                learningState: item.learningState,
                              })
                            }
                            className={cn(
                              'flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[12.5px] font-medium transition-colors cursor-pointer',
                              active
                                ? 'bg-[#B9ED49] font-semibold text-[#071F16]'
                                : 'text-[#E2EBDD]/88 hover:bg-[#123D2C] hover:text-[#F5F2E8]',
                            )}
                          >
                            <span className="truncate">{item.label}</span>
                            {active && (
                              <span
                                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#071F16]"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
          {filteredCategories.length === 0 && (
            <p className="px-2 py-4 text-center text-[12px] text-[#B9C8B2]">
              No screens match “{query}”.
            </p>
          )}
        </div>
      </nav>
    </aside>
  );
};
