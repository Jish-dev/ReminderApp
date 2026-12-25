import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Clock, FileText, LogOut, Moon, Sun, Trash2, User } from 'lucide-react';
import { clearImportedSyllabus, loadImportedSyllabus } from '../services/syllabusImport';
import { SyllabusImportModal } from '../components/SyllabusImportModal';
import {
  loadReminderSettings,
  requestReminderPermission,
  saveReminderSettings,
  ReminderSettings,
} from '../services/reminders';
import { getLocalAccount, signOut } from '../services/auth';

export function Settings() {
  const [theme, setTheme] = useState<'light' | 'dark'>(
    localStorage.getItem('mission-theme') === 'dark' ? 'dark' : 'light',
  );
  const [reminder, setReminder] = useState<ReminderSettings>(() => loadReminderSettings());
  const [message, setMessage] = useState('');
  const [showSyllabusImport, setShowSyllabusImport] = useState(false);
  const [customSyllabus, setCustomSyllabus] = useState(() => loadImportedSyllabus());
  const account = getLocalAccount();
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('mission-theme', theme);
  }, [theme]);

  useEffect(() => {
    saveReminderSettings(reminder);
    window.dispatchEvent(new CustomEvent('mission-reminder-change'));
  }, [reminder]);

  useEffect(() => {
    if (window.location.hash !== '#reminder') return;
    requestAnimationFrame(() => {
      document.getElementById('reminder')?.scrollIntoView({ block: 'start' });
    });
  }, []);

  function changeTheme(nextTheme: 'light' | 'dark') {
    setTheme(nextTheme);
    window.dispatchEvent(new CustomEvent('mission-theme-change', { detail: nextTheme }));
  }

  async function toggleReminder(type: 'morning' | 'evening') {
    const enabledKey = type === 'morning' ? 'morningEnabled' : 'eveningEnabled';
    if (reminder[enabledKey]) {
      setReminder((current) => ({ ...current, [enabledKey]: false }));
      setMessage(`${type === 'morning' ? 'Morning' : 'Evening'} reminder turned off.`);
      return;
    }

    const permission = await requestReminderPermission();
    if (permission !== 'granted') {
      setMessage('Notification permission was not granted.');
      return;
    }

    setReminder((current) => ({ ...current, [enabledKey]: true }));
    setMessage(`${type === 'morning' ? 'Morning' : 'Evening'} reminder enabled.`);
  }

  function resetAppData() {
    if (!window.confirm('Reset all study progress and reminder settings?')) return;
    localStorage.removeItem('mission_khaki_daily_v1');
    localStorage.removeItem('mission_khaki_morning_reminder');
    localStorage.removeItem('mission_khaki_custom_syllabus');
    localStorage.removeItem('mission_khaki_study_time');
    localStorage.removeItem('mission_khaki_custom_timetable');
    clearImportedSyllabus();
    window.location.href = '/';
  }

  function handleSignOut() {
    signOut();
    window.location.href = '/';
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-orange-600 dark:text-orange-400">Preferences</p>
        <h1 className="mt-1 text-[26px] font-extrabold text-slate-950 dark:text-slate-100">Settings</h1>
      </div>

      <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">Appearance</h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Choose a theme for Mission Khaki.</p>
        <p className="mt-2 rounded-lg bg-emerald-50 px-3 py-2 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">
          Special themes apply automatically on festivals and national days.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => changeTheme('light')}
            className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
              theme === 'light'
                ? 'border-[#A86A45] bg-[#FFE8D2] text-[#A86A45] dark:bg-orange-950/40 dark:text-orange-300'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-emerald-600 shadow-sm dark:bg-slate-800">
              <Sun className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold">Light</p>
              <p className="text-xs opacity-70">Bright and clean</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => changeTheme('dark')}
            className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
              theme === 'dark'
                ? 'border-[#A86A45] bg-[#FFE8D2] text-[#A86A45] dark:bg-orange-950/40 dark:text-orange-300'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <Moon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold">Dark</p>
              <p className="text-xs opacity-70">Easy for night study</p>
            </div>
          </button>
        </div>

      </section>

      <Link to="/custom-timetable" className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">Create your own timetable</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Change the whole study schedule.</p>
          </div>
        </div>
      </Link>

      {account && (
        <section className="rounded-2xl border border-slate-100 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
              <User className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">Account</h2>
              <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">{account.name} · {account.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </section>
      )}

      <section className="rounded-2xl border border-slate-100 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFE8D2] text-[#A86A45]"><FileText className="h-5 w-5" /></div>
          <div className="min-w-0 flex-1">
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">Syllabus</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {customSyllabus ? `${customSyllabus.fileName} · ${customSyllabus.pageCount} pages` : 'Police Constable syllabus'}
            </p>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <button type="button" onClick={() => setShowSyllabusImport(true)} className="rounded-lg bg-emerald-700 px-3.5 py-2 text-sm font-semibold text-white">
            {customSyllabus ? 'Change PDF' : 'Add PDF'}
          </button>
          {customSyllabus && (
            <button type="button" onClick={() => { clearImportedSyllabus(); setCustomSyllabus(null); setMessage('Syllabus removed.'); }} className="rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-300">
              Remove
            </button>
          )}
        </div>
      </section>

      <section
        id="reminder"
        className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
            <Bell className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">Reminders</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Notifications while this app is open.
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-2.5">
          {([
            { type: 'morning' as const, label: 'Morning reminder', enabled: reminder.morningEnabled, time: reminder.morningTime, timeKey: 'morningTime' as const },
            { type: 'evening' as const, label: 'Evening reminder', enabled: reminder.eveningEnabled, time: reminder.eveningTime, timeKey: 'eveningTime' as const },
          ]).map((item) => (
            <div key={item.type} className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
              <div className="flex items-center justify-between">
                <label htmlFor={`${item.type}-reminder-time`} className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  {item.label}
                </label>
                <button
                  type="button"
                  role="switch"
                  aria-checked={item.enabled}
                  onClick={() => toggleReminder(item.type)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    item.enabled ? 'bg-emerald-600' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition ${
                      item.enabled ? 'left-6' : 'left-1'
                    }`}
                  />
                </button>
              </div>
              <input
                id={`${item.type}-reminder-time`}
                type="time"
                value={item.time}
                onChange={(event) => setReminder((current) => ({ ...current, [item.timeKey]: event.target.value }))}
                className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
          ))}
        </div>
        {message && <p className="mt-3 text-xs text-emerald-700 dark:text-emerald-400">{message}</p>}
      </section>

      <section className="rounded-2xl border border-red-200 bg-white p-5 dark:border-red-950 dark:bg-slate-900">
        <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">Data</h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Remove your study progress and reminder settings.
        </p>
        <button
          type="button"
          onClick={resetAppData}
          className="mt-4 inline-flex items-center gap-2 rounded-lg border border-red-200 px-3.5 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/30"
        >
          <Trash2 className="h-4 w-4" />
          Reset app data
        </button>
      </section>

      {showSyllabusImport && (
        <SyllabusImportModal
          onClose={() => setShowSyllabusImport(false)}
          onImport={(syllabus) => setCustomSyllabus(syllabus)}
        />
      )}

    </div>
  );
}
