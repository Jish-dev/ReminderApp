import { useState } from 'react';
import { ArrowLeft, Check, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SUNDAY_TIMETABLE, WEEKDAY_TIMETABLE } from '../data/defaultTimetable';
import { loadCustomTimetable, saveCustomTimetable } from '../services/customTimetable';
import type { TimetableSlot } from '../types/planner';

function cloneSlots(slots: TimetableSlot[]): TimetableSlot[] {
  return slots.map((slot) => ({ ...slot }));
}

export function CustomTimetable() {
  const saved = loadCustomTimetable();
  const [weekday, setWeekday] = useState<TimetableSlot[]>(() => cloneSlots(saved.weekday.length ? saved.weekday : WEEKDAY_TIMETABLE));
  const [sunday, setSunday] = useState<TimetableSlot[]>(() => cloneSlots(saved.sunday.length ? saved.sunday : SUNDAY_TIMETABLE));
  const [savedMessage, setSavedMessage] = useState('');

  function updateSlot(
    kind: 'weekday' | 'sunday',
    index: number,
    field: 'timeRange' | 'activity' | 'durationMinutes',
    value: string,
  ) {
    const update = (slots: TimetableSlot[]) => slots.map((slot, slotIndex) => {
      if (slotIndex !== index) return slot;
      if (field === 'durationMinutes') return { ...slot, durationMinutes: Math.max(5, Number(value) || 5) };
      return { ...slot, [field]: value };
    });
    if (kind === 'weekday') setWeekday((slots) => update(slots));
    else setSunday((slots) => update(slots));
  }

  function save() {
    saveCustomTimetable({ weekday, sunday });
    setSavedMessage('Your timetable has been saved.');
  }

  function reset() {
    setWeekday(cloneSlots(WEEKDAY_TIMETABLE));
    setSunday(cloneSlots(SUNDAY_TIMETABLE));
    saveCustomTimetable({ weekday: cloneSlots(WEEKDAY_TIMETABLE), sunday: cloneSlots(SUNDAY_TIMETABLE) });
    setSavedMessage('Default timetable restored.');
  }

  const renderSlots = (kind: 'weekday' | 'sunday', slots: TimetableSlot[]) => (
    <div className="space-y-2.5">
      {slots.map((slot, index) => (
        <div key={slot.id} className="rounded-2xl border border-slate-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          <label className="block">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">Session name</span>
            <input
              value={slot.activity}
              onChange={(event) => updateSlot(kind, index, 'activity', event.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-bold outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-800"
            />
          </label>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <label>
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">Time</span>
              <input
                value={slot.timeRange}
                onChange={(event) => updateSlot(kind, index, 'timeRange', event.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-semibold outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-800"
              />
            </label>
            <label>
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">Minutes</span>
              <input
                type="number"
                min={5}
                value={slot.durationMinutes}
                onChange={(event) => updateSlot(kind, index, 'durationMinutes', event.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-semibold outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-800"
              />
            </label>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <Link to="/settings" className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900">
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-orange-600">Personal schedule</p>
          <h1 className="mt-1 text-[26px] font-extrabold text-slate-950 dark:text-slate-100">Create your timetable</h1>
        </div>
      </div>

      <section className="space-y-3">
        <h2 className="flex items-center gap-2 text-sm font-extrabold"><Clock className="h-4 w-4 text-emerald-700" /> Monday – Saturday</h2>
        {renderSlots('weekday', weekday)}
      </section>

      <section className="space-y-3">
        <h2 className="flex items-center gap-2 text-sm font-extrabold"><Clock className="h-4 w-4 text-[#A86A45]" /> Sunday</h2>
        {renderSlots('sunday', sunday)}
      </section>

      {savedMessage && <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">{savedMessage}</p>}
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={reset} className="rounded-2xl border border-slate-200 py-3 text-sm font-bold text-slate-700 dark:border-slate-700 dark:text-slate-300">Reset default</button>
        <button type="button" onClick={save} className="flex items-center justify-center gap-2 rounded-2xl bg-slate-950 py-3 text-sm font-extrabold text-white dark:bg-emerald-600">
          <Check className="h-4 w-4" /> Save timetable
        </button>
      </div>
    </div>
  );
}
