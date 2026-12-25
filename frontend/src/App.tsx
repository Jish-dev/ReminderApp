import { useState, useEffect, type FormEvent } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AppLayout } from './layouts/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { DailyMission } from './pages/DailyMission';
import { StudyCalendar } from './pages/StudyCalendar';
import { Timetable } from './pages/Timetable';
import { CustomTimetable } from './pages/CustomTimetable';
import { Syllabus } from './pages/Syllabus';
import { Settings } from './pages/Settings';
import { MissionProgressStore } from './types/planner';
import { getOrCreateDayProgress, loadStore, saveStore } from './services/storage';
import { loadReminderSettings, saveReminderSettings, showReminderNotification } from './services/reminders';
import { createLocalAccount, getLocalAccount, isAuthenticated, signIn } from './services/auth';
import { SyllabusImportModal } from './components/SyllabusImportModal';
import { importSyllabusPdf, loadNormalizedSyllabus, replaceImportedSyllabus, type NormalizedSyllabus } from './services/syllabusImport';
import { generatePlannerDaysFromSyllabus } from './services/syllabusPlanner';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const [store, setStore] = useState<MissionProgressStore>(() => loadStore());
  const [authenticated, setAuthenticated] = useState(() => isAuthenticated());
  const [authMode] = useState<'create' | 'sign-in'>(() => (getLocalAccount() ? 'sign-in' : 'create'));
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [showFirstSyllabus, setShowFirstSyllabus] = useState(false);

  useEffect(() => {
    const applySyllabus = (event?: Event) => {
      const customEvent = event as CustomEvent<NormalizedSyllabus | null> | undefined;
      const syllabus = customEvent && 'detail' in customEvent ? customEvent.detail : loadNormalizedSyllabus();
      setStore((current) => ({
        ...current,
        plannerDays: syllabus ? generatePlannerDaysFromSyllabus(syllabus) : current.plannerDays,
        importedFileName: syllabus?.fileName,
        lastImportedAt: syllabus?.importedAt,
      }));
    };

    applySyllabus();
    window.addEventListener('mission-syllabus-change', applySyllabus);

    if (!loadNormalizedSyllabus()) {
      void fetch('/Police Constable-corrected.pdf')
        .then((response) => {
          if (!response.ok) throw new Error('Unable to load the bundled syllabus.');
          return response.arrayBuffer();
        })
        .then((buffer) => importSyllabusPdf(new File([buffer], 'Police Constable-corrected.pdf', { type: 'application/pdf' })))
        .then((syllabus) => replaceImportedSyllabus(syllabus))
        .catch((error) => console.error('Failed to load bundled syllabus:', error));
    }

    return () => window.removeEventListener('mission-syllabus-change', applySyllabus);
  }, []);

  useEffect(() => {
    saveStore(store);
  }, [store]);

  useEffect(() => {
    const checkReminders = () => {
      const settings = loadReminderSettings();
      const now = new Date();
      const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const today = now.toISOString().split('T')[0];

      if (settings.morningEnabled && time === settings.morningTime && settings.morningLastNotifiedDate !== today) {
        showReminderNotification('Mission Khaki — Morning reminder', 'Your study mission is ready. Start your day with a focused session.');
        saveReminderSettings({ ...settings, morningLastNotifiedDate: today });
      }

      if (settings.eveningEnabled && time === settings.eveningTime && settings.eveningLastNotifiedDate !== today) {
        showReminderNotification('Mission Khaki — Evening reminder', 'Review today’s progress and complete your remaining study sessions.');
        saveReminderSettings({ ...settings, eveningLastNotifiedDate: today });
      }
    };

    checkReminders();
    const timer = window.setInterval(checkReminders, 30000);
    return () => window.clearInterval(timer);
  }, []);

  function handleToggleSlot(dayNumber: number, slotId: string, duration: number) {
    setStore((prev) => {
      const current = getOrCreateDayProgress(prev, dayNumber);
      const exists = current.completedSlotIds.includes(slotId);
      const completedSlotIds = exists
        ? current.completedSlotIds.filter((id) => id !== slotId)
        : [...current.completedSlotIds, slotId];
      const actualMinutes = Math.max(0, current.actualMinutes + (exists ? -duration : duration));

      return {
        ...prev,
        progressByDay: {
          ...prev.progressByDay,
          [dayNumber]: { ...current, completedSlotIds, actualMinutes },
        },
      };
    });
  }

  function handleMarkComplete(dayNumber: number) {
    setStore((prev) => {
      const current = getOrCreateDayProgress(prev, dayNumber);
      const isCompleted = !current.isCompleted;
      return {
        ...prev,
        progressByDay: {
          ...prev.progressByDay,
          [dayNumber]: {
            ...current,
            isCompleted,
            completedAt: isCompleted ? new Date().toISOString() : undefined,
          },
        },
      };
    });
  }

  async function handleAuthSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAuthError('');

    if (!authEmail.trim() || !authPassword) {
      setAuthError('Enter your email and password.');
      return;
    }

    if (authMode === 'create') {
      if (!authName.trim()) {
        setAuthError('Enter your name.');
        return;
      }
      if (authPassword.length < 6) {
        setAuthError('Password must be at least 6 characters.');
        return;
      }
      await createLocalAccount(authName, authEmail, authPassword);
      setAuthenticated(true);
      return;
    }

    const account = await signIn(authEmail, authPassword);
    if (!account) {
      setAuthError('Incorrect email or password.');
      return;
    }
    setAuthenticated(true);
  }

  if (!authenticated) {
    const account = getLocalAccount();
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4 dark:bg-slate-950">
        <div className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-700 text-xl font-black text-white shadow-lg">
            MK
          </div>
          <p className="mt-5 text-center text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
            Kerala PSC CPO
          </p>
          <h1 className="mt-1 text-center text-2xl font-extrabold text-slate-950 dark:text-slate-100">
            {account ? 'Welcome back' : 'Create your account'}
          </h1>

          <form className="mt-5 space-y-3" onSubmit={handleAuthSubmit}>
            {!account && (
              <label className="block">
                <span className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">Name</span>
                <input
                  type="text"
                  value={authName}
                  onChange={(event) => setAuthName(event.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  autoComplete="name"
                />
              </label>
            )}
            <label className="block">
              <span className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">Email</span>
              <input
                type="email"
                value={authEmail}
                onChange={(event) => setAuthEmail(event.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                autoComplete="email"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">Password</span>
              <input
                type="password"
                value={authPassword}
                onChange={(event) => setAuthPassword(event.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                autoComplete={account ? 'current-password' : 'new-password'}
              />
            </label>
            {authError && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 dark:bg-red-950/30 dark:text-red-300">
                {authError}
              </p>
            )}
            <button type="submit" className="w-full rounded-xl bg-emerald-700 px-4 py-3 text-sm font-extrabold text-white shadow-lg shadow-emerald-700/20">
              {account ? 'Sign in' : 'Create account'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<AppLayout />}>
            <Route
              path="/"
              element={
                <Dashboard
                  store={store}
                  onToggleSlot={handleToggleSlot}
                />
              }
            />
            <Route
              path="/mission"
              element={
                <DailyMission
                  store={store}
                  onToggleSlot={handleToggleSlot}
                  onMarkComplete={handleMarkComplete}
                />
              }
            />
            <Route
              path="/mission/:dayParam"
              element={
                <DailyMission
                  store={store}
                  onToggleSlot={handleToggleSlot}
                  onMarkComplete={handleMarkComplete}
                />
              }
            />
            <Route path="/calendar" element={<StudyCalendar store={store} />} />
            <Route path="/timetable" element={<Timetable />} />
            <Route path="/custom-timetable" element={<CustomTimetable />} />
            <Route path="/syllabus" element={<Syllabus />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
      {showFirstSyllabus && <SyllabusImportModal firstStart onClose={() => setShowFirstSyllabus(false)} />}
    </>
  );
}