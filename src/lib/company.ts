export const SITE_URL = 'https://mitsadhana.com';

export interface CoFounder {
  name: string;
  alternateName?: string;
  initials: string;
  role: string;
  summary: string;
}

export const FOUNDERS_IMAGE = {
  src: '/images/mits-sadhana-founders.jpg',
  width: 1024,
  height: 682,
  alt: 'Mits Sadhana Founders — Vivek Diwedi, Rohan Shukla, and Subhash Dubey (Subash Dubey)',
  caption:
    'Co-Founders of Mits Sadhana (left to right): Vivek Diwedi, Rohan Shukla, and Subhash Dubey (Subash Dubey).',
} as const;

export const CO_FOUNDERS: readonly CoFounder[] = [
  {
    name: 'Vivek Diwedi',
    initials: 'VD',
    role: 'Co-Founder, Mits Sadhana',
    summary:
      'Co-Founder guiding spiritual operations, partner trust, and authentic Vedic service standards across Mits Sadhana.',
  },
  {
    name: 'Rohan Shukla',
    initials: 'RS',
    role: 'Co-Founder, Mits Sadhana',
    summary:
      'Co-Founder leading platform technology, digital product experience, and the Mits Sadhana mobile and web ecosystem.',
  },
  {
    name: 'Subash Dubey',
    alternateName: 'Subhash Dubey',
    initials: 'SD',
    role: 'Co-Founder, Mits Sadhana',
    summary:
      'Co-Founder driving field operations, verified Pandit and Mali partner onboarding, and reliable morning fulfillment.',
  },
] as const;

export const CO_FOUNDERS_LINE = 'Vivek Diwedi, Rohan Shukla, and Subash Dubey';
