import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Clock } from 'lucide-react';
import { MissionProgressStore } from '../types/planner';
import { findCurrentMissionDay, getOrCreateDayProgress } from '../services/storage';
import { getTimetableForDay } from '../data/defaultTimetable';

interface Props {
  store: MissionProgressStore;
  onToggleSlot: (dayNumber: number, slotId: string, duration: number) => void;
  onMarkComplete: (dayNumber: number) => void;
}

export function DailyMission({ store, onToggleSlot, onMarkComplete }: Props) {
  const { dayParam } = useParams();

  const fallback = findCurrentMissionDay(store.plannerDays);
  const dayNumber = dayParam ? parseInt(dayParam, 10) : fallback.dayNumber;
  const mission = store.plannerDays.find((day) => day.dayNumber === dayNumber) ?? fallback;
  const progress = getOrCreateDayProgress(store, mission.dayNumber);
  const timetable = getTimetableForDay(mission.weekday, mission.dayNumber);
  const completed = timetable.filter((slot) => progress.completedSlotIds.includes(slot.id)).length;
  const percent = timetable.length ? Math.round((completed / timetable.length) * 100) : 0;
  const prevDay = mission.dayNumber > 1 ? mission.dayNumber - 1 : null;
  const nextDay = mission.dayNumber < store.plannerDays.length ? mission.dayNumber + 1 : null;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        {prevDay ? (
          <Link to={`/mission/${prevDay}`} className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        ) : (
          <span />
        )}
        <div className="text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-orange-600 dark:text-orange-400">
            Daily mission · 154-day study plan
          </p>
          <h1 className="mt-1 text-lg font-extrabold text-slate-950 dark:text-slate-100">
            Day {String(mission.dayNumber).padStart(2, '0')}
          </h1>
        </div>
        {nextDay ? (
          <Link to={`/mission/${nextDay}`} className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : (
          <span />
        )}
      </div>

      <section className="overflow-hidden rounded-3xl border border-emerald-100 bg-[#17382D] p-5 text-white shadow-[0_10px_30px_rgba(23,56,45,0.16)] dark:border-emerald-900">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-100">
            {mission.mainSubject}
          </span>
          <span className="text-xs font-semibold text-emerald-100/80">
            {mission.marks ? `${mission.marks} marks` : `${percent}%`}
          </span>
        </div>
        {mission.priority && (
          <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-200">
            {mission.priority}
          </p>
        )}
        <h2 className="mt-2 whitespace-pre-line font-malayalam text-xl font-extrabold leading-snug">{mission.mainTopic}</h2>
        <p className="mt-2 text-xs text-white/75">
          {mission.date} · {mission.phase} · {mission.plannedMinutes} minutes
        </p>
        <div className="mt-4 h-1.5 rounded-full bg-white/20">
          <div className="h-full rounded-full bg-[#FFD7B5] transition-all" style={{ width: `${percent}%` }} />
        </div>
      </section>

      <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-sm font-extrabold text-slate-950 dark:text-slate-100">Today&apos;s objectives</h3>
        <div className="mt-3 space-y-2.5 text-xs">
          <p className="rounded-xl bg-slate-50 px-3 py-2.5 font-malayalam text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {mission.mainTopic}
          </p>
          <p className="rounded-xl bg-slate-50 px-3 py-2.5 font-malayalam text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            Maths / Backlog: {mission.mathsOrBacklog || '—'}
          </p>
          <p className="rounded-xl bg-slate-50 px-3 py-2.5 font-malayalam text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            Language / PYQ: {mission.languageTopic || mission.languageOrPyq || '—'}
          </p>
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-slate-950 dark:text-slate-100">Study sessions</h3>
          <span className="text-xs font-semibold text-slate-400">{completed}/{timetable.length}</span>
        </div>
        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          {timetable.map((slot) => {
            const done = progress.completedSlotIds.includes(slot.id);
            return (
              <button
                key={slot.id}
                type="button"
                onClick={() => onToggleSlot(mission.dayNumber, slot.id, slot.durationMinutes)}
                className="flex w-full items-center gap-3 border-b border-slate-100 px-4 py-3.5 text-left last:border-b-0 dark:border-slate-800"
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
                    done ? 'border-[#A86A45] bg-[#A86A45] text-white' : 'border-slate-300 text-transparent dark:border-slate-600'
                  }`}
                >
                  {done && <Check className="h-4 w-4" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block truncate text-sm font-bold ${done ? 'text-slate-400 line-through' : 'text-slate-800 dark:text-slate-200'}`}>
                    {slot.activity}
                  </span>
                  <span className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-400">
                    <Clock className="h-3 w-3" />
                    {slot.timeRange}
                  </span>
                </span>
                <span className="text-xs font-bold text-slate-500">{slot.durationMinutes}m</span>
              </button>
            );
          })}
        </div>
      </section>

      <button
        type="button"
        onClick={() => onMarkComplete(mission.dayNumber)}
        className={`flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-extrabold ${
          progress.isCompleted ? 'bg-[#FFE8D2] text-[#A86A45] dark:bg-orange-950/40' : 'bg-slate-950 text-white dark:bg-emerald-600'
        }`}
      >
        <CheckCircle2 className="h-4 w-4" />
        {progress.isCompleted ? 'Mission completed' : 'Complete mission'}
      </button>
    </div>
  );
}