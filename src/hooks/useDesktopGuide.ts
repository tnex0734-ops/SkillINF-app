import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { SCREEN_GUIDES } from '@/data/screenGuides';
import type { GuideStep, ScreenGuide } from '@/data/screenGuides';
import { TAB_GUIDES } from '@/data/tabGuides';
import type { TabGuide } from '@/data/tabGuides';
import type { RootTab, ScreenId } from '@/types/skillinf';

export type DesktopPanelMode = 'overview' | 'guide';
export type DesktopTourStatus = 'idle' | 'active' | 'complete';

export interface SpotlightRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface DesktopViewportMode {
  /** True only on desktop/laptop screens with fine pointer, never phones or coarse touch tablets. */
  guideEnabled: boolean;
  /** Three-column desktop stage (>= 1121px fine pointer). */
  isWideDesktop: boolean;
  /** Compact fine-pointer desktop (601px-1120px) using a collapsible right drawer. */
  isCompactDesktop: boolean;
}

export interface UseDesktopGuideOptions {
  screenId: ScreenId;
  activeTab: RootTab;
  /**
   * Key that changes whenever preview sub-states change inside the phone
   * (e.g. home empty learning variant, screen navigation, tab change) so stale tours stop cleanly.
   */
  contextKey: string;
  shellRef: RefObject<HTMLDivElement | null>;
  reducedMotion: boolean;
}

export interface DesktopGuideController extends DesktopViewportMode {
  guide: ScreenGuide;
  tabGuide: TabGuide;
  panelMode: DesktopPanelMode;
  tourStatus: DesktopTourStatus;
  stepIndex: number;
  totalSteps: number;
  currentStep: GuideStep | null;
  collapsed: boolean;
  drawerOpen: boolean;
  showDiscoveryHint: boolean;
  spotlightRect: SpotlightRect | null;
  targetMissing: boolean;
  stepHeadingRef: RefObject<HTMLHeadingElement | null>;
  panelContainerRef: RefObject<HTMLDivElement | null>;
  openGuide: () => void;
  backToOverview: () => void;
  startTour: () => void;
  nextStep: () => void;
  prevStep: () => void;
  skipTour: () => void;
  exitTour: () => void;
  replayTour: () => void;
  toggleCollapsed: () => void;
  setCollapsed: (next: boolean) => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  dismissDiscoveryHint: () => void;
}

function readViewportMode(): DesktopViewportMode {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return { guideEnabled: false, isWideDesktop: false, isCompactDesktop: false };
  }

  // Matches the exact mobile & touch-tablet boundary in tokens.css so guide chrome never leaks onto phones/tablets.
  const isMobileOrCoarse =
    window.matchMedia('(max-width: 600px)').matches ||
    (window.matchMedia('(pointer: coarse)').matches &&
      window.matchMedia('(max-width: 1180px)').matches) ||
    (window.matchMedia('(hover: none)').matches &&
      window.matchMedia('(max-height: 560px)').matches);

  if (isMobileOrCoarse) {
    return { guideEnabled: false, isWideDesktop: false, isCompactDesktop: false };
  }

  const isWideDesktop = window.matchMedia('(min-width: 1121px)').matches;
  return {
    guideEnabled: true,
    isWideDesktop,
    isCompactDesktop: !isWideDesktop,
  };
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
}

