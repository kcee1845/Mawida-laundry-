import { BlendedHeroSlider } from '../components/BlendedHeroSlider';
import { ClientLogoGrid } from '../components/ClientLogoGrid';
import { ContactActions } from '../components/ContactActions';
import { BUSINESS, GENERATED_IMAGES } from '../data/mawidaData';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      <BlendedHeroSlider
        eyebrow={BUSINESS.tagline}
        title="Your Trusted Laundry & Dry Cleaning Company in Randburg"
        subtitle="Professional Care. Personal Commitment."
        description="At Mawida Laundry & Dry Cleaners, professional laundry is about more than clean clothes. It is about convenience, confidence, quality and taking care of the garments and fabrics that matter to our residential and commercial customers."
        primaryAction={{ label: 'Discover Our Services', href: '/services' }}
        secondaryAction={{ label: 'Contact Our Team', href: '/contact' }}
        pageSlide={{
          src: GENERATED_IMAGES.garmentAtelier,
          alt: 'Tailored garments and fabric care inspection at Mawida Laundry in Randburg',
          caption: 'Ferndale Garment Care Specialists',
        }}
        onNavigate={onNavigate}
      />

      {/* Who We Are + Mission/Vision/Commitment */}
      <section className="py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A]">
              Get to Know Mawida Laundry &amp; Dry Cleaners
            </h2>
            <p className="text-[#4A5B66] leading-relaxed">
              Located at{' '}
              <a
                href={BUSINESS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#076F85] hover:underline"
              >
                163 Bram Fischer Drive in Ferndale, Randburg
              </a>
              , Johannesburg, Mawida Laundry &amp; Dry Cleaners provides complete fabric care for
              individuals, families,{' '}
              <a
                href="/commercial-laundry#film-media"
                onClick={(e) => handleNav(e, '/commercial-laundry#film-media')}
                className="font-semibold text-[#076F85] hover:underline"
              >
                film production companies
              </a>
              ,{' '}
              <a
                href="/commercial-laundry#hotels-hospitality"
                onClick={(e) => handleNav(e, '/commercial-laundry#hotels-hospitality')}
                className="font-semibold text-[#076F85] hover:underline"
              >
                hospitality businesses
              </a>
              ,{' '}
              <a
                href="/commercial-laundry#restaurants"
                onClick={(e) => handleNav(e, '/commercial-laundry#restaurants')}
                className="font-semibold text-[#076F85] hover:underline"
              >
                restaurants
              </a>
              , and{' '}
              <a
                href="/commercial-laundry#hospitals-healthcare"
                onClick={(e) => handleNav(e, '/commercial-laundry#hospitals-healthcare')}
                className="font-semibold text-[#076F85] hover:underline"
              >
                healthcare facilities
              </a>
              . Combining fabric expertise, in-house equipment, and{' '}
              <a
                href="/services"
                onClick={(e) => handleNav(e, '/services')}
                className="font-semibold text-[#076F85] hover:underline"
              >
                eight specialised services
              </a>
              , we serve as a reliable one-stop laundry destination.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="bg-white rounded-xl border border-[#D5DDE3] p-6">
              <h3 className="font-display text-lg font-bold text-[#172D3A]">Our Mission</h3>
              <p className="mt-2 text-sm text-[#4A5B66] leading-relaxed">
                To provide professional, reliable and convenient laundry solutions that meet diverse
                residential and commercial needs through quality service, attention to detail and
                personalised care.
              </p>
            </article>
            <article className="bg-white rounded-xl border border-[#D5DDE3] p-6">
              <h3 className="font-display text-lg font-bold text-[#172D3A]">Our Vision</h3>
              <p className="mt-2 text-sm text-[#4A5B66] leading-relaxed">
                To become a preferred laundry and specialised fabric care partner in Johannesburg,
                recognised for professionalism, quality, reliability and customer satisfaction.
              </p>
            </article>
            <article className="bg-white rounded-xl border border-[#D5DDE3] p-6">
              <h3 className="font-display text-lg font-bold text-[#172D3A]">Our Commitment</h3>
              <p className="mt-2 text-sm text-[#4A5B66] leading-relaxed">
                To understand our customers’ requirements and provide appropriate laundry solutions
                that support both everyday households and demanding commercial schedules.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white border-y border-[#D5DDE3] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A] text-center mb-8">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              ['Quality', 'Every item deserves professional attention and appropriate care.'],
              [
                'Professionalism',
                'Uphold consistent standards throughout customer interactions and service processes.',
              ],
              [
                'Reliability',
                'Recognise the importance of agreed turnaround times and dependable delivery.',
              ],
              [
                'Integrity',
                'Build lasting trust through honest communication and responsible garment care.',
              ],
              [
                'Customer Satisfaction',
                'Listen carefully to each customer’s requirements and provide suitable solutions.',
              ],
              [
                'Efficiency',
                'Use in-house equipment, expertise, and resources to deliver consistent outcomes.',
              ],
            ].map(([title, desc], idx) => (
              <article
                key={title}
                className="bg-[#F4F6F8] rounded-xl border border-[#D5DDE3] p-6"
              >
                <p className="text-xs font-semibold text-[#2476A6] tabular-nums mb-2">
                  0{idx + 1}.
                </p>
                <h3 className="font-display text-lg font-bold text-[#172D3A]">{title}</h3>
                <p className="mt-2 text-sm text-[#4A5B66]">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Valued Clients */}
      <section className="py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172D3A] text-center mb-8">
            Trusted by Our Valued Customers
          </h2>
          <ClientLogoGrid />
        </div>
      </section>

      {/* Navy CTA */}
      <section className="bg-[#172D3A] text-white on-navy py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl font-bold text-white">
              Experience the Mawida Difference
            </h2>
            <p className="text-white/80">
              Visit our conveniently located Ferndale store or speak with our team today.
            </p>
          </div>
          <ContactActions variant="navy" />
        </div>
      </section>
    </div>
  );
}
