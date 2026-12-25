import type { TimetableSlot } from '../types/planner';

export interface CustomTimetable {
  weekday: TimetableSlot[];
  sunday: TimetableSlot[];
}

const STORAGE_KEY = 'mission_khaki_custom_timetable';

export function loadCustomTimetable(): CustomTimetable {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw) as Partial<CustomTimetable>;
      return {
        weekday: Array.isArray(saved.weekday) ? saved.weekday : [],
        sunday: Array.isArray(saved.sunday) ? saved.sunday : [],
      };
    }
  } catch {
    // Use the built-in timetable when custom settings are unavailable.
  }
  return { weekday: [], sunday: [] };
}

export function saveCustomTimetable(timetable: CustomTimetable): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(timetable));
  window.dispatchEvent(new CustomEvent('mission-custom-timetable-change', { detail: timetable }));
}
