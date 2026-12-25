import { DayProgress, MissionProgressStore, PlannerDay } from '../types/planner';
const STORAGE_KEY = 'mission_khaki_daily_v1';

const MAIN_SUBJECTS = [
  'Indian Constitution',
  'General Science',
  'History',
  'Geography',
  'Economics',
  'Current Affairs',
];

export function createDefaultPlannerDays(): PlannerDay[] {
  const today = new Date();
  return Array.from({ length: 154 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() + index);
    const dayNumber = index + 1;
    const subject = MAIN_SUBJECTS[index % MAIN_SUBJECTS.length];
    return {
      dayNumber,
      date: date.toISOString().split('T')[0],
      weekday: date.toLocaleDateString('en-US', { weekday: 'long' }),
      phase: `Phase ${Math.min(4, Math.floor(index / 38) + 1)}`,
      mainSubject: subject,
      mainTopic: `${subject} - Topic ${Math.floor(index / MAIN_SUBJECTS.length) + 1}`,
      mathsOrBacklog: index % 2 === 0 ? 'Quantitative Aptitude practice' : 'Reasoning and backlog revision',
      languageOrPyq: 'Previous year questions',
      languageTopic: 'Malayalam and English practice',
      currentAffairs: 'Daily national and Kerala current affairs',
      mcqReference: `Mixed MCQ set ${dayNumber}`,
      plannedMinutes: 270,
    };
  });
}

export function loadStore(): MissionProgressStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const stored = JSON.parse(raw) as MissionProgressStore;
      if (Array.isArray(stored.plannerDays) && stored.plannerDays.length > 0) return stored;
    }
  } catch (err) {
    console.error('Failed to read local store:', err);
  }
  return {
    plannerDays: createDefaultPlannerDays(),
    progressByDay: {},
  };
}

export function saveStore(store: MissionProgressStore): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function getTodayIso(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

export function findCurrentMissionDay(days: PlannerDay[]): PlannerDay {
  return days[0] ?? {
    dayNumber: 0,
    date: '',
    weekday: '',
    phase: '',
    mainSubject: '',
    mainTopic: '',
    mathsOrBacklog: '',
    languageOrPyq: '',
    languageTopic: '',
    currentAffairs: '',
    mcqReference: '',
    plannedMinutes: 0,
  };
}

export function getOrCreateDayProgress(store: MissionProgressStore, dayNumber: number): DayProgress {
  return (
    store.progressByDay[dayNumber] ?? {
      dayNumber,
      completedSlotIds: [],
      actualMinutes: 0,
      isCompleted: false,
    }
  );
}

export function calculateStreak(progressByDay: Record<number, DayProgress>): number {
  const completedDays = Object.values(progressByDay)
    .filter((p) => p.isCompleted)
    .map((p) => p.dayNumber)
    .sort((a, b) => b - a);

  if (completedDays.length === 0) return 0;

  let streak = 1;
  for (let i = 1; i < completedDays.length; i++) {
    if (completedDays[i] === completedDays[i - 1] - 1) streak++;
    else break;
  }
  return streak;
}
