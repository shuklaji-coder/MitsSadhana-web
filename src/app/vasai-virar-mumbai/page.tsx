import type { Metadata } from 'next';
import Link from 'next/link';
import {
  CO_FOUNDERS_LINE,
  FLOWER_PLANS,
  PLAY_STORE_URL,
  SITE_URL,
  SUPPORT_PHONE_DISPLAY,
  SUPPORT_PHONE_TEL,
  WHATSAPP_URL,
} from '@/lib/company';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { LocalCoverageSection } from '@/components/LocalCoverageSection';
import { RevealOnScroll } from '@/components/RevealOnScroll';
import { SacredEmbers } from '@/components/SacredEmbers';
import {
  CheckCircleIcon,
  FlameIcon,
  FlowerIcon,
  PhoneIcon,
  PlayStoreIcon,
  ShieldCheckIcon,
  WhatsAppIcon,
} from '@/components/Icons';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Vasai-Virar, Nalasopara & Mumbai — Pandit Booking & Daily Puja Flowers',
  description:
    'Book verified Vedic Pandits with PIN escrow and subscribe to 6:00 AM – 8:00 AM fresh daily puja flower delivery across Vasai (401201, 401202, 401207, 401208), Nalasopara (401203, 401209), and South Mumbai (400001–400005).',
  keywords: [
    'Pandit ji booking Vasai East',
    'Pandit booking Vasai West',
    'daily puja flower delivery Nalasopara',
    'morning puja flowers 401208',
    'Griha Pravesh Pandit Vasai Virar',
    'Satyanarayan Katha Pandit Nalasopara',
    'puja garland subscription South Mumbai',
    'Eco Nirmalaya pickup Vasai Virar Palghar',
  ],
  alternates: {
    canonical: '/vasai-virar-mumbai',
  },
  openGraph: {
    title: 'Vasai-Virar, Nalasopara & Mumbai Service Guide | Mits Sadhana',
    description:
      'Live morning 6:00 AM – 8:00 AM flower delivery, verified Vedic Pandits & free Eco Nirmalaya pickup across Vasai, Nalasopara & South Mumbai.',
    url: '/vasai-virar-mumbai',
  },
};

const LOCAL_RITUALS = [
  {
    title: 'Griha Pravesh & Vastu Shanti',
    details: 'Complete Muhurat consultation, Vedic Acharya assignment, and Havan Samagri coordination across Vasai, Nalasopara & Mumbai.',
  },
  {
    title: 'Satyanarayan Katha & Abhishek',
    details: 'Authentic Sankalp-to-Aarti recitation with transparent Dakshina held in 4-digit PIN escrow until ceremony completion.',
  },
  {
    title: 'Daily 6–8 AM Puja Flowers & Mala',
    details: 'Fresh marigold, rose, belpatra, and durva starting at ₹299/month, with optional 5:30 AM Brahmamuhurta priority slot.',
  },
  {
    title: 'Free Eco Nirmalaya Upcycling',
    details: 'Doorstep pickup of used garlands, belpatra, tulsi & clay diyas from homes and mandirs — converted to natural dhoop and compost.',
  },
] as const;

const localBreadcrumbSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: SITE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Vasai-Virar, Nalasopara & Mumbai Coverage',
          item: `${SITE_URL}/vasai-virar-mumbai`,
        },
      ],
    },
    {
      '@type': 'Service',
      name: 'Local Pandit Booking & Daily Puja Flower Delivery in Vasai, Nalasopara & Mumbai',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: [
        'Vasai East 401208',
        'Vasai West 401201',
        'Vasai Road 401202',
        'Evershine City 401207',
        'Nalasopara West 401203',
        'Nalasopara East 401209',
        'South Mumbai 400001-400005',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Local Puja Flower Plans',
        itemListElement: FLOWER_PLANS.map((plan) => ({
          '@type': 'Offer',
          name: plan.name,
          price: plan.price,
          priceCurrency: 'INR',
          url: `${SITE_URL}/#plans`,
        })),
      },
    },
  ],
};

export default function VasaiVirarMumbaiPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8EE] text-[#1F0E04]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBreadcrumbSchema).replace(/</g, '\\u003c'),
        }}
      />
      <SiteHeader />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#7D2703] via-[#B84205] to-[#D95409] text-white py-16 px-5 sm:px-8 border-b border-[#FFD166]/45 text-center">
        <SacredEmbers />
        <div className="max-w-4xl mx-auto relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-amber-200/85 mb-4 flex items-center justify-center gap-2">
            <Link href="/" className="hover:text-[#FFD166] transition">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#FFD166] font-semibold">Vasai-Virar &amp; Mumbai Coverage</span>
          </nav>
          <span className="inline-block bg-[#FF6B00]/25 border border-[#FFD166]/45 text-[#FFD166] text-[11px] font-bold uppercase tracking-[0.18em] px-4 py-1 rounded-full mb-4">
            Local Service Guide
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-4">
            Verified Pandits &amp; Daily Flowers in Vasai-Virar, Nalasopara &amp; Mumbai
          </h1>
          <p className="text-amber-100/85 text-sm sm:text-lg max-w-2xl mx-auto mb-7">
            Headquartered in Vasai East, Palghar and co-founded by {CO_FOUNDERS_LINE}. Check your pincode, explore daily
            6:00 AM – 8:00 AM flower subscriptions, and book verified Vedic Acharyas with PIN-escrow protection.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#240B03] hover:bg-[#3A1407] text-[#FFD166] font-bold text-sm px-6 py-3 rounded-xl shadow-lg transition"
            >
              <PlayStoreIcon className="w-4 h-4" />
              <span>Download Mits Sadhana App</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm px-5 py-3 rounded-xl shadow-lg transition"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp {SUPPORT_PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </section>

      <main className="flex-1">
        <LocalCoverageSection showGuideLink={false} />

        <section className="py-16 px-5 sm:px-8 bg-[#FFF8EE]">
          <div className="max-w-6xl mx-auto">
            <RevealOnScroll className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="font-serif text-3xl font-bold text-[#240B03] mb-3">
                Popular Rituals &amp; Daily Seva Near You
              </h2>
              <p className="text-sm sm:text-base text-[#5E3A22]">
                Trusted by households and housing societies for morning mandir puja flowers, Vedic rituals, and respectful Nirmalaya upcycling.
              </p>
            </RevealOnScroll>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {LOCAL_RITUALS.map((item, idx) => (
                <RevealOnScroll key={item.title} delayMs={idx * 80}>
                  <article className="h-full rounded-3xl bg-white border border-[#F2D3A8] p-7 shadow-xs">
                    <div className="flex items-center gap-2.5 text-[#D9480F] font-bold text-xs uppercase tracking-wider mb-2">
                      {idx % 2 === 0 ? <FlameIcon className="w-4 h-4" /> : <FlowerIcon className="w-4 h-4" />}
                      <span>Verified Local Seva</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#240B03] mb-2">{item.title}</h3>
                    <p className="text-sm text-[#5E3A22] leading-relaxed">{item.details}</p>
                  </article>
                </RevealOnScroll>
              ))}
            </div>

            <div className="rounded-3xl bg-white border border-[#E9C28E] p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-100 border border-emerald-200 px-3 py-1 rounded-full mb-3">
                  <ShieldCheckIcon className="w-4 h-4" />
                  <span>Direct Helpline &amp; PIN-Escrow Safety</span>
                </div>
                <h2 className="font-serif text-2xl font-bold text-[#240B03] mb-1">
                  Need Assistance for Your Locality or Housing Society?
                </h2>
                <p className="text-sm text-[#5E3A22]">
                  Speak directly with our support desk on {SUPPORT_PHONE_DISPLAY} for custom Puja Muhurat dates or recurring mandir flowers.
                </p>
                <div className="mt-3 flex flex-wrap gap-3 text-xs text-[#5E3A22]">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-700" /> Verified Mali &amp; Acharya IDs
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-700" /> Razorpay PIN Escrow Protection
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href={SUPPORT_PHONE_TEL}
                  className="inline-flex items-center gap-2 bg-[#240B03] hover:bg-[#3A1407] text-[#FFD166] font-bold text-sm px-5 py-3 rounded-xl transition"
                >
                  <PhoneIcon className="w-4 h-4" />
                  <span>Call {SUPPORT_PHONE_DISPLAY}</span>
                </a>
                <Link
                  href="/#plans"
                  className="inline-flex items-center gap-2 bg-[#FFF4E0] hover:bg-[#FFE6BC] text-[#9A3412] border border-[#F2D3A8] font-bold text-sm px-5 py-3 rounded-xl transition"
                >
                  <span>View Flower Plans</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
