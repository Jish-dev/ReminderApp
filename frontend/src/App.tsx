import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AppLayout } from './layouts/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { DailyMission } from './pages/DailyMission';
import { StudyCalendar } from './pages/StudyCalendar';
import { Timetable } from './pages/Timetable';
import { Syllabus } from './pages/Syllabus';
import { Settings } from './pages/Settings';
import { MissionProgressStore, PlannerDay } from './types/planner';
import { getOrCreateDayProgress, loadStore, saveStore } from './services/storage';
import { loadReminderSettings, saveReminderSettings, showReminderNotification } from './services/reminders';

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

  function handleImportPlanner(days: PlannerDay[], fileName: string) {
    setStore((prev) => ({
      ...prev,
      plannerDays: days,
      importedFileName: fileName,
      lastImportedAt: new Date().toISOString(),
    }));
  }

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

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<AppLayout />}>
          <Route
            path="/"
            element={
              <Dashboard
                store={store}
                onImportPlanner={handleImportPlanner}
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
          <Route path="/syllabus" element={<Syllabus />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
