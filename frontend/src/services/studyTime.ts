export interface StudyTimeSettings {
  startTime: string;
  durationMinutes: number;
}

const STORAGE_KEY = 'mission_khaki_study_time';

export function loadStudyTime(): StudyTimeSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw) as Partial<StudyTimeSettings>;
      if (typeof saved.startTime === 'string' && typeof saved.durationMinutes === 'number') {
        return { startTime: saved.startTime, durationMinutes: saved.durationMinutes };
      }
    }
  } catch {
    // Use defaults when stored settings are unavailable.
  }
  return { startTime: '06:00', durationMinutes: 270 };
}

export function saveStudyTime(settings: StudyTimeSettings): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  window.dispatchEvent(new CustomEvent('mission-study-time-change', { detail: settings }));
}
