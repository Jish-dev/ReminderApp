import { TimetableSlot } from '../types/planner';

export const WEEKDAY_TIMETABLE: TimetableSlot[] = [
  { id: 'slot-1', timeRange: '06:00–06:15 AM', activity: 'Previous day revision', durationMinutes: 15 },
  { id: 'slot-2', timeRange: '06:15–07:15 AM', activity: 'Main subject study', durationMinutes: 60 },
  { id: 'slot-3', timeRange: '07:15–07:30 AM', activity: 'Current Affairs', durationMinutes: 15 },
  { id: 'slot-4', timeRange: '07:30–08:45 PM', activity: 'Deep study + PYQ', durationMinutes: 75 },
  { id: 'slot-5', timeRange: '09:15–10:00 PM', activity: 'Maths & Reasoning', durationMinutes: 45 },
  { id: 'slot-6', timeRange: '10:00–10:25 PM', activity: 'English / Malayalam', durationMinutes: 25 },
  { id: 'slot-7', timeRange: '10:25–10:45 PM', activity: 'MCQ practice', durationMinutes: 20 },
  { id: 'slot-8', timeRange: '10:45–11:00 PM', activity: 'Mistake analysis', durationMinutes: 15 },
];

export const SUNDAY_TIMETABLE: TimetableSlot[] = [
  { id: 'sun-1', timeRange: '06:30–08:30 AM', activity: 'Weekly Revision — Core Subjects', durationMinutes: 120, isSunday: true },
  { id: 'sun-2', timeRange: '09:00–10:30 AM', activity: 'Full-Length Mock Test (100 Marks)', durationMinutes: 90, isSunday: true },
  { id: 'sun-3', timeRange: '11:00–12:00 PM', activity: 'Mock Test Analysis & Mistake Book', durationMinutes: 60, isSunday: true },
  { id: 'sun-4', timeRange: '04:00–05:30 PM', activity: 'Maths, Reasoning & Backlog Clearance', durationMinutes: 90, isSunday: true },
  { id: 'sun-5', timeRange: '07:00–08:00 PM', activity: 'Weekly Current Affairs + Next Week Prep', durationMinutes: 60, isSunday: true },
];

export function getTimetableForDay(weekday: string, dayNumber = 0): TimetableSlot[] {
  if (weekday.toLowerCase().includes('sun')) return SUNDAY_TIMETABLE;
  if (dayNumber === 1) return WEEKDAY_TIMETABLE.filter((slot) => slot.id !== 'slot-1');
  return WEEKDAY_TIMETABLE;
}
