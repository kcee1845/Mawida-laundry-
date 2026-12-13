import { DRY_CLEANERS_RANDBURG_FAQS } from './articlesData';
import {
  BUSINESS,
  CONTACT_FAQS,
  HOME_FAQS,
  NEARBY_AREAS,
  ROUTES,
  SERVICES,
  SERVICES_FAQS,
  resolveAnyRoute,
  type FaqEntry,
} from './mawidaData';

export function getCanonicalUrl(pathname: string, origin: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const resolved = resolveAnyRoute(pathname);
  return `${cleanOrigin}${resolved.pathname === '/' ? '/' : resolved.pathname}`;
}

export function getSocialImageUrl(origin: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  return `${cleanOrigin}${BUSINESS.socialImagePath}`;
}

function getRouteFaqs(pathname: string): FaqEntry[] {
  const resolved = resolveAnyRoute(pathname);
  if (resolved.kind === 'static') {
    if (resolved.pathname === '/') return HOME_FAQS;
    if (resolved.pathname === '/services') return SERVICES_FAQS;
    if (resolved.pathname === '/contact') return CONTACT_FAQS;
    if (resolved.pathname === '/dry-cleaners-randburg') return DRY_CLEANERS_RANDBURG_FAQS;
  }
  if (resolved.kind === 'service') {
    return SERVICES_FAQS;
  }
  if (resolved.kind === 'area') {
    return HOME_FAQS;
  }
  if (resolved.kind === 'article') {
    return resolved.article.faqs;
  }
  return [];
}

