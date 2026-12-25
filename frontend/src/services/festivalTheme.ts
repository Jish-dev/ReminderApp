export type FestivalTheme =
  | 'normal'
  | 'new-year'
  | 'republic-day'
  | 'christmas'
  | 'independence-day'
  | 'onam';

export interface FestivalThemeInfo {
  id: FestivalTheme;
  name: string;
}

export const FESTIVAL_OPTIONS: FestivalThemeInfo[] = [
  { id: 'normal', name: 'Automatic' },
  { id: 'christmas', name: 'Christmas' },
  { id: 'onam', name: 'Onam' },
  { id: 'republic-day', name: 'Republic Day' },
  { id: 'independence-day', name: 'Independence Day' },
  { id: 'new-year', name: 'New Year' },
];

const ONAM_DATES: Record<number, string> = {
  2026: '08-26',
  2027: '08-25',
  2028: '09-02',
  2029: '08-22',
};

export function getFestivalTheme(date = new Date()): FestivalThemeInfo {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  if (month === 1 && day === 1) {
    return { id: 'new-year', name: 'New Year' };
  }
  if (month === 1 && day === 26) {
    return { id: 'republic-day', name: 'Republic Day' };
  }
  if (month === 8 && day === 15) {
    return { id: 'independence-day', name: 'Independence Day' };
  }
  if (month === 12 && day >= 24 && day <= 26) {
    return { id: 'christmas', name: 'Christmas' };
  }

  const onamDate = ONAM_DATES[date.getFullYear()];
  if (onamDate) {
    const [onamMonth, onamDay] = onamDate.split('-').map(Number);
    if (month === onamMonth && day === onamDay) {
      return { id: 'onam', name: 'Onam' };
    }
  }

  return { id: 'normal', name: '' };
}

export function getActiveFestivalTheme(date = new Date()): FestivalThemeInfo {
  localStorage.removeItem('mission-festival-theme');
  return getFestivalTheme(date);
}

export function setFestivalTheme(theme: FestivalTheme): void {
  if (theme === 'normal') {
    localStorage.removeItem('mission-festival-theme');
  } else {
    localStorage.setItem('mission-festival-theme', theme);
  }
}