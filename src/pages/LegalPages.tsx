import { BlendedHeroSlider } from '../components/BlendedHeroSlider';
import { AUTHORITY_LINKS, BUSINESS, GENERATED_IMAGES } from '../data/mawidaData';

interface LegalPageProps {
  onNavigate: (path: string) => void;
}

export function PrivacyPolicyPage({ onNavigate }: LegalPageProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      <BlendedHeroSlider
        eyebrow="Legal Information"
        title="Privacy Policy"
        description={`This Privacy Policy explains how ${BUSINESS.name} handles personal information in accordance with the Protection of Personal Information Act (POPIA) when you use our website, submit a quotation enquiry, or contact our team.`}
        primaryAction={{ label: 'Contact Our Team', href: '/contact' }}
        secondaryAction={{ label: 'Explore Our Services', href: '/services' }}
        pageSlide={{
          src: GENERATED_IMAGES.garmentAtelier,
          alt: 'Mawida Laundry & Dry Cleaners garment care atelier in Randburg',
          caption: 'POPIA-Aligned Customer Care',
        }}
        onNavigate={onNavigate}
      />

      <section className="bg-white dark:bg-[#13202B] py-14 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
              1. Information We Collect
            </h2>
            <p className="text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">
              When you submit an enquiry form or contact us by telephone or WhatsApp, we collect
              your name, company name (for commercial enquiries), telephone number, optional email
              address, and details of the laundry or garment care services requested.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
              2. How We Use Personal Information
            </h2>
            <p className="text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">
              We use the details you submit solely to respond to your enquiry, prepare service
              quotations, coordinate drop-off or collection arrangements, and fulfil requested
              laundry and dry cleaning services.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
              3. Storage, Sharing and Security
            </h2>
            <p className="text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">
              We apply reasonable technical and organisational safeguards to protect submitted
              information against unauthorised access or disclosure. We never sell or rent personal
              information to third parties.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
              4. Your Rights Under POPIA
            </h2>
            <p className="text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">
              You may request access to, correction of, or deletion of personal information we hold
              about you under the{' '}
              <a
                href={AUTHORITY_LINKS.popiaRegulator}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
              >
                Information Regulator of South Africa (POPIA)
              </a>{' '}
              by contacting our Ferndale store directly.
            </p>
          </div>

          <div className="space-y-2 pt-2 border-t border-[#D5DDE3] dark:border-[#243746]">
            <h2 className="font-display text-xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">5. Contact Details</h2>
            <p className="text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">
              {BUSINESS.name},{' '}
              <a
                href={BUSINESS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
              >
                {BUSINESS.address.fullDisplay}
              </a>
              . Telephone:{' '}
              <a href={BUSINESS.phoneHref} className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline">
                {BUSINESS.phoneDisplay}
              </a>
              . General Inquiries:{' '}
              <a
                href={BUSINESS.emails.generalHref}
                className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
              >
                {BUSINESS.emails.general}
              </a>
              . Quotations:{' '}
              <a
                href={BUSINESS.emails.quotationsHref}
                className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
              >
                {BUSINESS.emails.quotations}
              </a>
              . Also review our{' '}
              <a
                href="/terms-and-conditions"
                onClick={(e) => handleNav(e, '/terms-and-conditions')}
                className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
              >
                Terms &amp; Conditions
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export function TermsPage({ onNavigate }: LegalPageProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      <BlendedHeroSlider
        eyebrow="Legal Information"
        title="Terms & Conditions"
        description={`These terms and conditions apply to laundry, dry cleaning, garment care, footwear care, carpet cleaning, and commercial laundry enquiries and services arranged with ${BUSINESS.name}.`}
        primaryAction={{ label: 'Request a Quote', href: '/contact#quote-form' }}
        secondaryAction={{ label: 'Explore Our Services', href: '/services' }}
        pageSlide={{
          src: GENERATED_IMAGES.garmentAtelier,
          alt: 'Mawida Laundry & Dry Cleaners service standards in Ferndale, Randburg',
          caption: 'Service Standards & Terms',
        }}
        onNavigate={onNavigate}
      />

      <section className="bg-white dark:bg-[#13202B] py-14 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
              1. Quotations and Service Assessment
            </h2>
            <p className="text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">
              Pricing depends on the selected service, item quantity, fabric composition, and
              condition. Specialised services including dry cleaning, garment alterations, clothing
              dyeing, sneaker cleaning, shoe stretching, and carpet cleaning are subject to in-store
              assessment prior to treatment.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">2. Turnaround Times</h2>
            <p className="text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">
              Turnaround depends on the service, fabric type, quantity, and current workload. Agreed
              collection times are confirmed when items are booked in; priority service is subject to
              availability.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
              3. Care Labels and Fabric Suitability
            </h2>
            <p className="text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">
              Not all fabrics, dyes, or footwear constructions are suitable for every treatment. Our
              team assesses manufacturer care labels and material condition before proceeding.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
              4. Commercial Arrangements
            </h2>
            <p className="text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">
              Commercial laundry scopes, hygiene requirements, volumes, turnaround expectations, and
              recurring schedules are confirmed prior to commencement.
            </p>
          </div>

          <div className="space-y-2 pt-2 border-t border-[#D5DDE3] dark:border-[#243746]">
            <h2 className="font-display text-xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">5. Contact Details</h2>
            <p className="text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">
              {BUSINESS.name},{' '}
              <a
                href={BUSINESS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
              >
                {BUSINESS.address.fullDisplay}
              </a>
              . Telephone:{' '}
              <a href={BUSINESS.phoneHref} className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline">
                {BUSINESS.phoneDisplay}
              </a>
              . General Inquiries:{' '}
              <a
                href={BUSINESS.emails.generalHref}
                className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
              >
                {BUSINESS.emails.general}
              </a>
              . Quotations:{' '}
              <a
                href={BUSINESS.emails.quotationsHref}
                className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
              >
                {BUSINESS.emails.quotations}
              </a>
              . Review our{' '}
              <a
                href="/privacy-policy"
                onClick={(e) => handleNav(e, '/privacy-policy')}
                className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
              >
                Privacy Policy
              </a>{' '}
              or explore our{' '}
              <a
                href="/commercial-laundry"
                onClick={(e) => handleNav(e, '/commercial-laundry')}
                className="font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
              >
                commercial laundry solutions
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
