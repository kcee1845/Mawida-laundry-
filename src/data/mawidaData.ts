import { ARTICLES, getArticleBySlug, type ArticleItem } from './articlesData';

export type RoutePath =
  | '/'
  | '/services'
  | '/commercial-laundry'
  | '/blog'
  | '/about-us'
  | '/contact'
  | '/book-pickup'
  | '/dry-cleaners-randburg'
  | '/privacy-policy'
  | '/terms-and-conditions';

export interface RouteMeta {
  path: RoutePath;
  label: string;
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
}

export const BUSINESS = {
  name: 'Mawida Laundry & Dry Cleaners',
  shortName: 'MAWIDA',
  tagline: 'Your Premier Laundry Partner',
  slogan: 'Freshness You Can Feel. Quality You Can Trust.',
  phoneDisplay: '078 981 0972',
  phoneE164: '+27789810972',
  phoneHref: 'tel:+27789810972',
  whatsappBaseUrl: 'https://wa.me/27789810972',
  emails: {
    general: 'info@mawidadrycleaners.co.za',
    quotations: 'quotations@mawidadrycleaners.co.za',
    generalHref: 'mailto:info@mawidadrycleaners.co.za',
    quotationsHref: 'mailto:quotations@mawidadrycleaners.co.za',
  },
  address: {
    streetAddress: '163 Bram Fischer Drive',
    addressLocality: 'Ferndale, Randburg',
    city: 'Johannesburg',
    addressRegion: 'Gauteng',
    postalCode: '2194',
    addressCountry: 'ZA',
    geo: {
      latitude: -26.0936,
      longitude: 28.0064,
    },
    fullDisplay:
      '163 Bram Fischer Drive, Ferndale, Randburg, Johannesburg, 2194, Gauteng, South Africa',
    shortDisplay: '163 Bram Fischer Drive, Ferndale, Randburg, Johannesburg',
  },
  hours: {
    displayLine:
      'Monday–Friday: 7:30am–6pm · Saturday: 8am–5pm · Public holidays: 8am–3pm',
    weekdays: '7:30am – 6pm',
    saturday: '8am – 5pm',
    publicHolidays: '8am – 3pm',
  },
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=163+Bram+Fischer+Drive%2C+Ferndale%2C+Randburg%2C+Johannesburg%2C+South+Africa',
  generalPrefill:
    'Hello Mawida Laundry, I would like to enquire about your laundry services. Please assist me with pricing and estimated turnaround times. Thank you.',
  commercialPrefill:
    'Hello Mawida Laundry, I am interested in your commercial laundry services for my business. Please assist me with a customised quotation and available service arrangements.',
  socialImagePath: '/assets/aistudio/image_9338f310.png',
} as const;

