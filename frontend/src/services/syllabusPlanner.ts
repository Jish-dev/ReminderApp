import type { NormalizedSyllabus } from './syllabusImport';
import type { PlannerDay } from '../types/planner';
import { EXAM_MARK_DISTRIBUTION, SPECIAL_TOPICS_ACTS } from '../data/officialSyllabus';

export function generatePlannerDaysFromSyllabus(syllabus: NormalizedSyllabus): PlannerDay[] {
  const specialTopic = EXAM_MARK_DISTRIBUTION.find((subject) => subject.id === 'special-topics');
  const constitution = EXAM_MARK_DISTRIBUTION.find((subject) => subject.id === 'constitution');
  const regularSubjects = EXAM_MARK_DISTRIBUTION
    .filter((subject) => subject.id !== 'special-topics')
    .sort((a, b) => b.marks - a.marks);
  const today = new Date();
  return Array.from({ length: 154 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() + index);
    const dayNumber = index + 1;
    let subject =
      dayNumber % 2 === 1
        ? specialTopic
        : dayNumber % 4 === 2
          ? constitution
          : regularSubjects[index % regularSubjects.length];
    if (!subject) subject = regularSubjects[index % regularSubjects.length];
    let topic =
      subject.id === 'constitution'
        ? 'Indian Constitution'
        : subject.subtopics[index % subject.subtopics.length];

    if (subject.id === 'special-topics') {
      const act = SPECIAL_TOPICS_ACTS[Math.floor(index / 14) % SPECIAL_TOPICS_ACTS.length];
      const section = act.sections[index % act.sections.length];
      topic = `${act.name}\n${section.category}: ${section.section} — ${section.title}`;
    }

    if (subject.id === 'constitution') {
      const constitutionTopics = [
        'ഭരണഘടന നിർമ്മാണ സമിതി, ആമുഖം',
        'പൗരത്വം, മൗലികാവകാശങ്ങൾ',
        'നിർദ്ദേശക തത്വങ്ങൾ, മൗലിക കടമകൾ',
        'പ്രധാന ഭേദഗതികൾ: 42, 44, 52, 73, 74, 86, 91',
        'പഞ്ചായത്തീരാജ്',
        'ഭരണഘടനാ സ്ഥാപനങ്ങൾ',
        'യൂനിയൻ ലിസ്റ്റ്, സ്റ്റേറ്റ് ലിസ്റ്റ്, കൺകറന്റ് ലിസ്റ്റ്',
      ];
      topic = constitutionTopics[index % constitutionTopics.length];
    }
    const priority = subject.marks >= 20 ? 'Highest priority' : subject.marks >= 10 ? 'High priority' : subject.marks >= 5 ? 'Important' : 'Revision';
    return {
      dayNumber: index + 1,
      date: date.toISOString().split('T')[0],
      weekday: date.toLocaleDateString('en-US', { weekday: 'long' }),
      phase: `Phase ${Math.min(4, Math.floor(index / 38) + 1)}`,
      marks: subject.marks,
      priority,
      mainSubject: subject.id === 'special-topics'
        ? 'SPECIAL TOPICS'
        : subject.id === 'constitution'
          ? 'INDIAN CONSTITUTION'
          : subject.titleMl,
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
