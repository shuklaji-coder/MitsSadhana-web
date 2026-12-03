export const SITE_URL = 'https://mitssadhana.in';

export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.rohan2342.MitSadhana';

export const SUPPORT_WHATSAPP_NUMBER = '919580849709';

/** Builds a pre-filled WhatsApp click-to-chat URL pointing to official Mits Sadhana support. */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_URL = buildWhatsAppUrl(
  'Namaste Mits Sadhana team, I want to know more about your services'
);

export const SUPPORT_PHONE_DISPLAY = '+91 95808 49709';
export const SUPPORT_PHONE_TEL = 'tel:+919580849709';
export const BRAND_NAME = 'Mits Sadhana';
export const LEGAL_NAME = 'MitSadhana Spiritual Services';
export const CONTACT_EMAIL = 'support@mitssadhana.in';
export const SUPPORT_EMAIL = 'support@mitssadhana.in';
export const SERVICE_AREAS = [
  'Vasai-Virar',
  'Palghar',
  'Mumbai Metropolitan Region',
  'Maharashtra',
  'India',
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
  highlightNote: string;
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
    highlightNote: 'Only ₹10 / day • 30 Days',
    accent: 'default',
    features: [
      '1 Fresh Flower Mala (Daily Garland)',
      'Sacred Belpatra & Durva Grass',
      '3–4 Fresh Daily Puja Flowers',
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
    highlightNote: '₹11 / day • Saturday Nimbu-Mirchi',
    badge: 'Most Popular',
    featured: true,
    accent: 'popular',
    features: [
      'Everything in Daily Puja Basic',
      'Saturday Fresh Nimbu-Mirchi Included',
      '1 Fresh Flower Mala + Belpatra + Durva',
      'Punctual 6:00 AM – 8:00 AM Delivery',
      'Dedicated Local Verified Mali',
    ],
    ctaLabel: 'Get Most Popular',
  },
  {
    id: 'premium',
    tag: 'Premium Rituals',
    name: 'Premium Devotion',
    subtitle: 'Handpicked blooms for grand home altars',
    price: 599,
    highlightNote: 'Priority 5:30 AM Brahmamuhurta Slot',
    accent: 'vip',
    features: [
      '8–10 Handpicked Flowers (Lotus & Rose)',
      'Handcrafted Double-Strand Mala',
      'Generous Belpatra, Durva & Tulsi',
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
    highlightNote: 'Priority Slot + Saturday Protection',
    badge: 'Best Value',
    accent: 'value',
    features: [
      'Everything in Premium Devotion',
      'Saturday Fresh Nimbu-Mirchi Included',
      'Priority 5:30 AM Morning Slot',
      'Handcrafted Double-Strand Mala',
      'VIP Priority Mali Support',
    ],
    ctaLabel: 'Get Best Value',
  },
] as const;