export const ROUTES: Record<RoutePath, RouteMeta> = {
  '/': {
    path: '/',
    label: 'Home',
    title: 'Laundry & Dry Cleaners Randburg | Mawida Laundry',
    description:
      'Professional laundry and dry cleaning in Randburg. Wash and iron, tailoring, sneaker cleaning, carpet cleaning and commercial laundry. Call 078 981 0972.',
    ogTitle: 'Mawida Laundry — Your Premier Laundry Partner in Randburg',
    ogDescription:
      'Life’s too busy for laundry. Leave it to Mawida for dry cleaning, everyday laundry and fabric care at 163 Bram Fischer Drive, Ferndale, Randburg.',
  },
  '/services': {
    path: '/services',
    label: 'Our Services',
    title: 'Laundry, Dry Cleaning & Garment Care Randburg | Mawida',
    description:
      'Explore Mawida’s professional dry cleaning, wash and iron, tailoring, clothing dyeing, sneaker cleaning, carpet cleaning and shoe stretching in Randburg.',
    ogTitle: 'Laundry, Dry Cleaning & Garment Care Randburg | Mawida',
    ogDescription:
      'Explore Mawida’s professional dry cleaning, wash and iron, tailoring, clothing dyeing, sneaker cleaning, carpet cleaning and shoe stretching in Randburg.',
  },
  '/commercial-laundry': {
    path: '/commercial-laundry',
    label: 'For Business',
    title: 'Commercial Laundry Services Johannesburg | Mawida Laundry',
    description:
      'Professional commercial laundry in Johannesburg for film productions, hotels, restaurants and healthcare facilities. Request a business quote from Mawida.',
    ogTitle: 'Commercial Laundry Services Johannesburg | Mawida Laundry',
    ogDescription:
      'Professional commercial laundry in Johannesburg for film productions, hotels, restaurants and healthcare facilities. Request a business quote from Mawida.',
  },
  '/blog': {
    path: '/blog',
    label: 'Articles',
    title: 'Garment Care Guides & Dry Cleaning Prices Randburg | Mawida Laundry',
    description:
      'Local dry cleaning price guides, emergency stain removal first-aid, suit & wedding dress care tips, and duvet/curtain cleaning advice in Randburg.',
    ogTitle: 'Garment Care Guides & Dry Cleaning Prices Randburg | Mawida Laundry',
    ogDescription:
      'Local dry cleaning price guides, emergency stain removal first-aid, suit & wedding dress care tips, and duvet/curtain cleaning advice in Randburg.',
  },
  '/about-us': {
    path: '/about-us',
    label: 'About Us',
    title: 'About Mawida Laundry & Dry Cleaners | Randburg',
    description:
      'Discover Mawida Laundry, your professional laundry and fabric care partner in Randburg, offering personalised solutions for households and businesses.',
    ogTitle: 'About Mawida Laundry & Dry Cleaners | Randburg',
    ogDescription:
      'Discover Mawida Laundry, your professional laundry and fabric care partner in Randburg, offering personalised solutions for households and businesses.',
  },
  '/contact': {
    path: '/contact',
    label: 'Contact Us',
    title: 'Contact Mawida Laundry | Dry Cleaners Ferndale, Randburg',
    description:
      'Visit Mawida Laundry at 163 Bram Fischer Drive, Ferndale, Randburg. Call 078 981 0972 for professional laundry, dry cleaning and commercial enquiries.',
    ogTitle: 'Contact Mawida Laundry | Dry Cleaners Ferndale, Randburg',
    ogDescription:
      'Visit Mawida Laundry at 163 Bram Fischer Drive, Ferndale, Randburg. Call 078 981 0972 for professional laundry, dry cleaning and commercial enquiries.',
  },
  '/book-pickup': {
    path: '/book-pickup',
    label: 'Book Pickup',
    title: 'Book Laundry & Dry Cleaning Pickup Randburg | Mawida Laundry',
    description:
      'Schedule door-to-door laundry and dry cleaning collection across Ferndale, Bordeaux, Blairgowrie, Cresta, Linden, Northriding and Bryanston. Send via WhatsApp 078 981 0972.',
    ogTitle: 'Book Laundry & Dry Cleaning Pickup Randburg | Mawida Laundry',
    ogDescription:
      'Schedule door-to-door laundry and dry cleaning collection across Randburg and Johannesburg North directly via WhatsApp.',
  },
  '/dry-cleaners-randburg': {
    path: '/dry-cleaners-randburg',
    label: 'Dry Cleaners Randburg',
    title: 'Mawida Laundry & Dry Cleaners Randburg | Fast Turnaround & Pickup',
    description:
      'Looking for reliable dry cleaners near you in Randburg? Mawida Laundry & Dry Cleaners offers door-to-door pickup across Ferndale, Bordeaux, Blairgowrie, Cresta, Linden, Northriding & Bryanston.',
    ogTitle: 'Mawida Laundry & Dry Cleaners Randburg | Fast Turnaround & Pickup',
    ogDescription:
      'Looking for reliable dry cleaners near you in Randburg? Mawida Laundry & Dry Cleaners offers door-to-door pickup across Ferndale, Bordeaux, Blairgowrie, Cresta, Linden, Northriding & Bryanston.',
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    label: 'Privacy Policy',
    title: 'Privacy Policy | Mawida Laundry',
    description:
      'Learn how Mawida Laundry handles personal information submitted through website enquiries, contact forms and laundry service requests.',
    ogTitle: 'Privacy Policy | Mawida Laundry',
    ogDescription:
      'Learn how Mawida Laundry handles personal information submitted through website enquiries, contact forms and laundry service requests.',
  },
  '/terms-and-conditions': {
    path: '/terms-and-conditions',
    label: 'Terms & Conditions',
    title: 'Terms & Conditions | Mawida Laundry',
    description:
      'Read Mawida Laundry’s terms and conditions for laundry services, garment care, quotations and customer service arrangements.',
    ogTitle: 'Terms & Conditions | Mawida Laundry',
    ogDescription:
      'Read Mawida Laundry’s terms and conditions for laundry services, garment care, quotations and customer service arrangements.',
  },
};

export const NAV_ROUTES: RouteMeta[] = [
  ROUTES['/'],
  ROUTES['/services'],
  ROUTES['/commercial-laundry'],
  ROUTES['/blog'],
  ROUTES['/about-us'],
  ROUTES['/contact'],
];

export type ServiceCategory = 'everyday' | 'garment' | 'footwear' | 'carpets';

