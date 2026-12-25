import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bell, Bike, Droplets, Footprints, Plus, Target, Timer, Upload } from 'lucide-react';
import { MissionProgressStore, PlannerDay } from '../types/planner';
import { findCurrentMissionDay, getOrCreateDayProgress } from '../services/storage';
import { getTimetableForDay } from '../data/defaultTimetable';
import { ExcelImportModal } from '../components/ExcelImportModal';
import { loadReminderSettings } from '../services/reminders';

interface Props {
  store: MissionProgressStore;
  onImportPlanner: (days: PlannerDay[], fileName: string) => void;
  onToggleSlot: (dayNumber: number, slotId: string, duration: number) => void;
}

export function Dashboard({ store, onImportPlanner, onToggleSlot }: Props) {
  const [showImport, setShowImport] = useState(false);
  const [reminderEnabled, setReminderEnabled] = useState(
    () => {
      const reminder = loadReminderSettings();
      return Boolean(reminder.morningEnabled && reminder.eveningEnabled);
    },
  );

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
  const timetable = getTimetableForDay(todayMission.weekday);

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
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">Today</p>
          <h2 className="mt-1 text-[22px] font-extrabold tracking-tight text-slate-950 dark:text-slate-100">{dateLabel}</h2>
        </div>
        <button
          onClick={() => setShowImport(true)}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          aria-label="Import planner"
          title="Import Excel planner"
        >
          <Upload className="h-4 w-4" />
        </button>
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
        className="overflow-hidden rounded-2xl border border-emerald-100 bg-[#17382D] text-white shadow-[0_10px_30px_rgba(23,56,45,0.16)] dark:border-emerald-900"
        aria-label="Today's mission summary"
      >
        <div className="p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-100">
                <Target className="h-3.5 w-3.5" />
                Day {String(todayMission.dayNumber).padStart(2, '0')}
              </div>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-100/60">
                Today’s Mission
              </p>
              <h3 className="mt-1 font-malayalam text-[15px] font-extrabold leading-snug">
                {todayMission.mainTopic}
              </h3>
            </div>
            <div
              className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(var(--festival-accent, #F5C79A) ${progressPercent * 3.6}deg, rgba(255,255,255,0.14) 0deg)`,
              }}
              aria-label={`${progressPercent}% mission progress`}
            >
              <div className="flex h-[64px] w-[64px] flex-col items-center justify-center rounded-full bg-[#17382D]">
                <span className="text-lg font-extrabold leading-none">{progressPercent}%</span>
                <span className="mt-1 text-[8px] font-bold uppercase tracking-[0.12em] text-emerald-100/60">Done</span>
              </div>
            </div>
          </div>
          <p className="mt-3 text-xs text-emerald-100/70">
            {todayMission.mainSubject} · {todayMission.phase}
          </p>
        </div>

        <div className="grid grid-cols-3 border-t border-white/10 bg-white/[0.04]">
          <div className="px-4 py-3 text-center">
            <p className="text-sm font-extrabold">{completedCount}/{timetable.length}</p>
            <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-wide text-emerald-100/50">Sessions</p>
          </div>
          <div className="border-x border-white/10 px-4 py-3 text-center">
            <p className="text-sm font-extrabold">{completedMinutes}</p>
            <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-wide text-emerald-100/50">Minutes</p>
          </div>
          <div className="px-4 py-3 text-center">
            <p className="text-sm font-extrabold">{todayMission.plannedMinutes}</p>
            <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-wide text-emerald-100/50">Planned</p>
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
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${
                done
                  ? 'border-orange-500 bg-orange-500 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
              }`}>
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

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setShowImport(true)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#A86A45] text-white shadow-lg"
          aria-label="Add routine"
        >
          <Plus className="h-5 w-5" />
        </button>
      </div>

      {showImport && (
        <ExcelImportModal
          onClose={() => setShowImport(false)}
          onImport={(days, fileName) => onImportPlanner(days, fileName)}
        />
      )}
    </div>
  );
}
