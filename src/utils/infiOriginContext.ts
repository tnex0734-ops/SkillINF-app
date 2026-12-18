import { ACTIVE_MODULES, GUIDE_PROMPT_CHIPS, INTERNSHIP_PROGRAMS, PROJECT_BRIEF_DATA } from '@/data/mockData';
import type { RouteEntry } from '@/state/AppStateContext';

export interface InfiContextSummary {
  contextLabel: string;
  headline: string;
  chips: readonly string[];
}

export function getInfiOriginSummary(origin: RouteEntry): InfiContextSummary {
  const program = origin.paramId
    ? INTERNSHIP_PROGRAMS.find((p) => p.id === origin.paramId)
    : undefined;
  const lesson = origin.paramId
    ? ACTIVE_MODULES.flatMap((m) => m.lessons).find((l) => l.id === origin.paramId)
    : undefined;

  switch (origin.screen) {
    case 'internship-detail':
    case 'internship-apply':
      return {
        contextLabel: program ? `${program.domain} · ${program.durationWeeks} weeks` : 'Internship Track',
        headline: program ? `Exploring ${program.domain}?` : 'What track suits your goal?',
        chips: [
          'Explain this track scope',
          'What project will I build?',
          'Weekly time needed',
        ],
      };
    case 'learning-module':
    case 'lesson-detail':
      return {
        contextLabel: lesson ? lesson.title : 'Module 2 · Hierarchy',
        headline: 'What part should we unpack?',
        chips: [
          'Explain this concept in simpler words.',
          'Help me break this project into steps.',
          'What should I revise before submitting?',
        ],
      };
    case 'project-brief':
    case 'project-submission':
      return {
        contextLabel: `${PROJECT_BRIEF_DATA.weekLabel} · Project Brief`,
        headline: 'Working on your submission?',
        chips: [
          'Help me break this project into steps.',
          'What should I revise before submitting?',
          'Help me write a polite message to my teammate.',
        ],
      };
    case 'review-feedback':
      return {
        contextLabel: 'Week 2 · Review Notes',
        headline: 'Planning your next revision?',
        chips: [
          'What should I revise before submitting?',
          'Help me write a polite message to my teammate.',
          'Explain this concept in simpler words.',
        ],
      };
    default:
      return {
        contextLabel: 'UI/UX Design · Week 2',
        headline: 'What are we building today?',
        chips: GUIDE_PROMPT_CHIPS,
      };
  }
}
