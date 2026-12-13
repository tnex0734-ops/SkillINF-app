import type {
  AppNotification,
  CertificateItem,
  ChatMessage,
  ConnectPeer,
  DomainTag,
  GuideMessage,
  InternshipProgram,
  JourneyStage,
  LearningModule,
  ProjectReview,
  ProjectSubmissionData,
  SkillinfEvent,
  StudentProfile,
  SupportFaq,
  WorkTask,
} from '@/types/skillinf';

export const DOMAIN_OPTIONS: DomainTag[] = [
  'UI/UX Design',
  'Web Development',
  'AI & ML',
  'Python',
  'Data Science',
  'Data Analytics',
  'Cloud Computing',
  'Cybersecurity',
];

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: 'explore',
    label: 'Explore',
    shortNote: 'Compare practical tracks across domains and durations.',
  },
  {
    id: 'apply',
    label: 'Apply',
    shortNote: 'Submit a lightweight application with your goals.',
  },
  {
    id: 'learn',
    label: 'Learn',
    shortNote: 'Work through focused, hands-on weekly modules.',
  },
  {
    id: 'build',
    label: 'Build',
    shortNote: 'Ship a portfolio project against a clear rubric.',
  },
  {
    id: 'review',
    label: 'Get Reviewed',
    shortNote: 'Receive constructive reviewer notes and iterate.',
  },
  {
    id: 'certified',
    label: 'Get Certified',
    shortNote: 'Unlock your Skill Passport credential showcase.',
  },
];

export const INITIAL_STUDENT: StudentProfile = {
  name: 'Arjun Sharma',
  email: 'arjun.sharma@sample-edu.in',
  college: 'Sreenidhi Institute of Science & Technology (Sample)',
  bio: 'Second-year CS student exploring mobile product design, accessible interfaces, and practical AI tooling.',
  availability: 'Evenings & weekends · 8–10 hrs/week',
  interests: ['UI/UX Design', 'Web Development', 'AI & ML'],
  goal: 'Build a real mobile case study and ship two portfolio projects.',
  experienceLevel: 'Beginner friendly',
  skills: ['Wireframing', 'Design Systems', 'React Basics', 'Figma Components'],
  portfolioLinks: [
    { label: 'Portfolio (Sample)', url: 'https://portfolio.example.com/arjun' },
    { label: 'GitHub (Sample)', url: 'https://github.com/sample-arjun' },
  ],
  isSampleUser: true,
};

