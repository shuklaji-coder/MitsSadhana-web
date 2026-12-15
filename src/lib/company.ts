export const SITE_URL = 'https://mitssadhana.in';

export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.rohan2342.MitSadhana';

export const SUPPORT_WHATSAPP_NUMBER = '918655618944';

/** Builds a pre-filled WhatsApp click-to-chat URL pointing to official Mits Sadhana support. */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_URL = buildWhatsAppUrl(
  'Namaste Mits Sadhana team, I want to know more about your services'
);

export const SOCIETY_BULK_WHATSAPP_URL = buildWhatsAppUrl(
  'Namaste Mits Sadhana! We want to inquire about daily flower garlands or verified Pandits for our Housing Society or Mandir.'
);

export const buildPincodeWaitlistWhatsAppUrl = (pincode: string) =>
  buildWhatsAppUrl(
    `Namaste Mits Sadhana! Please notify us when 6:00 AM - 8:00 AM puja flowers & Pandit service start in pincode ${pincode}.`
  );

export const SUPPORT_PHONE_DISPLAY = '+91 86556 18944';
export const SUPPORT_PHONE_TEL = 'tel:+918655618944';
export const SUPPORT_PHONE_SCHEMA = '+91-8655618944';
export const BRAND_NAME = 'Mits Sadhana';
export const LEGAL_NAME = 'MitSadhana Spiritual Services';
export const CONTACT_EMAIL = 'support@mitssadhana.in';
export const SUPPORT_EMAIL = 'support@mitssadhana.in';
export const SERVICE_AREAS = [
  'Vasai East',
  'Vasai West',
  'Nalasopara East',
  'Nalasopara West',
  'Vasai-Virar',
  'Palghar',
  'South Mumbai',
  'Mumbai Metropolitan Region',
  'Maharashtra',
  'India',
] as const;

export interface ServiceZone {
  region: string;
  pincodes: readonly string[];
  areas: string;
  slotNote: string;
  highlights: readonly string[];
}

/** Active serviceable pincodes synced with MitSadhanaNew/constants/service-areas.ts */
export const SERVICEABLE_PINCODE_ZONES: readonly ServiceZone[] = [
  {
    region: 'Vasai (East & West)',
    pincodes: ['401201', '401202', '401207', '401208'],
    areas: 'Vasai East, Vasai West, Vasai Road, Evershine City, Vasant Nagari',
    slotNote: '6:00 AM – 8:00 AM Standard • 5:30 AM Priority Slot',
    highlights: [
      'Daily Puja Flower Subscriptions',
      'Verified Vedic Pandits',
      'Free Eco Nirmalaya Pickup',
    ],
  },
  {
    region: 'Nalasopara (East & West)',
    pincodes: ['401203', '401209'],
    areas: 'Nalasopara West, Nalasopara East, Achole Road, Yashwant Gaurav, Tulinj',
    slotNote: '6:00 AM – 8:00 AM Standard • 5:30 AM Priority Slot',
    highlights: [
      'Saturday Nimbu-Mirchi Add-on',
      'Satyanarayan & Griha Pravesh',
      'Free Eco Nirmalaya Pickup',
    ],
  },
  {
    region: 'South Mumbai',
    pincodes: ['400001', '400002', '400003', '400004', '400005'],
    areas: 'Fort, Kalbadevi, Masjid Bunder, Girgaon & Colaba',
    slotNote: 'Morning Slot & Advance Vedic Pandit Scheduling',
    highlights: [
      'Consecrated Samagri & Mala',
      'Verified Vedic Acharyas',
      'Society & Mandir Bulk Supply',
    ],
  },
] as const;

export const UPCOMING_CORRIDORS = [
  { name: 'Virar East & West', pincodeHint: '401303 / 401305', status: 'Expansion Queue' },
  { name: 'Mira-Bhayandar', pincodeHint: '401105 / 401107', status: 'Expansion Queue' },
  { name: 'Borivali & Kandivali', pincodeHint: '400066 / 400067 / 400092', status: 'Expansion Queue' },
  { name: 'Thane & Palghar HQ', pincodeHint: '400601 / 401404', status: 'Expansion Queue' },
] as const;

export const REGISTERED_OFFICE =
  'MitSadhana Spiritual Services, Vasai East, Palghar, Maharashtra - 401208, India.';

export interface CoFounder {
  name: string;
  alternateName?: string;
  initials: string;
  positionLabel: string;
  role: string;
  roleBadge: string;
  summary: string;
  focusAreas: readonly string[];
}

export const FOUNDERS_IMAGE = {
  src: '/images/mits-sadhana-founders-v2.jpg',
  width: 1024,
  height: 768,
  alt: 'Mits Sadhana Co-Founders — Vivek Diwedi (Left), Rohan Shukla (Center), and Subhash Dubey (Right)',
  caption:
    'Co-Founders of Mits Sadhana — Left: Vivek Diwedi • Center: Rohan Shukla • Right: Subhash Dubey',
} as const;

