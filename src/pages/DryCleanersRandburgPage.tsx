import { ArrowRight, CalendarCheck, CheckCircle2, MapPin, MessageCircle, Phone } from 'lucide-react';
import { FaqAccordion } from '../components/FaqAccordion';
import {
  ARTICLES,
  DRY_CLEANERS_RANDBURG_FAQS,
  buildWhatsappUrl,
} from '../data/articlesData';
import { AREA_MICROSITES, BUSINESS } from '../data/mawidaData';

interface DryCleanersRandburgPageProps {
  onNavigate: (path: string) => void;
}

const CORE_SERVICES = [
  {
    index: '01',
    title: 'Everyday Workwear & Suit Dry Cleaning',
    description:
      'Keep your business wardrobe sharp without risking shrinkage or fabric shine. We clean and hand-finish two-piece suits, blazers, trousers, dresses, and laundered office shirts with crisp collar and cuff pressing.',
  },
  {
    index: '02',
    title: 'Advanced Stain Removal & Delicate Fabrics',
    description:
      'From red wine and coffee spills to braai grease, silk, cashmere, leather, and beaded traditional attire, our specialists match targeted spotting chemistry to your exact fabric type.',
  },
  {
    index: '03',
    title: 'Wedding Dress & Matric Dance Gown Care',
    description:
      'Preserve special-occasion gowns before invisible champagne, perfume, or perspiration stains set. We clean multi-layered tulle, lace, and hand-sewn beadwork safely.',
  },
  {
    index: '04',
    title: 'Duvets, Curtains & Bulky Bedding',
    description:
      'Save your home washing machine from overload. We clean feather and hollowfibre duvets, blockout curtains, linen drapes, and cushion covers with commercial high-capacity equipment.',
  },
];

const RANDBURG_BENEFITS = [
  {
    title: 'Convenient Suburb Pickup & Delivery',
    detail: 'No traffic or parking hassle—book a collection slot straight from your home or office.',
  },
  {
    title: 'Fabric-Safe Cleaning Methods',
    detail:
      "Temperature-controlled solvents and gentle wet cleaning tailored to each garment's care label.",
  },
  {
    title: 'Transparent Pricing',
    detail: 'Clear upfront rates with no surprise add-ons.',
  },
  {
    title: '24–48 Hour Standard Turnaround',
    detail: 'Plus express same-day options for urgent meetings and events.',
  },
];

