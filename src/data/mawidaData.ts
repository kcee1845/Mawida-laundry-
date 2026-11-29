export type RoutePath =
  | '/'
  | '/services'
  | '/commercial-laundry'
  | '/about-us'
  | '/contact'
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
  address: {
    streetAddress: '163 Bram Fischer Drive',
    addressLocality: 'Ferndale, Randburg',
    city: 'Johannesburg',
    addressRegion: 'Gauteng',
    addressCountry: 'ZA',
    fullDisplay:
      '163 Bram Fischer Drive, Ferndale, Randburg, Johannesburg, Gauteng, South Africa',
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
      'Life’s too busy for laundry. Leave it to Mawida. Discover professional laundry, dry cleaning and specialised fabric care at 163 Bram Fischer Drive, Ferndale, Randburg.',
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
}

export const CLIENTS: ClientItem[] = [
  {
    name: 'Media Film Service',
    logoSrc: '/assets/aistudio/image_906646fd.png',
    cardClass: 'bg-[#F1F2F3] border-[#D5DDE3] hover:border-[#076F85]/60 p-0',
    imgClass: 'h-[195%] sm:h-[190%] w-auto max-w-none object-contain',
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
  },
  {
    name: 'LF Media Innovation Centre',
    logoSrc: '/assets/aistudio/image_ec43dd17.png',
    cardClass: 'bg-white border-[#D5DDE3] hover:border-[#076F85]/60 p-2.5',
    imgClass: 'max-h-[80px] sm:max-h-[88px] max-w-full w-auto object-contain',
  },
  {
    name: 'Siphile Consulting Co.',
    logoSrc: '/assets/aistudio/image_a0558b83.png',
    cardClass: 'bg-white border-[#D5DDE3] hover:border-[#076F85]/60 p-2.5',
    imgClass: 'max-h-[80px] sm:max-h-[88px] max-w-full w-auto object-contain',
  },
  {
    name: 'Kamel Kross',
    logoSrc: '/assets/aistudio/image_fc6446b8.png',
    cardClass: 'bg-white border-[#D5DDE3] hover:border-[#076F85]/60 p-2.5',
    imgClass: 'max-h-[80px] sm:max-h-[88px] max-w-full w-auto object-contain',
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
