import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  ACTIVE_MODULES,
  CONNECT_PEERS,
  INITIAL_CERTIFICATES,
  INITIAL_CHATS,
  INITIAL_GUIDE_MESSAGES,
  INITIAL_NOTIFICATIONS,
  INITIAL_STUDENT,
  INITIAL_SUBMISSION,
  INITIAL_TASKS,
  INTERNSHIP_PROGRAMS,
  SAMPLE_EVENTS,
  generateSimulatedGuideReply,
} from '@/data/mockData';
import type {
  AppNotification,
  ApplicationStatus,
  CertificateItem,
  ChatMessage,
  ConnectPeer,
  DomainTag,
  ExperienceLevel,
  GuideMessage,
  LessonItem,
  ProjectSubmissionData,
  ReviewOutcome,
  RootTab,
  ScreenId,
  StudentProfile,
  WorkTask,
} from '@/types/skillinf';

export interface RouteEntry {
  screen: ScreenId;
  paramId?: string;
}

export interface ToastItem {
  id: string;
  message: string;
  tone?: 'info' | 'success' | 'warning';
}

interface AppStateContextValue {
  // Navigation
  currentRoute: RouteEntry;
  activeTab: RootTab;
  showFloatingNav: boolean;
  navigate: (screen: ScreenId, paramId?: string) => void;
  goBack: () => void;
  switchTab: (tab: RootTab) => void;

  // Motion & Accessibility
  reducedMotion: boolean;
  manualReducedMotion: boolean;
  setManualReducedMotion: (val: boolean) => void;

  // Toast
  toast: ToastItem | null;
  showToast: (message: string, tone?: ToastItem['tone']) => void;
  dismissToast: () => void;

  // Auth & Student Profile
  isAuthenticated: boolean;
  student: StudentProfile;
  signInDemo: (email: string) => void;
  createAccountDemo: (payload: { name: string; email: string; college?: string }) => void;
  saveInterests: (interests: DomainTag[], goal: string, level: ExperienceLevel) => void;
  updateStudentBio: (bio: string, availability: string) => void;
  signOutDemo: () => void;

  // Internships & Applications
  exploreQuery: string;
  setExploreQuery: (q: string) => void;
  exploreDomain: DomainTag | 'All';
  setExploreDomain: (d: DomainTag | 'All') => void;
  savedProgramIds: string[];
  toggleSaveProgram: (id: string) => void;
  applications: Record<string, ApplicationStatus>;
  applyToProgram: (id: string) => void;
  cycleApplicationSampleState: (id: string, status: ApplicationStatus) => void;

  // Events
  registeredEventIds: string[];
  toggleRegisterEvent: (id: string) => void;

  // My Work, Learning & Projects
  tasks: WorkTask[];
  toggleTask: (taskId: string) => void;
  lessons: LessonItem[];
  completeLesson: (lessonId: string) => void;
  submission: ProjectSubmissionData;
  submitProject: (data: ProjectSubmissionData) => void;
  reviewOutcome: ReviewOutcome;
  setReviewOutcome: (outcome: ReviewOutcome) => void;

  // Connect & Chat
  connectIndex: number;
  matchedPeerIds: string[];
  passedPeerIds: string[];
  blockedPeerIds: string[];
  lastMatchedPeer: ConnectPeer | null;
  handlePeerDecision: (peer: ConnectPeer, decision: 'pass' | 'connect') => void;
  resetConnectDeck: () => void;
  blockPeer: (peerId: string) => void;
  chats: Record<string, ChatMessage[]>;
  isPeerTyping: string | null;
  sendChatMessage: (peerId: string, text: string) => void;

  // Infi Guide & Desktop Explorer preview state
  guideMessages: GuideMessage[];
  isGuideThinking: boolean;
  sendGuidePrompt: (prompt: string) => void;
  guidePreviewState: 'auto' | 'home' | 'thinking' | 'speaking' | 'celebrating';
  setGuidePreviewState: (mode: 'auto' | 'home' | 'thinking' | 'speaking' | 'celebrating') => void;
  splashPausedForPreview: boolean;
  previewFromExplorer: (
    screen: ScreenId,
    options?: { paramId?: string; guideState?: 'auto' | 'home' | 'thinking' | 'speaking' | 'celebrating' },
  ) => void;

  // Certificates
  certificates: CertificateItem[];

