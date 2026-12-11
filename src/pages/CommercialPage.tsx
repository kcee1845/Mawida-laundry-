import { ArrowRight } from 'lucide-react';
import { BlendedHeroSlider } from '../components/BlendedHeroSlider';
import { ClientLogoGrid } from '../components/ClientLogoGrid';
import { QuoteForm } from '../components/QuoteForm';
import {
  BUSINESS,
  GENERATED_IMAGES,
  INDUSTRIES,
} from '../data/mawidaData';

interface CommercialPageProps {
  onNavigate: (path: string) => void;
}

export function CommercialPage({ onNavigate }: CommercialPageProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      <BlendedHeroSlider
        eyebrow="Mawida for Business"
        title="Professional Commercial Laundry Services in Johannesburg"
        subtitle="Your Business. Our Expertise."
        description="Focus on running your business while we take care of your laundry requirements. Mawida provides tailored commercial laundry and specialised fabric care across Randburg and Johannesburg—from film production wardrobes to hospitality linen and staff uniforms."
        primaryAction={{ label: 'Request a Commercial Quote', href: '#commercial-quote' }}
        secondaryAction={{
          label: 'Speak to Our Team',
          href: BUSINESS.phoneHref,
          isExternal: true,
        }}
        pageSlide={{
          src: GENERATED_IMAGES.commercialLinen,
          alt: 'Stacks of freshly laundered and pressed commercial hospitality linen at Mawida',
          caption: 'Commercial Linen & Uniform Processing',
        }}
        onNavigate={onNavigate}
      />

      {/* Industries We Serve */}
      <section className="py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
              Industries We Serve
            </h2>
            <p className="mt-2 text-[#4A5B66] dark:text-[#B4C6D2]">
              Customised commercial laundry schedules, fabric care, and turnaround agreements built
              around your operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INDUSTRIES.map((industry) => (
              <article
                key={industry.id}
                id={industry.id}
                className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-6 sm:p-8 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <p className="text-xs font-semibold text-[#2476A6] dark:text-[#7CE8FF] tabular-nums">
                    {industry.index}.
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
                    {industry.pageHeading}
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <h4 className="font-display font-semibold text-[#172D3A] dark:text-[#EEF4F8]">
                        Our Laundry Solutions
                      </h4>
                      <p className="text-[#4A5B66] dark:text-[#B4C6D2] mt-0.5">{industry.solutions}</p>
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-[#172D3A] dark:text-[#EEF4F8]">
                        Customised Service Requirements
                      </h4>
                      <p className="text-[#4A5B66] dark:text-[#B4C6D2] mt-0.5">{industry.requirements}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#D5DDE3] dark:border-[#243746]">
                  <a
                    href="#commercial-quote"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
                  >
                    <span>Request a {industry.name} Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="bg-white dark:bg-[#13202B] border-y border-[#D5DDE3] dark:border-[#243746] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A] dark:text-[#EEF4F8] mb-3">
              Trusted by Businesses and Organisations
            </h2>
            <p className="text-[#4A5B66] dark:text-[#B4C6D2]">
              We value lasting business relationships and consistent service quality across{' '}
              <a
                href="/services#dry-cleaning"
                onClick={(e) => handleNav(e, '/services#dry-cleaning')}
                className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
              >
                dry cleaning
              </a>
              ,{' '}
              <a
                href="/services#wash-and-iron"
                onClick={(e) => handleNav(e, '/services#wash-and-iron')}
                className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
              >
                wash &amp; iron
              </a>
              , and{' '}
              <a
                href="/services#tailoring"
                onClick={(e) => handleNav(e, '/services#tailoring')}
                className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
              >
                garment alterations
              </a>
              .
            </p>
          </div>
          <ClientLogoGrid />
        </div>
      </section>

      {/* Partnership Workflow */}
      <section className="py-16 lg:py-20 border-b border-[#D5DDE3] dark:border-[#243746]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
              How Our Commercial Laundry Partnership Works
            </h2>
            <p className="mt-2 text-[#4A5B66] dark:text-[#B4C6D2]">
              A straightforward four-step onboarding process designed around your business schedule
              and fabric care requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <article className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-6">
              <p className="text-xs font-semibold text-[#2476A6] dark:text-[#7CE8FF] tabular-nums mb-2">Step 01</p>
              <h3 className="font-display font-bold text-[#172D3A] dark:text-[#EEF4F8]">
                Tell Us About Your Business
              </h3>
              <p className="mt-2 text-sm text-[#4A5B66] dark:text-[#B4C6D2]">
                Share your industry, item types, estimated volumes, and frequency.
              </p>
            </article>
            <article className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-6">
              <p className="text-xs font-semibold text-[#2476A6] dark:text-[#7CE8FF] tabular-nums mb-2">Step 02</p>
              <h3 className="font-display font-bold text-[#172D3A] dark:text-[#EEF4F8]">
                Receive a Customised Quote
              </h3>
              <p className="mt-2 text-sm text-[#4A5B66] dark:text-[#B4C6D2]">
                Our team assesses requirements and proposes suitable pricing and handling.
              </p>
            </article>
            <article className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-6">
              <p className="text-xs font-semibold text-[#2476A6] dark:text-[#7CE8FF] tabular-nums mb-2">Step 03</p>
              <h3 className="font-display font-bold text-[#172D3A] dark:text-[#EEF4F8]">
                Agree on Your Laundry Plan
              </h3>
              <p className="mt-2 text-sm text-[#4A5B66] dark:text-[#B4C6D2]">
                Confirm scope, turnaround expectations, and operational schedule.
              </p>
            </article>
            <article className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-6">
              <p className="text-xs font-semibold text-[#2476A6] dark:text-[#7CE8FF] tabular-nums mb-2">Step 04</p>
              <h3 className="font-display font-bold text-[#172D3A] dark:text-[#EEF4F8]">
                Begin Your Partnership
              </h3>
              <p className="mt-2 text-sm text-[#4A5B66] dark:text-[#B4C6D2]">
                Enjoy dependable commercial care aligned with your agreed service terms.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Commercial Quote Form */}
      <section id="commercial-quote" className="bg-white dark:bg-[#13202B] py-14 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
              Request a Commercial Laundry Quotation
            </h2>
            <p className="mt-2 text-[#4A5B66] dark:text-[#B4C6D2]">
              Complete the commercial enquiry form below or email{' '}
              <a
                href={BUSINESS.emails.quotationsHref}
                className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
              >
                {BUSINESS.emails.quotations}
              </a>{' '}
              directly and our team will prepare a tailored proposal.
            </p>
          </div>
          <QuoteForm mode="commercial" />
        </div>
      </section>
    </div>
  );
}