export interface ServiceItem {
  id: string;
  index: string;
  name: string;
  serviceHeading: string;
  category: ServiceCategory;
  categoryLabel: string;
  homeSummary: string;
  suitableItems: string;
  benefits: string;
  assessment?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'dry-cleaning',
    index: '01',
    name: 'Dry Cleaning',
    serviceHeading: 'Dry Cleaning in Randburg',
    category: 'everyday',
    categoryLabel: 'Everyday Laundry',
    homeSummary:
      'Give your suits, dresses, formal wear and delicate garments the professional care they deserve.',
    suitableItems:
      'Business suits, formal dresses, jackets, coats, blazers, delicate garments and special occasion clothing.',
    benefits:
      'Professional dry cleaning can help maintain garment appearance, fabric texture and shape when suitable for the material.',
    assessment:
      'Garment care instructions: assess care labels and fabric requirements before treatment.',
  },
  {
    id: 'wash-and-iron',
    index: '02',
    name: 'Wash & Iron',
    serviceHeading: 'Wash & Iron in Randburg',
    category: 'everyday',
    categoryLabel: 'Everyday Laundry',
    homeSummary: 'Enjoy freshly washed and neatly ironed clothes, ready to wear.',
    suitableItems:
      'Everyday clothing, business shirts, trousers, staff uniforms and suitable household fabrics.',
    benefits:
      'Save time, maintain a professional appearance and enjoy clean, neatly pressed clothing.',
  },
  {
    id: 'wash-and-fold',
    index: '03',
    name: 'Wash & Fold',
    serviceHeading: 'Wash & Fold in Randburg',
    category: 'everyday',
    categoryLabel: 'Everyday Laundry',
    homeSummary: 'Spend less time doing laundry and more time doing what matters.',
    suitableItems:
      'Busy professionals, individuals, families, students and everyday household laundry.',
    benefits: 'Bring your laundry to Mawida for washing, drying and folding.',
  },
  {
    id: 'tailoring',
    index: '04',
    name: 'Tailoring & Alterations',
    serviceHeading: 'Tailoring & Alterations in Randburg',
    category: 'garment',
    categoryLabel: 'Garment Care & Restoration',
    homeSummary:
      'Improve the fit and appearance of your favourite garments with professional tailoring.',
    suitableItems:
      'Discuss garment adjustments, repairs and alteration requirements with our team.',
    benefits:
      'Explore suitable alterations rather than replacing clothing that no longer fits correctly.',
    assessment:
      'Garment assessment: determine the suitability and scope of requested alterations.',
  },
  {
    id: 'clothing-dyeing',
    index: '05',
    name: 'Clothing Dyeing',
    serviceHeading: 'Clothing Dyeing in Johannesburg',
    category: 'garment',
    categoryLabel: 'Garment Care & Restoration',
    homeSummary:
      'Refresh faded colours and give suitable garments a renewed appearance.',
    suitableItems:
      'Fabric colour restoration and wardrobe refresh, subject to fabric compatibility.',
    benefits:
      'Give suitable clothing a renewed appearance rather than immediately replacing it.',
    assessment:
      'Fabric compatibility: results depend on composition, original colour, stitching and condition.',
  },
  {
    id: 'sneaker-cleaning',
    index: '06',
    name: 'Sneaker Cleaning',
    serviceHeading: 'Sneaker Cleaning in Randburg',
    category: 'footwear',
    categoryLabel: 'Sneaker & Footwear Care',
    homeSummary:
      'Keep your favourite sneakers looking fresh with specialised footwear cleaning.',
    suitableItems:
      'Everyday sneakers, lifestyle trainers, sports sneakers and selected casual footwear.',
    benefits:
      'Address everyday dirt and improve the overall appearance of suitable footwear.',
    assessment:
      'Material assessment: cleaning methods depend on material, construction and condition.',
  },
  {
    id: 'shoe-stretching',
    index: '07',
    name: 'Shoe Stretching',
    serviceHeading: 'Shoe Stretching in Johannesburg',
    category: 'footwear',
    categoryLabel: 'Sneaker & Footwear Care',
    homeSummary: 'Improve the comfort and fit of suitable footwear.',
    suitableItems: 'Suitable shoes requiring adjustment for comfort.',
    benefits:
      'Professional stretching may help relieve tightness without replacing shoes.',
    assessment:
      'Not every shoe can be stretched safely; assess construction and material.',
  },
  {
    id: 'carpet-cleaning',
    index: '08',
    name: 'Carpet Cleaning',
    serviceHeading: 'Carpet Cleaning in Randburg',
    category: 'carpets',
    categoryLabel: 'Carpet Cleaning',
    homeSummary:
      'Refresh your carpets with professional cleaning solutions for homes and businesses.',
    suitableItems:
      'Residential carpets, suitable rugs and commercial carpets.',
    benefits:
      'Maintain a presentable environment for customers, employees and visitors.',
    assessment:
      'Carpet assessment: requirements depend on material, size, condition and soiling.',
  },
];

