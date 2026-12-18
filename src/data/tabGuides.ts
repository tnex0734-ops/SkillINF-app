import type { RootTab } from '@/types/skillinf';

export interface TabGuide {
  id: RootTab;
  title: string;
  purpose: string;
  highlights: readonly string[];
}

export const TAB_GUIDES: Record<RootTab, TabGuide> = {
  home: {
    id: 'home',
    title: 'Home',
    purpose: "A student's starting point for new opportunities and the next best learning action.",
    highlights: [
      'Featured events',
      'Quick Access',
      'Recommended Track',
      'Continue Learning when active',
    ],
  },
  explore: {
    id: 'explore',
    title: 'Explore',
    purpose: 'Discover internships, tracks and events, then compare details before applying.',
    highlights: [
      'Search and filters',
      'Programme cards',
      'Event discovery',
    ],
  },
  connect: {
    id: 'connect',
    title: 'Connect',
    purpose: 'Discover peers and opt into professional collaboration.',
    highlights: [
      'Peer discovery',
      'Collaboration goals',
      'Mutual matches and local demo chat',
    ],
  },
  'my-work': {
    id: 'my-work',
    title: 'My Work',
    purpose: 'Manage active learning, projects, submissions and feedback.',
    highlights: [
      'Current learning',
      'Project and review',
      'Weekly checklist',
    ],
  },
  profile: {
    id: 'profile',
    title: 'Profile',
    purpose: 'Manage the student profile and view the Skill Passport and account information.',
    highlights: [
      'Student identity',
      'Skill Passport',
      'Settings and support',
    ],
  },
};
