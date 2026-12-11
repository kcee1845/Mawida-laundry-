import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BlendedHeroSlider } from '../components/BlendedHeroSlider';
import { FaqAccordion } from '../components/FaqAccordion';
import { QuoteForm } from '../components/QuoteForm';
import {
  AREA_MICROSITES,
  BUSINESS,
  CONTACT_FAQS,
  GENERATED_IMAGES,
} from '../data/mawidaData';

interface ContactPageProps {
  preselectedServiceSlug?: string | null;
  onNavigate: (path: string) => void;
}

export function ContactPage({ preselectedServiceSlug, onNavigate }: ContactPageProps) {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const generalWaHref = `${BUSINESS.whatsappBaseUrl}?text=${encodeURIComponent(
    BUSINESS.generalPrefill
  )}`;

  const handleCopyPhone = async () => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(BUSINESS.phoneDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div>
      {/* Blended Hero Section */}
      <BlendedHeroSlider
        eyebrow="We Are Here to Help · Ferndale, Randburg"
        title="Visit Your Local Laundry & Dry Cleaners in Ferndale, Randburg"
        description="Looking for professional laundry, dry cleaning, or specialised garment care in Randburg? Contact Mawida Laundry & Dry Cleaners or visit our store on Bram Fischer Drive."
        primaryAction={{ label: 'Request a Laundry Quote', href: '#quote-form' }}
        highlights={[
          BUSINESS.address.shortDisplay,
          'Mon–Fri 7:30am–6pm',
          'Sat 8am–5pm',
          'Holidays 8am–3pm',
        ]}
        pageSlide={{
          src: GENERATED_IMAGES.garmentAtelier,
          alt: 'Freshly pressed garments prepared at Mawida Laundry & Dry Cleaners in Ferndale, Randburg',
          caption: 'Ferndale Storefront & Garment Care',
        }}
        customActions={
          <>
            <a
              href="#quote-form"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-white text-[#083073] text-sm font-bold whitespace-nowrap shrink-0 hover:bg-[#E0F2FE] transition-colors"
            >
              <span>Request a Laundry Quote</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={generalWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-[#7CE8FF]/75 bg-[#072A6C]/55 text-white text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-white/15 transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp {BUSINESS.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyPhone}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#7CE8FF]/75 bg-[#072A6C]/55 text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:bg-white/15 transition-colors"
            >
              {copiedPhone ? (
                <>
                  <Check className="w-4 h-4 shrink-0 text-[#7CE8FF]" aria-hidden="true" />
                  <span>Copied {BUSINESS.phoneDisplay}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Copy Number</span>
                </>
              )}
            </button>

            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 py-2.5 text-sm font-semibold text-[#7CE8FF] hover:text-white whitespace-nowrap shrink-0 tabular-nums transition-colors"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
          </>
        }
      />

      {/* Contact Cards + Operating Hours */}
      <section className="py-12 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <article className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-[#076F85] dark:text-[#56C4DC]">
                <Phone className="w-5 h-5" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#172D3A] dark:text-[#EEF4F8]">Call Our Team</h2>
              </div>
              <p className="text-sm text-[#4A5B66] dark:text-[#B4C6D2]">
                Speak directly to our team about services, pricing, turnaround, and commercial
                enquiries.
              </p>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center min-h-[44px] text-base font-bold text-[#076F85] dark:text-[#56C4DC] hover:underline tabular-nums"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </article>

            <article className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-[#076F85] dark:text-[#56C4DC]">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#172D3A] dark:text-[#EEF4F8]">WhatsApp Us</h2>
              </div>
              <p className="text-sm text-[#4A5B66] dark:text-[#B4C6D2]">
                Message us with details of your laundry requirements, request pricing, or confirm
                service availability.
              </p>
              <a
                href={generalWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] text-base font-bold text-[#076F85] dark:text-[#56C4DC] hover:underline tabular-nums"
              >
                WhatsApp {BUSINESS.phoneDisplay} →
              </a>
            </article>

            <article className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-[#076F85] dark:text-[#56C4DC]">
                <Mail className="w-5 h-5" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#172D3A] dark:text-[#EEF4F8]">Email Our Desk</h2>
              </div>
              <div className="space-y-2 text-sm">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5B66] dark:text-[#B4C6D2]">
                    General Inquiries
                  </p>
                  <a
                    href={BUSINESS.emails.generalHref}
                    className="inline-flex items-center min-h-[36px] font-bold text-[#076F85] dark:text-[#56C4DC] hover:underline break-all"
                  >
                    {BUSINESS.emails.general}
                  </a>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5B66] dark:text-[#B4C6D2]">
                    All Things Quotes
                  </p>
                  <a
                    href={BUSINESS.emails.quotationsHref}
                    className="inline-flex items-center min-h-[36px] font-bold text-[#076F85] dark:text-[#56C4DC] hover:underline break-all"
                  >
                    {BUSINESS.emails.quotations}
                  </a>
                </div>
              </div>
            </article>

            <article className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-[#076F85] dark:text-[#56C4DC]">
                <MapPin className="w-5 h-5" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#172D3A] dark:text-[#EEF4F8]">Visit Our Store</h2>
              </div>
              <p className="text-sm text-[#4A5B66] dark:text-[#B4C6D2]">{BUSINESS.address.fullDisplay}</p>
              <a
                href={BUSINESS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] text-base font-bold text-[#076F85] dark:text-[#56C4DC] hover:underline"
              >
                Get Google Maps Directions →
              </a>
            </article>
          </div>

          <div className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-5">
              <Clock className="w-5 h-5 text-[#076F85] dark:text-[#56C4DC]" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">Our Operating Hours</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm tabular-nums">
              <div>
                <p className="font-semibold text-[#172D3A] dark:text-[#EEF4F8]">Monday to Friday</p>
                <p className="text-[#4A5B66] dark:text-[#B4C6D2] mt-1">{BUSINESS.hours.weekdays}</p>
              </div>
              <div>
                <p className="font-semibold text-[#172D3A] dark:text-[#EEF4F8]">Saturday</p>
                <p className="text-[#4A5B66] dark:text-[#B4C6D2] mt-1">{BUSINESS.hours.saturday}</p>
              </div>
              <div>
                <p className="font-semibold text-[#172D3A] dark:text-[#EEF4F8]">Public Holidays</p>
                <p className="text-[#4A5B66] dark:text-[#B4C6D2] mt-1">{BUSINESS.hours.publicHolidays}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Quote Form */}
      <section id="quote-form" className="bg-white dark:bg-[#13202B] border-y border-[#D5DDE3] dark:border-[#243746] py-14 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
              Request a Quote or Send a General Inquiry
            </h2>
            <p className="mt-2 text-[#4A5B66] dark:text-[#B4C6D2]">
              Quote requests route to{' '}
              <a
                href={BUSINESS.emails.quotationsHref}
                className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
              >
                {BUSINESS.emails.quotations}
              </a>
              , and general inquiries route to{' '}
              <a
                href={BUSINESS.emails.generalHref}
                className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
              >
                {BUSINESS.emails.general}
              </a>
              .
            </p>
          </div>
          <QuoteForm mode="general" preselectedServiceSlug={preselectedServiceSlug} />
        </div>
      </section>

      {/* Nearby Areas + FAQs */}
      <section className="py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
              Serving Randburg &amp; Surrounding Suburbs
            </h2>
            <p className="text-sm text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">
              Customers across northern Johannesburg visit our Ferndale store for everyday laundry,
              dry cleaning, alterations, footwear care, and commercial drop-offs.
            </p>
            <div className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-5 space-y-3">
              <h3 className="font-display text-sm font-bold text-[#172D3A] dark:text-[#EEF4F8]">Nearby Areas</h3>
              <div className="flex flex-wrap gap-2">
                {AREA_MICROSITES.map((area) => (
                  <a
                    key={area.slug}
                    href={area.path}
                    onClick={(e) => handleNav(e, area.path)}
                    className="inline-flex items-center min-h-[34px] px-2.5 py-1 rounded-md border border-[#D5DDE3] dark:border-[#243746] bg-[#F4F6F8] dark:bg-[#0E1821] text-xs font-semibold text-[#172D3A] dark:text-[#EEF4F8] hover:border-[#076F85] dark:hover:border-[#56C4DC] hover:text-[#076F85] dark:hover:text-[#56C4DC] transition-colors"
                  >
                    {area.name}
                  </a>
                ))}
              </div>
              <p className="text-xs text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed pt-2 border-t border-[#D5DDE3] dark:border-[#243746]">
                Single-service pages:{' '}
                <a
                  href="/services/dry-cleaning"
                  onClick={(e) => handleNav(e, '/services/dry-cleaning')}
                  className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
                >
                  Dry Cleaning
                </a>
                {' · '}
                <a
                  href="/services/wash-and-iron"
                  onClick={(e) => handleNav(e, '/services/wash-and-iron')}
                  className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
                >
                  Wash &amp; Iron
                </a>
                {' · '}
                <a
                  href="/services/sneaker-cleaning"
                  onClick={(e) => handleNav(e, '/services/sneaker-cleaning')}
                  className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
                >
                  Sneaker Cleaning
                </a>
                {' · '}
                <a
                  href="/services/carpet-cleaning"
                  onClick={(e) => handleNav(e, '/services/carpet-cleaning')}
                  className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
                >
                  Carpet Cleaning
                </a>
                {' · '}
                <a
                  href="/commercial-laundry"
                  onClick={(e) => handleNav(e, '/commercial-laundry')}
                  className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
                >
                  Commercial Laundry
                </a>
              </p>
              <a
                href={BUSINESS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg border border-[#076F85] dark:border-[#56C4DC] text-[#076F85] dark:text-[#56C4DC] text-sm font-semibold hover:bg-[#F4F6F8] dark:hover:bg-[#1B2C39] transition-colors"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-[#172D3A] dark:text-[#EEF4F8] mb-6">
              Frequently Asked Contact Questions
            </h2>
            <FaqAccordion items={CONTACT_FAQS} idPrefix="contact-faq" />
          </div>
        </div>
      </section>
    </div>
  );
}