export const INTERNSHIP_PROGRAMS: InternshipProgram[] = [
  {
    id: 'uiux-design-internship',
    title: 'UI/UX Design Internship',
    domain: 'UI/UX Design',
    durationWeeks: 4,
    level: 'Beginner friendly',
    mode: 'Remote · Project-led',
    outcome: 'Ship a complete mobile product case study with reusable design tokens and an annotated prototype.',
    whoIsItFor: 'Students learning product thinking, mobile hierarchy, spacing systems, and component craft.',
    practicalProject: 'Design & prototype a 4-flow mobile learning module with accessibility checks and responsive specs.',
    certificateConditions: [
      'Complete all 3 core design-system lessons',
      'Submit the mobile layout assignment link',
      'Resolve any reviewer iteration notes',
    ],
    curriculum: [
      'Week 1 · Framing user problems & information architecture',
      'Week 2 · Design systems, tokens, and optical alignment',
      'Week 3 · Mobile interaction flows & empty/error states',
      'Week 4 · Reviewer feedback round & case-study showcase',
    ],
    skills: ['Information Architecture', 'Design Tokens', 'Mobile UI', 'Accessibility'],
    featured: true,
    isDemoData: true,
  },
  {
    id: 'ai-ml-internship',
    title: 'AI & Machine Learning Track',
    domain: 'AI & ML',
    durationWeeks: 8,
    level: 'Beginner friendly',
    mode: 'Remote · Guided sprints',
    outcome: 'Train, evaluate, and explain a clean prediction pipeline on a structured public dataset.',
    whoIsItFor: 'Learners comfortable with basic Python syntax who want hands-on model evaluation experience.',
    practicalProject: 'Build a notebook + lightweight evaluation report comparing baseline and tuned classifiers.',
    certificateConditions: [
      'Complete data hygiene & feature engineering labs',
      'Submit reproducible notebook and metric summary',
      'Pass mentor clarity & methodology review',
    ],
    curriculum: [
      'Weeks 1–2 · Python data pipelines & exploratory checks',
      'Weeks 3–4 · Supervised baselines & train/validation splits',
      'Weeks 5–6 · Feature selection, error analysis & tuning',
      'Weeks 7–8 · Model card documentation & final review',
    ],
    skills: ['Python', 'Data Cleaning', 'Scikit-learn', 'Error Analysis'],
    featured: true,
    isDemoData: true,
  },
  {
    id: 'fullstack-web-internship',
    title: 'Full-Stack Web Development',
    domain: 'Web Development',
    durationWeeks: 10,
    level: 'Intermediate',
    mode: 'Remote · Cohort-paced',
    outcome: 'Build, test, and deploy a responsive full-stack web application with typed APIs and clean state flows.',
    whoIsItFor: 'Students ready to connect frontend interfaces with persistent storage and structured validation.',
    practicalProject: 'Create a student project tracker with search, filtering, form validation, and deployment notes.',
    certificateConditions: [
      'Complete component architecture & API contract modules',
      'Submit live demo URL and repository README',
      'Address reviewer security & state-handling notes',
    ],
    curriculum: [
      'Weeks 1–3 · Semantic UI, TypeScript & accessible forms',
      'Weeks 4–6 · REST contracts, validation & state persistence',
      'Weeks 7–8 · Testing edge cases & error recovery',
      'Weeks 9–10 · Deployment checklist & review showcase',
    ],
    skills: ['React', 'TypeScript', 'REST APIs', 'Form Validation'],
    isDemoData: true,
  },
  {
    id: 'python-automation-internship',
    title: 'Python Development & Automation',
    domain: 'Python',
    durationWeeks: 6,
    level: 'Beginner friendly',
    mode: 'Remote · Self-paced',
    outcome: 'Write modular Python CLI utilities and automated report generators with unit tests.',
    whoIsItFor: 'Beginners aiming to move from small scripts to clean, testable project code.',
    practicalProject: 'Build a CSV audit & summary CLI tool with clear error messages and pytest coverage.',
    certificateConditions: [
      'Finish Python packaging & error-handling units',
      'Submit tested CLI repository',
      'Complete final peer/reviewer walkthrough',
    ],
    curriculum: [
      'Weeks 1–2 · Clean functions, typing & file I/O',
      'Weeks 3–4 · CLI design, logging & edge cases',
      'Weeks 5–6 · Automated tests & project review',
    ],
    skills: ['Python 3', 'CLI Tooling', 'Pytest', 'File Processing'],
    isDemoData: true,
  },
  {
    id: 'data-analytics-internship',
    title: 'Data Analytics & Decision Insights',
    domain: 'Data Analytics',
    durationWeeks: 6,
    level: 'Beginner friendly',
    mode: 'Remote · Case-based',
    outcome: 'Turn messy operational spreadsheets into a concise executive insight deck and SQL query pack.',
    whoIsItFor: 'Students interested in SQL, cohort analysis, clear chart selection, and storytelling.',
    practicalProject: 'Analyze an e-commerce retention dataset and present three actionable recommendations.',
    certificateConditions: [
      'Complete SQL joins & aggregation exercises',
      'Submit annotated dashboard screenshots & query pack',
      'Incorporate reviewer storytelling feedback',
    ],
    skills: ['SQL', 'Data Storytelling', 'Spreadsheets', 'Cohort Metrics'],
    curriculum: [
      'Weeks 1–2 · Data sanity checks & SQL foundations',
      'Weeks 3–4 · Funnel & cohort metrics without vanity stats',
      'Weeks 5–6 · Insight deck review & presentation',
    ],
    isDemoData: true,
  },
  {
    id: 'cloud-cyber-track',
    title: 'Cloud & Security Foundations',
    domain: 'Cybersecurity',
    durationWeeks: 8,
    level: 'Project track',
    mode: 'Remote · Lab-driven',
    outcome: 'Audit a sample web architecture for access-control, secrets hygiene, and deployment hardening.',
    whoIsItFor: 'Builders wanting practical cloud configuration literacy and defensive security checklists.',
    practicalProject: 'Deliver a threat-checklist audit and hardened container setup for a sample app.',
    certificateConditions: [
      'Complete IAM & secrets-hygiene labs',
      'Submit architecture threat checklist',
      'Verify remediation notes with reviewer',
    ],
    curriculum: [
      'Weeks 1–3 · Cloud networking, IAM least privilege',
      'Weeks 4–6 · Application security & dependency hygiene',
      'Weeks 7–8 · Incident playbook & final audit review',
    ],
    skills: ['IAM Basics', 'Threat Modeling', 'Linux', 'AppSec'],
    isDemoData: true,
  },
];

