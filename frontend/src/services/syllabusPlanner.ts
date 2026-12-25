import type { NormalizedSyllabus } from './syllabusImport';
import type { PlannerDay } from '../types/planner';
import { EXAM_MARK_DISTRIBUTION } from '../data/officialSyllabus';

export function generatePlannerDaysFromSyllabus(syllabus: NormalizedSyllabus): PlannerDay[] {
  const prioritySubjects = [...EXAM_MARK_DISTRIBUTION].sort((a, b) => b.marks - a.marks);
  const today = new Date();
  return Array.from({ length: 154 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() + index);
    const subject = prioritySubjects[index % prioritySubjects.length];
    const topic = subject.subtopics[index % subject.subtopics.length];
    const priority = subject.marks >= 20 ? 'Highest priority' : subject.marks >= 10 ? 'High priority' : subject.marks >= 5 ? 'Important' : 'Revision';
    return {
      dayNumber: index + 1,
      date: date.toISOString().split('T')[0],
      weekday: date.toLocaleDateString('en-US', { weekday: 'long' }),
      phase: `Phase ${Math.min(4, Math.floor(index / 38) + 1)}`,
      marks: subject.marks,
      priority,
      mainSubject: subject.titleMl,
      mainTopic: topic,
      mathsOrBacklog: 'Reasoning, mathematics and backlog practice',
      languageOrPyq: 'Previous year questions',
      languageTopic: 'Malayalam, English and regional language practice',
      currentAffairs: 'Daily current affairs',
      mcqReference: `${subject.titleEn} MCQs`,
      plannedMinutes: 270,
    };
  });
}
