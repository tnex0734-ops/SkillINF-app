import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Agentation } from 'agentation';
import { AnimatePresence, motion } from 'motion/react';
import { DeviceShell } from '@/components/DeviceShell';
import { siDuration, siEase } from '@/motion/presets';
import { AppStateProvider, useAppState } from '@/state/AppStateContext';
import { SplashScreen } from '@/screens/SplashScreen';
import { scheduleIdlePrewarm, screenLoaders } from '@/utils/routeLoaders';

const WelcomeScreen = lazy(() =>
  screenLoaders.onboarding().then((m) => ({ default: m.WelcomeScreen })),
);
const SignInScreen = lazy(() =>
  screenLoaders.onboarding().then((m) => ({ default: m.SignInScreen })),
);
const CreateAccountScreen = lazy(() =>
  screenLoaders.onboarding().then((m) => ({ default: m.CreateAccountScreen })),
);
const InterestSetupScreen = lazy(() =>
  screenLoaders.onboarding().then((m) => ({ default: m.InterestSetupScreen })),
);
const HomeScreen = lazy(() =>
  screenLoaders.home().then((m) => ({ default: m.HomeScreen })),
);
const DashboardScreen = lazy(() =>
  screenLoaders.dashboard().then((m) => ({ default: m.DashboardScreen })),
);
const ExploreHubScreen = lazy(() =>
  screenLoaders.explore().then((m) => ({ default: m.ExploreHubScreen })),
);
const InternshipResultsScreen = lazy(() =>
  screenLoaders.explore().then((m) => ({ default: m.InternshipResultsScreen })),
);
const InternshipDetailScreen = lazy(() =>
  screenLoaders.explore().then((m) => ({ default: m.InternshipDetailScreen })),
);
const TrackApplicationScreen = lazy(() =>
  screenLoaders.trackApplication().then((m) => ({
    default: m.TrackApplicationScreen,
  })),
);
const ApplicationStateScreen = lazy(() =>
  screenLoaders.explore().then((m) => ({ default: m.ApplicationStateScreen })),
);
const EventsScreen = lazy(() =>
  screenLoaders.events().then((m) => ({ default: m.EventsScreen })),
);
const EventDetailScreen = lazy(() =>
  screenLoaders.events().then((m) => ({ default: m.EventDetailScreen })),
);
const MyWorkScreen = lazy(() =>
  screenLoaders.myWork().then((m) => ({ default: m.MyWorkScreen })),
);
const LearningModuleScreen = lazy(() =>
  screenLoaders.myWork().then((m) => ({ default: m.LearningModuleScreen })),
);
const LessonDetailScreen = lazy(() =>
  screenLoaders.myWork().then((m) => ({ default: m.LessonDetailScreen })),
);
const ProjectBriefScreen = lazy(() =>
  screenLoaders.myWork().then((m) => ({ default: m.ProjectBriefScreen })),
);
const ProjectSubmissionScreen = lazy(() =>
  screenLoaders.myWork().then((m) => ({ default: m.ProjectSubmissionScreen })),
);
const ReviewFeedbackScreen = lazy(() =>
  screenLoaders.myWork().then((m) => ({ default: m.ReviewFeedbackScreen })),
);
const CertificateWalletScreen = lazy(() =>
  screenLoaders.certificates().then((m) => ({ default: m.CertificateWalletScreen })),
);
const CertificateDetailScreen = lazy(() =>
  screenLoaders.certificates().then((m) => ({ default: m.CertificateDetailScreen })),
);
const ConnectScreen = lazy(() =>
  screenLoaders.connect().then((m) => ({ default: m.ConnectScreen })),
);
const ConnectionResultScreen = lazy(() =>
  screenLoaders.connect().then((m) => ({ default: m.ConnectionResultScreen })),
);
const ChatScreen = lazy(() =>
  screenLoaders.connect().then((m) => ({ default: m.ChatScreen })),
);
const InfiGuideScreen = lazy(() =>
  screenLoaders.infiGuide().then((m) => ({ default: m.InfiGuideScreen })),
);
const ProfileScreen = lazy(() =>
  screenLoaders.profile().then((m) => ({ default: m.ProfileScreen })),
);
const NotificationsScreen = lazy(() =>
  screenLoaders.notifications().then((m) => ({ default: m.NotificationsScreen })),
);
const SupportScreen = lazy(() =>
  screenLoaders.support().then((m) => ({ default: m.SupportScreen })),
);

const ScreenFallback: React.FC = () => (
  <div className="device-screen bg-[#F5F2E8]" aria-busy="true" />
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
    <AnimatePresence mode="sync" initial={false}>
      <motion.div
        key={`${screen}:${paramId ?? ''}`}
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0.01, y: 4 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: {
            duration: reducedMotion ? 0.01 : siDuration.route,
            ease: siEase.out,
          },
        }}
        exit={
          reducedMotion
            ? { opacity: 0, transition: { duration: 0.01 } }
            : {
                opacity: 0,
                pointerEvents: 'none',
                transition: {
                  duration: siDuration.routeExit,
                  ease: siEase.out,
                },
              }
        }
        className="absolute inset-0 z-10"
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

  useEffect(() => {
    scheduleIdlePrewarm();
  }, []);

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
