import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqEntry } from '../data/mawidaData';

interface FaqAccordionProps {
  items: FaqEntry[];
  idPrefix: string;
}

export function FaqAccordion({ items, idPrefix }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#D5DDE3] border-y border-[#D5DDE3]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${idPrefix}-panel-${idx}`;
        return (
          <div key={item.q} className="py-1">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full min-h-[52px] py-3 flex items-center justify-between gap-4 text-left font-display font-semibold text-base sm:text-lg text-[#172D3A] hover:text-[#076F85] transition-colors duration-150 cursor-pointer"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-[#4A5B66] transition-transform duration-150 ${
                    isOpen ? 'rotate-180 text-[#076F85]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              hidden={!isOpen}
              className="pb-4 pr-8 text-[#4A5B66] leading-relaxed"
            >
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