  // Notifications
  notifications: AppNotification[];
  unreadCount: number;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Reset all demo data
  resetAllDemoData: () => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

const TAB_ROOT_SCREENS: Record<RootTab, ScreenId> = {
  home: 'home',
  explore: 'explore',
  connect: 'connect',
  'my-work': 'my-work',
  profile: 'profile',
};

const SCREEN_TO_TAB: Partial<Record<ScreenId, RootTab>> = {
  home: 'home',
  dashboard: 'home',
  'infi-guide': 'home',
  notifications: 'home',
  explore: 'explore',
  'internship-results': 'explore',
  'internship-detail': 'explore',
  'application-state': 'explore',
  events: 'explore',
  'event-detail': 'explore',
  connect: 'connect',
  'connection-result': 'connect',
  chat: 'connect',
  'my-work': 'my-work',
  'learning-module': 'my-work',
  'lesson-detail': 'my-work',
  'project-brief': 'my-work',
  'project-submission': 'my-work',
  'review-feedback': 'my-work',
  certificates: 'my-work',
  'certificate-detail': 'my-work',
  profile: 'profile',
  support: 'profile',
};

const HIDE_NAV_SCREENS = new Set<ScreenId>([
  'splash',
  'welcome',
  'sign-in',
  'create-account',
  'interest-setup',
  'chat',
  'infi-guide',
  'connection-result',
]);

const VALID_SCREENS = new Set<ScreenId>([
  'splash',
  'welcome',
  'sign-in',
  'create-account',
  'interest-setup',
  'home',
  'dashboard',
  'explore',
  'internship-results',
  'internship-detail',
  'application-state',
  'my-work',
  'learning-module',
  'lesson-detail',
  'project-brief',
  'project-submission',
  'review-feedback',
  'events',
  'event-detail',
  'connect',
  'connection-result',
  'chat',
  'infi-guide',
  'certificates',
  'certificate-detail',
  'profile',
  'notifications',
  'support',
]);

function getInitialRouteFromLocation(): RouteEntry {
  if (typeof window === 'undefined') return { screen: 'splash' };
  const params = new URLSearchParams(window.location.search);
  const queryScreen = params.get('screen') as ScreenId | null;
  const pathScreen = window.location.pathname.replace(/^\/+|\/+$/g, '') as ScreenId;
  const candidate = queryScreen || pathScreen;
  if (candidate && VALID_SCREENS.has(candidate)) {
    const paramId = params.get('id') ?? undefined;
    return { screen: candidate, paramId };
  }
  return { screen: 'splash' };
}

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [history, setHistory] = useState<RouteEntry[]>(() => [getInitialRouteFromLocation()]);
  const [activeTab, setActiveTab] = useState<RootTab>(() => {
    const initial = getInitialRouteFromLocation();
    return SCREEN_TO_TAB[initial.screen] ?? 'home';
  });

