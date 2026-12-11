import { ArrowRight } from 'lucide-react';
import { BlendedHeroSlider } from '../components/BlendedHeroSlider';
import { FaqAccordion } from '../components/FaqAccordion';
import { ResilientImage } from '../components/ResilientImage';
import {
  BUSINESS,
  GENERATED_IMAGES,
  SERVICES,
  SERVICES_FAQS,
} from '../data/mawidaData';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
  activeHash?: string;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      <BlendedHeroSlider
        eyebrow="More Than Just Laundry"
        title="Professional Laundry, Dry Cleaning & Garment Care in Randburg"
        description="From fresh everyday laundry to specialised clothing, footwear and carpet care, Mawida offers comprehensive cleaning solutions under one roof in Ferndale."
        primaryAction={{ label: 'Request a Service Quote', href: '/contact#quote-form' }}
        secondaryAction={{
          label: `WhatsApp Us — ${BUSINESS.phoneDisplay}`,
          href: `${BUSINESS.whatsappBaseUrl}?text=${encodeURIComponent(BUSINESS.generalPrefill)}`,
          isExternal: true,
        }}
        pageSlide={{
          src: GENERATED_IMAGES.sneakerCare,
          alt: 'Restored white leather and suede sneakers cleaned at Mawida',
          caption: 'Specialised Garment & Footwear Care',
        }}
        onNavigate={onNavigate}
      />

      {/* Photography Showcase Strip */}
      <section className="py-10 border-b border-[#D5DDE3] dark:border-[#243746]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <ResilientImage
            src={GENERATED_IMAGES.garmentAtelier}
            alt="Tailored suits and silk dresses steamed on cedar hangers"
            caption="Dry Cleaning & Tailoring"
            aspectClass="aspect-[4/3]"
          />
          <ResilientImage
            src={GENERATED_IMAGES.sneakerCare}
            alt="Restored white leather and suede sneakers"
            caption="Sneaker & Footwear Care"
            aspectClass="aspect-[4/3]"
          />
          <ResilientImage
            src={GENERATED_IMAGES.carpetCare}
            alt="Freshly cleaned wool rug on pale oak floor"
            caption="Carpet & Rug Cleaning"
            aspectClass="aspect-[4/3]"
          />
        </div>
      </section>

      {/* Service Detail Cards */}
      <section className="py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-6 sm:p-8 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#4A5B66] dark:text-[#B4C6D2]">
                    <span className="text-[#2476A6] dark:text-[#7CE8FF] tabular-nums">{service.index}.</span>
                    <span>{service.categoryLabel}</span>
                  </div>

                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
                    {service.serviceHeading}
                  </h2>

                  <p className="text-[#172D3A] dark:text-[#E6EEF3] leading-relaxed">{service.homeSummary}</p>

                  <div className="space-y-3 pt-2 text-sm">
                    <div>
                      <h3 className="font-display font-semibold text-[#172D3A] dark:text-[#EEF4F8]">
                        Suitable Items &amp; Scope
                      </h3>
                      <p className="text-[#4A5B66] dark:text-[#B4C6D2] mt-0.5">{service.suitableItems}</p>
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-[#172D3A] dark:text-[#EEF4F8]">Benefits</h3>
                      <p className="text-[#4A5B66] dark:text-[#B4C6D2] mt-0.5">{service.benefits}</p>
                    </div>
                    {service.assessment && (
                      <div>
                        <h3 className="font-display font-semibold text-[#172D3A] dark:text-[#EEF4F8]">
                          Service Assessment
                        </h3>
                        <p className="text-[#4A5B66] dark:text-[#B4C6D2] mt-0.5">{service.assessment}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#D5DDE3] dark:border-[#243746] flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`/contact?service=${service.id}#quote-form`}
                    onClick={(e) =>
                      handleNav(e, `/contact?service=${service.id}#quote-form`)
                    }
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#076F85] dark:bg-[#0A849D] text-white text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#055B6D] dark:hover:bg-[#076F85] transition-colors"
                  >
                    <span>Request a {service.name} Quote</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={`/services/${service.id}`}
                    onClick={(e) => handleNav(e, `/services/${service.id}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline whitespace-nowrap"
                  >
                    <span>View {service.name} Page</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Trust Mawida */}
      <section className="bg-white dark:bg-[#13202B] border-y border-[#D5DDE3] dark:border-[#243746] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A] dark:text-[#EEF4F8] text-center mb-8">
            Why Trust Mawida With Your Laundry?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <article className="bg-[#F4F6F8] dark:bg-[#0E1821] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-5">
              <h3 className="font-display font-bold text-[#172D3A] dark:text-[#EEF4F8]">Specialised Care</h3>
              <p className="mt-2 text-sm text-[#4A5B66] dark:text-[#B4C6D2]">
                Appropriate cleaning approaches for different fabrics, leathers, and{' '}
                <a
                  href="/commercial-laundry"
                  onClick={(e) => handleNav(e, '/commercial-laundry')}
                  className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
                >
                  commercial wardrobe materials
                </a>
                .
              </p>
            </article>
            <article className="bg-[#F4F6F8] dark:bg-[#0E1821] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-5">
              <h3 className="font-display font-bold text-[#172D3A] dark:text-[#EEF4F8]">One Location</h3>
              <p className="mt-2 text-sm text-[#4A5B66] dark:text-[#B4C6D2]">
                Eight professional laundry and specialised care services in one{' '}
                <a
                  href="/contact"
                  onClick={(e) => handleNav(e, '/contact')}
                  className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
                >
                  Ferndale store
                </a>
                .
              </p>
            </article>
            <article className="bg-[#F4F6F8] dark:bg-[#0E1821] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-5">
              <h3 className="font-display font-bold text-[#172D3A] dark:text-[#EEF4F8]">Professional Service</h3>
              <p className="mt-2 text-sm text-[#4A5B66] dark:text-[#B4C6D2]">
                Quality, attention to detail, and reliable customer service.{' '}
                <a
                  href="/about-us"
                  onClick={(e) => handleNav(e, '/about-us')}
                  className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
                >
                  Meet our team
                </a>
                .
              </p>
            </article>
            <article className="bg-[#F4F6F8] dark:bg-[#0E1821] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-5">
              <h3 className="font-display font-bold text-[#172D3A] dark:text-[#EEF4F8]">Personalised Solutions</h3>
              <p className="mt-2 text-sm text-[#4A5B66] dark:text-[#B4C6D2]">
                Garment assessments tailored to your requirements—{' '}
                <a
                  href="/contact#quote-form"
                  onClick={(e) => handleNav(e, '/contact#quote-form')}
                  className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
                >
                  request a quote online
                </a>
                .
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Services FAQ */}
      <section className="py-14 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A] dark:text-[#EEF4F8] text-center mb-8">
            Frequently Asked Questions About Our Services
          </h2>
          <FaqAccordion items={SERVICES_FAQS} idPrefix="services-faq" />
        </div>
      </section>
    </div>
  );
}