export interface IndustryItem {
  id: string;
  index: string;
  name: string;
  pageHeading: string;
  homeSummary: string;
  solutions: string;
  requirements: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'film-media',
    index: '01',
    name: 'Film & Media Production',
    pageHeading: 'Film & Media Production Laundry Services',
    homeSummary:
      'Costume cleaning, wardrobe care, production garments, delicate fabric care and customised laundry arrangements.',
    solutions:
      'Costume cleaning, wardrobe care, production garments, delicate fabric care and customised laundry arrangements.',
    requirements:
      'Discuss filming schedules, wardrobe requirements and agreed turnaround times.',
  },
  {
    id: 'hotels-hospitality',
    index: '02',
    name: 'Hotels & Hospitality',
    pageHeading: 'Hotels & Hospitality Laundry Services',
    homeSummary:
      'Bedding, bed linen, towels, staff uniforms, suitable hospitality fabrics and recurring laundry arrangements.',
    solutions:
      'Bedding, bed linen, towels, staff uniforms, suitable hospitality fabrics and recurring laundry arrangements.',
    requirements:
      'Discuss service frequency, laundry volumes and operational requirements.',
  },
  {
    id: 'restaurants',
    index: '03',
    name: 'Restaurants',
    pageHeading: 'Restaurants Laundry Services',
    homeSummary:
      'Tablecloths, napkins, chef uniforms, staff garments and suitable restaurant fabrics.',
    solutions:
      'Tablecloths, napkins, chef uniforms, staff garments and suitable restaurant fabrics.',
    requirements: 'Discuss operating schedules and preferred turnaround times.',
  },
  {
    id: 'hospitals-healthcare',
    index: '04',
    name: 'Hospitals & Healthcare',
    pageHeading: 'Hospitals & Healthcare Laundry Services',
    homeSummary:
      'Suitable hospital linen, healthcare staff uniforms, approved healthcare garments and customised arrangements.',
    solutions:
      'Suitable hospital linen, healthcare staff uniforms, approved healthcare garments and customised arrangements.',
    requirements:
      'Assess required hygiene procedures, item types and applicable service requirements before agreement.',
  },
];

export interface ClientItem {
  name: string;
  logoSrc: string;
  cardClass: string;
  imgClass: string;
  websiteUrl?: string;
}

export const AUTHORITY_LINKS = {
  popiaRegulator: 'https://inforegulator.org.za/',
  googleMapsFerndale: BUSINESS.directionsUrl,
} as const;

export const CLIENTS: ClientItem[] = [
  {
    name: 'Media Film Service',
    logoSrc: '/assets/aistudio/image_906646fd.png',
    cardClass: 'bg-[#F1F2F3] border-[#D5DDE3] hover:border-[#076F85]/60 p-0',
    imgClass: 'h-[195%] sm:h-[190%] w-auto max-w-none object-contain',
    websiteUrl: 'https://mediafilmservice.com/',
  },
  {
    name: 'Universal Gear House',
    logoSrc: '/assets/aistudio/image_789e2fc7.png',
    cardClass: 'bg-[#313544] border-[#262A36] hover:border-[#076F85] p-0',
    imgClass:
      'h-[122%] w-auto max-w-none object-contain [mask-image:radial-gradient(circle_at_center,black_62%,transparent_98%)]',
  },
  {
    name: 'Sunshine Co',
    logoSrc: '/assets/aistudio/image_c28f12d9.png',
    cardClass: 'bg-white border-[#D5DDE3] hover:border-[#076F85]/60 p-2.5',
    imgClass: 'max-h-[80px] sm:max-h-[88px] max-w-full w-auto object-contain',
    websiteUrl: 'https://www.sunshineco.co.za/',
  },
  {
    name: 'LF Media Innovation Centre',
    logoSrc: '/assets/aistudio/image_ec43dd17.png',
    cardClass: 'bg-white border-[#D5DDE3] hover:border-[#076F85]/60 p-2.5',
    imgClass: 'max-h-[80px] sm:max-h-[88px] max-w-full w-auto object-contain',
    websiteUrl: 'https://www.lf-media.co.za/',
  },
  {
    name: 'Kamel Kross',
    logoSrc: '/assets/aistudio/image_fc6446b8.png',
    cardClass: 'bg-white border-[#D5DDE3] hover:border-[#076F85]/60 p-2.5',
    imgClass: 'max-h-[80px] sm:max-h-[88px] max-w-full w-auto object-contain',
    websiteUrl: 'https://kamelkross.com/',
  },
];

export const NEARBY_AREAS = [
  'Ferndale',
  'Randburg',
  'Blairgowrie',
  'Bordeaux',
  'Robindale',
  'Linden',
  'Cresta',
  'Northcliff',
  'Bryanston',
  'Sandton',
] as const;

export const GENERATED_IMAGES = {
  garmentAtelier: '/src/assets/images/service_dry_cleaning_1795973260554.jpg',
  sneakerCare: '/src/assets/images/service_sneaker_care_1795973259899.jpg',
  commercialLinen: '/src/assets/images/commercial_hospitality_1795973260420.jpg',
  carpetCare: '/src/assets/images/carpet_rug_care_1795973260980.jpg',
} as const;

export function getServiceImage(serviceId: string): {
  src: string;
  alt: string;
  caption: string;
} {
  if (serviceId === 'sneaker-cleaning' || serviceId === 'shoe-stretching') {
    return {
      src: GENERATED_IMAGES.sneakerCare,
      alt: 'Restored leather and suede sneakers cared for at Mawida Laundry in Ferndale, Randburg',
      caption: 'Sneaker Cleaning & Footwear Care',
    };
  }
  if (serviceId === 'carpet-cleaning') {
    return {
      src: GENERATED_IMAGES.carpetCare,
      alt: 'Freshly cleaned wool area rug prepared by Mawida Carpet Cleaning',
      caption: 'Residential & Commercial Carpet Cleaning',
    };
  }
  if (serviceId === 'wash-and-iron' || serviceId === 'wash-and-fold') {
    return {
      src: GENERATED_IMAGES.commercialLinen,
      alt: 'Freshly washed, pressed, and folded garments and linens at Mawida Laundry',
      caption: 'Fresh Wash, Press & Fold Solutions',
    };
  }
  return {
    src: GENERATED_IMAGES.garmentAtelier,
    alt: 'Tailored suits, formal wear, and delicate garments at Mawida Dry Cleaners in Ferndale',
    caption: 'Dry Cleaning, Tailoring & Garment Restoration',
  };
}

