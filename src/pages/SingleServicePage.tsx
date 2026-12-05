import { ArrowRight, Home, MapPin } from 'lucide-react';
import { BlendedHeroSlider } from '../components/BlendedHeroSlider';
import { ContactActions } from '../components/ContactActions';
import { FaqAccordion } from '../components/FaqAccordion';
import { ResilientImage } from '../components/ResilientImage';
import {
  AREA_MICROSITES,
  BUSINESS,
  SERVICES,
  SERVICES_FAQS,
  getServiceImage,
  type ServiceItem,
} from '../data/mawidaData';

interface SingleServicePageProps {
  service: ServiceItem;
  onNavigate: (path: string) => void;
}

export function SingleServicePage({ service, onNavigate }: SingleServicePageProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const servicePhoto = getServiceImage(service.id);
  const otherServices = SERVICES.filter((s) => s.id !== service.id);

  return (
    <div>
      <BlendedHeroSlider
        eyebrow={`${service.categoryLabel} · 163 Bram Fischer Drive, Ferndale`}
        title={service.serviceHeading}
        subtitle={`${service.name} by Mawida Laundry & Dry Cleaners — Randburg`}
        description={service.homeSummary}
        primaryAction={{
          label: `Request a ${service.name} Quote`,
          href: `/contact?service=${service.id}#quote-form`,
        }}
        secondaryAction={{ label: 'View All 8 Services', href: '/services' }}
        highlights={[
          'Ferndale Flagship Workshop',
          'In-House Care Assessment',
          'Serving Randburg & Sandton',
        ]}
        pageSlide={servicePhoto}
        onNavigate={onNavigate}
      />

      {/* Single Service Details */}
      <section className="py-14 lg:py-16 bg-white border-b border-[#D5DDE3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#4A5B66] flex items-center gap-2">
              <a
                href="/"
                onClick={(e) => handleNav(e, '/')}
                className="text-[#076F85] hover:underline font-semibold inline-flex items-center gap-1"
              >
                <Home className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Home</span>
              </a>
              <span aria-hidden="true">/</span>
              <a
                href="/services"
                onClick={(e) => handleNav(e, '/services')}
                className="text-[#076F85] hover:underline font-semibold"
              >
                Our Services
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-[#172D3A]">{service.name}</span>
            </nav>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A]">
              Professional {service.name} at Our Ferndale Store
            </h2>

            <div className="space-y-4 text-sm sm:text-base">
              <div className="bg-[#F4F6F8] rounded-xl border border-[#D5DDE3] p-5">
                <h3 className="font-display font-bold text-[#172D3A]">
                  Suitable Items &amp; Scope
                </h3>
                <p className="mt-1 text-[#4A5B66] leading-relaxed">{service.suitableItems}</p>
              </div>

              <div className="bg-[#F4F6F8] rounded-xl border border-[#D5DDE3] p-5">
                <h3 className="font-display font-bold text-[#172D3A]">Customer Benefits</h3>
                <p className="mt-1 text-[#4A5B66] leading-relaxed">{service.benefits}</p>
              </div>

              {service.assessment && (
                <div className="bg-[#F4F6F8] rounded-xl border border-[#D5DDE3] p-5">
                  <h3 className="font-display font-bold text-[#172D3A]">Service Assessment</h3>
                  <p className="mt-1 text-[#4A5B66] leading-relaxed">{service.assessment}</p>
                </div>
              )}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={`/contact?service=${service.id}#quote-form`}
                onClick={(e) => handleNav(e, `/contact?service=${service.id}#quote-form`)}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#076F85] text-white text-sm font-semibold hover:bg-[#055B6D] transition-colors"
              >
                <span>Request {service.name} Quotation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#076F85] hover:underline"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Drop Off at 163 Bram Fischer Drive</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ResilientImage
              src={servicePhoto.src}
              alt={servicePhoto.alt}
              caption={servicePhoto.caption}
              aspectClass="aspect-[4/3]"
              eager
            />
          </div>
        </div>
      </section>

      {/* Suburbs Served for This Single Service */}
      <section className="py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A]">
              {service.name} for Surrounding Randburg &amp; Sandton Suburbs
            </h2>
            <p className="mt-2 text-[#4A5B66]">
              Explore dedicated area guides for {service.name.toLowerCase()} serviced directly from{' '}
              <a
                href="/"
                onClick={(e) => handleNav(e, '/')}
                className="font-semibold text-[#076F85] hover:underline"
              >
                {BUSINESS.address.shortDisplay}
              </a>
              .
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {AREA_MICROSITES.map((area) => (
              <a
                key={area.slug}
                href={area.path}
                onClick={(e) => handleNav(e, area.path)}
                className="flex flex-col justify-between rounded-xl border border-[#D5DDE3] bg-white p-4 hover:border-[#076F85] transition-colors"
              >
                <span className="font-display font-bold text-[#172D3A]">{area.name}</span>
                <span className="mt-1 text-xs font-semibold text-[#076F85] inline-flex items-center gap-1">
                  <span>{service.name} Guide</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Other Single Services + FAQs */}
      <section className="bg-white border-t border-[#D5DDE3] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#172D3A]">
              Explore Our Other Single Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {otherServices.map((other) => (
                <a
                  key={other.id}
                  href={`/services/${other.id}`}
                  onClick={(e) => handleNav(e, `/services/${other.id}`)}
                  className="flex items-center justify-between gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#D5DDE3] bg-[#F4F6F8] text-sm font-semibold text-[#172D3A] hover:border-[#076F85] hover:text-[#076F85] transition-colors"
                >
                  <span>{other.serviceHeading}</span>
                  <ArrowRight className="w-4 h-4 shrink-0 text-[#076F85]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-[#172D3A] mb-5">
              {service.name} Questions &amp; Guidance
            </h2>
            <FaqAccordion items={SERVICES_FAQS} idPrefix={`single-${service.id}-faq`} />
          </div>
        </div>
      </section>

      {/* Navy CTA */}
      <section className="bg-[#172D3A] text-white on-navy py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl font-bold text-white">
              Book Your {service.name} in Ferndale
            </h2>
            <p className="text-white/80">
              Main Store: {BUSINESS.address.fullDisplay}. Hours: {BUSINESS.hours.displayLine}.
            </p>
          </div>
          <ContactActions variant="navy" />
        </div>
      </section>
    </div>
  );
}