export const ACTIVE_MODULES: LearningModule[] = [
  {
    id: 'mod-uiux-2',
    programId: 'uiux-design-internship',
    weekLabel: 'Week 2 · Current Module',
    title: 'Design Systems & Mobile Hierarchy',
    description:
      'Build calm, legible mobile surfaces using consistent tokens, optical alignment, and accessible touch targets.',
    lessons: [
      {
        id: 'lesson-tokens',
        moduleId: 'mod-uiux-2',
        title: 'Foundations: Tonal Surfaces & Restraint',
        durationMinutes: 12,
        status: 'completed',
        summary:
          'Why warm ivory canvases, muted mint containers, and restrained accent colours outperform noisy dashboards.',
        sections: [
          {
            heading: 'Separate background from interactive accent',
            body: 'Use one calm base canvas (like warm ivory) and reserve your highest-contrast accent (lime on forest ink) for the single primary action per viewport. When everything shouts, nothing reads as urgent.',
          },
          {
            heading: 'Pair colour with text and icons',
            body: 'Status badges for Submitted, Needs Revision, and Approved must remain unambiguous even in greyscale. Always combine colour with a crisp label and consistent icon.',
          },
        ],
        takeaways: [
          'Keep dominant surfaces calm; avoid pure #FFFFFF and #000000 blocks.',
          'Give each viewport one primary action with clear visual weight.',
          'Verify contrast after layering translucent borders or surfaces.',
        ],
        resourceLabel: 'Sample Token Reference Sheet (Included)',
        selfCheckQuestion: 'What makes a primary mobile CTA clear without overpowering the whole screen?',
        selfCheckOptions: [
          'Using neon glow on every secondary card',
          'Reserving the high-contrast accent for one key action per screen',
          'Removing text labels so only icons remain',
        ],
        selfCheckCorrectIndex: 1,
      },
      {
        id: 'lesson-mobile-layout',
        moduleId: 'mod-uiux-2',
        title: 'Mobile Layout, Safe Areas & Touch Targets',
        durationMinutes: 18,
        status: 'current',
        summary:
          'Structure mobile content inside 390×844 viewports so scrolling, safe areas, and 48×48px controls feel native.',
        sections: [
          {
            heading: 'Design for real thumbs and real heights',
            body: 'Mobile screens vary from 360×800 to 412×915 plus browser toolbars. Fixed bottom navigation bars need bottom padding that respects safe-area insets and never hides the final list card.',
          },
          {
            heading: 'Optical alignment over naive centering',
            body: 'A play icon or directional arrow inside a circle often looks left-heavy if centered purely by bounding box. Nudge asymmetrically by 1–2px and ensure interactive hit zones reach 48×48 CSS px.',
          },
          {
            heading: 'Plan empty, loading, and error states upfront',
            body: 'A card list only works if you design what happens when filters match zero results, when a URL field is invalid, or when a peer has not sent a message yet.',
          },
        ],
        takeaways: [
          'Prefer 48×48 CSS px tap targets with at least 8px breathing room.',
          'Pad scrollable content bottoms so floating pills never overlap CTAs.',
          'Always provide a button alternative alongside swipe gestures.',
        ],
        resourceLabel: 'Mobile Spacing & Target Checklist (Sample)',
        selfCheckQuestion: 'Why should scrollable screen content include extra bottom padding above a floating nav?',
        selfCheckOptions: [
          'So the last card and action button remain visible and reachable above the pill',
          'To force the entire desktop browser window to scroll',
          'To reduce body text down to 11px',
        ],
        selfCheckCorrectIndex: 0,
      },
      {
        id: 'lesson-states-review',
        moduleId: 'mod-uiux-2',
        title: 'Preparing Deliverables for Mentor Review',
        durationMinutes: 15,
        status: 'upcoming',
        summary:
          'Package your prototype link, edge-case screenshots, and brief reflection so reviewers can give focused feedback.',
        sections: [
          {
            heading: 'Write a concise reviewer context note',
            body: 'Explain what user journey you focused on, which constraints you respected, and one area where you want critique. Clear framing earns much sharper feedback.',
          },
        ],
        takeaways: [
          'Check empty, error, and narrow-width views before submitting.',
          'Label any placeholder data honestly as Demo or Sample.',
        ],
        resourceLabel: 'Submission Rubric Walkthrough (Sample)',
        selfCheckQuestion: 'What helps a reviewer give the most actionable feedback on your build?',
        selfCheckOptions: [
          'Sharing an unlabelled link with no notes',
          'Explaining scope, edge cases checked, and a specific critique question',
          'Hiding incomplete states',
        ],
        selfCheckCorrectIndex: 1,
      },
    ],
  },
];

