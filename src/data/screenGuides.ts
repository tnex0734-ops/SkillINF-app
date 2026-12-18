import type { InfiPose, ScreenId } from '@/types/skillinf';

export interface GuideStep {
  target: string;
  title: string;
  body: string;
  fallbackHint?: string;
}

export interface ScreenGuide {
  screen: ScreenId;
  title: string;
  category: string;
  purpose: string;
  lookFor: readonly string[];
  next: string;
  pose?: InfiPose;
  steps: readonly GuideStep[];
}

export const SCREEN_GUIDES: Record<ScreenId, ScreenGuide> = {
  splash: {
    screen: 'splash',
    title: 'Splash',
    category: 'Onboarding',
    purpose: 'Introduces Skillinf and establishes the Learn · Build · Grow brand promise.',
    lookFor: [
      'Original Skillinf mark and infinity identity',
      'The short brand reveal and transition into the app',
    ],
    next: 'Continue to Welcome to understand what Skillinf offers.',
    steps: [
      {
        target: 'brand-mark',
        title: 'Meet Skillinf',
        body: 'The official logo is the primary brand anchor and stays unmodified and crisp.',
      },
      {
        target: 'splash-primary-action',
        title: 'Enter the experience',
        body: 'Visitors can skip directly into the product introduction at any point.',
      },
    ],
  },
  welcome: {
    screen: 'welcome',
    title: 'Welcome',
    category: 'Onboarding',
    purpose: 'Explains the value of Skillinf before asking a student to create an account or sign in.',
    lookFor: [
      'The five capability cards: internships, learning, projects, events and credentials',
      'Create account and sign-in actions',
    ],
    next: 'Create an account or open the demo sign-in.',
    steps: [
      {
        target: 'welcome-feature-deck',
        title: 'What Skillinf offers',
        body: 'Explore the core ways a student can learn, build and grow.',
      },
      {
        target: 'welcome-primary-action',
        title: 'Choose how to enter',
        body: 'New students can create an account; returning students can sign in or explore as demo.',
      },
    ],
  },
  'sign-in': {
    screen: 'sign-in',
    title: 'Sign In',
    category: 'Onboarding',
    purpose: 'Returns an existing student to their local prototype session.',
    lookFor: [
      'Email and password fields',
      'The sign-in action and clearly labelled demo access',
    ],
    next: 'Sign in with the sample account to explore the application.',
    steps: [
      {
        target: 'auth-form',
        title: 'Your account details',
        body: 'Enter the student email and password with readable, keyboard-friendly controls.',
      },
      {
        target: 'auth-primary-action',
        title: 'Continue to Skillinf',
        body: 'The prototype uses local demo state without authenticating a remote backend.',
      },
    ],
  },
  'create-account': {
    screen: 'create-account',
    title: 'Create Account',
    category: 'Onboarding',
    purpose: 'Collects the minimum student details needed to start a sample Skillinf profile.',
    lookFor: [
      'Name and email fields',
      'College/institute field where available',
      'Continue action and prototype data notice',
    ],
    next: 'Continue to interest setup.',
    steps: [
      {
        target: 'account-form',
        title: 'Set up your profile',
        body: 'Keeps fields focused on core student information and local demo transparency.',
      },
      {
        target: 'account-primary-action',
        title: 'Continue onboarding',
        body: 'Moves into interest selection to tailor tracks by selected domains and level.',
      },
    ],
  },
  'interest-setup': {
    screen: 'interest-setup',
    title: 'Tailor Your Path',
    category: 'Onboarding',
    purpose: 'Collects preferred domains and experience level so the demo can show relevant tracks.',
    lookFor: [
      'Selectable domain options',
      'Beginner, Intermediate and Project Track choices',
    ],
    next: 'Finish setup and explore the Home screen.',
    steps: [
      {
        target: 'domain-grid',
        title: 'Choose areas of interest',
        body: 'Students can pick multiple domains and update their preferences anytime.',
        fallbackHint: 'Appears on Step 1 of Tailor your path.',
      },
      {
        target: 'experience-options',
        title: 'Set a starting level',
        body: 'The experience level frames recommended tracks in Step 2 without feeling like a test.',
        fallbackHint: 'Tap Next step inside the phone preview to view Step 2 experience levels.',
      },
    ],
  },
  home: {
    screen: 'home',
    title: 'Home',
    category: 'Home & Discovery',
    purpose: "The student's starting point for upcoming opportunities, quick destinations and recommended learning.",
    lookFor: [
      'Featured event banner carousel',
      'Quick Access destinations',
      'Recommended track and contextual Continue Learning dock',
    ],
    next: 'Open an event, browse tracks or resume the active module.',
    steps: [
      {
        target: 'featured-event',
        title: "Discover what's happening",
        body: 'Swipeable event banners highlight upcoming opportunities; open a card for full details.',
      },
      {
        target: 'quick-access',
        title: 'Jump to a destination',
        body: 'Internships, Projects, Events and Certificates shortcut directly into key student tasks.',
      },
      {
        target: 'recommended-track',
        title: 'Find a relevant track',
        body: 'Recommended track reflects your chosen interests with a clear next step.',
      },
      {
        target: 'continue-learning',
        title: 'Resume where you left off',
        body: 'This compact dock appears above navigation only while active learning is in progress.',
        fallbackHint: 'Only visible on Home (Active learning); hidden when no active learning exists.',
      },
    ],
  },
  dashboard: {
    screen: 'dashboard',
    title: 'Journey Dashboard',
    category: 'Home & Discovery',
    purpose: "Shows the student's progress through the Explore, Apply, Learn, Build, Review and Certify journey.",
    lookFor: [
      'Current stage and progress',
      'Upcoming milestones and next action',
    ],
    next: 'Open the current stage or return to Home.',
    steps: [
      {
        target: 'journey-progress',
        title: 'See the overall journey',
        body: 'Summarises module and task completion without turning into a dense analytics dashboard.',
      },
      {
        target: 'journey-current-stage',
        title: 'Focus on the next step',
        body: 'The active stage is visually emphasized ahead of upcoming milestones.',
      },
    ],
  },
  explore: {
    screen: 'explore',
    title: 'Explore',
    category: 'Home & Discovery',
    purpose: 'Helps students discover internships, learning tracks and opportunities across Skillinf.',
    lookFor: [
      'Search and domain filters',
      'Featured opportunity and discovery sections',
    ],
    next: 'Open a result to inspect programme details.',
    steps: [
      {
        target: 'explore-search',
        title: 'Search the catalogue',
        body: 'Search by role, domain or skill to narrow the available options.',
      },
      {
        target: 'explore-filters',
        title: 'Refine the results',
        body: 'Domain chips make a broad catalogue quicker to scan and compare.',
      },
      {
        target: 'explore-featured',
        title: 'Explore a featured opportunity',
        body: 'Highlighted programmes surface clear outcomes, duration and application state.',
      },
    ],
  },
  'internship-results': {
    screen: 'internship-results',
    title: 'Internship Tracks',
    category: 'Home & Discovery',
    purpose: 'Lets students compare available internship programmes by domain, duration and outcomes.',
    lookFor: [
      'Search input and horizontal domain chips',
      'Image-led programme cards with title, duration and format',
    ],
    next: 'Open a programme card to inspect outcomes and apply.',
    steps: [
      {
        target: 'internship-filters',
        title: 'Narrow the catalogue',
        body: 'Use search and domain filter chips to compare matching tracks.',
      },
      {
        target: 'internship-list',
        title: 'Compare programme cards',
        body: 'High-contrast track cards highlight domain artwork, duration and outcome at a glance.',
      },
    ],
  },
  'internship-detail': {
    screen: 'internship-detail',
    title: 'Internship Details',
    category: 'Home & Discovery',
    purpose: 'Explains what a student will do, learn and produce during a specific internship.',
    lookFor: [
      'Programme overview and deliverables',
      'Duration, format and curriculum outline',
      'Apply action',
    ],
    next: 'Apply when the programme matches your goals.',
    steps: [
      {
        target: 'internship-overview',
        title: 'Understand the programme',
        body: 'Overview card summarizes track skills, level, duration and modality.',
      },
      {
        target: 'internship-outcomes',
        title: 'Review the work involved',
        body: 'Practical outcomes, curriculum and certificate criteria set clear expectations.',
      },
      {
        target: 'internship-apply',
        title: 'Start an application',
        body: 'Launches the programme-specific application form or checks current status.',
      },
    ],
  },
  'internship-apply': {
    screen: 'internship-apply',
    title: 'Track Application Form',
    category: 'Home & Discovery',
    purpose: 'Collects domain-appropriate portfolio, GitHub, resume and background details before review.',
    lookFor: [
      'Track-specific requirements (e.g. mandatory resume on AI & ML)',
      'Two-step Edit then Review summary flow',
    ],
    next: 'Review your entered details and submit the local demo application.',
    steps: [
      {
        target: 'application-form',
        title: 'Tailored track fields',
        body: 'Required links and optional attachments adapt automatically to the chosen domain.',
      },
      {
        target: 'application-submit',
        title: 'Review and submit',
        body: 'Validates inputs inline before showing a clean summary step prior to submission.',
      },
    ],
  },
  'application-state': {
    screen: 'application-state',
    title: 'Application Status',
    category: 'Home & Discovery',
    purpose: 'Confirms that a sample application was submitted and explains its current status.',
    lookFor: [
      'Submitted, under-review or accepted status',
      'Submitted summary and next useful action',
    ],
    next: 'Return to the programme or switch between sample states.',
    steps: [
      {
        target: 'application-status',
        title: 'Understand the current status',
        body: 'Communicates state explicitly as local prototype progress without fake review promises.',
      },
      {
        target: 'application-next-steps',
        title: 'Know what happens next',
        body: 'Guides students straight into My Work or Connect while waiting.',
      },
    ],
  },
  events: {
    screen: 'events',
    title: 'Events & Hackathons',
    category: 'Events',
    purpose: 'Helps students discover workshops, hackathons and feedback jams.',
    lookFor: [
      'Event category filter chips',
      'Event title, date and registration status',
    ],
    next: 'Open an event to review schedule, eligibility and registration.',
    steps: [
      {
        target: 'event-filters',
        title: 'Browse event types',
        body: 'Switch between hackathons, workshops and feedback jams.',
      },
      {
        target: 'event-list',
        title: 'Compare upcoming events',
        body: 'Cards separate verified dates, format and registration states cleanly.',
      },
    ],
  },
  'event-detail': {
    screen: 'event-detail',
    title: 'Event Details',
    category: 'Events',
    purpose: 'Explains an individual event, including its timeline, eligibility and registration state.',
    lookFor: [
      'Event hero and date/format metadata',
      'Timeline, eligibility and deliverables',
      'Register or closed state action',
    ],
    next: 'Register locally or toggle Open/Closed states to inspect behaviour.',
    steps: [
      {
        target: 'event-overview',
        title: 'Understand the event',
        body: 'Summarises who the event is for alongside verified dates and prizes if present.',
      },
      {
        target: 'event-schedule',
        title: 'Review important details',
        body: 'Chronological schedule, eligibility and expected deliverables sit in clear groups.',
      },
      {
        target: 'event-register',
        title: 'Take the next step',
        body: 'Supports registration toggle and previewing open vs closed states cleanly.',
      },
    ],
  },
  'my-work': {
    screen: 'my-work',
    title: 'My Work',
    category: 'Learning & Projects',
    purpose: "Acts as the student's workspace for active learning, project work, feedback and weekly tasks.",
    lookFor: [
      'Active learning workspace card',
      'Project brief and review status rows',
      "This week's actionable checklist",
    ],
    next: 'Continue the active lesson or inspect project submission and review.',
    steps: [
      {
        target: 'active-workspace',
        title: 'Resume current learning',
        body: 'Identifies the active module, completion progress and next lesson shortcut.',
      },
      {
        target: 'project-review',
        title: 'Track project work and review',
        body: 'Gives direct access to both Project Brief and Review Feedback states.',
      },
      {
        target: 'weekly-checklist',
        title: "See this week's tasks",
        body: 'Interactive checklist toggles weekly progress and links directly into deliverables.',
      },
    ],
  },
  'learning-module': {
    screen: 'learning-module',
    title: 'Learning Module',
    category: 'Learning & Projects',
    purpose: 'Organises a track into sequential lessons with clear completion states.',
    lookFor: [
      'Module objective and progress bar',
      'Lesson cards showing completed, current and upcoming states',
    ],
    next: 'Open the current lesson.',
    steps: [
      {
        target: 'module-progress',
        title: 'Understand the module',
        body: 'Shows the week focus and completed lesson fraction clearly.',
      },
      {
        target: 'lesson-list',
        title: 'Choose a lesson',
        body: 'Distinguishes completed lessons from the highlighted next lesson.',
      },
    ],
  },
  'lesson-detail': {
    screen: 'lesson-detail',
    title: 'Lesson Detail',
    category: 'Learning & Projects',
    purpose: 'Delivers lesson content in a readable, focused mobile learning layout.',
    lookFor: [
      'Editorial title and explanatory diagram',
      'Structured Key Ideas and quick self-check',
      'Primary completion / next lesson footer',
    ],
    next: 'Read key points, answer the quick check, and advance to the next lesson.',
    steps: [
      {
        target: 'lesson-content',
        title: 'Focus on the lesson',
        body: 'Combines objective copy and an annotated diagram without visual clutter.',
      },
      {
        target: 'lesson-key-points',
        title: 'Remember the essentials',
        body: 'Key ideas distill practical rules for quick revisiting during builds.',
      },
      {
        target: 'lesson-next',
        title: 'Continue learning',
        body: 'Marks progress and transitions directly into the next module step.',
      },
    ],
  },
  'project-brief': {
    screen: 'project-brief',
    title: 'Project Brief',
    category: 'Learning & Projects',
    purpose: 'Explains a project challenge, expected deliverables and review acceptance criteria.',
    lookFor: [
      'Featured objective card with workspace artwork',
      'Required deliverables status list',
      'Acceptance criteria and examples',
    ],
    next: 'Inspect requirements and proceed to Submit project.',
    steps: [
      {
        target: 'project-objective',
        title: 'Understand the challenge',
        body: 'Defines project scope and expected milestone clearly.',
      },
      {
        target: 'project-deliverables',
        title: 'Know what to submit',
        body: 'Tracks ready vs pending deliverables before submission.',
      },
      {
        target: 'project-rubric',
        title: 'Understand the review criteria',
        body: 'Criteria explain exactly what reviewers look for in the final build.',
      },
    ],
  },
  'project-submission': {
    screen: 'project-submission',
    title: 'Project Submission',
    category: 'Learning & Projects',
    purpose: 'Collects project links, optional supporting files and a reflection note for review.',
    lookFor: [
      'Validated Figma / repo URL inputs',
      'Idle / selected / error supporting-file upload card',
      'Reflection note and Submit for review action',
    ],
    next: 'Attach a link or sample PDF and submit the project.',
    steps: [
      {
        target: 'submission-upload',
        title: 'Add your work',
        body: 'Explains supported formats up front and switches cleanly into a compact file row.',
      },
      {
        target: 'submission-details',
        title: 'Add links and context',
        body: 'Primary URL and reflection fields preserve entries cleanly if file validation fails.',
      },
      {
        target: 'submission-submit',
        title: 'Submit for review',
        body: 'Records submission in local prototype state and unlocks the review status view.',
      },
    ],
  },
  'review-feedback': {
    screen: 'review-feedback',
    title: 'Review Feedback',
    category: 'Learning & Projects',
    purpose: 'Shows what is working, suggested improvements, and how to revise or advance.',
    lookFor: [
      'Review outcome badge and summary',
      'What works vs What to improve sections',
      'Resubmission / next step CTA and state previewer',
    ],
    next: 'Toggle sample review outcomes or navigate to revision / certificates.',
    steps: [
      {
        target: 'feedback-summary',
        title: 'Read the review outcome',
        body: 'Presents clear status and constructive reviewer summary immediately.',
      },
      {
        target: 'feedback-actions',
        title: 'Turn feedback into action',
        body: 'Connects suggestions to revision flow or certificate progress.',
      },
    ],
  },
  connect: {
    screen: 'connect',
    title: 'Connect Discovery',
    category: 'Connect',
    purpose: 'Helps interns discover peers for professional collaboration and mutual opt-in connection.',
    lookFor: [
      'Layered 3-card peer deck',
      'Collaboration goal and top skills',
      'Equal-priority Pass and Connect buttons plus safety controls',
    ],
    next: 'Inspect a peer profile and tap Pass or Connect (or swipe).',
    steps: [
      {
        target: 'peer-card',
        title: 'Meet a potential collaborator',
        body: 'Card stack surfaces identity, institution and visual cues for remaining peers.',
      },
      {
        target: 'collaboration-goal',
        title: 'See what they want to build',
        body: 'Collaboration goal highlights concrete project interests and full-profile access.',
      },
      {
        target: 'connect-actions',
        title: 'Choose deliberately',
        body: 'Pass and Connect give explicit touch alternatives alongside card swiping.',
      },
    ],
  },
  'connection-result': {
    screen: 'connection-result',
    title: 'Connection Result',
    category: 'Connect',
    purpose: 'Confirms a mutual opt-in connection and provides direct entry into local demo chat.',
    lookFor: [
      'Mutual match celebration and peer goal',
      'Student and collaborator avatar pairing',
      'Open conversation CTA',
    ],
    next: 'Start a conversation or return to Connect.',
    steps: [
      {
        target: 'match-profile',
        title: 'See the mutual connection',
        body: 'Confirms both collaborators opted in with a clear shared project cue.',
      },
      {
        target: 'start-chat',
        title: 'Start a conversation',
        body: 'Opens the local demo message thread with this connection.',
      },
    ],
  },
  chat: {
    screen: 'chat',
    title: 'Chat',
    category: 'Connect',
    purpose: 'Provides a clean local demo conversation between mutually connected peers.',
    lookFor: [
      'Message bubbles and speaker separation',
      'Safety menu in the header',
      'Keyboard-friendly sticky message composer',
    ],
    next: 'Send a demo message and inspect the simulated peer reply.',
    steps: [
      {
        target: 'chat-thread',
        title: 'Follow the conversation',
        body: 'Displays chronological demo messages with icebreaker prompts when empty.',
      },
      {
        target: 'chat-composer',
        title: 'Send a message',
        body: 'Pinned composer keeps input legible and accessible above mobile keyboards.',
      },
    ],
  },
  'infi-guide': {
    screen: 'infi-guide',
    title: 'Infi Guide',
    category: 'Infi Guide',
    purpose: 'Provides a context-aware local learning companion with suggested prompts and guidance.',
    lookFor: [
      'Animated Infi companion state indicator',
      'Contextual suggested prompt chips',
      'Simulated local message composer',
    ],
    next: 'Tap a prompt chip or enter a question to inspect Infi Guide responses.',
    steps: [
      {
        target: 'guide-conversation',
        title: 'Talk with Infi',
        body: 'Conversation thread stays focused and transparently marks responses as local demo.',
      },
      {
        target: 'guide-suggestions',
        title: 'Start with a suggested prompt',
        body: 'Context-aware prompt chips vary based on which screen opened Infi.',
      },
      {
        target: 'guide-composer',
        title: 'Ask your own question',
        body: 'Always-available composer submits custom prompts smoothly.',
      },
    ],
  },
  certificates: {
    screen: 'certificates',
    title: 'Certificate Wallet',
    category: 'Credentials & Account',
    purpose: 'Collects earned completion certificates separately from active in-progress programmes.',
    lookFor: [
      'Honest sample verification disclosure',
      'Earned certificate card with sage illustration well',
      'In-progress track progress card',
    ],
    next: 'Select View certificate to inspect the full credential frame.',
    steps: [
      {
        target: 'certificate-wallet',
        title: 'View your achievements',
        body: 'Earned credentials sit in one section while in-progress programmes remain clearly separated.',
      },
      {
        target: 'certificate-items',
        title: 'Open a certificate',
        body: 'Primary View certificate and secondary Demo PDF actions live cleanly inside the card footer.',
      },
    ],
  },
  'certificate-detail': {
    screen: 'certificate-detail',
    title: 'Certificate Detail',
    category: 'Credentials & Account',
    purpose: 'Presents a formal landscape credential frame alongside metadata and sample disclosure.',
    lookFor: [
      'Vector frame with crisp live DOM typography',
      'Student, programme and issue metadata',
      'Honest demo disclosure banner and export actions',
    ],
    next: 'Simulate demo PDF download or open the share summary sheet.',
    steps: [
      {
        target: 'certificate-preview',
        title: 'Read the credential',
        body: 'Responsive DOM copy stays sharp and unobstructed inside the framed preview.',
      },
      {
        target: 'certificate-metadata',
        title: 'Check the details',
        body: 'Displays issued status and honest sample record labelling without fake QR or registry IDs.',
      },
      {
        target: 'certificate-actions',
        title: 'Use the credential',
        body: 'Triggers local demo PDF toast or opens the share summary bottom sheet.',
      },
    ],
  },
  profile: {
    screen: 'profile',
    title: 'Profile & Skill Passport',
    category: 'Credentials & Account',
    purpose: 'Summarises student identity, profile completeness and the interactive 3D Skill Passport.',
    lookFor: [
      'Matte interactive Lanyard Skill Passport ID card',
      'Profile completeness bar',
      'Identity summary and Edit / Confirm controls',
    ],
    next: 'Tap or drag the Lanyard card to flip it, or edit profile details.',
    steps: [
      {
        target: 'skill-passport',
        title: 'Your Skill Passport',
        body: 'Matte interactive 3D lanyard card shows front identity & skills and flips to reverse summary.',
      },
      {
        target: 'profile-summary',
        title: 'Your student identity',
        body: 'Pairs institution, bio, availability and Edit / Confirm actions cleanly below.',
      },
    ],
  },
  notifications: {
    screen: 'notifications',
    title: 'Notifications',
    category: 'Credentials & Account',
    purpose: 'Collects updates across project reviews, peer connections, learning tasks and credentials.',
    lookFor: [
      'All vs Unread filter chips',
      'Chronological Today and Earlier grouping',
      'Direct navigation from each notification row',
    ],
    next: 'Mark notifications read or click an item to jump to its destination.',
    steps: [
      {
        target: 'notification-list',
        title: 'Review recent updates',
        body: 'Time-grouped items pair subtle unread dots with crisp status context.',
      },
      {
        target: 'notification-actions',
        title: 'Follow or filter updates',
        body: 'Filter unread updates or mark all read cleanly from the header and chips.',
      },
    ],
  },
  support: {
    screen: 'support',
    title: 'Help & Support',
    category: 'Credentials & Account',
    purpose: 'Helps students search topic FAQs and submit a sample support note.',
    lookFor: [
      'Category filter chips',
      'Expandable FAQ accordion answers',
      'Local demo support submission form',
    ],
    next: 'Browse an FAQ topic or test submitting a sample support message.',
    steps: [
      {
        target: 'support-search',
        title: 'Filter by topic',
        body: 'Topic chips quickly scope FAQs across Internships, Reviews, Certificates and Connect.',
      },
      {
        target: 'support-faq',
        title: 'Read a concise answer',
        body: 'Accordion questions expand inline with accessible aria-expanded state.',
      },
      {
        target: 'support-contact',
        title: 'Contact support',
        body: 'Demo contact form validates input and logs a local confirmation without network calls.',
      },
    ],
  },
};
