export type RootTab = 'home' | 'explore' | 'connect' | 'my-work' | 'profile';

export type ScreenId =
  | 'splash'
  | 'welcome'
  | 'sign-in'
  | 'create-account'
  | 'interest-setup'
  | 'journey-reveal'
  | 'home'
  | 'dashboard'
  | 'explore'
  | 'internship-results'
  | 'internship-detail'
  | 'internship-apply'
  | 'application-state'
  | 'my-work'
  | 'learning-module'
  | 'lesson-detail'
  | 'project-brief'
  | 'project-submission'
  | 'review-feedback'
  | 'events'
  | 'event-detail'
  | 'connect'
  | 'connection-result'
  | 'chat'
  | 'infi-guide'
  | 'certificates'
  | 'certificate-detail'
  | 'profile'
  | 'notifications'
  | 'support';

export type InfiPose =
  | 'idle'
  | 'wave'
  | 'thinking'
  | 'working'
  | 'idea'
  | 'connect'
  | 'celebrate'
  | 'encourage'
  | 'sleep';

export type DomainTag =
  | 'UI/UX Design'
  | 'Web Development'
  | 'AI & ML'
  | 'Python'
  | 'Data Science'
  | 'Data Analytics'
  | 'Cloud Computing'
  | 'Cybersecurity';

export type ExperienceLevel = 'Beginner friendly' | 'Intermediate' | 'Project track';

export type ApplicationStatus = 'not-applied' | 'submitted' | 'under-review' | 'accepted';

export type JourneyStageId =
  | 'explore'
  | 'apply'
  | 'learn'
  | 'build'
  | 'review'
  | 'certified';

export interface JourneyStage {
  id: JourneyStageId;
  label: string;
  shortNote: string;
}

export interface InternshipProgram {
  id: string;
  title: string;
  domain: DomainTag;
  durationWeeks: number;
  level: ExperienceLevel;
  mode: string;
  outcome: string;
  whoIsItFor: string;
  practicalProject: string;
  certificateConditions: string[];
  curriculum: string[];
  skills: string[];
  featured?: boolean;
  isDemoData: true;
}

export interface LessonKeyIdea {
  id: string;
  icon: 'safe-area' | 'thumb' | 'touch' | 'contrast' | 'badge' | 'state';
  title: string;
  description: string;
}

export interface LessonExampleCallout {
  title: string;
  goodLabel: string;
  goodDetail: string;
  avoidLabel: string;
  avoidDetail: string;
  whyItMatters?: string;
}

export interface LessonItem {
  id: string;
  moduleId: string;
  title: string;
  durationMinutes: number;
  status: 'completed' | 'current' | 'upcoming';
  summary: string;
  learningObjective?: string;
  keyIdeas?: LessonKeyIdea[];
  exampleCallout?: LessonExampleCallout;
  sections: {
    heading: string;
    body: string;
  }[];
  takeaways: string[];
  resourceLabel: string;
  selfCheckQuestion: string;
  selfCheckOptions: string[];
  selfCheckCorrectIndex: number;
}

export interface LearningModule {
  id: string;
  programId: string;
  weekLabel: string;
  title: string;
  description: string;
  lessons: LessonItem[];
}

export interface WorkTask {
  id: string;
  title: string;
  meta: string;
  completed: boolean;
  targetScreen: ScreenId;
  targetId?: string;
}

export interface TrackApplicationData {
  programId: string;
  programTitle: string;
  domain: DomainTag;
  experienceLevel: ExperienceLevel;
  resumeName?: string;
  resumeSizeLabel?: string;
  githubUrl?: string;
  portfolioUrl?: string;
  notebookOrCaseStudyUrl?: string;
  note?: string;
  submittedAt: string;
}

export interface ProjectSubmissionData {
  projectId: string;
  title: string;
  repoOrDesignUrl: string;
  demoUrl: string;
  attachmentName: string;
  attachmentSizeLabel?: string;
  reflection: string;
  submittedAt: string;
}

export type ReviewOutcome = 'pending' | 'revision-requested' | 'approved';

export interface ProjectReview {
  outcome: ReviewOutcome;
  reviewerLabel: string;
  reviewedAt: string;
  whatWorked: string[];
  whatToImprove: string[];
  actionableHint: string;
  nextActionLabel: string;
}

export type EventRegistrationState = 'open' | 'registered' | 'closed';

export interface SkillinfEvent {
  id: string;
  title: string;
  category: 'Hackathons' | 'Workshops' | 'Feedback Jams';
  featured?: boolean;
  cover: string;
  dateLabel: string;
  startsAt?: string;
  endsAt?: string;
  registrationDeadline?: string;
  deadlineLabel: string;
  formatLabel: 'Online' | 'Hybrid' | 'In-person';
  mode: 'Online (Demo)' | 'Hybrid (Demo)';
  teamSize: string;
  eligibility: string;
  summary: string;
  shortBenefit: string;
  timeline: { time: string; step: string }[];
  deliverables: string[];
  prizeLabel?: string;
  registrationState: EventRegistrationState;
  ctaLabel?: string;
  isDemoEvent: true;
}

export interface ConnectPeer {
  id: string;
  name: string;
  initials: string;
  avatarTint: string;
  college: string;
  track: string;
  domain: DomainTag;
  canOffer: string[];
  wantsToLearn: string[];
  goal: string;
  availability: string;
  bio: string;
  willMatchBack: boolean;
  icebreakers: string[];
  isSampleProfile: true;
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'peer' | 'system';
  text: string;
  timestamp: string;
  status?: 'sending' | 'sent';
}

export interface GuideMessage {
  id: string;
  sender: 'user' | 'infi';
  text: string;
  pose?: InfiPose;
  actionLink?: {
    label: string;
    screen: ScreenId;
    paramId?: string;
  };
  timestamp: string;
}

export interface CertificateItem {
  id: string;
  programTitle: string;
  issuer: string;
  recipientName: string;
  issuedDateLabel: string;
  status: 'earned-demo' | 'in-progress';
  progressPct: number;
  completionStatement: string;
  verificationUrl?: string;
  sampleVerificationCode: string;
  skillsVerified: string[];
  isDemoCredential: true;
}

export interface AppNotification {
  id: string;
  group: 'Today' | 'Earlier';
  category: 'review' | 'connect' | 'learning' | 'certificate';
  title: string;
  body: string;
  timeAgo: string;
  unread: boolean;
  targetScreen: ScreenId;
  targetId?: string;
}

export interface SupportFaq {
  id: string;
  category: 'Internships' | 'Projects & Reviews' | 'Certificates' | 'Connect & Safety';
  question: string;
  answer: string;
}

export interface StudentProfile {
  name: string;
  email: string;
  college: string;
  bio: string;
  availability: string;
  interests: DomainTag[];
  goal: string;
  experienceLevel: ExperienceLevel;
  skills: string[];
  portfolioLinks: { label: string; url: string }[];
  isSampleUser: true;
}
