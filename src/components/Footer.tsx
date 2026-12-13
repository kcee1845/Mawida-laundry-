import { Monitor, Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../App';
import { ARTICLES } from '../data/articlesData';
import {
  AREA_MICROSITES,
  BUSINESS,
  INDUSTRIES,
  NAV_ROUTES,
  SERVICES,
} from '../data/mawidaData';

interface FooterProps {
  onNavigate: (path: string) => void;
  themeMode: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
}

const THEME_OPTIONS: { id: ThemeMode; label: string; Icon: typeof Monitor }[] = [
  { id: 'auto', label: 'Auto', Icon: Monitor },
  { id: 'light', label: 'Light', Icon: Sun },
  { id: 'dark', label: 'Dark', Icon: Moon },
];

export function Footer({ onNavigate, themeMode, onThemeChange }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#172D3A] dark:bg-[#071118] text-white on-navy border-t border-white/10 dark:border-[#243746] transition-colors duration-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              aria-label="Mawida Laundry & Dry Cleaners Home"
              className="inline-flex items-center justify-start h-[86px] w-[206px] overflow-hidden shrink-0"
            >
              <img
                src="/assets/aistudio/Mawida_Logox_325d27a6.png"
                alt="Mawida Laundry & Dry Cleaners"
                className="w-[244px] h-[244px] max-w-none shrink-0 -ml-[26px] object-contain"
              />
            </a>
            <h2 className="sr-only">{BUSINESS.name}</h2>
            <p className="text-sm text-white/80 leading-relaxed">
              Your premier laundry partner in Randburg, Johannesburg. Professional
              laundry, dry cleaning, specialised garment care, and commercial laundry
              solutions.
            </p>
            <div className="space-y-2 text-sm text-white/85">
              <p>
                <span className="font-semibold text-white">Address:</span>{' '}
                {BUSINESS.address.fullDisplay}
              </p>
              <p>
                <span className="font-semibold text-white">Telephone:</span>{' '}
                <a
                  href={BUSINESS.phoneHref}
                  className="text-[#8FD3E8] hover:underline tabular-nums font-medium"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
              <p>
                <span className="font-semibold text-white">General Inquiries:</span>{' '}
                <a
                  href={BUSINESS.emails.generalHref}
                  className="text-[#8FD3E8] hover:underline font-medium break-all"
                >
                  {BUSINESS.emails.general}
                </a>
              </p>
              <p>
                <span className="font-semibold text-white">Quotations:</span>{' '}
                <a
                  href={BUSINESS.emails.quotationsHref}
                  className="text-[#8FD3E8] hover:underline font-medium break-all"
                >
                  {BUSINESS.emails.quotations}
                </a>
              </p>
              <p className="tabular-nums">
                <span className="font-semibold text-white">Hours:</span>{' '}
                {BUSINESS.hours.displayLine}
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white/90 mb-3">
              Navigation
            </h3>
            <ul className="space-y-1">
              {NAV_ROUTES.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLink(e, item.path)}
                    className="inline-flex items-center min-h-[40px] text-sm text-[#8FD3E8] hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/book-pickup"
                  onClick={(e) => handleLink(e, '/book-pickup')}
                  className="inline-flex items-center min-h-[40px] text-sm text-[#8FD3E8] hover:underline"
                >
                  Book a Pickup
                </a>
              </li>
              <li>
                <a
                  href="/dry-cleaners-randburg"
                  onClick={(e) => handleLink(e, '/dry-cleaners-randburg')}
                  className="inline-flex items-center min-h-[40px] text-sm text-[#8FD3E8] hover:underline"
                >
                  Dry Cleaners Randburg
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white/90 mb-3">
              Services
            </h3>
            <ul className="space-y-1">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`/services/${service.id}`}
                    onClick={(e) => handleLink(e, `/services/${service.id}`)}
                    className="inline-flex items-center min-h-[40px] text-sm text-[#8FD3E8] hover:underline"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white/90 mb-3">
              Commercial Laundry
            </h3>
            <ul className="space-y-1 mb-6">
              {INDUSTRIES.map((ind) => (
                <li key={ind.id}>
                  <a
                    href={`/commercial-laundry#${ind.id}`}
                    onClick={(e) =>
                      handleLink(e, `/commercial-laundry#${ind.id}`)
                    }
                    className="inline-flex items-center min-h-[40px] text-sm text-[#8FD3E8] hover:underline"
                  >
                    {ind.name}
                  </a>
                </li>
              ))}
            </ul>

            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white/90 mb-2">
              Legal
            </h3>
            <ul className="space-y-1">
              <li>
                <a
                  href="/privacy-policy"
                  onClick={(e) => handleLink(e, '/privacy-policy')}
                  className="inline-flex items-center min-h-[40px] text-sm text-[#8FD3E8] hover:underline"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms-and-conditions"
                  onClick={(e) => handleLink(e, '/terms-and-conditions')}
                  className="inline-flex items-center min-h-[40px] text-sm text-[#8FD3E8] hover:underline"
                >
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 space-y-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/80">
            <span className="font-semibold text-white">Articles &amp; Guides:</span>
            {ARTICLES.map((article, idx) => (
              <span key={article.slug} className="inline-flex items-center gap-3">
                {idx > 0 && <span aria-hidden="true" className="text-white/40">·</span>}
                <a
                  href={article.path}
                  onClick={(e) => handleLink(e, article.path)}
                  className="text-[#8FD3E8] hover:underline"
                >
                  {article.category}
                </a>
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/80">
            <span className="font-semibold text-white">Areas Served:</span>
            {AREA_MICROSITES.map((area, idx) => (
              <span key={area.slug} className="inline-flex items-center gap-3">
                {idx > 0 && <span aria-hidden="true" className="text-white/40">·</span>}
                <a
                  href={area.path}
                  onClick={(e) => handleLink(e, area.path)}
                  className="text-[#8FD3E8] hover:underline"
                >
                  {area.name}
                </a>
              </span>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs text-white/70">
            <p>&copy; {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
            <p>
              Website designed by{' '}
              <span className="font-medium text-white/90">GSN Designs</span>{' '}
              <span aria-hidden="true" className="text-white/40">·</span>{' '}
              <a
                href="tel:+27787111811"
                className="text-[#8FD3E8] hover:underline tabular-nums"
              >
                0787111811
              </a>
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <p>Ferndale, Randburg · Johannesburg, South Africa</p>
              <div
                role="group"
                aria-label="Color theme"
                className="inline-flex items-center rounded-lg border border-white/15 bg-white/5 p-0.5"
              >
                {THEME_OPTIONS.map(({ id, label, Icon }) => {
                  const active = themeMode === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onThemeChange(id)}
                      title={label}
                      aria-label={`${label} theme`}
                      aria-pressed={active}
                      className={`inline-flex items-center justify-center min-w-[32px] min-h-[28px] px-2 py-1 rounded-md transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0A849D] text-white'
                          : 'text-white/75 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="sr-only">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
