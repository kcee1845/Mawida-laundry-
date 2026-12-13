import type { FaqEntry } from './mawidaData';

export interface ArticleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleSection {
  heading: string;
  paragraphs?: string[];
  bullets?: Array<{ title?: string; text: string }>;
  numbered?: Array<{ title: string; text: string; subBullets?: Array<{ label: string; text: string }> }>;
  table?: ArticleTable;
  note?: string;
}

export interface ArticleItem {
  slug: string;
  path: string;
  category: string;
  readTime: string;
  publishedDate: string;
  headline: string;
  metaTitle: string;
  metaDescription: string;
  summaryHighlight: string;
  intro: string;
  sections: ArticleSection[];
  faqs: FaqEntry[];
  ctaHeading: string;
  ctaCopy: string;
  whatsappButtonLabel: string;
  whatsappPrefill: string;
  bookButtonLabel: string;
  suburbsLine: string;
  relatedServiceIds: string[];
}

export const PICKUP_SUBURBS = [
  'Ferndale',
  'Bordeaux',
  'Blairgowrie',
  'Cresta',
  'Linden',
  'Northriding',
  'Bryanston',
  'Robindale',
  'Northcliff',
  'Sandton',
  'Other',
] as const;

export const PICKUP_TIME_WINDOWS = [
  '08:00 – 10:00 (Morning)',
  '10:00 – 13:00 (Midday)',
  '13:00 – 16:00 (Afternoon)',
  '16:00 – 17:30 (Late Afternoon)',
] as const;

export const PICKUP_ITEM_PRESETS = [
  'Two-Piece Suits & Blazers',
  'Office Shirts',
  'Evening / Wedding Dress',
  'Everyday Wash & Fold',
  'Duvets & Blankets',
  'Curtains & Drapes',
  'Sneakers & Footwear',
  'Stain Treatment Items',
] as const;

