import { useState } from 'react';
import {
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  PICKUP_ITEM_PRESETS,
  PICKUP_SUBURBS,
  PICKUP_TIME_WINDOWS,
  buildWhatsappUrl,
} from '../data/articlesData';
import { BUSINESS } from '../data/mawidaData';

interface BookPickupPageProps {
  onNavigate: (path: string) => void;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function BookPickupPage({ onNavigate }: BookPickupPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [suburb, setSuburb] = useState<string>(PICKUP_SUBURBS[0]);
  const [streetAddress, setStreetAddress] = useState('');
  const [preferredDate, setPreferredDate] = useState(getTodayIsoDate());
  const [timeWindow, setTimeWindow] = useState<string>(PICKUP_TIME_WINDOWS[0]);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [itemsNotes, setItemsNotes] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [bookingMessage, setBookingMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const toggleItem = (item: string) => {
    setSelectedItems((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
    if (errors.items) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.items;
        return next;
      });
    }
  };

  const clearError = (field: string) => {
    if (!errors[field]) return;
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const formatBookingMessage = (): string => {
    const combinedItems = [
      ...(selectedItems.length > 0 ? [selectedItems.join(', ')] : []),
      ...(itemsNotes.trim() ? [itemsNotes.trim()] : []),
    ].join(' — ');

    const lines = [
      `Hi ${BUSINESS.name}! I'd like to schedule a door-to-door pickup:`,
      '',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Suburb: ${suburb}`,
      ...(streetAddress.trim() ? [`Address / Complex: ${streetAddress.trim()}`] : []),
      `Preferred Date: ${preferredDate}`,
      `Time Window: ${timeWindow}`,
      `Items: ${combinedItems}`,
    ];
    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (!phone.trim() || phoneDigits.length < 9 || phoneDigits.length > 15) {
      nextErrors.phone = 'Please enter a valid contact number.';
    }
    if (!preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred collection date.';
    }
    if (selectedItems.length === 0 && !itemsNotes.trim()) {
      nextErrors.items = 'Please select at least one item type or enter your items summary.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstId = nextErrors.name
        ? 'pickup-name'
        : nextErrors.phone
          ? 'pickup-phone'
          : nextErrors.preferredDate
            ? 'pickup-date'
            : 'pickup-items-notes';
      document.getElementById(firstId)?.focus();
      return;
    }

    setErrors({});
    setBookingMessage(formatBookingMessage());
  };

  const handleCopy = async () => {
    if (!bookingMessage || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(bookingMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const whatsappHref = bookingMessage ? buildWhatsappUrl(bookingMessage) : '';

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <header className="max-w-3xl space-y-3">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#2476A6] dark:text-[#7CE8FF]">
            <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Door-to-Door Pickup Scheduler · Randburg</span>
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#172D3A] dark:text-[#EEF4F8] tracking-tight">
            Book a Laundry &amp; Dry Cleaning Pickup
          </h1>
          <p className="text-base sm:text-lg text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">
            Schedule collection from your home or office across Ferndale, Bordeaux, Blairgowrie,
            Cresta, Linden, Northriding and Bryanston. Fill in your details below to send your
            formatted booking directly to our WhatsApp dispatch ({BUSINESS.phoneDisplay}).
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            {bookingMessage ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-6 sm:p-8 space-y-5"
              >
                <div className="rounded-lg border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/70 dark:bg-emerald-950/50 p-4 flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <h2 className="font-display text-lg sm:text-xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
                      Your Pickup Request Is Ready for WhatsApp Dispatch
                    </h2>
                    <p className="text-sm text-[#334155] dark:text-[#CBD5E1]">
                      Click below to open WhatsApp with your formatted pickup details pre-filled for{' '}
                      <span className="font-semibold">{BUSINESS.name}</span> ({BUSINESS.phoneDisplay}
                      ).
                    </p>
                  </div>
                </div>

                <pre className="bg-[#F4F6F8] dark:bg-[#0E1821] border border-[#D5DDE3] dark:border-[#243746] rounded-lg p-4 text-sm text-[#172D3A] dark:text-[#EEF4F8] whitespace-pre-wrap font-sans leading-relaxed">
                  {bookingMessage}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-[#076F85] dark:bg-[#0A849D] text-white text-sm font-semibold hover:bg-[#055B6D] dark:hover:bg-[#076F85] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Send Booking via WhatsApp ({BUSINESS.phoneDisplay})</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#D5DDE3] dark:border-[#243746] text-[#172D3A] dark:text-[#EEF4F8] bg-white dark:bg-[#13202B] text-sm font-semibold hover:bg-[#F4F6F8] dark:hover:bg-[#1B2C39] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 shrink-0 text-[#076F85] dark:text-[#56C4DC]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setBookingMessage(null)}
                    className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 text-sm font-semibold text-[#2476A6] dark:text-[#7CE8FF] hover:underline cursor-pointer"
                  >
                    Edit Booking Details
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-6 sm:p-8 space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="pickup-name"
                      className="block text-sm font-semibold text-[#172D3A] dark:text-[#EEF4F8] mb-1.5"
                    >
                      Full name <span className="text-[#4A5B66] dark:text-[#B4C6D2] font-normal">(required)</span>
                    </label>
                    <input
                      id="pickup-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        clearError('name');
                      }}
                      aria-invalid={Boolean(errors.name)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#9AA8B2] dark:border-[#344C5E] bg-white dark:bg-[#0B141B] text-[#172D3A] dark:text-[#EEF4F8] text-base"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-sm font-medium text-red-700 dark:text-red-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="pickup-phone"
                      className="block text-sm font-semibold text-[#172D3A] dark:text-[#EEF4F8] mb-1.5"
                    >
                      Phone / WhatsApp number{' '}
                      <span className="text-[#4A5B66] dark:text-[#B4C6D2] font-normal">(required)</span>
                    </label>
                    <input
                      id="pickup-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        clearError('phone');
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#9AA8B2] dark:border-[#344C5E] bg-white dark:bg-[#0B141B] text-[#172D3A] dark:text-[#EEF4F8] text-base tabular-nums"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-sm font-medium text-red-700 dark:text-red-400">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="pickup-suburb"
                      className="block text-sm font-semibold text-[#172D3A] dark:text-[#EEF4F8] mb-1.5"
                    >
                      Suburb
                    </label>
                    <select
                      id="pickup-suburb"
                      value={suburb}
                      onChange={(e) => setSuburb(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#9AA8B2] dark:border-[#344C5E] bg-white dark:bg-[#0B141B] text-[#172D3A] dark:text-[#EEF4F8] text-base"
                    >
                      {PICKUP_SUBURBS.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="pickup-address"
                      className="block text-sm font-semibold text-[#172D3A] dark:text-[#EEF4F8] mb-1.5"
                    >
                      Street address or complex{' '}
                      <span className="text-[#4A5B66] dark:text-[#B4C6D2] font-normal">(optional)</span>
                    </label>
                    <input
                      id="pickup-address"
                      type="text"
                      value={streetAddress}
                      onChange={(e) => setStreetAddress(e.target.value)}
                      placeholder="e.g. 42 Oak Avenue or Complex Unit"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#9AA8B2] dark:border-[#344C5E] bg-white dark:bg-[#0B141B] text-[#172D3A] dark:text-[#EEF4F8] text-base"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="pickup-date"
                      className="block text-sm font-semibold text-[#172D3A] dark:text-[#EEF4F8] mb-1.5"
                    >
                      Preferred date
                    </label>
                    <input
                      id="pickup-date"
                      type="date"
                      min={getTodayIsoDate()}
                      value={preferredDate}
                      onChange={(e) => {
                        setPreferredDate(e.target.value);
                        clearError('preferredDate');
                      }}
                      aria-invalid={Boolean(errors.preferredDate)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#9AA8B2] dark:border-[#344C5E] bg-white dark:bg-[#0B141B] text-[#172D3A] dark:text-[#EEF4F8] text-base tabular-nums"
                    />
                    {errors.preferredDate && (
                      <p role="alert" className="mt-1.5 text-sm font-medium text-red-700 dark:text-red-400">
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="pickup-window"
                      className="block text-sm font-semibold text-[#172D3A] dark:text-[#EEF4F8] mb-1.5"
                    >
                      Preferred time window
                    </label>
                    <select
                      id="pickup-window"
                      value={timeWindow}
                      onChange={(e) => setTimeWindow(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#9AA8B2] dark:border-[#344C5E] bg-white dark:bg-[#0B141B] text-[#172D3A] dark:text-[#EEF4F8] text-base"
                    >
                      {PICKUP_TIME_WINDOWS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <fieldset className="rounded-lg border border-[#D5DDE3] dark:border-[#243746] p-4 sm:p-5">
                  <legend className="px-2 text-sm font-semibold text-[#172D3A] dark:text-[#EEF4F8]">
                    Select Item Types
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {PICKUP_ITEM_PRESETS.map((item) => {
                      const checked = selectedItems.includes(item);
                      return (
                        <label
                          key={item}
                          className={`flex items-center gap-2.5 min-h-[44px] px-3 rounded-lg border text-sm cursor-pointer transition-colors ${
                            checked
                              ? 'border-[#076F85] dark:border-[#56C4DC] bg-[#F4F6F8] dark:bg-[#0E1821] font-semibold text-[#172D3A] dark:text-[#EEF4F8]'
                              : 'border-transparent hover:bg-[#F4F6F8] dark:hover:bg-[#0E1821] text-[#172D3A] dark:text-[#EEF4F8]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleItem(item)}
                            className="w-4 h-4 accent-[#076F85]"
                          />
                          <span>{item}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="pickup-items-notes"
                    className="block text-sm font-semibold text-[#172D3A] dark:text-[#EEF4F8] mb-1.5"
                  >
                    Items summary &amp; special instructions
                  </label>
                  <textarea
                    id="pickup-items-notes"
                    rows={3}
                    value={itemsNotes}
                    onChange={(e) => {
                      setItemsNotes(e.target.value);
                      clearError('items');
                    }}
                    placeholder="Example: 2 two-piece suits, 5 office shirts, 1 Queen winter duvet, urgent stain on blazer lapel."
                    aria-invalid={Boolean(errors.items)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#9AA8B2] dark:border-[#344C5E] bg-white dark:bg-[#0B141B] text-[#172D3A] dark:text-[#EEF4F8] text-base"
                  />
                  {errors.items && (
                    <p role="alert" className="mt-1.5 text-sm font-medium text-red-700 dark:text-red-400">
                      {errors.items}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-[#076F85] dark:bg-[#0A849D] text-white text-sm font-semibold hover:bg-[#055B6D] dark:hover:bg-[#076F85] transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Format Booking for WhatsApp</span>
                  </button>

                  <a
                    href="/contact#quote-form"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/contact#quote-form');
                    }}
                    className="text-sm font-semibold text-[#2476A6] dark:text-[#7CE8FF] hover:underline"
                  >
                    Prefer email enquiry form?
                  </a>
                </div>
              </form>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#172D3A] dark:text-[#EEF4F8]">
                Direct Drop-Off &amp; Hours
              </h2>
              <div className="space-y-3 text-sm text-[#4A5B66] dark:text-[#B4C6D2]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#076F85] dark:text-[#56C4DC]" aria-hidden="true" />
                  <span>{BUSINESS.address.fullDisplay}</span>
                </p>
                <p className="flex items-start gap-2.5 tabular-nums">
                  <Clock className="w-4 h-4 shrink-0 mt-0.5 text-[#076F85] dark:text-[#56C4DC]" aria-hidden="true" />
                  <span>{BUSINESS.hours.displayLine}</span>
                </p>
                <p className="flex items-start gap-2.5 tabular-nums">
                  <Phone className="w-4 h-4 shrink-0 mt-0.5 text-[#076F85] dark:text-[#56C4DC]" aria-hidden="true" />
                  <a
                    href={BUSINESS.phoneHref}
                    className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </p>
              </div>
              <div className="pt-2">
                <a
                  href={BUSINESS.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[40px] w-full rounded-lg border border-[#076F85] dark:border-[#56C4DC] text-[#076F85] dark:text-[#56C4DC] text-sm font-semibold hover:bg-[#F4F6F8] dark:hover:bg-[#1B2C39] transition-colors"
                >
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Open Directions in Maps</span>
                </a>
              </div>
            </div>

            <div className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-[#172D3A] dark:text-[#EEF4F8]">
                Turnaround Times
              </h2>
              <ul className="space-y-2 text-sm text-[#4A5B66] dark:text-[#B4C6D2]">
                <li>
                  <strong className="text-[#172D3A] dark:text-[#EEF4F8]">Standard Suits &amp; Wear:</strong>{' '}
                  24–48 hours (express same-day available before cut-off)
                </li>
                <li>
                  <strong className="text-[#172D3A] dark:text-[#EEF4F8]">Duvets &amp; Curtains:</strong>{' '}
                  48–72 hours for thorough washing, drying &amp; finishing
                </li>
                <li>
                  <strong className="text-[#172D3A] dark:text-[#EEF4F8]">Stain Photo Check:</strong>{' '}
                  Message us on WhatsApp with a photo before pickup
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
