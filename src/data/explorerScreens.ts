import type { ScreenId } from '@/types/skillinf';

export interface ExplorerEntry {
  id: string;
  label: string;
  screen: ScreenId;
  paramId?: string;
  guideState?: 'home' | 'thinking' | 'speaking';
  learningState?: 'active' | 'empty';
}

export interface ExplorerCategory {
  id: string;
  title: string;
  items: ExplorerEntry[];
}

export const EXPLORER_CATEGORIES: ExplorerCategory[] = [
  {
    id: 'onboarding',
    title: 'Onboarding',
    items: [
      { id: 'splash', label: 'Splash', screen: 'splash' },
      { id: 'welcome', label: 'Welcome', screen: 'welcome' },
      { id: 'sign-in', label: 'Sign In', screen: 'sign-in' },
      { id: 'create-account', label: 'Create Account', screen: 'create-account' },
      { id: 'interest-setup', label: 'Interest Setup', screen: 'interest-setup' },
    ],
  },
  {
    id: 'home-discovery',
    title: 'Home and Discovery',
    items: [
      { id: 'home', label: 'Home (Active learning)', screen: 'home', learningState: 'active' },
      { id: 'home-empty-learning', label: 'Home (No active learning)', screen: 'home', learningState: 'empty' },
      { id: 'dashboard', label: 'Journey Dashboard', screen: 'dashboard' },
      { id: 'explore', label: 'Explore', screen: 'explore' },
      { id: 'internship-results', label: 'Internship Results', screen: 'internship-results' },
      { id: 'internship-detail', label: 'Internship Details', screen: 'internship-detail', paramId: 'uiux-design-internship' },
      { id: 'internship-apply', label: 'Track Application Form', screen: 'internship-apply', paramId: 'ai-ml-internship' },
      { id: 'application-state', label: 'Application Status', screen: 'application-state', paramId: 'uiux-design-internship' },
      { id: 'events', label: 'Events', screen: 'events' },
      { id: 'event-detail', label: 'Event Details', screen: 'event-detail', paramId: 'evt-build-sprint' },
    ],
  },
  {
    id: 'learning-projects',
    title: 'Learning and Projects',
    items: [
      { id: 'my-work', label: 'My Work', screen: 'my-work' },
      { id: 'learning-module', label: 'Learning Module', screen: 'learning-module' },
      { id: 'lesson-detail', label: 'Lesson Detail', screen: 'lesson-detail', paramId: 'lesson-mobile-layout' },
      { id: 'project-brief', label: 'Project Brief', screen: 'project-brief' },
      { id: 'project-submission', label: 'Project Submission', screen: 'project-submission' },
      { id: 'review-feedback', label: 'Review Feedback', screen: 'review-feedback' },
      { id: 'certificates', label: 'Certificate Wallet', screen: 'certificates' },
      { id: 'certificate-detail', label: 'Certificate Detail', screen: 'certificate-detail', paramId: 'cert-web-foundations' },
    ],
  },
  {
    id: 'connect',
    title: 'Connect',
    items: [
      { id: 'connect', label: 'Connect Discovery', screen: 'connect' },
      { id: 'connection-result', label: 'Connection Success', screen: 'connection-result', paramId: 'peer-meera' },
      { id: 'chat', label: 'Chat', screen: 'chat', paramId: 'peer-rohan' },
    ],
  },
  {
    id: 'infi-guide',
    title: 'Infi Guide',
    items: [
      { id: 'guide-home', label: 'Assistant Home', screen: 'infi-guide', guideState: 'home' },
      { id: 'guide-thinking', label: 'Thinking State', screen: 'infi-guide', guideState: 'thinking' },
      { id: 'guide-response', label: 'Response State', screen: 'infi-guide', guideState: 'speaking' },
    ],
  },
  {
    id: 'account',
    title: 'Account',
    items: [
      { id: 'profile', label: 'Profile / Skill Passport', screen: 'profile' },
      { id: 'notifications', label: 'Notifications', screen: 'notifications' },
      { id: 'support', label: 'Support', screen: 'support' },
    ],
  },
];
