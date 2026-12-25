export interface PlannerDay {
  dayNumber: number;
  date: string;
  weekday: string;
  phase: string;
  marks?: number;
  priority?: string;
  mainSubject: string;
  mainTopic: string;
  mathsOrBacklog: string;
  languageOrPyq: string;
  languageTopic: string;
  currentAffairs: string;
  mcqReference: string;
  plannedMinutes: number;
}

export type MissionDay = PlannerDay;

export interface TimetableSlot {
  id: string;
  timeRange: string;
  activity: string;
  durationMinutes: number;
  isSunday?: boolean;
}

export interface DayProgress {
  dayNumber: number;
  completedSlotIds: string[];
  actualMinutes: number;
  isCompleted: boolean;
  completedAt?: string;
}

export interface MissionProgressStore {
  plannerDays: PlannerDay[];
  progressByDay: Record<number, DayProgress>;
  lastImportedAt?: string;
  importedFileName?: string;
}