export const DRY_CLEANERS_RANDBURG_FAQS: FaqEntry[] = [
  {
    q: 'Do you offer same-day dry cleaning in Randburg?',
    a: 'Yes. Drop off your items at 163 Bram Fischer Drive, Ferndale or book an early morning pickup with Mawida Laundry & Dry Cleaners before our daily cut-off time for same-day express service on standard suits, shirts, and dresses.',
  },
  {
    q: 'How does door-to-door laundry and dry cleaning pickup work?',
    a: 'Simply message Mawida Laundry & Dry Cleaners on WhatsApp at 078 981 0972 or pick a time slot on our online scheduler. Our driver collects your garments from your home or office, our team inspects and cleans them, and we deliver them back fresh and ready to wear.',
  },
  {
    q: 'What are your store operating hours in Ferndale, Randburg?',
    a: 'We are open Monday to Friday from 7:30am to 6pm, Saturday from 8am to 5pm, and on public holidays from 8am to 3pm at 163 Bram Fischer Drive, Ferndale, Randburg.',
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    slug: 'dry-cleaning-prices-randburg',
    path: '/blog/dry-cleaning-prices-randburg',
    category: 'Local Price Guide',
    readTime: '4 min read',
    publishedDate: '2026-04-01',
    headline: 'Dry Cleaning Prices in Randburg: What Should You Expect to Pay?',
    metaTitle: 'Dry Cleaning Prices in Randburg (2026 Price Guide & Pickup)',
    metaDescription:
      'Wondering what dry cleaning costs in Randburg? Check average ZAR prices for suits, shirts, wedding dresses, and duvets, plus pickup from Mawida Laundry & Dry Cleaners.',
    summaryHighlight:
      'In Randburg, standard dry cleaning typically costs between R95 and R180 for a two-piece business suit, R45 to R85 for a formal shirt, and R650 to R1,800+ for wedding dresses or heavy beaded gowns. Final pricing depends on fabric delicacy, stain severity, and whether you choose standard drop-off or door-to-door collection.',
    intro:
      'Whether you commute from Ferndale to Sandton or manage a household in Blairgowrie, knowing fair local rates helps you budget for garment care without risking expensive clothing in a home washing machine.',
    sections: [
      {
        heading: 'Average Dry Cleaning Price Guide in Randburg',
        table: {
          headers: ['Garment / Item', 'Estimated Price Range (ZAR)', 'What Affects the Price?'],
          rows: [
            [
              'Two-Piece Suit (Jacket & Trousers)',
              'R110 – R180',
              'Wool blends, silk linings, and heavy pressing requirements',
            ],
            [
              'Formal / Office Shirt (Laundered & Pressed)',
              'R45 – R85',
              'Collar/cuff stain treatment and hanger vs. folded packaging',
            ],
            [
              'Winter Coat / Trench Coat',
              'R140 – R250',
              'Length, cashmere/wool content, and detachable faux-fur trims',
            ],
            [
              'Evening / Matric Dance Dress',
              'R220 – R550',
              'Pleats, silk chiffon, sequins, or delicate hand-sewn beadwork',
            ],
            [
              'Wedding Dress Cleaning',
              'R750 – R2,200+',
              'Multi-layered tulle, train length, and bodice detailing',
            ],
            [
              'Duvet (Queen / King)',
              'R160 – R280',
              'Feather/down filling vs. hollowfibre and anti-allergen treatment',
            ],
            [
              'Curtains (Per Square Metre or Drop)',
              'R55 – R95 / m²',
              'Blockout linings, pleat styles, and thermal backing',
            ],
          ],
        },
        note: 'Prices vary across Johannesburg North depending on specialized spotting treatments and express turnaround requests.',
      },
      {
        heading: 'What Determines the Cost of Professional Dry Cleaning?',
        numbered: [
          {
            title: 'Fabric Type and Construction',
            text: 'Natural and delicate fibers—such as pure wool, silk, linen, cashmere, and suede—require gentle, temperature-controlled solvents and specialized tension pressing. Structured garments like tailored blazers also take longer to press by hand so lapels keep their natural roll.',
          },
          {
            title: 'Stain Complexity',
            text: 'Standard surface dust and body oils are covered in routine cleaning. However, set-in red wine, braai grease, ink, or yellowing underarm perspiration require targeted pre-spotting chemistry before the main cleaning cycle begins.',
          },
          {
            title: 'Turnaround Speed and Pickup Convenience',
            text: 'Standard turnaround in Randburg is typically 24 to 48 hours. Same-day express services for urgent meetings or events may carry a small rush fee, while scheduled collection and delivery across nearby suburbs often saves you fuel and parking time.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Is dry cleaning cheaper than replacing damaged workwear?',
        a: 'Yes. A quality wool suit or silk blouse in South Africa easily costs R2,500 to R6,000+. Routine professional cleaning costs a fraction of replacement and prevents fiber shrinkage and color fading.',
      },
      {
        q: 'Do Randburg dry cleaners charge extra for pickup and delivery?',
        a: 'Mawida Laundry & Dry Cleaners offers convenient collection and delivery across Ferndale, Bordeaux, Blairgowrie, Linden, Cresta, Northriding, and Bryanston—contact us on WhatsApp at 078 981 0972 for suburb pickup details.',
      },
    ],
    ctaHeading: 'Ready to Refresh Your Wardrobe in Randburg?',
    ctaCopy:
      'Skip the traffic and let Mawida Laundry & Dry Cleaners handle your suits, everyday workwear, and bulky household items.',
    whatsappButtonLabel: 'Chat & Get a Quick Quote on WhatsApp',
    whatsappPrefill:
      "Hi Mawida Laundry & Dry Cleaners! Can I get a quote for dry cleaning?",
    bookButtonLabel: 'Book a Collection Online',
    suburbsLine:
      'We offer reliable drop-off at 163 Bram Fischer Drive, Ferndale and door-to-door pickup across Ferndale, Bordeaux, Blairgowrie, Cresta, Linden, Northriding, and Bryanston.',
    relatedServiceIds: ['dry-cleaning', 'wash-and-iron'],
  },
  {
    slug: 'remove-red-wine-coffee-braai-grease-stains',
    path: '/blog/remove-red-wine-coffee-braai-grease-stains',
    category: 'Emergency Stain Guide',
    readTime: '4 min read',
    publishedDate: '2026-04-02',
    headline:
      'How to Get Red Wine, Coffee, and Braai Grease Out of Clothes (Emergency First-Aid Guide)',
    metaTitle: 'How to Get Red Wine, Coffee & Braai Grease Out of Clothes',
    metaDescription:
      'Spilled red wine, coffee, or braai grease? Follow these emergency stain first-aid steps before booking a professional dry clean pickup with Mawida Laundry & Dry Cleaners in Randburg.',
    summaryHighlight:
      'To stop a fresh stain from setting permanently, immediately blot the excess liquid with a clean white cloth, flush the back of the fabric with cold water (never hot), and avoid rubbing or applying heat. Once stabilized, take delicate or structured garments to a professional dry cleaner within 24 to 48 hours.',
    intro:
      'From weekend braais in Linden to business lunches in Bryanston, spills happen fast. What you do in the first five minutes determines whether your favorite shirt or dress can be saved.',
    sections: [
      {
        heading: 'Step-by-Step Emergency First-Aid by Stain Type',
        numbered: [
          {
            title: 'Red Wine Spills',
            text: 'Red wine contains natural tannins and chromogens that bond quickly to cotton, linen, and wool.',
            subBullets: [
              {
                label: 'Do:',
                text: 'Blot gently with a dry paper towel or clean white cloth to lift surface moisture.',
              },
              {
                label: 'Do:',
                text: 'Flush from the reverse side with cool sparkling water or cold tap water if the garment is washable.',
              },
              {
                label: "Don't:",
                text: 'Pour white wine or table salt over silk or dry-clean-only wool—salt can set certain dyes and damage delicate fibers.',
              },
            ],
          },
          {
            title: 'Coffee and Tea Stains',
            text: 'Tannins in coffee and rooibos tea turn brown and oxidize when exposed to heat.',
            subBullets: [
              {
                label: 'Do:',
                text: 'Dab the spot with cold water immediately. If milk or cream was in the coffee, you are dealing with both a tannin and a protein/fat stain.',
              },
              {
                label: 'Do:',
                text: 'Keep the garment cool and damp until it can be treated.',
              },
              {
                label: "Don't:",
                text: 'Put a coffee-stained shirt into a tumble dryer or iron over it—heat permanently bakes the stain into the weave.',
              },
            ],
          },
          {
            title: 'Braai Grease, Marinade, and Oil Splashes',
            text: 'Oil repels water, meaning plain water alone will not lift grease from fabric.',
            subBullets: [
              {
                label: 'Do:',
                text: 'Scrape off any solid food or marinade gently with a blunt butter knife or spoon.',
              },
              {
                label: 'Do:',
                text: 'Dust the fresh oil spot with cornstarch (Maizena) or bicarbonate of soda to absorb surface grease before bringing it in.',
              },
              {
                label: "Don't:",
                text: 'Rub the grease spot vigorously—friction pushes oil deeper into the yarn and causes fuzzing on dark fabrics.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Why You Should Never Rub a Stain',
        paragraphs: ['Rubbing feels instinctive, but it causes two major problems:'],
        numbered: [
          {
            title: 'Fiber Damage',
            text: 'Friction breaks delicate threads, leaving a permanent faded or "worn" patch on dark cottons and silks.',
          },
          {
            title: 'Deeper Penetration',
            text: 'Grinding a spill pushes pigment past the surface weave into the core of the fiber where home detergents cannot reach.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Should I use hot or cold water on fresh stains?',
        a: 'Always use cold water. Hot water cooks protein stains (like milk, meat juices, and sweat) and sets tannin stains (like wine and coffee) into the fabric.',
      },
      {
        q: 'Can a dry cleaner remove old, set-in stains?',
        a: 'In many cases, yes. Mawida Laundry & Dry Cleaners uses specialized spotting agents, steam guns, and fabric-safe solvents designed for specific stain chemistry—just let us know what caused the stain during drop-off or pickup.',
      },
    ],
    ctaHeading: 'Spilled Something on a Favorite Outfit? Let Us Save It.',
    ctaCopy:
      "Don't risk ruining delicate fabrics with harsh store-bought bleaches. Send us a photo on WhatsApp, and our Randburg team will treat it safely.",
    whatsappButtonLabel: 'Send a Photo for Stain Advice on WhatsApp',
    whatsappPrefill:
      'Hi Mawida Laundry & Dry Cleaners! I need help removing a stain.',
    bookButtonLabel: 'Schedule a Door-to-Door Pickup',
    suburbsLine:
      'Serving households and offices in Ferndale, Bordeaux, Blairgowrie, Cresta, Linden, Northriding, and Bryanston.',
    relatedServiceIds: ['dry-cleaning', 'wash-and-iron'],
  },
  {
    slug: 'how-often-to-dry-clean-a-suit-garment-care',
    path: '/blog/how-often-to-dry-clean-a-suit-garment-care',
    category: 'High-Value Garment Care',
    readTime: '5 min read',
    publishedDate: '2026-04-03',
    headline:
      'How Often Should You Dry Clean a Suit? (Plus Care Tips for Silk, Leather & Gowns)',
    metaTitle: 'How Often Should You Dry Clean a Suit? (+ Wedding Gown & Silk Care)',
    metaDescription:
      'Learn how often to dry clean wool suits, preserve wedding dresses, and care for silk and leather in South Africa. Book door-to-door collection with Mawida Laundry & Dry Cleaners in Randburg.',
    summaryHighlight:
      'You should dry clean a wool business suit every 4 to 6 wears—or immediately after a spill, heavy perspiration, or noticeable odor. Over-cleaning wears down natural wool fibers, while waiting too long allows body oils and dust to weaken the fabric and attract moths.',
    intro:
      'For professionals commuting daily between Cresta, Ferndale, and Sandton, proper between-wear habits keep your tailoring sharp and double the lifespan of your wardrobe.',
    sections: [
      {
        heading: 'Suit Care Schedule: What to Do Between Cleanings',
        bullets: [
          {
            title: 'Rest Your Suit for 24 Hours',
            text: 'Never wear the same wool suit two days in a row. Wool needs 24 hours on a wide, contoured wooden hanger to release moisture and recover its natural shape.',
          },
          {
            title: 'Brush After Each Wear',
            text: 'Use a soft natural-bristle clothes brush to sweep away dust and dried skin particles before they settle into the weave.',
          },
          {
            title: 'Steam Instead of Ironing',
            text: 'Lightly steaming a jacket relaxes wrinkles without scorching wool or creating shiny press marks on lapels.',
          },
          {
            title: 'Always Clean Matching Pieces Together',
            text: 'If you dry clean your suit jacket, send the matching trousers at the same time so both pieces age and hold color evenly.',
          },
        ],
      },
      {
        heading: 'Caring for High-Value & Delicate Garments in South Africa',
        numbered: [
          {
            title: 'Wedding Dresses & Matric Dance Gowns',
            text: 'Invisible spills—like clear champagne, sugar, perfume, and sweat—turn dark yellow months after an event. Have your gown professionally cleaned within 2 to 4 weeks after your wedding or matric dance, and store it in a breathable, acid-free garment bag rather than plastic.',
          },
          {
            title: 'Silk, Cashmere, and Traditional / Beaded Attire',
            text: 'Delicate silk blouses, cashmere knits, and embellished outfits can shrink, bleed dye, or lose beadwork in standard home machines. Professional low-agitation cleaning protects delicate trims while removing body oils safely.',
          },
          {
            title: 'Leather, Suede, and Highveld Winter Coats',
            text: 'Before packing heavy wool coats, leather jackets, or suede boots away for the Johannesburg summer, have them cleaned and conditioned. Storing uncleaned winter wear invites mildew and fabric pests during warmer months.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Why do dry-cleaned suits last longer than machine-washed ones?',
        a: "Tailored jackets contain internal canvas, shoulder padding, and interlinings that warp or shrink when submerged in water. Dry cleaning uses gentle, water-free solvents that clean the fabric while preserving the garment's internal structure.",
      },
      {
        q: 'How should I store my suits and coats at home?',
        a: 'Use broad-shouldered wooden hangers instead of thin wire hangers, leave space between garments in your cupboard for airflow, and use breathable fabric garment bags instead of dry-cleaner plastic bags for long-term storage.',
      },
    ],
    ctaHeading: 'Trust Your Best Garments with Mawida Laundry & Dry Cleaners',
    ctaCopy:
      'From everyday corporate suits to once-in-a-lifetime wedding gowns, we treat every piece with precision care and hand-finishing.',
    whatsappButtonLabel: 'Message Us on WhatsApp for Suit & Gown Care',
    whatsappPrefill:
      "Hi Mawida Laundry & Dry Cleaners! I'd like to book suit or delicate garment cleaning.",
    bookButtonLabel: 'Book Your Garment Pickup Online',
    suburbsLine:
      'Convenient collection and delivery across Ferndale, Bordeaux, Blairgowrie, Cresta, Linden, Northriding, and Bryanston.',
    relatedServiceIds: ['dry-cleaning', 'tailoring', 'clothing-dyeing'],
  },
  {
    slug: 'washing-vs-dry-cleaning-duvets-curtains-randburg',
    path: '/blog/washing-vs-dry-cleaning-duvets-curtains-randburg',
    category: 'Household & Bulky Items',
    readTime: '4 min read',
    publishedDate: '2026-04-04',
    headline:
      'Washing vs. Dry Cleaning Duvets, Curtains, and Bulky Bedding: What Homeowners Need to Know',
    metaTitle: 'Washing vs. Dry Cleaning Duvets & Curtains (Randburg Care Guide)',
    metaDescription:
      'Should you wash or dry clean heavy duvets and blockout curtains? Avoid shrinkage and clumping—book door-to-door bulky item pickup with Mawida Laundry & Dry Cleaners in Randburg.',
    summaryHighlight:
      'Heavy winter duvets, blockout curtains, and delicate quilts should be professionally cleaned rather than forced into a standard home washing machine. Home machines lack the drum space for proper rinsing and agitation, which often causes clumped down fillings, shrunk curtain linings, and burnt-out washing machine motors.',
    intro:
      'For homeowners across Blairgowrie, Northriding, and Bryanston, knowing when to choose professional wet cleaning versus dry cleaning keeps your home fresh, allergen-free, and protected from costly fabric damage.',
    sections: [
      {
        heading: 'Duvets, Curtains, and Upholstery: Best Cleaning Method by Item',
        table: {
          headers: ['Household Item', 'Recommended Method', 'Why It Matters'],
          rows: [
            [
              'Feather & Down Duvets',
              'Commercial Wet Cleaning & Tumble Conditioning',
              'Restores loft and fluffiness without clumping or mildew odors',
            ],
            [
              'Hollowfibre / Microfibre Duvets',
              'High-Capacity Commercial Wash',
              'Ensures full detergent rinse and fast, hygienic drying',
            ],
            [
              'Blockout & Thermal Curtains',
              'Specialized Dry Cleaning',
              'Prevents rubberized or acrylic backing from peeling, cracking, or shrinking',
            ],
            [
              'Linen, Silk & Velvet Drapes',
              'Solvent Dry Cleaning',
              'Protects delicate weaves and custom pleats from water distortion',
            ],
            [
              'Cushion Covers & Throws',
              'Dry Clean or Gentle Wet Clean (Per Care Tag)',
              'Prevents zipper warping and color bleed across contrasting fabrics',
            ],
          ],
        },
      },
      {
        heading: '3 Risks of Washing Bulky Items at Home',
        numbered: [
          {
            title: 'Incomplete Drying and Mildew',
            text: 'A king-size duvet absorbs several litres of water. Without high-capacity commercial extractors and large-drum dryers, moisture stays trapped inside the core—leading to damp smells and mildew even after days on a washing line.',
          },
          {
            title: 'Curtain Shrinkage and Ruined Blockout Linings',
            text: 'Curtains hang under their own weight. Standard water washing can shrink outer fabrics at a different rate than the inner lining, leaving uneven hems, puckered seams, or cracked blockout coatings that let morning sunlight leak through.',
          },
          {
            title: 'Strain on Domestic Appliances',
            text: 'Overloading a 7kg or 8kg home machine with wet bedding throws the drum off balance, wearing out bearings and suspension springs prematurely.',
          },
        ],
      },
      {
        heading: 'How Often Should You Clean Household Textiles?',
        bullets: [
          {
            title: 'Duvets and Blankets',
            text: 'Every 3 to 6 months, or at the change of each Highveld season before packing winter bedding away.',
          },
          {
            title: 'Curtains and Sheers',
            text: 'Every 6 to 12 months to remove Johannesburg dust, pollen, cooking oils, and pet dander.',
          },
          {
            title: 'Scatter Cushion Covers',
            text: 'Every 3 to 4 months, or immediately after spills.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Should curtains be dry cleaned or washed?',
        a: 'Most lined, pleated, velvet, silk, or blockout curtains must be dry cleaned to prevent shrinkage and lining damage. Lightweight unlined cotton or polyester sheers can often be gently wet cleaned depending on the care label.',
      },
      {
        q: 'How long does professional duvet and curtain cleaning take in Randburg?',
        a: 'Standard turnaround for duvets and curtains at Mawida Laundry & Dry Cleaners is typically 48 to 72 hours, ensuring thorough cleaning, gentle drying, and careful pressing or folding before return.',
      },
    ],
    ctaHeading: 'Need Your Duvets or Curtains Cleaned Without the Heavy Lifting?',
    ctaCopy:
      'Skip the struggle of stuffing bulky bedding into your car. Mawida Laundry & Dry Cleaners collects, cleans, and delivers fresh, ready-to-use duvets and curtains straight to your door.',
    whatsappButtonLabel: 'Get a Duvet or Curtain Quote on WhatsApp',
    whatsappPrefill:
      "Hi Mawida Laundry & Dry Cleaners! I'd like a quote for duvet or curtain cleaning.",
    bookButtonLabel: 'Book a Bulky-Item Collection Online',
    suburbsLine:
      'Proudly serving homes across Ferndale, Bordeaux, Blairgowrie, Cresta, Linden, Northriding, and Bryanston.',
    relatedServiceIds: ['carpet-cleaning', 'wash-and-fold'],
  },
];

export function getArticleBySlug(slug: string): ArticleItem | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

export function buildWhatsappUrl(message: string): string {
  return `https://wa.me/27789810972?text=${encodeURIComponent(message)}`;
}