export const INITIAL_TASKS: WorkTask[] = [
  {
    id: 'task-1',
    title: 'Finish Mobile Layout & Safe Areas lesson',
    meta: 'Module 2 · ~18 min left',
    completed: false,
    targetScreen: 'lesson-detail',
    targetId: 'lesson-mobile-layout',
  },
  {
    id: 'task-2',
    title: 'Review mobile assignment rubric & deliverables',
    meta: 'Project Brief · 4 criteria',
    completed: false,
    targetScreen: 'project-brief',
  },
  {
    id: 'task-3',
    title: 'Check Week 1 wireframe review notes',
    meta: 'Reviewed · 1 suggestion',
    completed: true,
    targetScreen: 'review-feedback',
  },
];

export const PROJECT_BRIEF_DATA = {
  id: 'proj-mobile-case-study',
  title: 'Mobile Learning Workspace Flow',
  programTitle: 'UI/UX Design Internship',
  dueLabel: 'Week 2 Deliverable (Sample)',
  scope:
    'Design a focused mobile flow for students tracking lessons and submitting project milestones, covering default, empty, and feedback states on a 390×844 grid.',
  deliverables: [
    'Interactive prototype link (Figma or web preview)',
    '4 core screens including empty & validation states',
    'Short 3-sentence reflection on spacing & touch targets',
  ],
  rubric: [
    { criterion: 'Hierarchy & Restraint', detail: 'Clear primary CTA per screen, calm ivory/mint surfaces.' },
    { criterion: 'Touch & Accessibility', detail: '48px target sizing, text+icon status badges, readable type.' },
    { criterion: 'Edge-Case Coverage', detail: 'Handles invalid submission input and empty search states.' },
  ],
  exampleNote:
    'Sample tip: Look at how My Work isolates one next learning action at the top instead of showing six equal buttons.',
};

export const INITIAL_SUBMISSION: ProjectSubmissionData = {
  projectId: 'proj-mobile-case-study',
  title: 'Mobile Learning Workspace Flow',
  repoOrDesignUrl: 'https://www.figma.com/file/sample-skillinf-mobile-flow',
  demoUrl: 'https://prototype.example.com/arjun-mobile-flow',
  attachmentName: 'arjun-mobile-flow-specs-v1.pdf',
  reflection:
    'Kept 20px page margins, reserved lime for the primary Continue action, and added 48px button alternatives alongside swipe.',
  submittedAt: 'Sample submission · Today',
};

