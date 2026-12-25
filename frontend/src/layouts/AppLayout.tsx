import { useEffect, useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Calendar, Clock, BookMarked, Shield, Sun, Moon, Settings } from 'lucide-react';
import { getActiveFestivalTheme } from '../services/festivalTheme';

const navItems = [
  { to: '/', label: 'Home', icon: LayoutDashboard },
  { to: '/mission', label: 'Mission', icon: BookOpen },
  { to: '/calendar', label: 'Calendar', icon: Calendar },
  { to: '/timetable', label: 'Timetable', icon: Clock },
  { to: '/syllabus', label: 'Syllabus', icon: BookMarked },
];

export function AppLayout() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('mission-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });
  const [festival, setFestival] = useState(() => getActiveFestivalTheme());
  const festivalCharacters: Record<string, string> = {
    christmas: '🎅',
    onam: '🪔',
    'republic-day': '🇮🇳',
    'independence-day': '🇮🇳',
    'new-year': '🎆',
  };
  const festivalCharacter = festivalCharacters[festival.id] ?? '';
  const festivalBannerDetails: Record<string, { kicker: string; title: string }> = {
    onam: { kicker: 'Warm wishes', title: 'Happy Onam' },
    'new-year': { kicker: 'A fresh beginning', title: 'Happy New Year' },
    'republic-day': { kicker: 'Pride of the nation', title: 'Happy Republic Day' },
    'independence-day': { kicker: 'Pride of the nation', title: 'Happy Independence Day' },
  };
  const festivalBanner = festivalBannerDetails[festival.id];

  useEffect(() => {
    document.documentElement.dataset.festival = festival.id;
  }, [festival.id]);

  useEffect(() => {
    const handleFestivalChange = () => setFestival(getActiveFestivalTheme());
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        handleFestivalChange();
      }
    };

    const midnightTimer = window.setInterval(handleFestivalChange, 60 * 1000);

    window.addEventListener('mission-festival-change', handleFestivalChange);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      window.clearInterval(midnightTimer);
      window.removeEventListener('mission-festival-change', handleFestivalChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('mission-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleThemeChange = (event: Event) => {
      const nextTheme = (event as CustomEvent<'light' | 'dark'>).detail;
      setTheme(nextTheme);
    };
    window.addEventListener('mission-theme-change', handleThemeChange);
    return () => window.removeEventListener('mission-theme-change', handleThemeChange);
  }, []);

  const ThemeToggle = () => (
    <button
      type="button"
      onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
    >
      {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );

  return (
    <div className="relative min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100 md:flex md:justify-center">
      <div className="relative mx-auto flex min-h-screen w-full max-w-[480px] flex-col overflow-hidden bg-slate-50 pb-[calc(78px+env(safe-area-inset-bottom))] shadow-xl dark:bg-slate-950 md:min-h-[780px] md:border-x md:border-slate-200 md:dark:border-slate-800">
        {festival.id === 'christmas' && (
          <>
            <div className="christmas-snow christmas-snow-one" aria-hidden="true">❄</div>
            <div className="christmas-snow christmas-snow-two" aria-hidden="true">❄</div>
            <div className="christmas-snow christmas-snow-three" aria-hidden="true">❄</div>
            <div className="christmas-snow christmas-snow-four" aria-hidden="true">✦</div>
            <div className="christmas-snow christmas-snow-five" aria-hidden="true">❄</div>
          </>
        )}
        <header className="sticky top-0 z-40 flex min-h-[76px] items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-emerald-600 text-white shadow-lg shadow-emerald-600/20">
              <Shield className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="header-subtitle text-[9px] font-extrabold uppercase tracking-[0.14em] leading-none text-emerald-700 dark:text-emerald-400">
                KERALA PSC CPO
              </p>
              <p className="mt-0.5 truncate text-[17px] font-extrabold leading-tight text-slate-900 dark:text-slate-100">Mission Khaki</p>
              {festival.name && (
                <span className="header-festival-badge mt-1 inline-flex rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.12em]">
                  {festivalCharacter} {festival.name}
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <NavLink
              to="/settings"
              aria-label="Open settings"
              title="Settings"
              className={({ isActive }) =>
                `flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition dark:border-slate-700 dark:text-slate-300 ${
                  isActive ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400' : 'bg-white dark:bg-slate-800'
                }`
              }
            >
              <Settings className="h-4 w-4" />
            </NavLink>
          </div>
        </header>

        {festival.id === 'christmas' && (
          <div className="christmas-banner" role="status">
            <span className="christmas-banner-ornament christmas-banner-ornament-left" aria-hidden="true">
              <span className="christmas-banner-berry" />
            </span>
            <div className="christmas-banner-copy">
              <span className="christmas-banner-kicker">Warm wishes</span>
              <strong>Merry Christmas</strong>
            </div>
            <span className="christmas-banner-ornament christmas-banner-ornament-right" aria-hidden="true">
              <span className="christmas-banner-berry" />
            </span>
          </div>
        )}

        {festivalBanner && (
          <div className={`festival-banner festival-banner-${festival.id}`} role="status">
            <span className="festival-banner-ornament festival-banner-ornament-left" aria-hidden="true">
              <span className="festival-banner-berry" />
            </span>
            <div className="festival-banner-copy">
              <span className="festival-banner-kicker">{festivalBanner.kicker}</span>
              <strong>{festivalBanner.title}</strong>
            </div>
            <span className="festival-banner-ornament festival-banner-ornament-right" aria-hidden="true">
              <span className="festival-banner-berry" />
            </span>
          </div>
        )}

        <main className="w-full flex-1 px-4 py-5">
          <Outlet />
        </main>

        <nav className="fixed bottom-[calc(10px+env(safe-area-inset-bottom))] left-1/2 z-40 flex w-[calc(100%-24px)] max-w-[456px] -translate-x-1/2 items-center rounded-[22px] border border-slate-200/80 bg-white/95 px-1.5 py-1.5 shadow-[0_10px_30px_rgba(15,23,42,0.14)] backdrop-blur dark:border-slate-700 dark:bg-slate-900/95">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `relative flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-2 text-[9px] font-extrabold transition ${
                  isActive
                    ? 'bg-[#FFE8D2] text-[#A86A45] dark:bg-orange-950/50 dark:text-orange-300'
                    : 'text-slate-400 dark:text-slate-500'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && <span className="absolute -top-1 h-1 w-1 rounded-full bg-[#A86A45] dark:bg-orange-400" />}
                  <Icon className="h-[19px] w-[19px]" strokeWidth={isActive ? 2.5 : 2} />
                  <span className="truncate">{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}