export const CO_FOUNDERS: readonly CoFounder[] = [
  {
    name: 'Vivek Diwedi',
    initials: 'VD',
    positionLabel: 'Seated Left',
    role: 'Co-Founder, Mits Sadhana',
    roleBadge: 'Spiritual Operations & Vedic Trust',
    summary:
      'Guides spiritual operations, authentic Vedic ritual standards, and devotee trust across every Mits Sadhana puja and daily flower offering.',
    focusAreas: ['Vedic Standards', 'Partner Trust', 'Devotee Care'],
  },
  {
    name: 'Rohan Shukla',
    initials: 'RS',
    positionLabel: 'Standing Center',
    role: 'Co-Founder, Mits Sadhana',
    roleBadge: 'Technology & Product Ecosystem',
    summary:
      'Leads platform architecture, the Mits Sadhana Android/iOS & web experience, AI Guru, and Razorpay PIN-escrow booking workflows.',
    focusAreas: ['App & Web Tech', 'AI Guru & Cloud', 'PIN-Escrow Safety'],
  },
  {
    name: 'Subhash Dubey',
    alternateName: 'Subash Dubey',
    initials: 'SD',
    positionLabel: 'Seated Right',
    role: 'Co-Founder, Mits Sadhana',
    roleBadge: 'Field Operations & Fulfillment',
    summary:
      'Drives ground logistics, verified Pandit and Mali partner onboarding, 6:00 AM – 8:00 AM morning flower delivery, and Nirmalya eco-recycling drives.',
    focusAreas: ['Pandit & Mali Ops', '6–8 AM Morning Delivery', 'Eco Nirmalya Pickup'],
  },
] as const;

export const CO_FOUNDERS_LINE = 'Vivek Diwedi, Rohan Shukla, and Subhash Dubey';

export interface FlowerPlan {
  id: string;
  tag: string;
  name: string;
  subtitle: string;
  price: number;
  yearlyPrice: number;
  yearlySavings: number;
  image: string;
  highlightNote: string;
  yearlyHighlightNote: string;
  badge?: string;
  featured?: boolean;
  accent?: 'default' | 'popular' | 'vip' | 'value';
  features: readonly string[];
  ctaLabel: string;
}

export const FLOWER_PLANS: readonly FlowerPlan[] = [
  {
    id: 'basic',
    tag: 'Daily Essential',
    name: 'Daily Puja Basic',
    subtitle: 'Ideal for daily home mandir worship',
    price: 299,
    yearlyPrice: 2990,
    yearlySavings: 598,
    image: '/images/plans/plan-299-basic.jpg',
    highlightNote: 'Only ₹10 / day • 30 Days',
    yearlyHighlightNote: '2 Months Free • Saves ₹598/yr',
    accent: 'default',
    features: [
      '1 Fresh Genda Mala (Daily Garland)',
      'Fresh 3-Leaf Belpatra & Thin Durva',
      '3–4 Loose Fresh Puja Flowers',
      'Punctual 6:00 AM – 8:00 AM Delivery',
      'Vacation Pause Anytime via App',
    ],
    ctaLabel: 'Subscribe on App',
  },
  {
    id: 'popular',
    tag: 'Home Protection',
    name: 'Daily + Nimbu Mirchi',
    subtitle: 'Daily flowers with Saturday Nazar Suraksha',
    price: 329,
    yearlyPrice: 3348,
    yearlySavings: 600,
    image: '/images/plans/plan-329-nimbu.jpg',
    highlightNote: '₹11 / day • Saturday Nimbu-Mirchi',
    yearlyHighlightNote: 'Priority Yearly Lock • Saves ₹600/yr',
    badge: 'Most Popular',
    featured: true,
    accent: 'popular',
    features: [
      '1 Fresh Genda Mala + Belpatra & Durva',
      '3–4 Loose Fresh Puja Flowers',
      'Saturday Fresh Nimbu-Mirchi Included',
      'Punctual 6:00 AM – 8:00 AM Delivery',
      'Dedicated Local Verified Mali',
    ],
    ctaLabel: 'Get Most Popular',
  },
  {
    id: 'premium',
    tag: 'Premium Rituals',
    name: 'Premium Devotion',
    subtitle: 'Rich blooms for grand home altars',
    price: 599,
    yearlyPrice: 5990,
    yearlySavings: 1198,
    image: '/images/plans/plan-599-premium.jpg',
    highlightNote: 'Priority 5:30 AM Brahmamuhurta Slot',
    yearlyHighlightNote: '2 Months Free • Saves ₹1,198/yr',
    accent: 'vip',
    features: [
      '1 Large Premium Mala (Genda, Rose & Mogra)',
      '8–10 Loose Fresh Flowers (Lotus, Rose & Hibiscus)',
      'Generous Belpatra & Durva Grass',
      'Priority 5:30 AM Morning Slot',
      'Vacation Pause & Flexible Dates',
    ],
    ctaLabel: 'Subscribe on App',
  },
  {
    id: 'value',
    tag: 'Best Value',
    name: 'Premium + Nimbu',
    subtitle: 'Complete devotion & protection bundle',
    price: 629,
    yearlyPrice: 6348,
    yearlySavings: 1200,
    image: '/images/plans/plan-629-premium-nimbu.jpg',
    highlightNote: 'Priority Slot + Saturday Protection',
    yearlyHighlightNote: 'Best Annual Saver • Saves ₹1,200/yr',
    badge: 'Best Value',
    accent: 'value',
    features: [
      '1 Large Premium Mala + 8–10 Loose Flowers',
      'Generous Belpatra & Durva Grass',
      'Saturday Fresh Nimbu-Mirchi Included',
      'Priority 5:30 AM Morning Slot',
      'VIP Priority Mali Support',
    ],
    ctaLabel: 'Get Best Value',
  },
] as const;
