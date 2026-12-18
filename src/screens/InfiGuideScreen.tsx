import React from 'react';
import { InfiAssistantShell } from '@/components/InfiAssistantShell';
import { useAppState } from '@/state/AppStateContext';

/* --------------------------- 23. Infi Guide ----------------------------- */
export const InfiGuideScreen: React.FC = () => {
  const { goBack } = useAppState();
  return <InfiAssistantShell mode="full" onClose={goBack} />;
};
