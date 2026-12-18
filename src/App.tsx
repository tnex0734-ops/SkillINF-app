import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Agentation } from 'agentation';
import { AnimatePresence, motion } from 'motion/react';
import { DeviceShell } from '@/components/DeviceShell';
import { siDuration, siEase } from '@/motion/presets';
import { AppStateProvider, useAppState } from '@/state/AppStateContext';
import { SplashScreen } from '@/screens/SplashScreen';

const WelcomeScreen = lazy(() =>
  import('@/screens/OnboardingScreens').then((m) => ({ default: m.WelcomeScreen })),
);
const SignInScreen = lazy(() =>
  import('@/screens/OnboardingScreens').then((m) => ({ default: m.SignInScreen })),
);
const CreateAccountScreen = lazy(() =>
  import('@/screens/OnboardingScreens').then((m) => ({ default: m.CreateAccountScreen })),
);
const InterestSetupScreen = lazy(() =>
  import('@/screens/OnboardingScreens').then((m) => ({ default: m.InterestSetupScreen })),
);
const JourneyRevealScreen = lazy(() =>
  import('@/screens/JourneyRevealScreen').then((m) => ({ default: m.JourneyRevealScreen })),
);
const HomeScreen = lazy(() =>
  import('@/screens/HomeScreen').then((m) => ({ default: m.HomeScreen })),
);
const DashboardScreen = lazy(() =>
  import('@/screens/DashboardScreen').then((m) => ({ default: m.DashboardScreen })),
);
const ExploreHubScreen = lazy(() =>
  import('@/screens/ExploreScreens').then((m) => ({ default: m.ExploreHubScreen })),
);
const InternshipResultsScreen = lazy(() =>
  import('@/screens/ExploreScreens').then((m) => ({ default: m.InternshipResultsScreen })),
);
const InternshipDetailScreen = lazy(() =>
  import('@/screens/ExploreScreens').then((m) => ({ default: m.InternshipDetailScreen })),
);
const TrackApplicationScreen = lazy(() =>
  import('@/screens/TrackApplicationScreen').then((m) => ({
    default: m.TrackApplicationScreen,
  })),
);
const ApplicationStateScreen = lazy(() =>
  import('@/screens/ExploreScreens').then((m) => ({ default: m.ApplicationStateScreen })),
);
const EventsScreen = lazy(() =>
  import('@/screens/EventsScreens').then((m) => ({ default: m.EventsScreen })),
);
const EventDetailScreen = lazy(() =>
  import('@/screens/EventsScreens').then((m) => ({ default: m.EventDetailScreen })),
);
const MyWorkScreen = lazy(() =>
  import('@/screens/MyWorkScreens').then((m) => ({ default: m.MyWorkScreen })),
);
const LearningModuleScreen = lazy(() =>
  import('@/screens/MyWorkScreens').then((m) => ({ default: m.LearningModuleScreen })),
);
const LessonDetailScreen = lazy(() =>
  import('@/screens/MyWorkScreens').then((m) => ({ default: m.LessonDetailScreen })),
);
const ProjectBriefScreen = lazy(() =>
  import('@/screens/MyWorkScreens').then((m) => ({ default: m.ProjectBriefScreen })),
);
const ProjectSubmissionScreen = lazy(() =>
  import('@/screens/MyWorkScreens').then((m) => ({ default: m.ProjectSubmissionScreen })),
);
const ReviewFeedbackScreen = lazy(() =>
  import('@/screens/MyWorkScreens').then((m) => ({ default: m.ReviewFeedbackScreen })),
);
const CertificateWalletScreen = lazy(() =>
  import('@/screens/CertificateScreens').then((m) => ({ default: m.CertificateWalletScreen })),
);
const CertificateDetailScreen = lazy(() =>
  import('@/screens/CertificateScreens').then((m) => ({ default: m.CertificateDetailScreen })),
);
const ConnectScreen = lazy(() =>
  import('@/screens/ConnectScreens').then((m) => ({ default: m.ConnectScreen })),
);
const ConnectionResultScreen = lazy(() =>
  import('@/screens/ConnectScreens').then((m) => ({ default: m.ConnectionResultScreen })),
);
const ChatScreen = lazy(() =>
  import('@/screens/ConnectScreens').then((m) => ({ default: m.ChatScreen })),
);
const InfiGuideScreen = lazy(() =>
  import('@/screens/InfiGuideScreen').then((m) => ({ default: m.InfiGuideScreen })),
);
const ProfileScreen = lazy(() =>
  import('@/screens/ProfileScreens').then((m) => ({ default: m.ProfileScreen })),
);
const NotificationsScreen = lazy(() =>
  import('@/screens/NotificationsScreen').then((m) => ({ default: m.NotificationsScreen })),
);
const SupportScreen = lazy(() =>
  import('@/screens/SupportScreen').then((m) => ({ default: m.SupportScreen })),
);

