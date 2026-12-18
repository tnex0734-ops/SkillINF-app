export interface ActiveLearningDescriptor {
  trackName: string;
  moduleNumber: number | string;
  lessonId: string;
  href: string;
  isComplete?: boolean;
}

export type HomeState = 'active-learning' | 'no-active-learning';

/**
 * Derives Home visual mode strictly from valid, incomplete active learning state.
 */
export function resolveHomeState(activeLearning: ActiveLearningDescriptor | null): HomeState {
  return activeLearning && activeLearning.href && !activeLearning.isComplete
    ? 'active-learning'
    : 'no-active-learning';
}