export const SAMPLE_REVIEWS: Record<'revision-requested' | 'approved', ProjectReview> = {
  'revision-requested': {
    outcome: 'revision-requested',
    reviewerLabel: 'Skillinf Design Review (Sample)',
    reviewedAt: 'Updated today · Sample feedback',
    whatWorked: [
      'Clean visual hierarchy between the active module hero card and the task checklist.',
      'Readable 16px body copy and thoughtful empty-state illustration pairing.',
    ],
    whatToImprove: [
      'Your submission form button sits too close to the bottom floating nav on 360px screens — add extra bottom scroll clearance.',
      'Include an explicit text label next to the amber status dot so colour is never the only signal.',
    ],
    actionableHint:
      'Add `padding-bottom: 98px` inside the scrollable container and pair the status badge with a crisp Check or Clock icon.',
    nextActionLabel: 'Update & Resubmit',
  },
  approved: {
    outcome: 'approved',
    reviewerLabel: 'Skillinf Design Review (Sample)',
    reviewedAt: 'Approved · Sample milestone',
    whatWorked: [
      'Excellent bottom clearance above the floating nav across 360×800 and 390×844 viewports.',
      'All status badges combine icon + text cleanly, and form errors explain exactly how to recover.',
    ],
    whatToImprove: [
      'Optional polish: consider documenting your spacing tokens in your portfolio case study summary.',
    ],
    actionableHint:
      'Your project milestone is marked complete! You can now preview your demo certificate in the Certificate Wallet.',
    nextActionLabel: 'Open Certificate Wallet',
  },
};

export const SAMPLE_EVENTS: SkillinfEvent[] = [
  {
    id: 'evt-build-sprint',
    title: 'Skillinf Build Sprint',
    category: 'Hackathons',
    dateLabel: 'Sample Date · Weekend Sprint (24 hrs)',
    deadlineLabel: 'Registration closes: Sample Friday',
    mode: 'Online (Demo)',
    teamSize: '1–3 interns',
    eligibility: 'Open to active Skillinf learners (Demo)',
    summary:
      'Collaborate in small teams to scope, design, or prototype a student productivity micro-tool over one focused weekend.',
    timeline: [
      { time: 'Day 1 · Morning', step: 'Problem framing & team pairing via Skillinf Connect' },
      { time: 'Day 1 · Evening', step: 'Checkpoint clinic & mentor Q&A (Sample)' },
      { time: 'Day 2 · Afternoon', step: 'Demo submission & peer feedback notes' },
    ],
    deliverables: [
      'Working clickable prototype or live web link',
      '3-minute walkthrough summary & team credits',
    ],
    prizeLabel: 'Prize details to be announced',
    isDemoEvent: true,
  },
  {
    id: 'evt-design-jam',
    title: 'Design Feedback Jam',
    category: 'Feedback Jams',
    dateLabel: 'Sample Date · Thursday Evening (90 min)',
    deadlineLabel: 'RSVP open (Demo)',
    mode: 'Online (Demo)',
    teamSize: 'Individual',
    eligibility: 'UI/UX & Frontend interns (Demo)',
    summary:
      'Bring one screen or component flow you are working on and trade structured, kind critique with peers.',
    timeline: [
      { time: '00:00', step: 'Warm-up critique framework (What works / What to clarify)' },
      { time: '00:20', step: 'Small breakout rounds with 3 peers each' },
      { time: '01:10', step: 'Summary takeaways & next-step pledges' },
    ],
    deliverables: ['1 Figma frame or preview URL to discuss'],
    prizeLabel: 'Prize details to be announced',
    isDemoEvent: true,
  },
  {
    id: 'evt-ai-weekend',
    title: 'AI Project Weekend',
    category: 'Workshops',
    dateLabel: 'Sample Date · Saturday (3 hrs)',
    deadlineLabel: 'Seats open (Demo)',
    mode: 'Hybrid (Demo)',
    teamSize: 'Solo or Duo',
    eligibility: 'Python, Data & AI/ML learners (Demo)',
    summary:
      'Hands-on guided session turning a messy dataset into an honest, well-documented baseline model.',
    timeline: [
      { time: 'Hour 1', step: 'Dataset hygiene & avoiding leakage' },
      { time: 'Hour 2', step: 'Baseline metrics & error buckets' },
      { time: 'Hour 3', step: 'Writing a crisp model summary card' },
    ],
    deliverables: ['Shared notebook with 1 documented error analysis'],
    prizeLabel: 'Prize details to be announced',
    isDemoEvent: true,
  },
];