  const [osReducedMotion, setOsReducedMotion] = useState(false);
  const [manualReducedMotion, setManualReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setOsReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setOsReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const reducedMotion = osReducedMotion || manualReducedMotion;

  const [toast, setToast] = useState<ToastItem | null>(null);
  const showToast = useCallback((message: string, tone: ToastItem['tone'] = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToast({ id, message, tone });
  }, []);
  const dismissToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const currentRoute = history[history.length - 1];
  const showFloatingNav = !HIDE_NAV_SCREENS.has(currentRoute.screen);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const targetPath = currentRoute.screen === 'splash' ? '/' : `/${currentRoute.screen}`;
    const nextUrl = currentRoute.paramId
      ? `${targetPath}?id=${encodeURIComponent(currentRoute.paramId)}`
      : targetPath;
    if (window.location.pathname + window.location.search !== nextUrl) {
      window.history.replaceState(null, '', nextUrl);
    }
  }, [currentRoute]);

  const navigate = useCallback((screen: ScreenId, paramId?: string) => {
    const inferredTab = SCREEN_TO_TAB[screen];
    if (inferredTab) {
      setActiveTab(inferredTab);
    }
    setHistory((prev) => {
      const top = prev[prev.length - 1];
      if (top && top.screen === screen && top.paramId === paramId) return prev;
      return [...prev.slice(-24), { screen, paramId }];
    });
  }, []);

  const goBack = useCallback(() => {
    setHistory((prev) => {
      if (prev.length <= 1) return [{ screen: 'home' }];
      const next = prev.slice(0, -1);
      const top = next[next.length - 1];
      const inferred = SCREEN_TO_TAB[top.screen];
      if (inferred) setActiveTab(inferred);
      return next;
    });
  }, []);

  const switchTab = useCallback((tab: RootTab) => {
    setActiveTab(tab);
    const rootScreen = TAB_ROOT_SCREENS[tab];
    setHistory([{ screen: rootScreen }]);
  }, []);

  // Auth & Student state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [student, setStudent] = useState<StudentProfile>(INITIAL_STUDENT);

  const signInDemo = useCallback(
    (email: string) => {
      setStudent((prev) => ({ ...prev, email }));
      setIsAuthenticated(true);
      setActiveTab('home');
      setHistory([{ screen: 'home' }]);
      showToast('Signed into local prototype session', 'success');
    },
    [showToast],
  );

  const createAccountDemo = useCallback(
    (payload: { name: string; email: string; college?: string }) => {
      setStudent((prev) => ({
        ...prev,
        name: payload.name.trim() || prev.name,
        email: payload.email.trim() || prev.email,
        college: payload.college?.trim() ? `${payload.college.trim()} (Sample)` : prev.college,
      }));
      setIsAuthenticated(true);
      setHistory([{ screen: 'interest-setup' }]);
    },
    [],
  );

  const saveInterests = useCallback(
    (interests: DomainTag[], goal: string, level: ExperienceLevel) => {
      setStudent((prev) => ({
        ...prev,
        interests: interests.length ? interests : prev.interests,
        goal: goal.trim() || prev.goal,
        experienceLevel: level,
      }));
      setActiveTab('home');
      setHistory([{ screen: 'home' }]);
      showToast('Preferences saved to your demo profile', 'success');
    },
    [showToast],
  );

  const updateStudentBio = useCallback(
    (bio: string, availability: string) => {
      setStudent((prev) => ({ ...prev, bio, availability }));
      showToast('Skill Passport updated', 'success');
    },
    [showToast],
  );

  const signOutDemo = useCallback(() => {
    setIsAuthenticated(false);
    setHistory([{ screen: 'welcome' }]);
    showToast('Returned to welcome screen', 'info');
  }, [showToast]);

  // Explore & Internships
  const [exploreQuery, setExploreQuery] = useState('');
  const [exploreDomain, setExploreDomain] = useState<DomainTag | 'All'>('All');
  const [savedProgramIds, setSavedProgramIds] = useState<string[]>(['ai-ml-internship']);
  const [applications, setApplications] = useState<Record<string, ApplicationStatus>>({
    'uiux-design-internship': 'accepted',
  });

  const toggleSaveProgram = useCallback(
    (id: string) => {
      setSavedProgramIds((prev) => {
        const exists = prev.includes(id);
        const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
        showToast(exists ? 'Removed from saved tracks' : 'Saved track to Explore', 'info');
        return next;
      });
    },
    [showToast],
  );

  const applyToProgram = useCallback(
    (id: string) => {
      setApplications((prev) => ({ ...prev, [id]: 'submitted' }));
      navigate('application-state', id);
      showToast('Demo application submitted', 'success');
    },
    [navigate, showToast],
  );

  const cycleApplicationSampleState = useCallback(
    (id: string, status: ApplicationStatus) => {
      setApplications((prev) => ({ ...prev, [id]: status }));
    },
    [],
  );

  // Events
  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>(['evt-design-jam']);
  const toggleRegisterEvent = useCallback(
    (id: string) => {
      const evt = SAMPLE_EVENTS.find((e) => e.id === id);
      setRegisteredEventIds((prev) => {
        const exists = prev.includes(id);
        showToast(
          exists
            ? `Cancelled demo spot for ${evt?.title ?? 'event'}`
            : `Registered (Demo) for ${evt?.title ?? 'event'}`,
          exists ? 'info' : 'success',
        );
        return exists ? prev.filter((item) => item !== id) : [...prev, id];
      });
    },
    [showToast],
  );

  // My Work, Learning & Projects
  const [tasks, setTasks] = useState<WorkTask[]>(INITIAL_TASKS);
  const [lessons, setLessons] = useState<LessonItem[]>(() =>
    ACTIVE_MODULES.flatMap((m) => m.lessons),
  );
  const [submission, setSubmission] = useState<ProjectSubmissionData>(INITIAL_SUBMISSION);
  const [reviewOutcome, setReviewOutcome] = useState<ReviewOutcome>('revision-requested');

  const toggleTask = useCallback((taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t)),
    );
  }, []);

  const completeLesson = useCallback(
    (lessonId: string) => {
      setLessons((prev) => {
        const idx = prev.findIndex((l) => l.id === lessonId);
        return prev.map((lesson, i) => {
          if (lesson.id === lessonId) return { ...lesson, status: 'completed' };
          if (idx >= 0 && i === idx + 1 && lesson.status === 'upcoming') {
            return { ...lesson, status: 'current' };
          }
          return lesson;
        });
      });
      if (lessonId === 'lesson-mobile-layout') {
        setTasks((prev) =>
          prev.map((t) => (t.id === 'task-1' ? { ...t, completed: true } : t)),
        );
      }
      showToast('Lesson marked complete', 'success');
    },
    [showToast],
  );

  const submitProject = useCallback(
    (data: ProjectSubmissionData) => {
      setSubmission(data);
      setTasks((prev) =>
        prev.map((t) => (t.id === 'task-2' ? { ...t, completed: true } : t)),
      );
      showToast('Project submitted for sample review', 'success');
    },
    [showToast],
  );

  // Connect & Chat
  const [connectIndex, setConnectIndex] = useState(0);
  const [matchedPeerIds, setMatchedPeerIds] = useState<string[]>(['peer-rohan']);
  const [passedPeerIds, setPassedPeerIds] = useState<string[]>([]);
  const [blockedPeerIds, setBlockedPeerIds] = useState<string[]>([]);
  const [lastMatchedPeer, setLastMatchedPeer] = useState<ConnectPeer | null>(null);
  const [chats, setChats] = useState<Record<string, ChatMessage[]>>(INITIAL_CHATS);
  const [isPeerTyping, setIsPeerTyping] = useState<string | null>(null);

  const handlePeerDecision = useCallback(
    (peer: ConnectPeer, decision: 'pass' | 'connect') => {
      setConnectIndex((i) => i + 1);
      if (decision === 'pass') {
        setPassedPeerIds((prev) => [...prev, peer.id]);
        showToast(`Passed on ${peer.name}`, 'info');
        return;
      }
      if (peer.willMatchBack) {
        setMatchedPeerIds((prev) => (prev.includes(peer.id) ? prev : [...prev, peer.id]));
        setLastMatchedPeer(peer);
        navigate('connection-result', peer.id);
      } else {
        showToast(`Invite recorded for ${peer.name} (awaiting mutual opt-in)`, 'info');
      }
    },
    [navigate, showToast],
  );

  const resetConnectDeck = useCallback(() => {
    setConnectIndex(0);
    setPassedPeerIds([]);
    showToast('Discovery deck refreshed (Sample profiles)', 'info');
  }, [showToast]);

  const blockPeer = useCallback(
    (peerId: string) => {
      setBlockedPeerIds((prev) => (prev.includes(peerId) ? prev : [...prev, peerId]));
      setMatchedPeerIds((prev) => prev.filter((id) => id !== peerId));
      showToast('Intern blocked & removed from Connect', 'info');
      navigate('connect');
    },
    [navigate, showToast],
  );

  const sendChatMessage = useCallback((peerId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const msg: ChatMessage = {
      id: `m-${Date.now()}`,
      sender: 'me',
      text: trimmed,
      timestamp: 'Just now',
      status: 'sent',
    };
    setChats((prev) => ({
      ...prev,
      [peerId]: [...(prev[peerId] ?? []), msg],
    }));

    setIsPeerTyping(peerId);
    const peer = CONNECT_PEERS.find((p) => p.id === peerId);
    window.setTimeout(() => {
      setIsPeerTyping(null);
      const reply: ChatMessage = {
        id: `m-reply-${Date.now()}`,
        sender: 'peer',
        text: `Thanks for reaching out! (Sample auto-reply from ${peer?.name ?? 'peer'}): Let's review our project goals together this evening.`,
        timestamp: 'Just now',
      };
      setChats((prev) => ({
        ...prev,
        [peerId]: [...(prev[peerId] ?? []), reply],
      }));
    }, 650);
  }, []);

  // Infi Guide
  const [guideMessages, setGuideMessages] = useState<GuideMessage[]>(INITIAL_GUIDE_MESSAGES);
  const [isGuideThinking, setIsGuideThinking] = useState(false);
  const [guidePreviewState, setGuidePreviewState] = useState<
    'auto' | 'home' | 'thinking' | 'speaking' | 'celebrating'
  >('auto');
  const [splashPausedForPreview, setSplashPausedForPreview] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('screen') === 'splash';
  });

  const previewFromExplorer = useCallback(
    (
      screen: ScreenId,
      options?: {
        paramId?: string;
        guideState?: 'auto' | 'home' | 'thinking' | 'speaking' | 'celebrating';
      },
    ) => {
      setSplashPausedForPreview(screen === 'splash');
      setGuidePreviewState(options?.guideState ?? 'auto');
      const inferredTab = SCREEN_TO_TAB[screen];
      if (inferredTab) setActiveTab(inferredTab);
      setHistory([{ screen, paramId: options?.paramId }]);
    },
    [],
  );

  const sendGuidePrompt = useCallback((prompt: string) => {
    const trimmed = prompt.trim();
    if (!trimmed) return;
    setGuidePreviewState('auto');
    const userMsg: GuideMessage = {
      id: `g-u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: 'Just now',
    };
    setGuideMessages((prev) => [...prev, userMsg]);
    setIsGuideThinking(true);

    window.setTimeout(() => {
      const generated = generateSimulatedGuideReply(trimmed);
      const replyMsg: GuideMessage = {
        id: `g-i-${Date.now()}`,
        sender: 'infi',
        pose: generated.pose,
        text: generated.text,
        actionLink: generated.actionLink,
        timestamp: 'Simulated reply',
      };
      setGuideMessages((prev) => [...prev, replyMsg]);
      setIsGuideThinking(false);
    }, 450);
  }, []);

  // Certificates (reflects approval if reviewOutcome === 'approved')
  const certificates = useMemo<CertificateItem[]>(() => {
    return INITIAL_CERTIFICATES.map((cert) => {
      if (cert.id === 'cert-uiux-active' && reviewOutcome === 'approved') {
        return {
          ...cert,
          status: 'earned-demo',
          progressPct: 100,
          issuedDateLabel: 'Sample Date · Milestone Approved',
          sampleVerificationCode: 'DEMO-SKL-2026-0892',
        };
      }
      return cert;
    });
  }, [reviewOutcome]);

  // Notifications
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const unreadCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications],
  );

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n)),
    );
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    showToast('All notifications marked read', 'info');
  }, [showToast]);

  const resetAllDemoData = useCallback(() => {
    setStudent(INITIAL_STUDENT);
    setExploreQuery('');
    setExploreDomain('All');
    setSavedProgramIds(['ai-ml-internship']);
    setApplications({ [INTERNSHIP_PROGRAMS[0].id]: 'accepted' });
    setRegisteredEventIds(['evt-design-jam']);
    setTasks(INITIAL_TASKS);
    setLessons(ACTIVE_MODULES.flatMap((m) => m.lessons));
    setSubmission(INITIAL_SUBMISSION);
    setReviewOutcome('revision-requested');
    setConnectIndex(0);
    setMatchedPeerIds(['peer-rohan']);
    setPassedPeerIds([]);
    setBlockedPeerIds([]);
    setChats(INITIAL_CHATS);
    setGuideMessages(INITIAL_GUIDE_MESSAGES);
    setNotifications(INITIAL_NOTIFICATIONS);
    showToast('Prototype demo data reset', 'success');
  }, [showToast]);

  const value: AppStateContextValue = {
    currentRoute,
    activeTab,
    showFloatingNav,
    navigate,
    goBack,
    switchTab,
    reducedMotion,
    manualReducedMotion,
    setManualReducedMotion,
    toast,
    showToast,
    dismissToast,
    isAuthenticated,
    student,
    signInDemo,
    createAccountDemo,
    saveInterests,
    updateStudentBio,
    signOutDemo,
    exploreQuery,
    setExploreQuery,
    exploreDomain,
    setExploreDomain,
    savedProgramIds,
    toggleSaveProgram,
    applications,
    applyToProgram,
    cycleApplicationSampleState,
    registeredEventIds,
    toggleRegisterEvent,
    tasks,
    toggleTask,
    lessons,
    completeLesson,
    submission,
    submitProject,
    reviewOutcome,
    setReviewOutcome,
    connectIndex,
    matchedPeerIds,
    passedPeerIds,
    blockedPeerIds,
    lastMatchedPeer,
    handlePeerDecision,
    resetConnectDeck,
    blockPeer,
    chats,
    isPeerTyping,
    sendChatMessage,
    guideMessages,
    isGuideThinking,
    sendGuidePrompt,
    guidePreviewState,
    setGuidePreviewState,
    splashPausedForPreview,
    previewFromExplorer,
    certificates,
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    resetAllDemoData,
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}
