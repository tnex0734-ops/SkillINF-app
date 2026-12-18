import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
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
  InternshipProgram,
  LessonItem,
  ProjectSubmissionData,
  ReviewOutcome,
  RootTab,
  ScreenId,
  StudentProfile,
  TrackApplicationData,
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
  submittedApplications: Record<string, TrackApplicationData>;
  hasActiveLearning: boolean;
  activeLearningProgram: InternshipProgram | undefined;
  applyToProgram: (id: string) => void;
  submitTrackApplication: (data: TrackApplicationData) => void;
  cycleApplicationSampleState: (id: string, status: ApplicationStatus) => void;

  // Events
  registeredEventIds: string[];
  closedEventIds: string[];
  toggleRegisterEvent: (id: string) => void;
  toggleEventClosedDemo: (id: string) => void;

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
  guideOrigin: RouteEntry;
  guideMessages: GuideMessage[];
  guideDraft: string;
  setGuideDraft: (draft: string) => void;
  isGuideThinking: boolean;
  sendGuidePrompt: (prompt: string, contextOverride?: RouteEntry) => void;
  infiSheetOpen: boolean;
  setInfiSheetOpen: (open: boolean) => void;
  openInfiSheet: (prompt?: string) => void;
  expandInfiToFullScreen: () => void;
  guidePreviewState: 'auto' | 'home' | 'thinking' | 'speaking' | 'celebrating';
  setGuidePreviewState: (mode: 'auto' | 'home' | 'thinking' | 'speaking' | 'celebrating') => void;
  splashPausedForPreview: boolean;
  previewFromExplorer: (
    screen: ScreenId,
    options?: {
      paramId?: string;
      guideState?: 'auto' | 'home' | 'thinking' | 'speaking' | 'celebrating';
      learningState?: 'active' | 'empty';
    },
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
  notifications: 'home',
  explore: 'explore',
  'internship-results': 'explore',
  'internship-detail': 'explore',
  'internship-apply': 'explore',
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
  'journey-reveal',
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
  'journey-reveal',
  'home',
  'dashboard',
  'explore',
  'internship-results',
  'internship-detail',
  'internship-apply',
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

function isEmptyLearningUrl(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  const queryScreen = params.get('screen');
  const pathScreen = window.location.pathname.replace(/^\/+|\/+$/g, '');
  return (
    queryScreen === 'home-empty-learning' ||
    pathScreen === 'home-empty-learning' ||
    params.get('learning') === 'empty'
  );
}

function getInitialRouteFromLocation(): RouteEntry {
  if (typeof window === 'undefined') return { screen: 'splash' };
  const params = new URLSearchParams(window.location.search);
  const queryScreen = params.get('screen') as ScreenId | null;
  const pathScreen = window.location.pathname.replace(/^\/+|\/+$/g, '') as ScreenId;
  const rawCandidate = queryScreen || pathScreen;
  if ((rawCandidate as string) === 'home-empty-learning') {
    return { screen: 'home' };
  }
  const candidate = rawCandidate;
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

  const navigate = useCallback(
    (screen: ScreenId, paramId?: string) => {
      const inferredTab = SCREEN_TO_TAB[screen];
      if (inferredTab) {
        setActiveTab(inferredTab);
      }
      setHistory((prev) => {
        const top = prev[prev.length - 1];
        if (screen === 'infi-guide' && top && top.screen !== 'infi-guide') {
          setGuideOrigin(top);
        }
        if (top && top.screen === screen && top.paramId === paramId) return prev;
        return [...prev.slice(-24), { screen, paramId }];
      });
    },
    [],
  );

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
      setHistory([{ screen: 'journey-reveal' }]);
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
      setHistory([{ screen: 'journey-reveal' }]);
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
  const [applications, setApplications] = useState<Record<string, ApplicationStatus>>(
    (): Record<string, ApplicationStatus> =>
      isEmptyLearningUrl() ? {} : { 'uiux-design-internship': 'accepted' },
  );
  const [submittedApplications, setSubmittedApplications] = useState<
    Record<string, TrackApplicationData>
  >({});

  const activeLearningProgram = useMemo(
    () => INTERNSHIP_PROGRAMS.find((p) => applications[p.id] === 'accepted'),
    [applications],
  );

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
      navigate('internship-apply', id);
    },
    [navigate],
  );

  const submitTrackApplication = useCallback(
    (data: TrackApplicationData) => {
      setSubmittedApplications((prev) => ({ ...prev, [data.programId]: data }));
      setApplications((prev) => ({ ...prev, [data.programId]: 'under-review' }));
      navigate('application-state', data.programId);
      showToast('Application submitted', 'success');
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
  const [closedEventIds, setClosedEventIds] = useState<string[]>([]);
  const toggleRegisterEvent = useCallback(
    (id: string) => {
      if (closedEventIds.includes(id)) {
        showToast('Registration is closed for this demo preview', 'warning');
        return;
      }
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
    [closedEventIds, showToast],
  );

  const toggleEventClosedDemo = useCallback(
    (id: string) => {
      setClosedEventIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
      );
    },
    [],
  );

  // My Work, Learning & Projects
  const [tasks, setTasks] = useState<WorkTask[]>(INITIAL_TASKS);
  const [lessons, setLessons] = useState<LessonItem[]>(() =>
    ACTIVE_MODULES.flatMap((m) => m.lessons),
  );
  const [submission, setSubmission] = useState<ProjectSubmissionData>(INITIAL_SUBMISSION);
  const [reviewOutcome, setReviewOutcome] = useState<ReviewOutcome>('revision-requested');

  const isDefaultModuleComplete = useMemo(
    () => lessons.length > 0 && lessons.every((lesson) => lesson.status === 'completed'),
    [lessons],
  );

  const hasActiveLearning = Boolean(
    activeLearningProgram &&
      (activeLearningProgram.id !== INTERNSHIP_PROGRAMS[0].id || !isDefaultModuleComplete),
  );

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
  const [guideOrigin, setGuideOrigin] = useState<RouteEntry>(() => getInitialRouteFromLocation());
  const [guideMessages, setGuideMessages] = useState<GuideMessage[]>(INITIAL_GUIDE_MESSAGES);
  const [guideDraft, setGuideDraft] = useState('');
  const [isGuideThinking, setIsGuideThinking] = useState(false);
  const [infiSheetOpen, setInfiSheetOpen] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('sheet') === 'infi';
  });
  const guideTimerRef = useRef<number | null>(null);
  const [guidePreviewState, setGuidePreviewState] = useState<
    'auto' | 'home' | 'thinking' | 'speaking' | 'celebrating'
  >('auto');
  const [splashPausedForPreview, setSplashPausedForPreview] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('screen') === 'splash';
  });

  useEffect(() => {
    return () => {
      if (guideTimerRef.current !== null) window.clearTimeout(guideTimerRef.current);
    };
  }, []);

  const previewFromExplorer = useCallback(
    (
      screen: ScreenId,
      options?: {
        paramId?: string;
        guideState?: 'auto' | 'home' | 'thinking' | 'speaking' | 'celebrating';
        learningState?: 'active' | 'empty';
      },
    ) => {
      setSplashPausedForPreview(screen === 'splash');
      setGuidePreviewState(options?.guideState ?? 'auto');
      setInfiSheetOpen(false);
      if (options?.learningState === 'empty') {
        setApplications((prev) => {
          const next: Record<string, ApplicationStatus> = { ...prev };
          for (const key of Object.keys(next)) {
            if (next[key] === 'accepted') next[key] = 'under-review';
          }
          return next;
        });
      } else if (options?.learningState === 'active') {
        setApplications((prev) => ({
          ...prev,
          [INTERNSHIP_PROGRAMS[0].id]: 'accepted',
        }));
      }
      const inferredTab = SCREEN_TO_TAB[screen];
      if (inferredTab) setActiveTab(inferredTab);
      setHistory([{ screen, paramId: options?.paramId }]);
    },
    [],
  );

  const sendGuidePrompt = useCallback(
    (prompt: string, contextOverride?: RouteEntry) => {
      const trimmed = prompt.trim();
      if (!trimmed) return;
      setGuidePreviewState('auto');
      const originCtx = contextOverride ?? guideOrigin;
      const userMsg: GuideMessage = {
        id: `g-u-${Date.now()}`,
        sender: 'user',
        text: trimmed,
        timestamp: 'Just now',
      };
      setGuideMessages((prev) => [...prev, userMsg]);
      setIsGuideThinking(true);

      if (guideTimerRef.current !== null) {
        window.clearTimeout(guideTimerRef.current);
      }
      guideTimerRef.current = window.setTimeout(() => {
        const generated = generateSimulatedGuideReply(trimmed, originCtx);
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
        guideTimerRef.current = null;
      }, 450);
    },
    [guideOrigin],
  );

  const openInfiSheet = useCallback(
    (prompt?: string) => {
      setGuideOrigin(currentRoute);
      setInfiSheetOpen(true);
      if (prompt?.trim()) {
        sendGuidePrompt(prompt, currentRoute);
      }
    },
    [currentRoute, sendGuidePrompt],
  );

  const expandInfiToFullScreen = useCallback(() => {
    const originRoute = currentRoute.screen !== 'infi-guide' ? currentRoute : guideOrigin;
    setGuideOrigin(originRoute);
    setInfiSheetOpen(false);
    navigate('infi-guide');
  }, [currentRoute, guideOrigin, navigate]);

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
    setSubmittedApplications({});
    setRegisteredEventIds(['evt-design-jam']);
    setClosedEventIds([]);
    setTasks(INITIAL_TASKS);
    setLessons(ACTIVE_MODULES.flatMap((m) => m.lessons));
    setSubmission(INITIAL_SUBMISSION);
    setReviewOutcome('revision-requested');
    setConnectIndex(0);
    setMatchedPeerIds(['peer-rohan']);
    setPassedPeerIds([]);
    setBlockedPeerIds([]);
    setChats(INITIAL_CHATS);
    if (guideTimerRef.current !== null) {
      window.clearTimeout(guideTimerRef.current);
      guideTimerRef.current = null;
    }
    setGuideMessages(INITIAL_GUIDE_MESSAGES);
    setGuideDraft('');
    setIsGuideThinking(false);
    setInfiSheetOpen(false);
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
    submittedApplications,
    hasActiveLearning,
    activeLearningProgram,
    applyToProgram,
    submitTrackApplication,
    cycleApplicationSampleState,
    registeredEventIds,
    closedEventIds,
    toggleRegisterEvent,
    toggleEventClosedDemo,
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
    guideOrigin,
    guideMessages,
    guideDraft,
    setGuideDraft,
    isGuideThinking,
    sendGuidePrompt,
    infiSheetOpen,
    setInfiSheetOpen,
    openInfiSheet,
    expandInfiToFullScreen,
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
