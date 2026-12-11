import { ArrowRight, Clock, Home, Mail, MapPin, Phone } from 'lucide-react';
import { BlendedHeroSlider } from '../components/BlendedHeroSlider';
import { ContactActions } from '../components/ContactActions';
import { FaqAccordion } from '../components/FaqAccordion';
import {
  AREA_MICROSITES,
  BUSINESS,
  HOME_FAQS,
  SERVICES,
  getServiceImage,
  type AreaMicrosite,
} from '../data/mawidaData';

interface AreaMicrositePageProps {
  area: AreaMicrosite;
  onNavigate: (path: string) => void;
}

export function AreaMicrositePage({ area, onNavigate }: AreaMicrositePageProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const featuredServices = area.featuredServiceIds
    .map((id) => SERVICES.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const primarySlideImage = getServiceImage(area.featuredServiceIds[0]);
  const otherAreas = AREA_MICROSITES.filter((a) => a.slug !== area.slug);

  return (
    <div>
      <BlendedHeroSlider
        eyebrow={area.heroEyebrow}
        title={area.heroTitle}
        subtitle={`Serviced Directly from Mawida’s Main Store · ${BUSINESS.address.shortDisplay}`}
        description={area.heroDescription}
        primaryAction={{ label: 'Request a Quote', href: '/contact#quote-form' }}
        secondaryAction={{
          label: 'Explore All Single Services',
          href: '/services',
        }}
        highlights={[
          `${area.name} Drop-Off Hub`,
          BUSINESS.address.shortDisplay,
          'Mon–Fri 7:30am–6pm',
          'Sat 8am–5pm',
        ]}
        pageSlide={primarySlideImage}
        onNavigate={onNavigate}
      />

      {/* Local Relevance + Flagship Main Address Anchor Band */}
      <section className="py-12 lg:py-16 bg-white dark:bg-[#13202B] border-b border-[#D5DDE3] dark:border-[#243746]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
            <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#4A5B66] dark:text-[#B4C6D2] flex items-center gap-2">
              <a
                href="/"
                onClick={(e) => handleNav(e, '/')}
                className="text-[#076F85] dark:text-[#56C4DC] hover:underline font-semibold inline-flex items-center gap-1"
              >
                <Home className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Mawida Home</span>
              </a>
              <span aria-hidden="true">/</span>
              <a
                href="/services"
                onClick={(e) => handleNav(e, '/services')}
                className="text-[#076F85] dark:text-[#56C4DC] hover:underline font-semibold"
              >
                Our Services
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-[#172D3A] dark:text-[#EEF4F8]">{area.name}</span>
            </nav>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
              Dedicated Garment &amp; Laundry Care for {area.name}
            </h2>
            <p className="text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">{area.localContext}</p>
            <p className="text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">{area.dropOffNote}</p>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-sm">
              <a
                href="/services/dry-cleaning"
                onClick={(e) => handleNav(e, '/services/dry-cleaning')}
                className="inline-flex items-center gap-1.5 font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
              >
                <span>View Single Service Pages</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="/commercial-laundry"
                onClick={(e) => handleNav(e, '/commercial-laundry')}
                className="inline-flex items-center gap-1.5 font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
              >
                <span>Commercial Laundry in Johannesburg</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Direct Anchor Back to Main Store Address */}
          <aside className="lg:col-span-5 bg-[#F4F6F8] dark:bg-[#0E1821] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-6 sm:p-7 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2476A6] dark:text-[#7CE8FF]">
                Main Flagship Store Address
              </p>
              <h3 className="font-display text-xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
                {BUSINESS.name}
              </h3>
              <p className="text-sm text-[#4A5B66] dark:text-[#B4C6D2] flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#076F85] dark:text-[#56C4DC] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BUSINESS.address.fullDisplay}</span>
              </p>
              <p className="text-sm text-[#4A5B66] dark:text-[#B4C6D2] flex items-start gap-2 tabular-nums">
                <Clock className="w-4 h-4 text-[#076F85] dark:text-[#56C4DC] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BUSINESS.hours.displayLine}</span>
              </p>
              <p className="text-sm text-[#4A5B66] dark:text-[#B4C6D2] flex items-center gap-2 tabular-nums">
                <Phone className="w-4 h-4 text-[#076F85] dark:text-[#56C4DC] shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS.phoneHref}
                  className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
              <p className="text-sm text-[#4A5B66] dark:text-[#B4C6D2] flex items-start gap-2">
                <Mail className="w-4 h-4 text-[#076F85] dark:text-[#56C4DC] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="flex flex-col gap-0.5">
                  <span>
                    General:{' '}
                    <a
                      href={BUSINESS.emails.generalHref}
                      className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline break-all"
                    >
                      {BUSINESS.emails.general}
                    </a>
                  </span>
                  <span>
                    Quotes:{' '}
                    <a
                      href={BUSINESS.emails.quotationsHref}
                      className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline break-all"
                    >
                      {BUSINESS.emails.quotations}
                    </a>
                  </span>
                </span>
              </p>
            </div>

            <div className="pt-3 border-t border-[#D5DDE3] dark:border-[#243746] flex flex-wrap gap-3">
              <a
                href={BUSINESS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[#076F85] dark:bg-[#0A849D] text-white text-sm font-semibold hover:bg-[#055B6D] dark:hover:bg-[#076F85] transition-colors"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Directions to 163 Bram Fischer Dr</span>
              </a>
              <a
                href="/"
                onClick={(e) => handleNav(e, '/')}
                className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg border border-[#076F85] dark:border-[#56C4DC] bg-white dark:bg-[#13202B] text-[#076F85] dark:text-[#56C4DC] text-sm font-semibold hover:bg-[#E6EEF3] dark:hover:bg-[#1B2C39] transition-colors"
              >
                Visit Main Homepage
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Popular Single Services for This Area */}
      <section className="py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
              Popular Single Services for {area.name} Residents
            </h2>
            <p className="mt-2 text-[#4A5B66] dark:text-[#B4C6D2]">
              Explore dedicated pages for each specialised service handled at our Ferndale flagship
              store on Bram Fischer Drive.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <article
                key={service.id}
                className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-6 flex flex-col justify-between transition-colors hover:border-[#076F85]/50 dark:hover:border-[#56C4DC]/60"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#4A5B66] dark:text-[#B4C6D2]">
                    <span className="text-[#2476A6] dark:text-[#7CE8FF] tabular-nums">{service.index}.</span>
                    <span>{service.categoryLabel}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
                    {service.serviceHeading}
                  </h3>
                  <p className="text-sm text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">{service.homeSummary}</p>
                  <p className="text-xs text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">
                    <span className="font-semibold text-[#172D3A] dark:text-[#EEF4F8]">Ideal for:</span>{' '}
                    {service.suitableItems}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#D5DDE3] dark:border-[#243746] flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`/services/${service.id}`}
                    onClick={(e) => handleNav(e, `/services/${service.id}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
                  >
                    <span>Open {service.name} Page</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={`/contact?service=${service.id}#quote-form`}
                    onClick={(e) => handleNav(e, `/contact?service=${service.id}#quote-form`)}
                    className="text-xs font-semibold text-[#2476A6] dark:text-[#7CE8FF] hover:underline"
                  >
                    Get Quote
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Complete Single-Service Directory */}
          <div className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-6 sm:p-8">
            <div className="max-w-2xl mx-auto text-center mb-6">
              <h3 className="font-display text-xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
                All Eight Single-Service Pages Available to {area.name}
              </h3>
              <p className="mt-1 text-sm text-[#4A5B66] dark:text-[#B4C6D2]">
                Select any individual service below to view full scope, item suitability, and
                turnaround details at our Ferndale store.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {SERVICES.map((service) => (
                <a
                  key={service.id}
                  href={`/services/${service.id}`}
                  onClick={(e) => handleNav(e, `/services/${service.id}`)}
                  className="flex items-center justify-between gap-2 min-h-[48px] px-4 py-2.5 rounded-lg border border-[#D5DDE3] dark:border-[#243746] bg-[#F4F6F8] dark:bg-[#0E1821] hover:border-[#076F85] dark:hover:border-[#56C4DC] hover:bg-white dark:hover:bg-[#1B2C39] transition-colors text-sm font-semibold text-[#172D3A] dark:text-[#EEF4F8]"
                >
                  <span>{service.name}</span>
                  <ArrowRight className="w-4 h-4 text-[#076F85] dark:text-[#56C4DC] shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Nearby Suburbs Cross-Link Matrix + FAQ */}
      <section className="bg-white dark:bg-[#13202B] border-t border-[#D5DDE3] dark:border-[#243746] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
              Nearby Areas Served from Ferndale
            </h2>
            <p className="text-sm text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">
              Every suburb micro-site connects back to Mawida’s central workshop at{' '}
              <a
                href="/contact"
                onClick={(e) => handleNav(e, '/contact')}
                className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
              >
                163 Bram Fischer Drive, Ferndale, Randburg
              </a>
              .
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {otherAreas.map((other) => (
                <a
                  key={other.slug}
                  href={other.path}
                  onClick={(e) => handleNav(e, other.path)}
                  className="inline-flex items-center min-h-[40px] px-3.5 py-1.5 rounded-lg border border-[#D5DDE3] dark:border-[#243746] bg-[#F4F6F8] dark:bg-[#0E1821] text-sm font-semibold text-[#172D3A] dark:text-[#EEF4F8] hover:border-[#076F85] dark:hover:border-[#56C4DC] hover:text-[#076F85] dark:hover:text-[#56C4DC] transition-colors"
                >
                  {other.name}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-[#172D3A] dark:text-[#EEF4F8] mb-5">
              Common Questions from {area.name} Customers
            </h2>
            <FaqAccordion items={HOME_FAQS} idPrefix={`area-${area.slug}-faq`} />
          </div>
        </div>
      </section>

      {/* Navy CTA Band */}
      <section className="bg-[#172D3A] dark:bg-[#071118] text-white on-navy dark:border-t dark:border-[#243746] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl font-bold text-white">
              Ready to Drop Off from {area.name}?
            </h2>
            <p className="text-white/80">
              Visit us at {BUSINESS.address.shortDisplay} or message our desk for a fast quotation.
            </p>
          </div>
          <ContactActions variant="navy" />
        </div>
      </section>
    </div>
  );
}