export interface AreaMicrosite {
  slug: string;
  path: string;
  name: string;
  heroEyebrow: string;
  heroTitle: string;
  heroDescription: string;
  localContext: string;
  dropOffNote: string;
  featuredServiceIds: [string, string, string];
  seoTitle: string;
  seoDescription: string;
}

export const AREA_MICROSITES: AreaMicrosite[] = [
  {
    slug: 'ferndale',
    path: '/areas/ferndale',
    name: 'Ferndale',
    heroEyebrow: 'Your Neighbourhood Store · 163 Bram Fischer Drive',
    heroTitle: 'Laundry & Dry Cleaners in Ferndale, Randburg',
    heroDescription:
      'Visit Mawida Laundry & Dry Cleaners right in Ferndale at 163 Bram Fischer Drive for everyday wash & fold, wash & iron, dry cleaning, tailoring, sneaker care, and carpet cleaning.',
    localContext:
      'Located directly on Bram Fischer Drive in the heart of Ferndale, our flagship store makes weekday drop-offs before work, Saturday errands, and regular household or studio laundry effortless.',
    dropOffNote:
      'Walk straight into our flagship store at 163 Bram Fischer Drive, Ferndale, Randburg during extended store hours Monday to Saturday and on public holidays.',
    featuredServiceIds: ['dry-cleaning', 'wash-and-iron', 'sneaker-cleaning'],
    seoTitle: 'Laundry & Dry Cleaners in Ferndale | Mawida Randburg',
    seoDescription:
      'Drop off dry cleaning, wash & iron, tailoring, sneakers and carpets at Mawida Laundry, 163 Bram Fischer Drive, Ferndale, Randburg. Call 078 981 0972.',
  },
  {
    slug: 'randburg',
    path: '/areas/randburg',
    name: 'Randburg',
    heroEyebrow: 'Serving Central & Greater Randburg · Ferndale Flagship',
    heroTitle: 'Professional Laundry & Dry Cleaners in Randburg',
    heroDescription:
      'From Randburg CBD offices to residential complexes, Mawida provides eight specialised laundry, dry cleaning, garment repair, and commercial care services from 163 Bram Fischer Drive.',
    localContext:
      'Whether you manage a Randburg business or need dependable weekly wash and iron for business shirts, trousers, and family clothing, our Ferndale hub keeps every garment crisp and ready to wear.',
    dropOffNote:
      'Conveniently accessible off Republic Road and Bram Fischer Drive for central Randburg residents, offices, and hospitality venues.',
    featuredServiceIds: ['wash-and-iron', 'dry-cleaning', 'wash-and-fold'],
    seoTitle: 'Laundry & Dry Cleaners in Randburg | Mawida Store',
    seoDescription:
      'Trusted dry cleaning, wash & fold, alterations, sneaker care and commercial laundry serving Randburg from 163 Bram Fischer Drive. Call 078 981 0972.',
  },
  {
    slug: 'blairgowrie',
    path: '/areas/blairgowrie',
    name: 'Blairgowrie',
    heroEyebrow: 'Minutes from Blairgowrie · 163 Bram Fischer Drive, Ferndale',
    heroTitle: 'Laundry, Dry Cleaning & Garment Care Near Blairgowrie',
    heroDescription:
      'Blairgowrie households and local studios rely on nearby Mawida Laundry & Dry Cleaners on Bram Fischer Drive for delicate dry cleaning, wash & fold bags, sneaker restoration, and tailoring.',
    localContext:
      'Just across Republic Road from Blairgowrie, Mawida offers a complete single-stop fabric care destination—saving you multiple trips for dry cleaning, alterations, shoe stretching, and area rug refreshes.',
    dropOffNote:
      'Quick access straight up Bram Fischer Drive from Blairgowrie and Conrad Drive directly to our main store at 163 Bram Fischer Drive, Ferndale.',
    featuredServiceIds: ['wash-and-fold', 'tailoring', 'dry-cleaning'],
    seoTitle: 'Laundry & Dry Cleaners Near Blairgowrie | Mawida Randburg',
    seoDescription:
      'Serving Blairgowrie with dry cleaning, wash & fold, tailoring, sneaker cleaning and carpet care at 163 Bram Fischer Drive, Ferndale. Call 078 981 0972.',
  },
  {
    slug: 'bordeaux',
    path: '/areas/bordeaux',
    name: 'Bordeaux',
    heroEyebrow: 'Adjacent to Bordeaux · 163 Bram Fischer Drive, Ferndale',
    heroTitle: 'Laundry & Dry Cleaning Services Near Bordeaux, Randburg',
    heroDescription:
      'Neighbours in Bordeaux enjoy convenient access to Mawida Laundry & Dry Cleaners on Bram Fischer Drive for weekly laundry loads, corporate attire dry cleaning, clothing dyeing, and carpet care.',
    localContext:
      'Positioned directly alongside Bordeaux near Jan Smuts Avenue and Republic Road, our Ferndale team helps busy Bordeaux professionals and families reclaim their weekends.',
    dropOffNote:
      'Seamless drop-off via Republic Road or Garden Road directly to our main store at 163 Bram Fischer Drive, Ferndale, Randburg.',
    featuredServiceIds: ['wash-and-iron', 'dry-cleaning', 'carpet-cleaning'],
    seoTitle: 'Laundry & Dry Cleaners Near Bordeaux | Mawida Randburg',
    seoDescription:
      'Convenient dry cleaning, wash & iron, clothing dyeing and carpet cleaning near Bordeaux at 163 Bram Fischer Drive, Ferndale. Call 078 981 0972.',
  },
  {
    slug: 'robindale',
    path: '/areas/robindale',
    name: 'Robindale',
    heroEyebrow: 'Serving Robindale Families · Ferndale Flagship Store',
    heroTitle: 'Dry Cleaning, Wash & Fold & Alterations Near Robindale',
    heroDescription:
      'Robindale families and professionals visit Mawida Laundry & Dry Cleaners in neighbouring Ferndale for neatly pressed school and office wear, tailoring adjustments, and specialist carpet cleaning.',
    localContext:
      'Located right along the Robindale–Ferndale corridor near Malibongwe Drive and Bram Fischer Drive, our experienced staff assess each garment carefully before cleaning or alteration.',
    dropOffNote:
      'Easy cross-suburb drop-off via Gondola Avenue or Bram Fischer Drive straight to our flagship store at 163 Bram Fischer Drive, Ferndale.',
    featuredServiceIds: ['wash-and-fold', 'tailoring', 'carpet-cleaning'],
    seoTitle: 'Laundry & Dry Cleaners Near Robindale | Mawida Randburg',
    seoDescription:
      'Professional wash & fold, dry cleaning, alterations and rug care serving Robindale from 163 Bram Fischer Drive, Ferndale. Call 078 981 0972.',
  },
  {
    slug: 'linden',
    path: '/areas/linden',
    name: 'Linden',
    heroEyebrow: 'Serving Linden & Surrounds · Ferndale Flagship Store',
    heroTitle: 'Specialised Dry Cleaning, Sneakers & Rug Care Near Linden',
    heroDescription:
      'From Linden boutiques and studios to heritage family homes, Mawida delivers attentive dry cleaning, clothing dyeing, leather sneaker cleaning, and shoe stretching from 163 Bram Fischer Drive.',
    localContext:
      'Linden residents who care about garment longevity value Mawida’s careful label inspection, fabric-safe colour restoration, tailoring, and specialised footwear care.',
    dropOffNote:
      'Straightforward route via Bram Fischer Drive or 1st Avenue / Republic Road to our Ferndale store at 163 Bram Fischer Drive, Randburg.',
    featuredServiceIds: ['clothing-dyeing', 'sneaker-cleaning', 'dry-cleaning'],
    seoTitle: 'Laundry & Dry Cleaners Near Linden | Mawida Randburg',
    seoDescription:
      'Dry cleaning, clothing dyeing, tailoring and sneaker cleaning serving Linden from 163 Bram Fischer Drive, Ferndale, Randburg. Call 078 981 0972.',
  },
  {
    slug: 'cresta',
    path: '/areas/cresta',
    name: 'Cresta',
    heroEyebrow: 'Serving Cresta & Surrounds · 163 Bram Fischer Drive',
    heroTitle: 'Complete Laundry & Carpet Care Services Near Cresta',
    heroDescription:
      'Combining weekly wash & fold with formal dry cleaning, shoe stretching, and area rug refreshes, Mawida serves Cresta households and offices from our Ferndale store.',
    localContext:
      'Cresta commuters and families rely on Mawida’s eight in-house services under one roof so suits, winter coats, everyday trainers, and residential carpets receive consistent care.',
    dropOffNote:
      'Accessible along Beyers Naudé Drive and Republic Road directly to 163 Bram Fischer Drive, Ferndale, Randburg.',
    featuredServiceIds: ['carpet-cleaning', 'wash-and-fold', 'shoe-stretching'],
    seoTitle: 'Laundry & Dry Cleaners Near Cresta | Mawida Randburg',
    seoDescription:
      'Wash & fold, dry cleaning, carpet cleaning and shoe stretching near Cresta at 163 Bram Fischer Drive, Ferndale, Randburg. Call 078 981 0972.',
  },
  {
    slug: 'northcliff',
    path: '/areas/northcliff',
    name: 'Northcliff',
    heroEyebrow: 'Serving Northcliff Homes & Professionals · Ferndale Store',
    heroTitle: 'Dry Cleaning, Garment Alterations & Rug Care Near Northcliff',
    heroDescription:
      'Northcliff residents trust Mawida Laundry & Dry Cleaners for structured suits, evening dresses, residential area rugs, and careful tailoring at our Ferndale flagship.',
    localContext:
      'With in-house equipment and experienced fabric specialists, Mawida handles delicate silks, wool coats, faded garments needing colour restoration, and large residential rugs with individual assessment.',
    dropOffNote:
      'Convenient connection via Judges Avenue or Republic Road to our main store at 163 Bram Fischer Drive, Ferndale, Randburg.',
    featuredServiceIds: ['dry-cleaning', 'carpet-cleaning', 'tailoring'],
    seoTitle: 'Laundry & Dry Cleaners Near Northcliff | Mawida Randburg',
    seoDescription:
      'Trusted dry cleaning, rug cleaning and tailoring serving Northcliff from 163 Bram Fischer Drive, Ferndale, Randburg. Call 078 981 0972.',
  },
  {
    slug: 'bryanston',
    path: '/areas/bryanston',
    name: 'Bryanston',
    heroEyebrow: 'Serving Bryanston Homes & Offices · Ferndale Flagship Store',
    heroTitle: 'Executive Wash & Iron, Dry Cleaning & Commercial Care Near Bryanston',
    heroDescription:
      'Bryanston executives, households, and corporate teams rely on Mawida Laundry & Dry Cleaners at 163 Bram Fischer Drive for crisp business shirts, formal wear, sneaker cleaning, and bespoke commercial laundry.',
    localContext:
      'From executive wardrobes and fine linens to nearby corporate offices and hospitality venues, Mawida delivers dependable turnaround built around Bryanston workweeks.',
    dropOffNote:
      'Direct access via William Nicol Drive (Winnie Mandela Drive) and Bram Fischer Drive straight to 163 Bram Fischer Drive, Ferndale, Randburg.',
    featuredServiceIds: ['wash-and-iron', 'dry-cleaning', 'sneaker-cleaning'],
    seoTitle: 'Laundry & Dry Cleaners Near Bryanston | Mawida Randburg',
    seoDescription:
      'Executive dry cleaning, wash & iron, sneaker care and commercial laundry near Bryanston at 163 Bram Fischer Drive, Ferndale. Call 078 981 0972.',
  },
  {
    slug: 'sandton',
    path: '/areas/sandton',
    name: 'Sandton',
    heroEyebrow: 'Serving Sandton Corporates & Studios · Ferndale Flagship Store',
    heroTitle: 'Commercial Laundry & Dry Cleaning Services Near Sandton',
    heroDescription:
      'Sandton professionals, production companies, hotels, and restaurants partner with Mawida Laundry & Dry Cleaners at 163 Bram Fischer Drive for tailored commercial laundry, executive dry cleaning, and specialist wardrobe care.',
    localContext:
      'Trusted by leading Johannesburg media studios and corporate teams, Mawida bridges residential luxury garment care with reliable recurring commercial schedules for Sandton hospitality, events, and offices.',
    dropOffNote:
      'Connected directly to our Ferndale facility at 163 Bram Fischer Drive via Republic Road and Winnie Mandela Drive / Jan Smuts Avenue.',
    featuredServiceIds: ['dry-cleaning', 'wash-and-iron', 'tailoring'],
    seoTitle: 'Laundry & Dry Cleaners Near Sandton | Mawida Johannesburg',
    seoDescription:
      'Commercial laundry, corporate dry cleaning and wardrobe care serving Sandton from 163 Bram Fischer Drive, Ferndale, Randburg. Call 078 981 0972.',
  },
];

