import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import { Navbar } from './components/Navbar';
import { BUSINESS, ROUTES, SERVICES, type RoutePath } from './data/mawidaData';
import { AboutPage } from './pages/AboutPage';
import { CommercialPage } from './pages/CommercialPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPages';
import { ServicesPage } from './pages/ServicesPage';

interface LocationState {
  pathname: RoutePath;
  hash: string;
  serviceParam: string | null;
}

function normalizePath(rawPath: string): RoutePath {
  const cleaned = rawPath.replace(/\/+$/, '') || '/';
  if (cleaned in ROUTES) {
    return cleaned as RoutePath;
  }
  return '/';
}

function readLocation(): LocationState {
  if (typeof window === 'undefined') {
    return { pathname: '/', hash: '', serviceParam: null };
  }
  const params = new URLSearchParams(window.location.search);
  return {
    pathname: normalizePath(window.location.pathname),
    hash: window.location.hash,
    serviceParam: params.get('service'),
  };
}

export default function App() {
  const [loc, setLoc] = useState<LocationState>(() => readLocation());

  const navigate = useCallback((target: string) => {
    const url = new URL(target, window.location.origin);
    const nextPath = normalizePath(url.pathname);
    const nextHash = url.hash;
    const nextService = url.searchParams.get('service');

    const fullTarget = `${nextPath}${url.search}${nextHash}`;
    if (
      window.location.pathname + window.location.search + window.location.hash !==
      fullTarget
    ) {
      window.history.pushState(null, '', fullTarget);
    }

    setLoc({
      pathname: nextPath,
      hash: nextHash,
      serviceParam: nextService,
    });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setLoc(readLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = ROUTES[loc.pathname];
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.ogTitle);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.ogDescription);

    // Maintain DryCleaningOrLaundry Schema.org JSON-LD using safe textContent
    const existingScript = document.getElementById('mawida-jsonld');
    const schemaScript =
      existingScript instanceof HTMLScriptElement
        ? existingScript
        : document.createElement('script');

    schemaScript.id = 'mawida-jsonld';
    schemaScript.type = 'application/ld+json';
    schemaScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'DryCleaningOrLaundry',
      name: BUSINESS.name,
      url: window.location.origin,
      telephone: BUSINESS.phoneE164,
      address: {
        '@type': 'PostalAddress',
        streetAddress: BUSINESS.address.streetAddress,
        addressLocality: BUSINESS.address.addressLocality,
        addressRegion: BUSINESS.address.addressRegion,
        addressCountry: BUSINESS.address.addressCountry,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '07:30',
          closes: '18:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Saturday',
          opens: '08:00',
          closes: '17:00',
        },
      ],
      areaServed: ['Randburg', 'Johannesburg'],
      makesOffer: SERVICES.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name },
      })),
    });

    if (!existingScript) {
      document.head.appendChild(schemaScript);
    }
  }, [loc.pathname]);

  useEffect(() => {
    if (loc.hash) {
      const id = loc.hash.replace(/^#/, '');
      const target = document.getElementById(id);
      if (target) {
        requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [loc.pathname, loc.hash]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F4F6F8] text-[#172D3A]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#076F85] focus:text-white focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar currentPath={loc.pathname} onNavigate={navigate} />

        <main id="main-content" className="flex-1">
          {loc.pathname === '/' && <HomePage onNavigate={navigate} />}
          {loc.pathname === '/services' && (
            <ServicesPage onNavigate={navigate} activeHash={loc.hash} />
          )}
          {loc.pathname === '/commercial-laundry' && <CommercialPage />}
          {loc.pathname === '/about-us' && <AboutPage onNavigate={navigate} />}
          {loc.pathname === '/contact' && (
            <ContactPage preselectedServiceSlug={loc.serviceParam} />
          )}
          {loc.pathname === '/privacy-policy' && (
            <PrivacyPolicyPage onNavigate={navigate} />
          )}
          {loc.pathname === '/terms-and-conditions' && (
            <TermsPage onNavigate={navigate} />
          )}
        </main>

        <Footer onNavigate={navigate} />
        <MobileActionBar onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
