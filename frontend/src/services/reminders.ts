const REMINDER_KEY = 'mission_khaki_morning_reminder';

export interface ReminderSettings {
  enabled: boolean;
  time: string;
  lastNotifiedDate?: string;
  morningEnabled?: boolean;
  morningTime?: string;
  eveningEnabled?: boolean;
  eveningTime?: string;
  morningLastNotifiedDate?: string;
  eveningLastNotifiedDate?: string;
}

export function loadReminderSettings(): ReminderSettings {
  try {
    const raw = localStorage.getItem(REMINDER_KEY);
    if (raw) {
      const saved = JSON.parse(raw) as ReminderSettings;
      return {
        enabled: saved.enabled ?? false,
        time: saved.time ?? '06:00',
        lastNotifiedDate: saved.lastNotifiedDate,
        morningEnabled: saved.morningEnabled ?? saved.enabled ?? false,
        morningTime: saved.morningTime ?? saved.time ?? '06:00',
        eveningEnabled: saved.eveningEnabled ?? false,
        eveningTime: saved.eveningTime ?? '18:00',
        morningLastNotifiedDate: saved.morningLastNotifiedDate,
        eveningLastNotifiedDate: saved.eveningLastNotifiedDate,
      };
    }
  } catch {
    // ignore parse errors
  }
  return {
    enabled: false,
    time: '06:00',
    morningEnabled: false,
    morningTime: '06:00',
    eveningEnabled: false,
    eveningTime: '18:00',
  };
}

export function saveReminderSettings(settings: ReminderSettings): void {
  localStorage.setItem(REMINDER_KEY, JSON.stringify(settings));
}

export async function requestReminderPermission(): Promise<NotificationPermission> {
  if (!('Notification' in window)) return 'denied';
  if (Notification.permission === 'granted') return 'granted';
  return await Notification.requestPermission();
}

export function showMorningNotification(dayNumber: number, topic: string): void {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  new Notification(`MISSION KHAKI DAILY — Day ${String(dayNumber).padStart(2, '0')}`, {
    body: `Today's Morning Mission: ${topic}`,
    icon: '/icons/icon-192.png',
  });
}

export function showReminderNotification(title: string, body: string): void {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  new Notification(title, {
    body,
    icon: '/icons/icon-192.png',
  });
}