export function DryCleanersRandburgPage({ onNavigate }: DryCleanersRandburgPageProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const heroWaUrl = buildWhatsappUrl(
    "Hi Mawida Laundry & Dry Cleaners! I'd like to request a quote or book a pickup in Randburg."
  );
  const footerWaUrl = buildWhatsappUrl(
    "Hi Mawida Laundry & Dry Cleaners! I'd like to book a dry cleaning collection."
  );

  return (
    <div>
      <section className="bg-[#172D3A] dark:bg-[#0B161F] text-white on-navy py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <p className="text-sm font-semibold text-[#8FD3E8]">
            Ferndale, Randburg · {BUSINESS.address.streetAddress}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-4xl leading-tight">
            Mawida Laundry &amp; Dry Cleaners — Trusted Dry Cleaners in Randburg with Door-to-Door Pickup
          </h1>
          <p className="text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            Looking for reliable dry cleaners near you in Randburg? {BUSINESS.name} provides
            professional garment care, eco-conscious wet cleaning, stain restoration, and scheduled
            collection and delivery across Ferndale, Bordeaux, Blairgowrie, Cresta, Linden,
            Northriding, and Bryanston.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="/book-pickup"
              onClick={(e) => handleNav(e, '/book-pickup')}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-lg bg-white text-[#172D3A] text-sm font-bold hover:bg-[#E0F2FE] transition-colors"
            >
              <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Schedule a Pickup Online</span>
            </a>
            <a
              href={heroWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#076F85] dark:bg-[#0A849D] text-white text-sm font-semibold hover:bg-[#055B6D] dark:hover:bg-[#076F85] transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Instant Quote on WhatsApp ({BUSINESS.phoneDisplay})</span>
            </a>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-white/30 text-white text-sm font-semibold hover:bg-white/10 transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
          <p className="text-xs sm:text-sm text-white/75 flex items-start gap-2 pt-1">
            <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#8FD3E8]" aria-hidden="true" />
            <span>
              {BUSINESS.address.fullDisplay} · {BUSINESS.hours.displayLine}
            </span>
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
              Our Garment &amp; Household Care Services
            </h2>
            <p className="text-[#4A5B66] dark:text-[#B4C6D2]">
              Whether you need crisp corporate suits for the workweek, delicate wedding gown
              preservation, or deep cleaning for winter duvets and curtains, every item is treated
              with fabric-specific precision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORE_SERVICES.map((item) => (
              <article
                key={item.index}
                className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-6 space-y-2.5"
              >
                <span className="text-xs font-semibold text-[#2476A6] dark:text-[#7CE8FF] tabular-nums">
                  {item.index}.
                </span>
                <h3 className="font-display text-lg font-bold text-[#172D3A] dark:text-[#EEF4F8]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-[#13202B] border-y border-[#D5DDE3] dark:border-[#243746] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
              Why Randburg Residents Choose {BUSINESS.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {RANDBURG_BENEFITS.map((benefit) => (
                <div
                  key={benefit.title}
                  className="rounded-xl border border-[#D5DDE3] dark:border-[#243746] bg-[#F4F6F8] dark:bg-[#0E1821] p-5 space-y-1.5"
                >
                  <div className="flex items-start gap-2">
                    <CheckCircle2
                      className="w-5 h-5 text-[#076F85] dark:text-[#56C4DC] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-base font-bold text-[#172D3A] dark:text-[#EEF4F8]">
                      {benefit.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#4A5B66] dark:text-[#B4C6D2] pl-7 leading-relaxed">
                    {benefit.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
              Areas We Serve Around Randburg
            </h2>
            <p className="text-sm text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">
              We offer convenient drop-off at 163 Bram Fischer Drive and scheduled door-to-door
              collection across Johannesburg North:
            </p>
            <div className="flex flex-wrap gap-2">
              {AREA_MICROSITES.map((area) => (
                <a
                  key={area.slug}
                  href={area.path}
                  onClick={(e) => handleNav(e, area.path)}
                  className="inline-flex items-center px-3 py-1.5 rounded-lg border border-[#D5DDE3] dark:border-[#243746] bg-[#F4F6F8] dark:bg-[#0E1821] text-sm font-medium text-[#076F85] dark:text-[#56C4DC] hover:border-[#076F85] dark:hover:border-[#56C4DC] transition-colors"
                >
                  {area.name}
                </a>
              ))}
            </div>
            <div className="pt-2">
              <a
                href="/blog/dry-cleaning-prices-randburg"
                onClick={(e) => handleNav(e, '/blog/dry-cleaning-prices-randburg')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2476A6] dark:text-[#7CE8FF] hover:underline"
              >
                <span>View 2026 Randburg Dry Cleaning Price Guide</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
              Frequently Asked Questions (Local Randburg Service)
            </h2>
            <FaqAccordion items={DRY_CLEANERS_RANDBURG_FAQS} idPrefix="randburg-landing" />
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
              Helpful Care Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ARTICLES.map((article) => (
                <a
                  key={article.slug}
                  href={article.path}
                  onClick={(e) => handleNav(e, article.path)}
                  className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-4 space-y-1.5 hover:border-[#076F85] dark:hover:border-[#56C4DC] transition-colors"
                >
                  <span className="text-xs font-semibold text-[#2476A6] dark:text-[#7CE8FF]">
                    {article.category}
                  </span>
                  <h3 className="font-display text-sm font-bold text-[#172D3A] dark:text-[#EEF4F8]">
                    {article.headline}
                  </h3>
                </a>
              ))}
            </div>
          </div>

          <div className="bg-[#172D3A] dark:bg-[#0D1E2A] text-white on-navy rounded-xl border border-white/10 dark:border-[#243746] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl font-bold text-white">
                Book Your Randburg Dry Cleaning Today
              </h2>
              <p className="text-sm text-white/85">
                Ready to cross laundry and dry cleaning off your to-do list?
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/book-pickup"
                onClick={(e) => handleNav(e, '/book-pickup')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-white text-[#172D3A] text-sm font-bold hover:bg-[#E0F2FE] transition-colors"
              >
                <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Book Collection Slot</span>
              </a>
              <a
                href={footerWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#076F85] dark:bg-[#0A849D] text-white text-sm font-semibold hover:bg-[#055B6D] dark:hover:bg-[#076F85] transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp ({BUSINESS.phoneDisplay})</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
