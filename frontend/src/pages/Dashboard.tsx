import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bell, Bike, Droplets, Footprints, Target, Timer } from 'lucide-react';
import { MissionProgressStore } from '../types/planner';
import { findCurrentMissionDay, getOrCreateDayProgress } from '../services/storage';
import { getTimetableForDay } from '../data/defaultTimetable';
import { loadReminderSettings } from '../services/reminders';

interface Props {
  store: MissionProgressStore;
  onToggleSlot: (dayNumber: number, slotId: string, duration: number) => void;
}

export function Dashboard({ store, onToggleSlot }: Props) {
  const [reminderEnabled, setReminderEnabled] = useState(() => {
    const reminder = loadReminderSettings();
    return Boolean(reminder.morningEnabled && reminder.eveningEnabled);
  });

  useEffect(() => {
    const updateReminderVisibility = () => {
      const reminder = loadReminderSettings();
      setReminderEnabled(Boolean(reminder.morningEnabled && reminder.eveningEnabled));
    };

    window.addEventListener('storage', updateReminderVisibility);
    window.addEventListener('mission-reminder-change', updateReminderVisibility);
    updateReminderVisibility();

    return () => {
      window.removeEventListener('storage', updateReminderVisibility);
      window.removeEventListener('mission-reminder-change', updateReminderVisibility);
    };
  }, []);

  const todayMission = findCurrentMissionDay(store.plannerDays);
  const progress = getOrCreateDayProgress(store, todayMission.dayNumber);
  const timetable = getTimetableForDay(todayMission.weekday, todayMission.dayNumber);

  const now = new Date();
  const dateLabel = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const monday = new Date(now);
  monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  const weekDays = Array.from({ length: 7 }, (_, index) => {
    const day = new Date(monday);
    day.setDate(monday.getDate() + index);
    return day;
  });
  const icons = [Droplets, Bike, Timer, Footprints, Droplets, Bike];
  const completedCount = timetable.filter((slot) => progress.completedSlotIds.includes(slot.id)).length;
  const progressPercent = timetable.length ? Math.round((completedCount / timetable.length) * 100) : 0;
  const completedMinutes = timetable
    .filter((slot) => progress.completedSlotIds.includes(slot.id))
    .reduce((total, slot) => total + slot.durationMinutes, 0);

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
            Today · 154-day study plan
          </p>
          <h2 className="mt-1 text-[22px] font-extrabold tracking-tight text-slate-950 dark:text-slate-100">
            {dateLabel}
          </h2>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-sm font-extrabold text-emerald-700 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-emerald-400">
          {String(todayMission.dayNumber).padStart(2, '0')}
        </span>
      </div>

      <div className="grid grid-cols-7 gap-1.5">
        {weekDays.map((day) => {
          const isSelected = day.toDateString() === now.toDateString();
          return (
            <div key={day.toISOString()} className="flex flex-col items-center gap-2">
              <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                {day.toLocaleDateString('en-US', { weekday: 'narrow' })}
              </span>
              <button
                type="button"
                className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold transition ${
                  isSelected
                    ? 'bg-slate-950 text-white shadow-md dark:bg-emerald-600'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {day.getDate()}
              </button>
            </div>
          );
        })}
      </div>

      <section
        className="overflow-hidden rounded-[34px] bg-[#194F45] px-5 pb-6 pt-5 text-white shadow-[0_12px_30px_rgba(23,56,45,0.16)]"
        aria-label="Today's mission summary"
      >
        <div className="flex items-start justify-between">
          <div className="min-w-0 pr-3">
            <h3 className="text-[54px] font-black leading-[0.95] tracking-tight">
              Day {todayMission.dayNumber}
            </h3>
            <p className="mt-3 truncate text-[20px] font-bold leading-tight text-white/95">
              {todayMission.mainSubject}, {todayMission.phase.toLowerCase()}
            </p>
          </div>
          <div
            className="relative flex h-[116px] w-[116px] shrink-0 items-center justify-center rounded-full"
            style={{
              background: `conic-gradient(#EBC35A ${progressPercent * 3.6}deg, rgba(0,0,0,0.12) 0deg)`,
            }}
            aria-label={`${progressPercent}% mission progress`}
          >
            <div className="absolute inset-[13px] rounded-full bg-[#194F45] shadow-[inset_0_0_0_10px_rgba(0,0,0,0.10)]" />
            <div className="relative flex flex-col items-center">
              <span className="text-[38px] font-black leading-none">{progressPercent}%</span>
              <span className="mt-1 text-[16px] font-bold leading-none text-white/90">done</span>
            </div>
            {progressPercent === 0 && (
              <span className="absolute right-[9px] top-[7px] h-3 w-3 rounded-full bg-[#F3C95B]" />
            )}
          </div>
        </div>

        <div className="mt-9 flex items-end justify-between gap-3">
          <p className="text-[21px] font-black">Sessions</p>
          <p className="text-[21px] font-black">{completedCount} of {timetable.length}</p>
        </div>
        <div className="mt-5 grid grid-cols-7 gap-2">
          {timetable.slice(0, 7).map((slot, index) => {
            const done = progress.completedSlotIds.includes(slot.id);
            return (
              <div
                key={slot.id}
                className={`h-14 rounded-2xl border-[3px] border-transparent bg-[#2B6961] ${
                  index === completedCount && !done ? 'border-[#F4CA5B]' : done ? 'border-[#F4CA5B] bg-[#4C7B6E]' : ''
                }`}
              >
                {done && (
                  <span className="flex h-full items-center justify-center text-sm font-black text-[#F4CA5B]">✓</span>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex items-end justify-between gap-4">
          <div className="flex items-end gap-2">
            <span className="text-[44px] font-black leading-none">{completedMinutes}</span>
            <span className="pb-1 text-[20px] font-bold text-white/80">minutes studied</span>
          </div>
          <div className="flex items-end gap-2 text-right">
            <span className="text-[44px] font-black leading-none">{todayMission.plannedMinutes}</span>
            <span className="max-w-[98px] pb-1 text-[18px] font-bold leading-tight text-white/80">minutes planned</span>
          </div>
        </div>
      </section>

      {!reminderEnabled && (
        <Link
          to="/settings#reminder"
          className="flex w-full items-center gap-3 rounded-2xl border border-amber-100 bg-amber-50 px-4 py-3.5 text-left transition hover:border-amber-200 hover:bg-amber-100/70 dark:border-amber-950 dark:bg-amber-950/20 dark:hover:bg-amber-950/30"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
            <Bell className="h-5 w-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-extrabold text-slate-900 dark:text-slate-100">Daily reminder</span>
            <span className="mt-0.5 block text-[11px] text-slate-500 dark:text-slate-400">
              Set a time and stay consistent
            </span>
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
        </Link>
      )}

      <div className="flex items-center justify-between">
        <h3 className="text-lg font-extrabold text-slate-950 dark:text-slate-100">Daily routine</h3>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{todayMission.phase}</span>
      </div>

      <div className="space-y-2.5">
        {timetable.map((slot, index) => {
          const done = progress.completedSlotIds.includes(slot.id);
          const Icon = icons[index % icons.length];
          return (
            <button
              key={slot.id}
              type="button"
              onClick={() => onToggleSlot(todayMission.dayNumber, slot.id, slot.durationMinutes)}
              className="flex w-full items-center gap-3 rounded-2xl border border-slate-100 bg-white px-3 py-3 text-left shadow-[0_2px_12px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900"
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${
                  done
                    ? 'border-orange-500 bg-orange-500 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                {done ? <span className="text-sm">✓</span> : <Icon className="h-4 w-4" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block truncate text-sm font-extrabold ${done ? 'text-slate-400 line-through' : 'text-slate-900 dark:text-slate-100'}`}>
                  {slot.activity}
                </span>
                <span className="mt-0.5 block text-[11px] text-slate-400 dark:text-slate-500">
                  Mission day · {todayMission.date}
                </span>
              </span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                <span className="text-sm">•••</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}