const ScreenFallback: React.FC = () => (
  <div className="device-screen flex items-center justify-center bg-[#F3F1E7]" aria-busy="true">
    <div className="h-7 w-7 rounded-full border-2 border-[#143A2B]/20 border-t-[#143A2B] animate-spin" />
  </div>
);

const ScreenRouter: React.FC = () => {
  const { currentRoute, reducedMotion } = useAppState();
  const { screen, paramId } = currentRoute;

  const renderScreen = () => {
    switch (screen) {
      case 'splash':
        return <SplashScreen />;
      case 'welcome':
        return <WelcomeScreen />;
      case 'sign-in':
        return <SignInScreen />;
      case 'create-account':
        return <CreateAccountScreen />;
      case 'interest-setup':
        return <InterestSetupScreen />;
      case 'journey-reveal':
        return <JourneyRevealScreen />;
      case 'home':
        return <HomeScreen />;
      case 'dashboard':
        return <DashboardScreen />;
      case 'explore':
        return <ExploreHubScreen />;
      case 'internship-results':
        return <InternshipResultsScreen />;
      case 'internship-detail':
        return <InternshipDetailScreen programId={paramId} />;
      case 'internship-apply':
        return <TrackApplicationScreen programId={paramId} />;
      case 'application-state':
        return <ApplicationStateScreen programId={paramId} />;
      case 'my-work':
        return <MyWorkScreen />;
      case 'learning-module':
        return <LearningModuleScreen />;
      case 'lesson-detail':
        return <LessonDetailScreen lessonId={paramId} />;
      case 'project-brief':
        return <ProjectBriefScreen />;
      case 'project-submission':
        return <ProjectSubmissionScreen />;
      case 'review-feedback':
        return <ReviewFeedbackScreen />;
      case 'events':
        return <EventsScreen />;
      case 'event-detail':
        return <EventDetailScreen eventId={paramId} />;
      case 'connect':
        return <ConnectScreen />;
      case 'connection-result':
        return <ConnectionResultScreen peerId={paramId} />;
      case 'chat':
        return <ChatScreen peerId={paramId} />;
      case 'infi-guide':
        return <InfiGuideScreen />;
      case 'certificates':
        return <CertificateWalletScreen />;
      case 'certificate-detail':
        return <CertificateDetailScreen certId={paramId} />;
      case 'profile':
        return <ProfileScreen />;
      case 'notifications':
        return <NotificationsScreen />;
      case 'support':
        return <SupportScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={`${screen}:${paramId ?? ''}`}
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
        transition={{
          duration: reducedMotion ? 0.01 : siDuration.route,
          ease: siEase.smoothOut,
        }}
        className="absolute inset-0"
      >
        <Suspense fallback={<ScreenFallback />}>{renderScreen()}</Suspense>
      </motion.div>
    </AnimatePresence>
  );
};

function useDesktopAgentationEnabled(): boolean {
  const [enabled, setEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(min-width: 901px) and (pointer: fine)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 901px) and (pointer: fine)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return enabled;
}

export function App() {
  const desktopAgentation = useDesktopAgentationEnabled();

  return (
    <AppStateProvider>
      <DeviceShell>
        <ScreenRouter />
      </DeviceShell>
      {import.meta.env.DEV && desktopAgentation && <Agentation />}
    </AppStateProvider>
  );
}

export default App;
