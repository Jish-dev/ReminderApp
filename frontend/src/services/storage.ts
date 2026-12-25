import { DayProgress, MissionProgressStore, PlannerDay } from '../types/planner';
import { SAMPLE_PLANNER_DAYS } from '../data/samplePlanner';

const STORAGE_KEY = 'mission_khaki_daily_v1';

export function loadStore(): MissionProgressStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const stored = JSON.parse(raw) as MissionProgressStore;
      if (!stored.importedFileName) {
        return {
          ...stored,
          plannerDays: SAMPLE_PLANNER_DAYS,
        };
      }
      return stored;
    }
  } catch (err) {
    console.error('Failed to read local store:', err);
  }
  return {
    plannerDays: SAMPLE_PLANNER_DAYS,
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
  return days[0];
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