export function useDesktopGuide({
  screenId,
  activeTab,
  contextKey,
  shellRef,
  reducedMotion,
}: UseDesktopGuideOptions): DesktopGuideController {
  const [viewportMode, setViewportMode] = useState<DesktopViewportMode>(() =>
    readViewportMode(),
  );
  const [panelMode, setPanelMode] = useState<DesktopPanelMode>('overview');
  const [tourStatus, setTourStatus] = useState<DesktopTourStatus>('idle');
  const [stepIndex, setStepIndex] = useState(0);
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showDiscoveryHint, setShowDiscoveryHint] = useState(true);
  const [spotlightRect, setSpotlightRect] = useState<SpotlightRect | null>(null);
  const [targetMissing, setTargetMissing] = useState(false);

  const stepHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const panelContainerRef = useRef<HTMLDivElement | null>(null);

  const guide = useMemo(() => SCREEN_GUIDES[screenId] ?? SCREEN_GUIDES.home, [screenId]);
  const tabGuide = useMemo(() => TAB_GUIDES[activeTab] ?? TAB_GUIDES.home, [activeTab]);
  const totalSteps = guide.steps.length;
  const currentStep =
    tourStatus === 'active' && totalSteps > 0
      ? guide.steps[Math.min(stepIndex, totalSteps - 1)] ?? null
      : null;

  // Listen for viewport resize / pointer capability changes cleanly.
  useEffect(() => {
    const update = () => {
      const next = readViewportMode();
      setViewportMode((prev) => {
        if (
          prev.guideEnabled === next.guideEnabled &&
          prev.isWideDesktop === next.isWideDesktop &&
          prev.isCompactDesktop === next.isCompactDesktop
        ) {
          return prev;
        }
        return next;
      });
    };

    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // Automatically close drawer or end tour if viewport transitions to mobile/coarse.
  useEffect(() => {
    if (!viewportMode.guideEnabled) {
      setTourStatus('idle');
      setStepIndex(0);
      setDrawerOpen(false);
      setSpotlightRect(null);
      setTargetMissing(false);
    } else if (viewportMode.isWideDesktop && drawerOpen) {
      setDrawerOpen(false);
    }
  }, [viewportMode.guideEnabled, viewportMode.isWideDesktop, drawerOpen]);

  // Stop any running or completed tour whenever the route or preview context changes.
  useEffect(() => {
    setTourStatus('idle');
    setStepIndex(0);
    setSpotlightRect(null);
    setTargetMissing(false);
  }, [screenId, contextKey]);

  // Measure active spotlight target inside the phone shell safely.
  const measureSpotlight = useCallback(() => {
    const shell = shellRef.current;
    if (!viewportMode.guideEnabled || tourStatus !== 'active' || !currentStep || !shell) {
      setSpotlightRect(null);
      setTargetMissing(false);
      return;
    }

    const escapedTarget =
      typeof CSS !== 'undefined' && typeof CSS.escape === 'function'
        ? CSS.escape(currentStep.target)
        : currentStep.target.replace(/"/g, '\\"');

    const candidates = shell.querySelectorAll<HTMLElement>(
      `[data-guide-target="${escapedTarget}"]`,
    );

    let activeEl: HTMLElement | null = null;
    for (const candidate of candidates) {
      const candidateRect = candidate.getBoundingClientRect();
      if (candidateRect.width >= 2 && candidateRect.height >= 2) {
        activeEl = candidate;
        break;
      }
    }

    if (!activeEl) {
      setSpotlightRect(null);
      setTargetMissing(true);
      return;
    }

    const shellRect = shell.getBoundingClientRect();
    const targetRect = activeEl.getBoundingClientRect();
    if (shellRect.width <= 0 || shellRect.height <= 0) {
      setSpotlightRect(null);
      setTargetMissing(true);
      return;
    }

    const scaleX = shell.offsetWidth > 0 ? shellRect.width / shell.offsetWidth : 1;
    const scaleY = shell.offsetHeight > 0 ? shellRect.height / shell.offsetHeight : 1;

    const pad = 6;
    const rawLeft = (targetRect.left - shellRect.left) / scaleX - pad;
    const rawTop = (targetRect.top - shellRect.top) / scaleY - pad;
    const rawWidth = targetRect.width / scaleX + pad * 2;
    const rawHeight = targetRect.height / scaleY + pad * 2;

    const maxW = shell.offsetWidth || shellRect.width;
    const maxH = shell.offsetHeight || shellRect.height;

    const clampedLeft = Math.max(4, Math.min(maxW - 12, rawLeft));
    const clampedTop = Math.max(4, Math.min(maxH - 12, rawTop));
    const clampedRight = Math.min(maxW - 4, rawLeft + rawWidth);
    const clampedBottom = Math.min(maxH - 4, rawTop + rawHeight);

    const width = clampedRight - clampedLeft;
    const height = clampedBottom - clampedTop;

    if (width < 8 || height < 8) {
      setSpotlightRect(null);
      setTargetMissing(true);
      return;
    }

    setTargetMissing(false);
    setSpotlightRect({
      left: Math.round(clampedLeft * 10) / 10,
      top: Math.round(clampedTop * 10) / 10,
      width: Math.round(width * 10) / 10,
      height: Math.round(height * 10) / 10,
    });
  }, [viewportMode.guideEnabled, tourStatus, currentStep, shellRef]);

  // Gently bring highlighted phone elements into view when stepping through the tour.
  useEffect(() => {
    const shell = shellRef.current;
    if (!viewportMode.guideEnabled || tourStatus !== 'active' || !currentStep || !shell) {
      return;
    }

    const escapedTarget =
      typeof CSS !== 'undefined' && typeof CSS.escape === 'function'
        ? CSS.escape(currentStep.target)
        : currentStep.target.replace(/"/g, '\\"');
    const targetEl = shell.querySelector<HTMLElement>(
      `[data-guide-target="${escapedTarget}"]`,
    );

    if (targetEl) {
      const targetRect = targetEl.getBoundingClientRect();
      if (targetRect.width >= 2 && targetRect.height >= 2) {
        try {
          targetEl.scrollIntoView({
            block: 'nearest',
            inline: 'nearest',
            behavior: reducedMotion ? 'auto' : 'smooth',
          });
        } catch {
          targetEl.scrollIntoView();
        }
      }
    }

    measureSpotlight();
    const rafId = window.requestAnimationFrame(() => measureSpotlight());
    const settleTimer = window.setTimeout(
      () => measureSpotlight(),
      reducedMotion ? 30 : 280,
    );

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
    };
  }, [
    viewportMode.guideEnabled,
    tourStatus,
    currentStep,
    stepIndex,
    reducedMotion,
    shellRef,
    measureSpotlight,
  ]);

  // Observe layout, window resize, and internal phone scroll while a tour is active.
  useEffect(() => {
    const shell = shellRef.current;
    if (!viewportMode.guideEnabled || tourStatus !== 'active' || !shell) {
      return;
    }

    let rafPending = 0;
    const scheduleMeasure = () => {
      if (rafPending) return;
      rafPending = window.requestAnimationFrame(() => {
        rafPending = 0;
        measureSpotlight();
      });
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(scheduleMeasure)
        : null;
    resizeObserver?.observe(shell);

    window.addEventListener('resize', scheduleMeasure);
    shell.addEventListener('scroll', scheduleMeasure, true);

    return () => {
      if (rafPending) window.cancelAnimationFrame(rafPending);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', scheduleMeasure);
      shell.removeEventListener('scroll', scheduleMeasure, true);
    };
  }, [viewportMode.guideEnabled, tourStatus, shellRef, measureSpotlight]);

  // Move focus softly onto step heading when advancing steps inside an open guide panel.
  useEffect(() => {
    if (!viewportMode.guideEnabled || tourStatus !== 'active') return;
    if (viewportMode.isCompactDesktop && !drawerOpen) return;
    if (collapsed) return;

    const raf = window.requestAnimationFrame(() => {
      stepHeadingRef.current?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [
    viewportMode.guideEnabled,
    viewportMode.isCompactDesktop,
    tourStatus,
    stepIndex,
    drawerOpen,
    collapsed,
  ]);

  const openGuide = useCallback(() => {
    setShowDiscoveryHint(false);
    setCollapsed(false);
    setPanelMode('guide');
    setTourStatus('idle');
    setStepIndex(0);
    if (viewportMode.isCompactDesktop) {
      setDrawerOpen(true);
    }
  }, [viewportMode.isCompactDesktop]);

  const backToOverview = useCallback(() => {
    setPanelMode('overview');
    setTourStatus('idle');
    setStepIndex(0);
    setSpotlightRect(null);
    setTargetMissing(false);
  }, []);

  const startTour = useCallback(() => {
    setShowDiscoveryHint(false);
    setCollapsed(false);
    setPanelMode('guide');
    if (viewportMode.isCompactDesktop) {
      setDrawerOpen(true);
    }
    if (totalSteps === 0) {
      setTourStatus('complete');
      setStepIndex(0);
      return;
    }
    setStepIndex(0);
    setTourStatus('active');
  }, [totalSteps, viewportMode.isCompactDesktop]);

  const nextStep = useCallback(() => {
    if (stepIndex + 1 >= totalSteps) {
      setTourStatus('complete');
      setSpotlightRect(null);
      setTargetMissing(false);
      return;
    }
    setStepIndex((prev) => Math.min(totalSteps - 1, prev + 1));
  }, [stepIndex, totalSteps]);

  const prevStep = useCallback(() => {
    setStepIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const skipTour = useCallback(() => {
    setTourStatus('idle');
    setStepIndex(0);
    setSpotlightRect(null);
    setTargetMissing(false);
  }, []);

  const exitTour = useCallback(() => {
    setTourStatus('idle');
    setStepIndex(0);
    setPanelMode('overview');
    setSpotlightRect(null);
    setTargetMissing(false);
  }, []);

  const replayTour = useCallback(() => {
    startTour();
  }, [startTour]);

  const toggleCollapsed = useCallback(() => {
    setCollapsed((prev) => !prev);
  }, []);

  const openDrawer = useCallback(() => {
    setShowDiscoveryHint(false);
    setDrawerOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
    setTourStatus('idle');
    setStepIndex(0);
    setSpotlightRect(null);
    setTargetMissing(false);
  }, []);

  const dismissDiscoveryHint = useCallback(() => {
    setShowDiscoveryHint(false);
  }, []);

  // Keyboard navigation: Escape exits tour or closes compact drawer; ArrowLeft/ArrowRight step inside panel.
  useEffect(() => {
    if (!viewportMode.guideEnabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (isEditableElement(event.target)) return;

      if (event.key === 'Escape') {
        if (tourStatus === 'active') {
          event.preventDefault();
          exitTour();
          return;
        }
        if (viewportMode.isCompactDesktop && drawerOpen) {
          event.preventDefault();
          closeDrawer();
          return;
        }
      }

      if (tourStatus !== 'active') return;
      const panelEl = panelContainerRef.current;
      const activeEl = document.activeElement;
      const focusInsidePanel =
        Boolean(panelEl && activeEl && panelEl.contains(activeEl)) ||
        activeEl === document.body;

      if (!focusInsidePanel) return;

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        nextStep();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        prevStep();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    viewportMode.guideEnabled,
    viewportMode.isCompactDesktop,
    tourStatus,
    drawerOpen,
    exitTour,
    closeDrawer,
    nextStep,
    prevStep,
  ]);

  return {
    ...viewportMode,
    guide,
    tabGuide,
    panelMode,
    tourStatus,
    stepIndex,
    totalSteps,
    currentStep,
    collapsed,
    drawerOpen,
    showDiscoveryHint,
    spotlightRect,
    targetMissing,
    stepHeadingRef,
    panelContainerRef,
    openGuide,
    backToOverview,
    startTour,
    nextStep,
    prevStep,
    skipTour,
    exitTour,
    replayTour,
    toggleCollapsed,
    setCollapsed,
    openDrawer,
    closeDrawer,
    dismissDiscoveryHint,
  };
}
