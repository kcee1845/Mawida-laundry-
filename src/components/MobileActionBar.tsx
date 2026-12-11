import { MapPin, Phone } from 'lucide-react';
import { BUSINESS } from '../data/mawidaData';

interface MobileActionBarProps {
  onNavigate: (path: string) => void;
}

export function MobileActionBar({ onNavigate }: MobileActionBarProps) {
  return (
    <nav
      aria-label="Quick contact actions"
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white dark:bg-[#111D27] border-t border-[#D5DDE3] dark:border-[#243746] px-3 py-2 grid grid-cols-3 gap-2 transition-colors duration-150"
    >
      <a
        href={BUSINESS.phoneHref}
        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-lg border border-[#076F85] dark:border-[#56C4DC] text-[#076F85] dark:text-[#56C4DC] font-semibold text-sm whitespace-nowrap"
      >
        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Call</span>
      </a>
      <a
        href={BUSINESS.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-lg border border-[#076F85] dark:border-[#56C4DC] text-[#076F85] dark:text-[#56C4DC] font-semibold text-sm whitespace-nowrap"
      >
        <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Directions</span>
      </a>
      <a
        href="/contact#quote-form"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/contact#quote-form');
        }}
        className="inline-flex items-center justify-center min-h-[44px] rounded-lg bg-[#076F85] dark:bg-[#0A849D] text-white font-semibold text-sm whitespace-nowrap"
      >
        Get a Quote
      </a>
    </nav>
  );
}
