import { useState, useEffect } from 'react';
import { Bell, BellOff, Clock } from 'lucide-react';
import {
  loadReminderSettings,
  saveReminderSettings,
  requestReminderPermission,
  showMorningNotification,
  ReminderSettings,
} from '../services/reminders';

interface Props {
  dayNumber: number;
  topic: string;
}

export function MorningReminderCard({ dayNumber, topic }: Props) {
  const [settings, setSettings] = useState<ReminderSettings>(() => loadReminderSettings());
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    saveReminderSettings(settings);
  }, [settings]);

  useEffect(() => {
    if (!settings.enabled) return;

    const timer = setInterval(() => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const today = now.toISOString().split('T')[0];

      if (`${hh}:${mm}` === settings.time && settings.lastNotifiedDate !== today) {
        showMorningNotification(dayNumber, topic);
        setSettings((prev) => ({ ...prev, lastNotifiedDate: today }));
      }
    }, 30000);

    return () => clearInterval(timer);
  }, [settings, dayNumber, topic]);

  async function handleToggle() {
    if (!settings.enabled) {
      const perm = await requestReminderPermission();
      if (perm !== 'granted') {
        setStatusMsg('Notification permission blocked. Allow it in browser settings.');
        return;
      }
      setSettings((prev) => ({ ...prev, enabled: true }));
      setStatusMsg(`Reminder active for ${settings.time}.`);
      showMorningNotification(dayNumber, topic);
    } else {
      setSettings((prev) => ({ ...prev, enabled: false }));
      setStatusMsg('Reminder turned off.');
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
            {settings.enabled ? <Bell className="h-5 w-5" /> : <BellOff className="h-5 w-5" />}
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Daily reminder</h3>
            <p className="text-xs text-slate-500">
              Get a notification every morning with today&apos;s mission topic.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5">
            <Clock className="h-3.5 w-3.5 text-slate-500" />
            <input
              type="time"
              value={settings.time}
              onChange={(e) => setSettings((prev) => ({ ...prev, time: e.target.value }))}
              className="bg-transparent text-xs font-semibold text-slate-800 outline-none"
            />
          </div>

          <button
            onClick={handleToggle}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              settings.enabled
                ? 'bg-slate-800 text-white'
                : 'bg-emerald-600 text-white hover:bg-emerald-700'
            }`}
          >
            {settings.enabled ? 'Enabled' : 'Enable Reminder'}
          </button>
        </div>
      </div>

      {statusMsg && <p className="mt-2 text-xs text-[#263F34]">{statusMsg}</p>}
      <p className="mt-2 text-[11px] text-[#89948A]">
        Note: Browser timers fire while the app is open. Full background push when closed comes in V3 (Web Push + VAPID backend).
      </p>
    </div>
  );
}
