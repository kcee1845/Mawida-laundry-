import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ROUTES, type RoutePath } from '../data/mawidaData';

interface NavbarProps {
  currentPath: RoutePath;
  onNavigate: (path: string) => void;
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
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

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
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
          <div className="pt-2">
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