export type ResolvedRoute =
  | { kind: 'static'; meta: RouteMeta; pathname: RoutePath }
  | { kind: 'service'; meta: RouteMeta; pathname: string; service: ServiceItem }
  | { kind: 'area'; meta: RouteMeta; pathname: string; area: AreaMicrosite }
  | { kind: 'article'; meta: RouteMeta; pathname: string; article: ArticleItem };

export function getAllSitemapRoutes(): Array<{
  path: string;
  priority: string;
  changefreq: 'weekly' | 'yearly';
}> {
  return [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/dry-cleaners-randburg', priority: '0.95', changefreq: 'weekly' },
    { path: '/services', priority: '0.9', changefreq: 'weekly' },
    { path: '/commercial-laundry', priority: '0.9', changefreq: 'weekly' },
    { path: '/book-pickup', priority: '0.9', changefreq: 'weekly' },
    { path: '/blog', priority: '0.85', changefreq: 'weekly' },
    { path: '/contact', priority: '0.8', changefreq: 'weekly' },
    { path: '/about-us', priority: '0.7', changefreq: 'weekly' },
    ...ARTICLES.map((article) => ({
      path: article.path,
      priority: '0.85',
      changefreq: 'weekly' as const,
    })),
    ...SERVICES.map((service) => ({
      path: `/services/${service.id}`,
      priority: '0.85',
      changefreq: 'weekly' as const,
    })),
    ...AREA_MICROSITES.map((area) => ({
      path: area.path,
      priority: '0.8',
      changefreq: 'weekly' as const,
    })),
    { path: '/privacy-policy', priority: '0.3', changefreq: 'yearly' },
    { path: '/terms-and-conditions', priority: '0.3', changefreq: 'yearly' },
  ];
}