export function buildStructuredDataGraph(pathname: string, origin: string) {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const resolved = resolveAnyRoute(pathname);
  const canonicalUrl = getCanonicalUrl(resolved.pathname, cleanOrigin);
  const socialImageUrl = getSocialImageUrl(cleanOrigin);
  const logoUrl = `${cleanOrigin}/assets/aistudio/Mawida_Logo_e73c256a.png`;

  const areaServedNodes =
    resolved.kind === 'area'
      ? [
          { '@type': 'Place', name: `${resolved.area.name}, Johannesburg` },
          { '@type': 'City', name: 'Johannesburg' },
        ]
      : [
          ...NEARBY_AREAS.map((area) => ({
            '@type': 'Place',
            name: `${area}, Johannesburg`,
          })),
          { '@type': 'City', name: 'Johannesburg' },
        ];

  const businessNode = {
    '@type': 'DryCleaningOrLaundry',
    '@id': `${cleanOrigin}/#business`,
    name: BUSINESS.name,
    alternateName: BUSINESS.shortName,
    slogan: BUSINESS.slogan,
    description: ROUTES['/'].description,
    url: `${cleanOrigin}/`,
    hasMap: BUSINESS.directionsUrl,
    sameAs: [BUSINESS.directionsUrl],
    telephone: BUSINESS.phoneE164,
    email: BUSINESS.emails.general,
    priceRange: '$$',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: BUSINESS.phoneE164,
        email: BUSINESS.emails.general,
        availableLanguage: ['English'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: BUSINESS.phoneE164,
        email: BUSINESS.emails.quotations,
        availableLanguage: ['English'],
      },
    ],
    image: socialImageUrl,
    logo: logoUrl,
    knowsAbout: [
      'Dry Cleaning',
      'Wash and Iron',
      'Wash and Fold',
      'Tailoring and Garment Alterations',
      'Clothing Dyeing',
      'Sneaker Cleaning',
      'Shoe Stretching',
      'Carpet Cleaning',
      'Commercial Laundry Services',
      'Duvet and Curtain Cleaning',
      'Door-to-Door Dry Cleaning Pickup',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.address.streetAddress,
      addressLocality: BUSINESS.address.addressLocality,
      addressRegion: BUSINESS.address.addressRegion,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: BUSINESS.address.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS.address.geo.latitude,
      longitude: BUSINESS.address.geo.longitude,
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
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'PublicHolidays',
        opens: '08:00',
        closes: '15:00',
      },
    ],
    areaServed: areaServedNodes,
    makesOffer: [
      ...SERVICES.map((service) => ({
        '@type': 'Offer',
        url: `${cleanOrigin}/services/${service.id}`,
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          description: service.homeSummary,
        },
      })),
      {
        '@type': 'Offer',
        url: `${cleanOrigin}/commercial-laundry`,
        itemOffered: {
          '@type': 'Service',
          name: 'Commercial Laundry Solutions',
          description:
            'Customised commercial laundry for film production, hotels, restaurants and healthcare facilities in Johannesburg.',
        },
      },
      {
        '@type': 'Offer',
        url: `${cleanOrigin}/book-pickup`,
        itemOffered: {
          '@type': 'Service',
          name: 'Door-to-Door Dry Cleaning Pickup & Delivery',
          description:
            'Scheduled collection and delivery across Ferndale, Bordeaux, Blairgowrie, Cresta, Linden, Northriding and Bryanston.',
        },
      },
    ],
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': `${cleanOrigin}/#website`,
    name: BUSINESS.name,
    url: `${cleanOrigin}/`,
    inLanguage: 'en-ZA',
    publisher: { '@id': `${cleanOrigin}/#business` },
  };

  const webpageNode: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: resolved.meta.title,
    description: resolved.meta.description,
    inLanguage: 'en-ZA',
    isPartOf: { '@id': `${cleanOrigin}/#website` },
    about: { '@id': `${cleanOrigin}/#business` },
    significantLink: [
      `${cleanOrigin}/`,
      `${cleanOrigin}/services`,
      `${cleanOrigin}/commercial-laundry`,
      `${cleanOrigin}/blog`,
      `${cleanOrigin}/book-pickup`,
      `${cleanOrigin}/dry-cleaners-randburg`,
      `${cleanOrigin}/contact`,
      ...SERVICES.map((s) => `${cleanOrigin}/services/${s.id}`),
    ],
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: socialImageUrl,
    },
  };

  const breadcrumbItems: Array<Record<string, unknown>> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${cleanOrigin}/`,
    },
  ];

  if (resolved.kind === 'service') {
    breadcrumbItems.push(
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Our Services',
        item: `${cleanOrigin}/services`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: resolved.service.name,
        item: canonicalUrl,
      }
    );
  } else if (resolved.kind === 'article') {
    breadcrumbItems.push(
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Articles',
        item: `${cleanOrigin}/blog`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: resolved.article.headline,
        item: canonicalUrl,
      }
    );
  } else if (resolved.kind === 'area') {
    breadcrumbItems.push(
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Our Services',
        item: `${cleanOrigin}/services`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${resolved.area.name} Laundry & Dry Cleaners`,
        item: canonicalUrl,
      }
    );
  } else if (resolved.pathname !== '/') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: resolved.meta.label,
      item: canonicalUrl,
    });
  }

  const breadcrumbNode = {
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumb`,
    itemListElement: breadcrumbItems,
  };

  const graph: Record<string, unknown>[] = [
    businessNode,
    websiteNode,
    webpageNode,
    breadcrumbNode,
  ];

  if (resolved.kind === 'service') {
    graph.push({
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: resolved.service.serviceHeading,
      serviceType: resolved.service.name,
      category: resolved.service.categoryLabel,
      description: `${resolved.service.homeSummary} ${resolved.service.benefits}`,
      provider: { '@id': `${cleanOrigin}/#business` },
      areaServed: areaServedNodes,
      url: canonicalUrl,
    });
  }

  if (resolved.kind === 'article') {
    graph.push({
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      headline: resolved.article.headline,
      description: resolved.article.metaDescription,
      datePublished: resolved.article.publishedDate,
      dateModified: resolved.article.publishedDate,
      inLanguage: 'en-ZA',
      image: socialImageUrl,
      author: { '@id': `${cleanOrigin}/#business` },
      publisher: { '@id': `${cleanOrigin}/#business` },
      mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` },
    });
  }

  const routeFaqs = getRouteFaqs(resolved.pathname);
  if (routeFaqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: routeFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