export const CONNECT_PEERS: ConnectPeer[] = [
  {
    id: 'peer-meera',
    name: 'Meera Nair',
    initials: 'MN',
    avatarTint: '#D8E7CF',
    college: 'CUSAT Kochi · Sample Profile',
    track: 'Web Development · Week 5',
    domain: 'Web Development',
    canOffer: ['React & Tailwind', 'REST API wiring', 'Git workflows'],
    wantsToLearn: ['Mobile spacing systems', 'Figma handoff'],
    goal: 'Looking for a UI/UX teammate for the Skillinf Build Sprint.',
    availability: 'Weeknights 7–9 PM',
    bio: 'Building a student reading tracker in TypeScript and looking to pair with someone who cares about clean layouts.',
    willMatchBack: true,
    icebreakers: [
      'Hey Meera! Saw you are teaming up for the Build Sprint — want to pair UI/UX + React?',
      'Hi! Happy to trade Figma component reviews for React TypeScript tips.',
    ],
    isSampleProfile: true,
  },
  {
    id: 'peer-rohan',
    name: 'Rohan Kulkarni',
    initials: 'RK',
    avatarTint: '#E5ECCB',
    college: 'MIT-WPU Pune · Sample Profile',
    track: 'AI & ML Track · Week 4',
    domain: 'AI & ML',
    canOffer: ['Python notebooks', 'Data cleaning', 'Eval metrics'],
    wantsToLearn: ['Frontend storytelling', 'Clean UI charts'],
    goal: 'Seeking a frontend partner to turn ML notebook outputs into a clean demo.',
    availability: 'Weekends',
    bio: 'Enjoy turning messy datasets into understandable metrics. Looking for thoughtful product feedback.',
    willMatchBack: true,
    icebreakers: [
      'Hey Rohan! Your AI & ML error analysis goal sounds cool — want to compare project briefs?',
      'Hi Rohan, would love to help design a clean frontend for a small ML demo.',
    ],
    isSampleProfile: true,
  },
  {
    id: 'peer-ananya',
    name: 'Ananya Verma',
    initials: 'AV',
    avatarTint: '#DCE8DF',
    college: 'IIIT Bhopal · Sample Profile',
    track: 'UI/UX Design · Week 3',
    domain: 'UI/UX Design',
    canOffer: ['User flows', 'Usability critique', 'Microcopy'],
    wantsToLearn: ['Motion prototyping', 'HTML/CSS basics'],
    goal: 'Trading weekly design critiques before submitting Week 3 projects.',
    availability: 'Flexible evenings',
    bio: 'Focused on calm, accessible educational apps and constructive peer reviews.',
    willMatchBack: false,
    icebreakers: [
      'Hi Ananya! Would you like to swap Week 2–3 mobile flow feedback?',
    ],
    isSampleProfile: true,
  },
  {
    id: 'peer-kabir',
    name: 'Kabir Menon',
    initials: 'KM',
    avatarTint: '#E8EAD9',
    college: 'SRM Chennai · Sample Profile',
    track: 'Data Analytics · Week 4',
    domain: 'Data Analytics',
    canOffer: ['SQL queries', 'Cohort metrics', 'Slide structure'],
    wantsToLearn: ['Python automation', 'Design hierarchy'],
    goal: 'Finding study buddies for weekend SQL & portfolio reviews.',
    availability: 'Saturday mornings',
    bio: 'Working through retention case studies and keeping feedback practical.',
    willMatchBack: true,
    icebreakers: [
      'Hey Kabir! Let us share notes on making cohort insights easier to read.',
    ],
    isSampleProfile: true,
  },
];

