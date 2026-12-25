import type { NormalizedSyllabus } from './syllabusImport';
import type { PlannerDay } from '../types/planner';

export function generatePlannerDaysFromSyllabus(syllabus: NormalizedSyllabus): PlannerDay[] {
  const subjects = syllabus.subjects.filter((subject) => subject.name);
  const today = new Date();
  return Array.from({ length: 154 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() + index);
    const subject = subjects[index % Math.max(1, subjects.length)];
    const topic = subject?.topics[index % Math.max(1, subject.topics.length)];
    return {
      dayNumber: index + 1,
      date: date.toISOString().split('T')[0],
      weekday: date.toLocaleDateString('en-US', { weekday: 'long' }),
      phase: `Phase ${Math.min(4, Math.floor(index / 38) + 1)}`,
      mainSubject: subject?.name ?? 'General Knowledge',
      mainTopic: topic?.subtopics[index % Math.max(1, topic.subtopics.length)] ?? topic?.title ?? 'Police Constable syllabus revision',
      mathsOrBacklog: 'Reasoning, mathematics and backlog practice',
      languageOrPyq: 'Previous year questions',
      languageTopic: 'Malayalam, English and regional language practice',
      currentAffairs: 'Daily current affairs',
      mcqReference: `${subject?.name ?? 'General Knowledge'} MCQs`,
      plannedMinutes: 270,
    };
  });
}
