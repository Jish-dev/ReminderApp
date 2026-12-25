import { Link } from 'react-router-dom';
import { Check, ChevronRight } from 'lucide-react';
import { MissionProgressStore } from '../types/planner';
import { findCurrentMissionDay } from '../services/storage';

interface Props {
  store: MissionProgressStore;
}

export function StudyCalendar({ store }: Props) {
  const today = findCurrentMissionDay(store.plannerDays);

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-orange-600 dark:text-orange-400">
          Your journey
        </p>
        <h1 className="mt-1 text-[26px] font-extrabold text-slate-950 dark:text-slate-100">
          154-day study plan
        </h1>
        <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">
          {store.plannerDays.length} days · Built-in study plan
        </p>
      </div>

      <div className="grid grid-cols-7 gap-1.5 rounded-2xl border border-slate-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((label, index) => (
          <div key={`${label}-${index}`} className="text-center text-[10px] font-bold text-slate-400">
            {label}
          </div>
        ))}
        {store.plannerDays.slice(0, 28).map((day) => {
          const done = store.progressByDay[day.dayNumber]?.isCompleted;
          const selected = day.dayNumber === today.dayNumber;
          return (
            <Link
              key={day.dayNumber}
              to={`/mission/${day.dayNumber}`}
              className={`flex aspect-square items-center justify-center rounded-full text-[11px] font-bold ${
                selected
                  ? 'bg-slate-950 text-white dark:bg-emerald-600'
                  : done
                    ? 'bg-[#FFE8D2] text-[#A86A45] dark:bg-orange-950/40 dark:text-orange-300'
                    : 'text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              {done && !selected ? <Check className="h-3.5 w-3.5" /> : day.dayNumber}
            </Link>
          );
        })}
      </div>

      <div className="space-y-2.5">
        {store.plannerDays.slice(0, 12).map((day) => (
          <Link
            key={day.dayNumber}
            to={`/mission/${day.dayNumber}`}
            className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-xs font-extrabold ${
                day.dayNumber === today.dayNumber
                  ? 'bg-slate-950 text-white dark:bg-emerald-600'
                  : 'bg-[#FFE8D2] text-[#A86A45] dark:bg-orange-950/40 dark:text-orange-300'
              }`}
            >
              {String(day.dayNumber).padStart(2, '0')}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-extrabold text-slate-900 dark:text-slate-100">
                {day.mainSubject}
              </p>
              <p className="mt-0.5 truncate font-malayalam text-[11px] text-slate-400">
                {day.mainTopic}
              </p>
            </div>
            <ChevronRight className="h-4 w-4 text-slate-300" />
          </Link>
        ))}
      </div>
    </div>
  );
}