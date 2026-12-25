import { Clock, CalendarDays } from 'lucide-react';
import { SUNDAY_TIMETABLE, WEEKDAY_TIMETABLE } from '../data/defaultTimetable';

export function Timetable() {
  const ScheduleCard = ({ title, subtitle, slots, sunday = false }: {
    title: string;
    subtitle: string;
    slots: typeof WEEKDAY_TIMETABLE;
    sunday?: boolean;
  }) => (
    <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className={`flex items-center gap-3 px-4 py-4 ${sunday ? 'bg-[#FFE8D2] dark:bg-orange-950/40' : 'bg-slate-950 text-white dark:bg-emerald-700'}`}>
        <span className={`flex h-9 w-9 items-center justify-center rounded-full ${sunday ? 'bg-white/70 text-[#A86A45]' : 'bg-white/10 text-white'}`}>
          {sunday ? <CalendarDays className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
        </span>
        <div>
          <h2 className={`text-sm font-extrabold ${sunday ? 'text-slate-950 dark:text-orange-100' : ''}`}>{title}</h2>
          <p className={`mt-0.5 text-[11px] ${sunday ? 'text-slate-500 dark:text-orange-300' : 'text-white/65'}`}>{subtitle}</p>
        </div>
      </div>
      <div className="p-2">
        {slots.map((slot) => (
          <div key={slot.id} className="flex items-center justify-between rounded-xl px-3 py-3">
            <div>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{slot.activity}</p>
              <p className="mt-0.5 text-[11px] text-slate-400">{slot.timeRange}</p>
            </div>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {slot.durationMinutes}m
            </span>
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-orange-600 dark:text-orange-400">Study schedule</p>
        <h1 className="mt-1 text-[26px] font-extrabold text-slate-950 dark:text-slate-100">Timetable</h1>
      </div>
      <ScheduleCard title="Monday – Saturday" subtitle="270 minutes" slots={WEEKDAY_TIMETABLE} />
      <ScheduleCard title="Sunday revision" subtitle="420 minutes · Mock test" slots={SUNDAY_TIMETABLE} sunday />
    </div>
  );
}
