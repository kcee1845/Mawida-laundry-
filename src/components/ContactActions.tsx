import { useState } from 'react';
import { Check, Copy, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '../data/mawidaData';

interface ContactActionsProps {
  commercial?: boolean;
  variant?: 'light' | 'navy';
  showCopy?: boolean;
}

export function ContactActions({
  commercial = false,
  variant = 'light',
  showCopy = false,
}: ContactActionsProps) {
  const [copied, setCopied] = useState(false);

  const prefill = commercial ? BUSINESS.commercialPrefill : BUSINESS.generalPrefill;
  const whatsappHref = `${BUSINESS.whatsappBaseUrl}?text=${encodeURIComponent(prefill)}`;

  const handleCopy = async () => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(BUSINESS.phoneDisplay);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked
    }
  };

  const secondaryCls =
    variant === 'navy'
      ? 'border border-[#8FD3E8] text-[#8FD3E8] hover:bg-white/10'
      : 'border border-[#076F85] dark:border-[#56C4DC] text-[#076F85] dark:text-[#56C4DC] bg-white dark:bg-[#13202B] hover:bg-[#F4F6F8] dark:hover:bg-[#1B2C39]';

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#076F85] dark:bg-[#0A849D] text-white text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#055B6D] dark:hover:bg-[#076F85] transition-colors duration-150"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>WhatsApp Us — {BUSINESS.phoneDisplay}</span>
      </a>

      <a
        href={BUSINESS.phoneHref}
        className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${secondaryCls}`}
      >
        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Call {BUSINESS.phoneDisplay}</span>
      </a>

      {showCopy && (
        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${secondaryCls}`}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Copied {BUSINESS.phoneDisplay}</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Copy Number</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}