export function resolveAnyRoute(rawPath: string): ResolvedRoute {
  const cleaned = rawPath.replace(/\/+$/, '') || '/';

  if (Object.hasOwn(ROUTES, cleaned)) {
    const pathname = cleaned as RoutePath;
    return { kind: 'static', meta: ROUTES[pathname], pathname };
  }

  if (cleaned.startsWith('/blog/')) {
    const slug = cleaned.slice('/blog/'.length);
    const article = getArticleBySlug(slug);
    if (article) {
      return {
        kind: 'article',
        pathname: article.path,
        article,
        meta: {
          path: '/blog',
          label: article.headline,
          title: article.metaTitle,
          description: article.metaDescription,
          ogTitle: article.metaTitle,
          ogDescription: article.metaDescription,
        },
      };
    }
  }

  if (cleaned.startsWith('/services/')) {
    const slug = cleaned.slice('/services/'.length);
    const service = SERVICES.find((s) => s.id === slug);
    if (service) {
      const path = `/services/${service.id}`;
      const title = `${service.serviceHeading} | Mawida Laundry`;
      const description = `${service.homeSummary} Assessed and cared for at 163 Bram Fischer Drive, Ferndale, Randburg. Call 078 981 0972.`;
      return {
        kind: 'service',
        pathname: path,
        service,
        meta: {
          path: '/services',
          label: service.name,
          title: title.length > 60 ? `${service.name} Randburg | Mawida Laundry` : title,
          description: description.slice(0, 160),
          ogTitle: `${service.serviceHeading} | Mawida Laundry & Dry Cleaners`,
          ogDescription: description.slice(0, 160),
        },
      };
    }
  }

  if (cleaned.startsWith('/areas/')) {
    const slug = cleaned.slice('/areas/'.length);
    const area = AREA_MICROSITES.find((a) => a.slug === slug);
    if (area) {
      return {
        kind: 'area',
        pathname: area.path,
        area,
        meta: {
          path: '/',
          label: area.name,
          title: area.seoTitle,
          description: area.seoDescription,
          ogTitle: area.seoTitle,
          ogDescription: area.seoDescription,
        },
      };
    }
  }

  return { kind: 'static', meta: ROUTES['/'], pathname: '/' };
}

