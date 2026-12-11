import { useState } from 'react';
import { Menu, Monitor, Moon, Sun, X } from 'lucide-react';
import type { ThemeMode } from '../App';
import { NAV_ROUTES, type RoutePath } from '../data/mawidaData';

interface NavbarProps {
  currentPath: RoutePath;
  onNavigate: (path: string) => void;
  themeMode: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
}

const THEME_CYCLE: { id: ThemeMode; label: string; next: ThemeMode; Icon: typeof Monitor }[] = [
  { id: 'auto', label: 'Auto', next: 'light', Icon: Monitor },
  { id: 'light', label: 'Light', next: 'dark', Icon: Sun },
  { id: 'dark', label: 'Dark', next: 'auto', Icon: Moon },
];

export function Navbar({ currentPath, onNavigate, themeMode, onThemeChange }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentTheme = THEME_CYCLE.find((t) => t.id === themeMode) || THEME_CYCLE[0];
  const nextTheme = THEME_CYCLE.find((t) => t.id === currentTheme.next) || THEME_CYCLE[0];
  const ThemeIcon = currentTheme.Icon;

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#111D27]/95 backdrop-blur-sm border-b border-[#D5DDE3] dark:border-[#243746] transition-colors duration-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Official Mawida brand logo */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          aria-label="Mawida Laundry & Dry Cleaners Home"
          className="inline-flex items-center justify-center h-[54px] w-[148px] overflow-hidden shrink-0 rounded-lg bg-white px-1.5"
        >
          <img
            src="/assets/aistudio/Mawida_Logo_e73c256a.png"
            alt="Mawida Laundry & Dry Cleaners"
            className="w-[162px] max-w-none h-auto"
          />
        </a>

        {/* Zone 2: 5 clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#172D3A] dark:text-[#E6EEF3]"
        >
          {NAV_ROUTES.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-2 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#076F85] dark:text-[#56C4DC] font-semibold underline underline-offset-4 decoration-2'
                    : 'text-[#172D3A] dark:text-[#E6EEF3] hover:text-[#076F85] dark:hover:text-[#56C4DC] hover:underline underline-offset-4'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme cycle + primary action + mobile menu trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onThemeChange(currentTheme.next)}
            title={`Theme: ${currentTheme.label} (click for ${nextTheme.label})`}
            aria-label={`Color theme: ${currentTheme.label}. Switch to ${nextTheme.label}`}
            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] min-w-[40px] px-2.5 rounded-lg border border-[#D5DDE3] dark:border-[#243746] text-[#172D3A] dark:text-[#E6EEF3] bg-white dark:bg-[#13202B] hover:bg-[#F4F6F8] dark:hover:bg-[#1B2C39] text-xs font-semibold transition-colors cursor-pointer"
          >
            <ThemeIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden lg:inline">{currentTheme.label}</span>
          </button>

          <a
            href="/contact#quote-form"
            onClick={(e) => handleLinkClick(e, '/contact#quote-form')}
            className="hidden md:inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-lg bg-[#076F85] dark:bg-[#0A849D] text-white text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#055B6D] dark:hover:bg-[#076F85] transition-colors duration-150"
          >
            Get a Quote
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border border-[#D5DDE3] dark:border-[#243746] text-[#172D3A] dark:text-[#E6EEF3] bg-white dark:bg-[#13202B] hover:bg-[#F4F6F8] dark:hover:bg-[#1B2C39] transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="md:hidden bg-white dark:bg-[#111D27] border-t border-[#D5DDE3] dark:border-[#243746] px-4 py-3 space-y-1"
        >
          {NAV_ROUTES.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center min-h-[44px] px-3 rounded-lg text-base font-medium ${
                  isActive
                    ? 'bg-[#F4F6F8] dark:bg-[#13202B] text-[#076F85] dark:text-[#56C4DC] font-semibold'
                    : 'text-[#172D3A] dark:text-[#E6EEF3] hover:bg-[#F4F6F8] dark:hover:bg-[#13202B]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-2 space-y-2.5">
            <div
              role="group"
              aria-label="Color theme"
              className="grid grid-cols-3 gap-1 rounded-lg border border-[#D5DDE3] dark:border-[#243746] bg-[#F4F6F8] dark:bg-[#0E1821] p-1"
            >
              {THEME_CYCLE.map(({ id, label, Icon }) => {
                const active = themeMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onThemeChange(id)}
                    aria-pressed={active}
                    className={`inline-flex items-center justify-center gap-1.5 min-h-[38px] rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#076F85] dark:bg-[#0A849D] text-white'
                        : 'text-[#172D3A] dark:text-[#CBD5E1] hover:bg-white dark:hover:bg-[#13202B]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
            <a
              href="/contact#quote-form"
              onClick={(e) => handleLinkClick(e, '/contact#quote-form')}
              className="flex items-center justify-center min-h-[44px] w-full rounded-lg bg-[#076F85] dark:bg-[#0A849D] text-white font-semibold"
            >
              Get a Quote
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
