import { ArrowRight, MapPin } from 'lucide-react';
import { BlendedHeroSlider } from '../components/BlendedHeroSlider';
import { ClientLogoGrid } from '../components/ClientLogoGrid';
import { ContactActions } from '../components/ContactActions';
import { FaqAccordion } from '../components/FaqAccordion';
import { ResilientImage } from '../components/ResilientImage';
import {
  AREA_MICROSITES,
  BUSINESS,
  GENERATED_IMAGES,
  HOME_FAQS,
  INDUSTRIES,
  SERVICES,
} from '../data/mawidaData';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      <BlendedHeroSlider
        eyebrow={`${BUSINESS.tagline} · Ferndale, Randburg`}
        title="Professional Laundry & Dry Cleaning Services in Randburg"
        subtitle="Life’s Too Busy for Laundry. Leave It to Mawida."
        description="Enjoy fresh, clean and professionally cared-for clothing with Mawida Laundry & Dry Cleaners. From everyday laundry and dry cleaning to specialised garment care, sneaker cleaning and commercial laundry solutions, we serve individuals, families and businesses across Randburg and Johannesburg."
        primaryAction={{ label: 'Request a Quote', href: '/contact#quote-form' }}
        secondaryAction={{ label: 'Explore Our Services', href: '/services' }}
        highlights={[
          'Professional Care',
          'Quality Assurance',
          'Experienced Staff',
          'Reliable Service',
        ]}
        pageSlide={{
          src: GENERATED_IMAGES.garmentAtelier,
          alt: 'Pressed suits and delicate dresses cared for at Mawida Laundry & Dry Cleaners in Ferndale, Randburg',
          caption: 'Garment Care & Dry Cleaning Atelier',
        }}
        onNavigate={onNavigate}
      />

      {/* 8 Services Grid */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A]">
              More Than Just Laundry — Complete Fabric Care Solutions
            </h2>
            <p className="mt-3 text-[#4A5B66] leading-relaxed">
              Every garment, fabric and item requires the right care. Our eight specialised
              services help you save time while keeping your wardrobe, footwear and carpets in top
              condition.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="bg-white rounded-xl border border-[#D5DDE3] p-6 flex flex-col justify-between transition-colors hover:border-[#076F85]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#4A5B66] font-medium mb-3">
                    <span className="tabular-nums text-[#2476A6] font-semibold">
                      {service.index}.
                    </span>
                    <span>{service.categoryLabel}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#172D3A]">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A5B66] leading-relaxed">
                    {service.homeSummary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#D5DDE3]/70">
                  <a
                    href={`/services/${service.id}`}
                    onClick={(e) => handleNav(e, `/services/${service.id}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#076F85] hover:underline"
                  >
                    <span>Explore {service.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Commercial Laundry Split + Industries */}
      <section className="bg-white border-y border-[#D5DDE3] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
              <p className="text-sm font-semibold text-[#2476A6]">
                Commercial Laundry · Johannesburg &amp; Randburg
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A]">
                Professional Commercial Laundry Solutions in Johannesburg
              </h2>
              <p className="text-[#4A5B66] leading-relaxed">
                Your business deserves a laundry partner that understands quality, consistency and
                reliable service. Mawida provides customised commercial laundry arrangements across
                film production, hospitality, dining and healthcare.
              </p>
              <div className="pt-2">
                <a
                  href="/commercial-laundry#commercial-quote"
                  onClick={(e) => handleNav(e, '/commercial-laundry#commercial-quote')}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#076F85] text-white text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#055B6D] transition-colors"
                >
                  <span>Request a Commercial Quote</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ResilientImage
                src={GENERATED_IMAGES.commercialLinen}
                alt="Freshly pressed white hospitality linens and towels sorted in Mawida's commercial laundry studio"
                caption="Commercial Hospitality & Production Linen Care"
                aspectClass="aspect-[16/10]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES.map((industry) => (
              <article
                key={industry.id}
                className="bg-[#F4F6F8] rounded-xl border border-[#D5DDE3] p-5"
              >
                <p className="text-xs font-semibold text-[#2476A6] tabular-nums mb-2">
                  {industry.index}.
                </p>
                <h3 className="font-display text-base font-bold text-[#172D3A]">
                  {industry.name}
                </h3>
                <p className="mt-2 text-sm text-[#4A5B66] leading-relaxed">
                  {industry.homeSummary}
                </p>
              </article>
            ))}
          </div>

          {/* Adjacent Social Proof — Valued Clients */}
          <div className="pt-4 border-t border-[#D5DDE3]">
            <div className="max-w-2xl mx-auto text-center space-y-2 mb-6">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#172D3A]">
                Trusted by Our Valued Clients
              </h3>
              <p className="text-sm text-[#4A5B66]">
                Serving production studios, hospitality teams, and businesses across Johannesburg.
              </p>
              <div className="pt-1">
                <a
                  href="/commercial-laundry"
                  onClick={(e) => handleNav(e, '/commercial-laundry')}
                  className="inline-flex items-center text-sm font-semibold text-[#076F85] hover:underline whitespace-nowrap"
                >
                  Partner With Mawida →
                </a>
              </div>
            </div>

            <ClientLogoGrid />
          </div>
        </div>
      </section>

      {/* Process + Specialised Footwear & Carpet Visuals */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <div className="max-w-2xl mx-auto text-center space-y-2 mb-8">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A]">
                Laundry Made Simple
              </h2>
              <p className="text-[#4A5B66]">
                Convenient Ferndale drop-off and collection built around your schedule.
              </p>
              <div className="pt-1">
                <a
                  href={BUSINESS.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#076F85] hover:underline whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <article className="bg-white rounded-xl border border-[#D5DDE3] p-6">
                <p className="text-xs font-semibold text-[#2476A6] tabular-nums mb-2">
                  Step 01
                </p>
                <h3 className="font-display text-lg font-bold text-[#172D3A]">
                  Drop Off Your Laundry
                </h3>
                <p className="mt-2 text-sm text-[#4A5B66]">
                  Visit our Ferndale store on Bram Fischer Drive and tell our team what services you
                  require.
                </p>
              </article>

              <article className="bg-white rounded-xl border border-[#D5DDE3] p-6">
                <p className="text-xs font-semibold text-[#2476A6] tabular-nums mb-2">
                  Step 02
                </p>
                <h3 className="font-display text-lg font-bold text-[#172D3A]">
                  We Take Care of the Rest
                </h3>
                <p className="mt-2 text-sm text-[#4A5B66]">
                  Our experienced team assesses care labels and treats each garment using suitable
                  cleaning processes.
                </p>
              </article>

              <article className="bg-white rounded-xl border border-[#D5DDE3] p-6">
                <p className="text-xs font-semibold text-[#2476A6] tabular-nums mb-2">
                  Step 03
                </p>
                <h3 className="font-display text-lg font-bold text-[#172D3A]">
                  Collect Your Laundry
                </h3>
                <p className="mt-2 text-sm text-[#4A5B66]">
                  Pick up your freshly laundered, pressed, and folded items at the agreed time.
                </p>
              </article>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-[#D5DDE3] overflow-hidden">
              <ResilientImage
                src={GENERATED_IMAGES.sneakerCare}
                alt="Freshly restored white leather and grey suede sneakers cleaned at Mawida"
                caption="Sneaker Cleaning & Shoe Stretching"
                aspectClass="aspect-[16/10]"
                className="rounded-none border-0 border-b border-[#D5DDE3]"
              />
              <div className="p-6">
                <h3 className="font-display text-lg font-bold text-[#172D3A]">
                  Specialised Sneaker &amp; Footwear Care
                </h3>
                <p className="mt-2 text-sm text-[#4A5B66]">
                  Dedicated cleaning for leather, suede, and lifestyle trainers plus careful shoe
                  stretching for improved comfort.
                </p>
                <a
                  href="/services/sneaker-cleaning"
                  onClick={(e) => handleNav(e, '/services/sneaker-cleaning')}
                  className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-[#076F85] hover:underline"
                >
                  <span>View Footwear Services</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#D5DDE3] overflow-hidden">
              <ResilientImage
                src={GENERATED_IMAGES.carpetCare}
                alt="Freshly cleaned plush woven wool area rug in a bright contemporary room"
                caption="Residential & Commercial Carpet Cleaning"
                aspectClass="aspect-[16/10]"
                className="rounded-none border-0 border-b border-[#D5DDE3]"
              />
              <div className="p-6">
                <h3 className="font-display text-lg font-bold text-[#172D3A]">
                  Carpet &amp; Rug Cleaning
                </h3>
                <p className="mt-2 text-sm text-[#4A5B66]">
                  Refresh residential rugs and commercial carpets with material-appropriate cleaning
                  solutions assessed by our team.
                </p>
                <a
                  href="/services/carpet-cleaning"
                  onClick={(e) => handleNav(e, '/services/carpet-cleaning')}
                  className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-[#076F85] hover:underline"
                >
                  <span>View Carpet Cleaning</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Mawida + FAQs */}
      <section className="bg-white border-t border-[#D5DDE3] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A]">
              Why Choose Mawida Laundry &amp; Dry Cleaners?
            </h2>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-[#172D3A]">Professional Fabric Care</dt>
                <dd className="text-[#4A5B66]">
                  Different fabrics and garments receive appropriate individual care across our{' '}
                  <a
                    href="/services"
                    onClick={(e) => handleNav(e, '/services')}
                    className="font-semibold text-[#076F85] hover:underline"
                  >
                    eight specialised cleaning services
                  </a>
                  .
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#172D3A]">Quality Assurance &amp; In-House Equipment</dt>
                <dd className="text-[#4A5B66]">
                  Consistent processes backed by attention to detail and in-house machinery.{' '}
                  <a
                    href="/about-us"
                    onClick={(e) => handleNav(e, '/about-us')}
                    className="font-semibold text-[#076F85] hover:underline"
                  >
                    Learn more about Mawida
                  </a>
                  .
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#172D3A]">Reliable Turnaround</dt>
                <dd className="text-[#4A5B66]">
                  We work towards agreed collection times for households and{' '}
                  <a
                    href="/commercial-laundry"
                    onClick={(e) => handleNav(e, '/commercial-laundry')}
                    className="font-semibold text-[#076F85] hover:underline"
                  >
                    commercial laundry partners
                  </a>
                  ; priority service is subject to availability.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#172D3A]">Convenient Ferndale Location</dt>
                <dd className="text-[#4A5B66]">
                  <a
                    href={BUSINESS.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#076F85] hover:underline"
                  >
                    {BUSINESS.address.fullDisplay}
                  </a>{' '}
                  ·{' '}
                  <a
                    href="/contact"
                    onClick={(e) => handleNav(e, '/contact')}
                    className="font-semibold text-[#076F85] hover:underline"
                  >
                    Contact &amp; Hours
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A] mb-6">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={HOME_FAQS} idPrefix="home-faq" />
          </div>
        </div>
      </section>

      {/* Suburbs & Areas Served */}
      <section className="py-12 lg:py-14 border-t border-[#D5DDE3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A]">
              Serving Randburg, Sandton &amp; Surrounding Suburbs
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#4A5B66]">
              Select your suburb to view local drop-off information and single-service pages linked
              directly to {BUSINESS.address.shortDisplay}.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {AREA_MICROSITES.map((area) => (
              <a
                key={area.slug}
                href={area.path}
                onClick={(e) => handleNav(e, area.path)}
                className="flex items-center justify-between gap-2 min-h-[46px] px-4 py-2.5 rounded-xl border border-[#D5DDE3] bg-white text-sm font-semibold text-[#172D3A] hover:border-[#076F85] hover:text-[#076F85] transition-colors"
              >
                <span>{area.name}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#076F85] shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Navy Conversion CTA Band */}
      <section className="bg-[#172D3A] text-white on-navy py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Give Your Laundry the Professional Care It Deserves
            </h2>
            <p className="text-white/80">
              Visit us at {BUSINESS.address.shortDisplay} or reach our team directly during store
              hours ({BUSINESS.hours.displayLine}).
            </p>
          </div>
          <ContactActions variant="navy" />
        </div>
      </section>
    </div>
  );
}