export interface FaqEntry {
  q: string;
  a: string;
}

export const HOME_FAQS: FaqEntry[] = [
  {
    q: 'Where is Mawida Laundry located?',
    a: '163 Bram Fischer Drive, Ferndale, Randburg, Johannesburg.',
  },
  {
    q: 'What laundry services do you offer?',
    a: 'Dry Cleaning, Wash & Iron, Wash & Fold, Tailoring & Alterations, Clothing Dyeing, Sneaker Cleaning, Carpet Cleaning, and Shoe Stretching.',
  },
  {
    q: 'How long does laundry take?',
    a: 'Turnaround depends on service, fabric type, quantity and current workload. Contact us for an estimate.',
  },
  {
    q: 'Do you offer commercial laundry?',
    a: 'Yes, customised solutions for film production companies, hotels, restaurants and healthcare facilities.',
  },
  {
    q: 'How much do your services cost?',
    a: 'Pricing depends on the service and items. Call 078 981 0972 for a quotation.',
  },
  {
    q: 'Are you open on public holidays?',
    a: 'Yes, 8am to 3pm.',
  },
];

export const SERVICES_FAQS: FaqEntry[] = [
  {
    q: 'Can I request multiple services?',
    a: 'Yes, enquire about several services during your visit or through our quotation form.',
  },
  {
    q: 'Can you clean delicate garments?',
    a: 'We assess garments and their care instructions before recommending treatment.',
  },
  {
    q: 'Can all clothes be dyed?',
    a: 'Not all fabrics are suitable; contact our team for assessment.',
  },
  {
    q: 'Can every shoe be stretched?',
    a: 'Suitability depends on construction and material.',
  },
  {
    q: 'How can I obtain a price?',
    a: 'Call 078 981 0972 or request a quotation online.',
  },
];

export const CONTACT_FAQS: FaqEntry[] = [
  {
    q: 'Where is Mawida Laundry located?',
    a: '163 Bram Fischer Drive, Ferndale, Randburg, Johannesburg.',
  },
  {
    q: 'What is Mawida’s contact number?',
    a: '078 981 0972.',
  },
  {
    q: 'What time do you open during the week?',
    a: '7:30am–6pm Monday to Friday.',
  },
  {
    q: 'Are you open on Saturdays?',
    a: 'Yes, 8am–5pm.',
  },
  {
    q: 'Are you open on public holidays?',
    a: 'Yes, 8am to 3pm.',
  },
  {
    q: 'Can businesses request customised quotations?',
    a: 'Yes, contact our team or complete the commercial quotation form.',
  },
];
