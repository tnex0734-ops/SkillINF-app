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
    { label: 'Portfolio (Sample)', url: 'https://example.com/skillinf-arjun-portfolio' },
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
        learningObjective:
          'Learn how a calm neutral foundation makes one primary accent action unmistakable on small screens.',
        keyIdeas: [
          {
            id: 'ki-contrast-1',
            icon: 'contrast',
            title: 'Restrained surface hierarchy',
            description: 'Keep warm ivory for most cards and reserve deep forest for one primary focus.',
          },
          {
            id: 'ki-badge-1',
            icon: 'badge',
            title: 'Icons paired with status labels',
            description: 'Combine colour with crisp wording and icons so states stay clear in any lighting.',
          },
          {
            id: 'ki-state-1',
            icon: 'touch',
            title: 'Single clear focal action',
            description: 'Use lime exclusively for the key step rather than highlighting every button equally.',
          },
        ],
        exampleCallout: {
          title: 'Action contrast check',
          goodLabel: 'Clear hierarchy',
          goodDetail: 'One lime primary CTA paired with muted outlined secondary actions.',
          avoidLabel: 'Equal weight',
          avoidDetail: 'Stacking two loud full-width buttons that compete for attention.',
          whyItMatters: 'Separating visual weight cuts scan time so students know their next step immediately.',
        },
        sections: [
          {
            heading: 'Separate background from interactive accent',
            body: 'Use one calm base canvas and reserve your highest-contrast accent for the single primary action per viewport.',
          },
          {
            heading: 'Pair colour with text and icons',
            body: 'Always combine status colour with a crisp label and consistent icon.',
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
          'Design mobile views across 360×800 to 412×915 viewports so safe areas, thumb reach, and controls stay comfortable.',
        learningObjective:
          'Structure mobile screens so safe-area insets protect edges, primary actions sit within natural thumb reach, and controls stay easy to tap.',
        keyIdeas: [
          {
            id: 'ki-safe-area',
            icon: 'safe-area',
            title: 'Respect safe-area insets',
            description: 'Pad scrollable containers above bottom navigation and home-indicator bars using env(safe-area-inset-bottom).',
          },
          {
            id: 'ki-thumb',
            icon: 'thumb',
            title: 'Build for natural thumb reach',
            description: 'Keep primary actions near the lower half of the viewport while reserving clearance below the last card.',
          },
          {
            id: 'ki-touch',
            icon: 'touch',
            title: 'Minimum 48×48px touch targets',
            description: 'Ensure buttons, icons, and interactive controls hit 44–48px tap area with clear spacing between neighbors.',
          },
        ],
        exampleCallout: {
          title: 'Practical layout check',
          goodLabel: 'Clear clearance',
          goodDetail: 'Reserve dedicated footer/padding above the floating navbar so the last card and CTA stay unobstructed.',
          avoidLabel: 'Crowded scroll',
          avoidDetail: 'Letting sticky pills or nav bars sit over readable lesson copy or input resize corners.',
          whyItMatters:
            'Real phone viewports vary from 360×800 to 412×915 plus shifting browser bars, so explicit safe-area clearance prevents cut-off controls.',
        },
        sections: [
          {
            heading: 'Design for real thumbs and real heights',
            body: 'Mobile screens vary from 360×800 to 412×915 plus browser toolbars. Fixed bottom navigation bars need bottom padding that respects safe-area insets.',
          },
          {
            heading: 'Optical alignment over naive centering',
            body: 'Directional icons often look left-heavy by bounding box; nudge 1–2px optically and keep hit targets at 44–48px.',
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
        learningObjective:
          'Present your finished flow, constraints verified, and one specific question so review turns around crisper guidance.',
        keyIdeas: [
          {
            id: 'ki-state-2',
            icon: 'state',
            title: 'Cover edge and empty states',
            description: 'Include empty filter states, error validation, and narrow 360px views before sharing.',
          },
          {
            id: 'ki-badge-2',
            icon: 'badge',
            title: 'Keep demo data transparent',
            description: 'Label sample items honestly so reviewers know what is live vs. prototype.',
          },
          {
            id: 'ki-thumb-2',
            icon: 'thumb',
            title: 'Write a 2-line reviewer note',
            description: 'Call out the primary user flow and one specific area where critique helps most.',
          },
        ],
        exampleCallout: {
          title: 'Submission framing check',
          goodLabel: 'Specific note',
          goodDetail: 'Summarise what changed on mobile and ask about feedback hierarchy.',
          avoidLabel: 'Bare link',
          avoidDetail: 'Sending an unlabelled URL with zero explanation of test coverage.',
        },
        sections: [
          {
            heading: 'Write a concise reviewer context note',
            body: 'Explain what user journey you focused on and one area where you want critique.',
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
  weekLabel: 'Week 2',
  statusLabel: 'In progress',
  dueLabel: 'Week 2 Deliverable',
  scope:
    'Design a focused mobile flow for tracking lessons and submitting project milestones across default, empty, and feedback states.',
  deliverables: [
    { id: 'd1', label: 'Interactive prototype link (Figma or web preview)', status: 'Ready' as const },
    { id: 'd2', label: '4 core screens including empty & validation states', status: 'Pending' as const },
    { id: 'd3', label: 'Short 3-sentence reflection on spacing & touch targets', status: 'Pending' as const },
  ],
  rubric: [
    { criterion: 'Hierarchy & Restraint', detail: 'One clear primary CTA per screen on calm ivory/mint surfaces.' },
    { criterion: 'Touch & Accessibility', detail: '44–48px hit targets, icon + label statuses, and legible body copy.' },
    { criterion: 'Edge-Case Coverage', detail: 'Handles invalid links, upload errors, and empty search states.' },
  ],
  sampleSummary:
    'Annotated reference showing 1 dark emphasis banner, grouped deliverables checklist, secondary resource actions, and bottom CTA clearance.',
};

export const INITIAL_SUBMISSION: ProjectSubmissionData = {
  projectId: 'proj-mobile-case-study',
  title: 'Mobile Learning Workspace Flow',
  repoOrDesignUrl: '',
  demoUrl: '',
  attachmentName: '',
  attachmentSizeLabel: '',
  reflection: '',
  submittedAt: '',
};

export const SAMPLE_REVIEWS: Record<'revision-requested' | 'approved', ProjectReview> = {
  'revision-requested': {
    outcome: 'revision-requested',
    reviewerLabel: 'Skillinf Design Review · Sample',
    reviewedAt: 'Demo feedback · Sample milestone',
    whatWorked: [
      'Clear hierarchy between the active workspace card and weekly checklist.',
      'Readable typography and balanced illustration spacing.',
    ],
    whatToImprove: [
      'Add bottom scroll clearance so form buttons sit clear of bottom navigation at 360px.',
      'Pair every status indicator with an icon and text label rather than colour alone.',
    ],
    actionableHint:
      'Reserve explicit footer padding above the floating navigation bar and verify at 360×800.',
    nextActionLabel: 'Update & Resubmit',
  },
  approved: {
    outcome: 'approved',
    reviewerLabel: 'Skillinf Design Review · Sample',
    reviewedAt: 'Demo feedback · Approved milestone',
    whatWorked: [
      'Clean bottom clearance above floating navigation at 360×800 and 390×844.',
      'Status indicators pair icon + text cleanly and error messages explain recovery.',
    ],
    whatToImprove: [
      'Optional: summarise your spacing tokens inside your portfolio case study.',
    ],
    actionableHint:
      'This milestone is marked complete in prototype state. Inspect your credential inside Certificate Wallet.',
    nextActionLabel: 'Open Certificate Wallet',
  },
};

export const SAMPLE_EVENTS: SkillinfEvent[] = [
  {
    id: 'evt-build-sprint',
    title: 'Skillinf Build Sprint',
    category: 'Hackathons',
    featured: true,
    cover: '/assets/events/build-sprint-trophy-banner.jpg',
    dateLabel: 'Jan 9 – 10, 2027 (Demo)',
    startsAt: '2027-01-09T09:30:00+05:30',
    endsAt: '2027-01-10T18:00:00+05:30',
    registrationDeadline: '2027-01-07T23:59:00+05:30',
    deadlineLabel: 'Closes Jan 7 (Demo)',
    formatLabel: 'Online',
    mode: 'Online (Demo)',
    teamSize: '1–3 interns',
    eligibility: 'Open to active Skillinf learners (Demo)',
    summary:
      'Collaborate in small teams to scope, design, or prototype a student productivity micro-tool over one focused weekend.',
    shortBenefit: 'Prototype a student tool in small teams.',
    timeline: [
      { time: 'Day 1 · Morning', step: 'Problem framing & team pairing via Skillinf Connect' },
      { time: 'Day 1 · Evening', step: 'Checkpoint clinic & mentor Q&A (Sample)' },
      { time: 'Day 2 · Afternoon', step: 'Demo submission & peer feedback notes' },
    ],
    deliverables: [
      'Working clickable prototype or live web link',
      '3-minute walkthrough summary & team credits',
    ],
    prizeLabel: '₹50,000 prize pool',
    registrationState: 'open',
    ctaLabel: 'Register',
    isDemoEvent: true,
  },
  {
    id: 'evt-design-jam',
    title: 'Design Feedback Jam',
    category: 'Feedback Jams',
    featured: true,
    cover: '/assets/cards/events/feedback-jam.webp',
    dateLabel: 'Jan 14, 2027 (Demo)',
    startsAt: '2027-01-14T18:00:00+05:30',
    registrationDeadline: '2027-01-13T21:00:00+05:30',
    deadlineLabel: 'RSVP until Jan 13 (Demo)',
    formatLabel: 'Online',
    mode: 'Online (Demo)',
    teamSize: 'Individual',
    eligibility: 'UI/UX & Frontend interns (Demo)',
    summary:
      'Bring one screen or component flow you are working on and trade structured, kind critique with peers.',
    shortBenefit: 'Trade structured mobile critique with peers.',
    timeline: [
      { time: '00:00', step: 'Warm-up critique framework (What works / What to clarify)' },
      { time: '00:20', step: 'Small breakout rounds with 3 peers each' },
      { time: '01:10', step: 'Summary takeaways & next-step pledges' },
    ],
    deliverables: ['1 Figma frame or preview URL to discuss'],
    prizeLabel: '₹15,000 prize pool',
    registrationState: 'registered',
    ctaLabel: 'View event',
    isDemoEvent: true,
  },
  {
    id: 'evt-ai-weekend',
    title: 'AI Project Weekend',
    category: 'Workshops',
    cover: '/assets/event-banner/ai-project-weekend-bg.webp',
    dateLabel: 'Dec 26 – 27, 2026 (Demo)',
    startsAt: '2026-12-26T10:00:00+05:30',
    endsAt: '2026-12-27T18:00:00+05:30',
    registrationDeadline: '2026-12-25T20:00:00+05:30',
    deadlineLabel: 'Closes Dec 25 (Demo)',
    formatLabel: 'Hybrid',
    mode: 'Hybrid (Demo)',
    teamSize: 'Solo or Duo',
    eligibility: 'Python, Data & AI/ML learners (Demo)',
    summary:
      'Hands-on guided session turning a messy dataset into an honest, well-documented baseline model.',
    shortBenefit: 'Build and document a baseline AI model.',
    timeline: [
      { time: 'Hour 1', step: 'Dataset hygiene & avoiding leakage' },
      { time: 'Hour 2', step: 'Baseline metrics & error buckets' },
      { time: 'Hour 3', step: 'Writing a crisp model summary card' },
    ],
    deliverables: ['Shared notebook with 1 documented error analysis'],
    prizeLabel: '₹25,000 prize pool',
    registrationState: 'open',
    ctaLabel: 'Register',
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
    programTitle: 'Responsive Frontend Foundations',
    issuer: 'Skillinf',
    recipientName: 'Arjun Sharma',
    issuedDateLabel: 'Completed Track · Sample Date',
    status: 'earned-demo',
    progressPct: 100,
    completionStatement:
      'For completing practical deliverables, responsive layout checks, and peer review milestones in:',
    sampleVerificationCode: 'DEMO-LOCAL-ONLY',
    skillsVerified: ['Semantic HTML', 'Responsive CSS', 'Accessible Forms'],
    isDemoCredential: true,
  },
  {
    id: 'cert-uiux-active',
    programTitle: 'UI/UX Design Internship',
    issuer: 'Skillinf',
    recipientName: 'Arjun Sharma',
    issuedDateLabel: 'Week 2 of 4 · In progress',
    status: 'in-progress',
    progressPct: 62,
    completionStatement:
      'Active internship modules and project deliverables currently underway in:',
    sampleVerificationCode: 'IN-PROGRESS-LOCAL',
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
    text: 'Hi Arjun! Pick a prompt below or ask a question about your active track, lesson, or project milestone.',
    actionLink: {
      label: 'Open current lesson',
      screen: 'lesson-detail',
      paramId: 'lesson-mobile-layout',
    },
    timestamp: 'Ready',
  },
];

export function generateSimulatedGuideReply(
  prompt: string,
  context?: { screen?: string; paramId?: string },
): {
  text: string;
  pose: 'thinking' | 'idea' | 'working' | 'encourage';
  actionLink?: GuideMessage['actionLink'];
} {
  const lower = prompt.toLowerCase();
  const originProgram = context?.paramId
    ? INTERNSHIP_PROGRAMS.find((p) => p.id === context.paramId)
    : undefined;
  const originLesson = context?.paramId
    ? ACTIVE_MODULES.flatMap((m) => m.lessons).find((l) => l.id === context.paramId)
    : undefined;

  if (
    lower.includes('track scope') ||
    lower.includes('this track') ||
    lower.includes('what project will i build') ||
    lower.includes('weekly time') ||
    ((context?.screen === 'internship-detail' || context?.screen === 'internship-apply') &&
      originProgram)
  ) {
    const track = originProgram ?? INTERNSHIP_PROGRAMS[1];
    return {
      pose: 'idea',
      text: `${track.title} (${track.durationWeeks} weeks · ${track.level}) focuses on: ${track.outcome}\n\nPractical build: ${track.practicalProject}`,
      actionLink: {
        label: `Open ${track.domain} track`,
        screen: 'internship-detail',
        paramId: track.id,
      },
    };
  }

  if (lower.includes('simpler') || lower.includes('concept') || lower.includes('safe area') || lower.includes('module')) {
    const lesson = originLesson ?? ACTIVE_MODULES[0].lessons[1];
    return {
      pose: 'idea',
      text: `${lesson.title}: think of safe areas and bottom clearance like margins in a printed notebook—leave clean space above floating navigation bars so buttons and inputs remain easy to tap on 360px and 390px screens.`,
      actionLink: {
        label: 'Review current lesson',
        screen: 'lesson-detail',
        paramId: lesson.id,
      },
    };
  }

  if (lower.includes('break') || lower.includes('steps') || lower.includes('guidance') || lower.includes('assignment')) {
    return {
      pose: 'working',
      text: 'Break the Week 2 Mobile Workspace brief into three manageable steps:\n1. Establish clear hierarchy with one dominant focus card.\n2. Verify every touch target is 44–48px with text + icon state labels.\n3. Add validation, empty states, and bottom nav clearance before exporting your link.',
      actionLink: {
        label: 'Open Project Brief',
        screen: 'project-brief',
      },
    };
  }

  if (lower.includes('revise') || lower.includes('submit') || lower.includes('feedback') || lower.includes('improve')) {
    return {
      pose: 'encourage',
      text: 'Before resubmitting, verify bottom scroll clearance at 360×800 so controls sit cleanly above navigation, and include a 2–3 sentence reflection noting one area where you want reviewer critique.',
      actionLink: {
        label: 'View Review Feedback',
        screen: 'review-feedback',
      },
    };
  }

  if (lower.includes('message') || lower.includes('teammate') || lower.includes('polite')) {
    return {
      pose: 'idea',
      text: 'Here is a clear outreach message you can adapt:\n“Hi! I noticed our tracks overlap for the Skillinf Build Sprint. Would you like to pair up this weekend? I can help map the mobile screens while we coordinate handoff cleanly.”',
      actionLink: {
        label: 'Open Connect',
        screen: 'connect',
      },
    };
  }

  return {
    pose: 'idea',
    text: `For “${prompt.trim()}”: stay focused on one clear user flow, verify spacing and readability at 360×800 and 390×844, and check your active milestone in My Work.`,
    actionLink: {
      label: 'Open My Work',
      screen: 'my-work',
    },
  };
}