export const INITIAL_CHATS: Record<string, ChatMessage[]> = {
  'peer-rohan': [
    {
      id: 'm1',
      sender: 'peer',
      text: 'Hey Arjun! Saw your UI/UX track — your mobile flow notes sound super structured.',
      timestamp: 'Yesterday · 7:14 PM',
    },
    {
      id: 'm2',
      sender: 'me',
      text: 'Thanks Rohan! Would love to see how you organize model evaluation cards in your ML track.',
      timestamp: 'Yesterday · 7:18 PM',
      status: 'sent',
    },
  ],
};

export const INITIAL_CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-web-foundations',
    programTitle: 'Responsive Frontend Foundations (Demo)',
    recipientName: 'Arjun Sharma',
    issuedDateLabel: 'Sample Date · Completed Track',
    status: 'earned-demo',
    progressPct: 100,
    sampleVerificationCode: 'DEMO-SKL-2026-0419',
    skillsVerified: ['Semantic HTML', 'Responsive CSS', 'Accessible Forms'],
    isDemoCredential: true,
  },
  {
    id: 'cert-uiux-active',
    programTitle: 'UI/UX Design Internship',
    recipientName: 'Arjun Sharma',
    issuedDateLabel: 'In progress · Week 2 of 4',
    status: 'in-progress',
    progressPct: 62,
    sampleVerificationCode: 'PENDING-SAMPLE-002',
    skillsVerified: ['Design Tokens', 'Mobile Hierarchy', 'Prototype Review'],
    isDemoCredential: true,
  },
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    group: 'Today',
    category: 'review',
    title: 'Your project review is ready (Sample)',
    body: 'Week 2 Mobile Layout Flow has 2 constructive suggestions ready for review.',
    timeAgo: '18m ago',
    unread: true,
    targetScreen: 'review-feedback',
  },
  {
    id: 'notif-2',
    group: 'Today',
    category: 'connect',
    title: 'You have a message from Rohan Kulkarni (Sample)',
    body: '“Saw your UI/UX track — your mobile flow notes sound super structured.”',
    timeAgo: '2h ago',
    unread: true,
    targetScreen: 'chat',
    targetId: 'peer-rohan',
  },
  {
    id: 'notif-3',
    group: 'Earlier',
    category: 'learning',
    title: 'The next module is ready when you are',
    body: 'Mobile Layout, Safe Areas & Touch Targets (~18 min) is unlocked in My Work.',
    timeAgo: 'Yesterday',
    unread: false,
    targetScreen: 'lesson-detail',
    targetId: 'lesson-mobile-layout',
  },
  {
    id: 'notif-4',
    group: 'Earlier',
    category: 'certificate',
    title: 'Your certificate preview is available (Demo)',
    body: 'View or share your sample Responsive Frontend Foundations certificate.',
    timeAgo: '3d ago',
    unread: false,
    targetScreen: 'certificate-detail',
    targetId: 'cert-web-foundations',
  },
];

export const SUPPORT_FAQS: SupportFaq[] = [
  {
    id: 'faq-1',
    category: 'Internships',
    question: 'Do all Skillinf internships take the same number of weeks?',
    answer:
      'No. While Skillinf highlights a structured 4-week journey on its overview, individual domain tracks vary by scope (for example 4-week, 6-week, 8-week, and 10-week demo programmes shown in Explore).',
  },
  {
    id: 'faq-2',
    category: 'Projects & Reviews',
    question: 'What happens if my project submission needs revisions?',
    answer:
      'Reviewers share structured notes split into what worked well, what to refine, and a concrete next step so you can resubmit confidently rather than guessing from a generic rejection label.',
  },
  {
    id: 'faq-3',
    category: 'Certificates',
    question: 'Are certificates in this prototype live verified credentials?',
    answer:
      'In this frontend prototype, certificate previews and verification codes are clearly marked Sample/Demo data. Live verification connects to Skillinf’s production verification system.',
  },
  {
    id: 'faq-4',
    category: 'Connect & Safety',
    question: 'Who can message me inside Skillinf Connect?',
    answer:
      'Conversations only open after both interns explicitly choose Connect. You can also mute, block, or report a profile from the discovery card or chat header at any time.',
  },
];

export const GUIDE_PROMPT_CHIPS = [
  'Explain this concept in simpler words.',
  'Help me break this project into steps.',
  'What should I revise before submitting?',
  'Help me write a polite message to my teammate.',
] as const;

export const INITIAL_GUIDE_MESSAGES: GuideMessage[] = [
  {
    id: 'g-welcome',
    sender: 'infi',
    pose: 'idea',
    text: 'Hi Arjun! I am Infi, your prototype learning guide. Pick a prompt below or ask about your Week 2 UI/UX Design module — all answers here are simulated locally.',
    actionLink: {
      label: 'Open current lesson',
      screen: 'lesson-detail',
      paramId: 'lesson-mobile-layout',
    },
    timestamp: 'Ready',
  },
];

export function generateSimulatedGuideReply(prompt: string): {
  text: string;
  pose: 'thinking' | 'idea' | 'working' | 'encourage';
  actionLink?: GuideMessage['actionLink'];
} {
  const lower = prompt.toLowerCase();
  if (lower.includes('simpler') || lower.includes('concept') || lower.includes('safe area')) {
    return {
      pose: 'idea',
      text: 'Think of safe areas and bottom clearance like margins in a printed notebook: you never write right up to the spiral binding. On mobile, leaving ~96px below scrollable cards keeps your last button comfortably above the floating pill nav.',
      actionLink: {
        label: 'Review Mobile Layout lesson',
        screen: 'lesson-detail',
        paramId: 'lesson-mobile-layout',
      },
    };
  }
  if (lower.includes('break') || lower.includes('steps') || lower.includes('project')) {
    return {
      pose: 'working',
      text: 'Let’s break your Week 2 Mobile Workspace brief into 3 doable steps:\n1. Sketch the hierarchy: 1 dominant hero card + quiet secondary rows.\n2. Check every button hit area (aim for 48×48px) and pair status colour with icon + label.\n3. Add empty and error states before exporting your link.',
      actionLink: {
        label: 'Open Project Brief',
        screen: 'project-brief',
      },
    };
  }
  if (lower.includes('revise') || lower.includes('submit') || lower.includes('feedback')) {
    return {
      pose: 'encourage',
      text: 'Before resubmitting, check two quick details from your sample review: add bottom scroll clearance on 360px widths so the floating nav never overlaps the CTA, and pair every status dot with text + icon.',
      actionLink: {
        label: 'View Review Notes',
        screen: 'review-feedback',
      },
    };
  }
  if (lower.includes('message') || lower.includes('teammate') || lower.includes('polite')) {
    return {
      pose: 'idea',
      text: 'Here is a calm, clear draft you can adapt:\n“Hi Meera! I liked your React project focus on Connect. Would you like to pair up for the Skillinf Build Sprint? I can handle the mobile UI flow and design tokens if you want to collaborate on frontend wiring.”',
      actionLink: {
        label: 'Open Connect',
        screen: 'connect',
      },
    };
  }
  return {
    pose: 'idea',
    text: `Great question about “${prompt.trim()}”. For your current UI/UX Design Internship (Week 2), focus on keeping one clear primary action per screen and testing at both 360×800 and 390×844. (Simulated local prototype guidance.)`,
    actionLink: {
      label: 'Jump to My Work',
      screen: 'my-work',
    },
  };
}
