import {
  CO_FOUNDERS_LINE,
  FLOWER_PLANS,
  SITE_URL,
  SUPPORT_PHONE_DISPLAY,
  WHATSAPP_URL,
} from '@/lib/company';
import { CoFoundersGrid, FoundersPortrait } from '@/components/FoundersPortrait';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SacredCanvas3D } from '@/components/SacredCanvas3D';
import { TiltCard3D } from '@/components/TiltCard3D';
import { RevealOnScroll } from '@/components/RevealOnScroll';
import { ShlokaMarquee } from '@/components/ShlokaMarquee';
import { EcoNirmalayaSection } from '@/components/EcoNirmalayaSection';
import { PanditSevaSection } from '@/components/PanditSevaSection';
import { SacredEmbers } from '@/components/SacredEmbers';
import { HeroContent } from '@/components/HeroContent';
import { AnimatedFaq } from '@/components/AnimatedFaq';
import { LocalCoverageSection } from '@/components/LocalCoverageSection';
import { FlowerPlansSection } from '@/components/FlowerPlansSection';
import { AnimatedTrustMetrics } from '@/components/AnimatedTrustMetrics';
import { AnimatedWorkflowSteps } from '@/components/AnimatedWorkflowSteps';
import { FloatingStickyCta } from '@/components/FloatingStickyCta';
import {
  BookOpenIcon,
  ClockIcon,
  FlameIcon,
  FlowerIcon,
  ShieldCheckIcon,
  WhatsAppIcon,
} from '@/components/Icons';

const SERVICES = [
  {
    title: 'Verified Vedic Pandits',
    description:
      'Book background-checked Vedic Acharyas for Satyanarayan Katha, Griha Pravesh, Rudrabhishek, and Havans with transparent Dakshina.',
    tag: 'PIN-Secured Dakshina',
    icon: FlameIcon,
    accentClass: 'bg-orange-100/80 text-[#D9480F] border-orange-300/60',
  },
  {
    title: 'Fresh Flowers (6:00 AM – 8:00 AM)',
    description:
      'Daily marigold, rose, lotus, belpatra, and durva plucked at dawn and delivered between 6:00 AM and 8:00 AM by your local verified Mali with photo proof.',
    tag: 'Morning Seva Window',
    icon: FlowerIcon,
    accentClass: 'bg-amber-100/80 text-[#B45309] border-amber-300/60',
  },
  {
    title: 'Samagri, Aarti & Nirmalya Recycle',
    description:
      'Consecrated puja kits paired with soothing morning Aarti audio, a 108 Japa counter, Gita study, and sacred flower eco-recycling.',
    tag: 'Complete Ecosystem',
    icon: BookOpenIcon,
    accentClass: 'bg-yellow-100/80 text-[#9A3412] border-amber-300/60',
  },
] as const;

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Choose Puja or Flower Plan',
    desc: 'Pick a morning flower subscription starting at ₹299/mo or select an auspicious Muhurat slot for a Vedic Pandit ritual.',
  },
  {
    step: '02',
    title: 'Verified Local Partner Assigned',
    desc: 'Your pincode is matched with a verified Mali partner or Vedic Acharya with live status tracking inside the app.',
  },
  {
    step: '03',
    title: 'Dawn Arrival & PIN Escrow Release',
    desc: 'Receive fresh offerings between 6:00 AM and 8:00 AM with doorstep photo proof, or confirm Pandit Puja completion via 4-digit PIN.',
  },
] as const;

const FAQS = [
  {
    question: 'What time does Mits Sadhana deliver daily puja flowers?',
    answer:
      'Daily Puja Basic and Daily + Nimbu Mirchi subscriptions arrive between 6:00 AM and 8:00 AM every morning. Premium Devotion and Premium + Nimbu subscribers get a priority 5:30 AM Brahmamuhurta doorstep delivery slot with photo proof.',
  },
  {
    question: 'Can I pause my daily flower subscription when travelling?',
    answer:
      'Yes. You can pause or resume your monthly flower subscription anytime directly inside the Mits Sadhana app. Every unused pause day automatically extends your subscription validity.',
  },
  {
    question: 'How are Mits Sadhana Vedic Pandits verified, and how does PIN Escrow work?',
    answer:
      'Every Acharya completes Gurukul lineage and identity verification before onboarding. All Dakshina payments are processed via 128-bit encrypted Razorpay escrow and released only after you confirm ritual completion with your 4-digit PIN.',
  },
  {
    question: 'How does the free Eco Nirmalaya Pickup & Karma reward program work?',
    answer:
      'You can schedule a 100% free doorstep pickup for dried garlands, belpatra, tulsi, and clay diyas from the app or WhatsApp. Offerings are upcycled into natural temple dhoop and organic compost while you earn +10 Karma Points on every pickup.',
  },
  {
    question: 'Which areas and pincodes does Mits Sadhana currently serve?',
    answer:
      'Mits Sadhana is currently live across Vasai West & East (401201, 401202, 401207, 401208), Nalasopara West & East (401203, 401209), and South Mumbai (400001–400005), with expansion corridors opening across Virar, Mira-Bhayandar, Borivali, Thane, and Palghar.',
  },
  {
    question: 'Can I book verified Pandits for Griha Pravesh or Satyanarayan Katha in Vasai-Virar and Mumbai?',
    answer:
      'Yes. You can choose an auspicious Muhurat slot inside the Mits Sadhana app for Griha Pravesh, Vastu Shanti, Satyanarayan Katha, Rudrabhishek, or Havan, backed by verified Vedic Acharyas and 4-digit PIN escrow protection.',
  },
  {
    question: 'How do I contact Mits Sadhana customer care or book bulk flowers for a Society or Mandir?',
    answer:
      'You can call or message our official support desk at +91 86556 18944 or email support@mitssadhana.in for daily mandir garlands, festival Havan samagri, housing society bulk plans, or order assistance.',
  },
] as const;

const homeStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
    {
      '@type': 'VideoObject',
      '@id': `${SITE_URL}/#eco-seva-film`,
      name: 'Mits Sadhana Eco-Seva — Sacred Nirmalaya Pickup & Upcycling',
      description:
        'See how Mits Sadhana Eco-Seva partners collect dried puja flowers in woven jute bags and transform them into pure temple dhoop, compost, and cleaner sacred rivers.',
      thumbnailUrl: `${SITE_URL}/images/eco/step-1-pickup.jpg`,
      contentUrl: `${SITE_URL}/videos/eco-seva-film.mp4`,
      uploadDate: '2026-12-02T00:00:00+05:30',
      duration: 'PT15S',
    },
    {
      '@type': 'Service',
      '@id': `${SITE_URL}/#puja-flower-service`,
      name: 'Verified Vedic Pandit Booking & 6:00 AM – 8:00 AM Daily Puja Flower Subscription',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: ['Vasai-Virar', 'Palghar', 'Mumbai Metropolitan Region'],
      serviceType: 'Vedic Puja Services & Daily Flower Delivery',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Daily Puja Flower Subscription Plans',
        itemListElement: FLOWER_PLANS.map((plan) => ({
          '@type': 'Offer',
          name: plan.name,
          description: plan.subtitle,
          price: plan.price,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          url: `${SITE_URL}/#plans`,
        })),
      },
    },
  ],
};

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8EE] text-[#1F0E04]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeStructuredData).replace(/</g, '\\u003c'),
        }}
      />
      <SiteHeader />

      {/* 3D Interactive WebGL Jersey Saffron Hero Sanctuary */}
      <main className="relative min-h-[600px] lg:min-h-[680px] flex items-center overflow-hidden bg-gradient-to-br from-[#B53D04] via-[#D85208] to-[#E65F10] text-white border-b border-[#FFE8A3]/45">
        {/* Ambient 3D WebGL Scene (Three.js Mandala, Lotus Petals, Sri Chakra Rings, Diya Sparks) */}
        <SacredCanvas3D />

        {/* Subtle Saffron Depth Scrim (keeps pure jersey saffron vibrant on mobile & desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#8A2B03]/40 via-[#B53D04]/15 to-transparent z-[1]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none animate-diya-pulse absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full bg-[#FFD166]/20 blur-3xl z-[1]"
        />

        <HeroContent />
      </main>

      {/* Scrolling Sacred Sanskrit Shloka Ribbon */}
      <ShlokaMarquee />

      {/* Live Animated Trust Metrics Counter */}
      <AnimatedTrustMetrics />

      {/* 3D Interactive Services Section */}
      <section id="services" className="py-20 px-5 sm:px-8 bg-[#FFF8EE]">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E85D04]">
              Sacred Offerings
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#240B03] mt-2 mb-3">
              Everything for Your Sacred Journey
            </h2>
            <p className="text-[#5E3A22] text-sm sm:text-base">
              Authentic Vedic rituals, fresh dawn blossoms, and serene spiritual tools crafted with devotion.
            </p>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {SERVICES.map((service, idx) => {
              const Icon = service.icon;
              const direction = idx === 0 ? 'left' : idx === 2 ? 'right' : 'up';
              return (
                <RevealOnScroll key={service.title} delayMs={idx * 100} direction={direction}>
                  <TiltCard3D glowVariant="light" maxTilt={8} className="h-full rounded-3xl">
                    <article className="group h-full rounded-3xl p-8 bg-white border border-[#F2D3A8] hover:border-[#FF8C1A]/60 shadow-sm shadow-orange-950/5 flex flex-col justify-between transition-colors duration-300 relative overflow-hidden">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-6">
                          <div className={`w-13 h-13 rounded-2xl border flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-md ${service.accentClass}`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#9A4208] bg-[#FFF4E0] border border-[#F2D3A8] px-3 py-1 rounded-full transition-colors group-hover:border-[#FF8C1A]">
                            {service.tag}
                          </span>
                        </div>
                        <h3 className="font-serif text-xl font-bold text-[#240B03] mb-3 group-hover:text-[#C2410C] transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-sm text-[#5E3A22] leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                      <div
                        aria-hidden="true"
                        className="mt-6 h-1 w-0 group-hover:w-full rounded-full bg-gradient-to-r from-[#FF6B00] via-[#FFB703] to-[#FFD166] transition-all duration-500 ease-out"
                      />
                    </article>
                  </TiltCard3D>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* Verified Vedic Pandits & Interactive Dakshina Configurator */}
      <PanditSevaSection />

      {/* 3D Daily Flower Subscription Plans + Monthly/Yearly Flip Toggle + Real Photos */}
      <FlowerPlansSection />

      {/* 3D Interactive Pavitra Prawah Eco Nirmalaya Pickup Sanctuary */}
      <EcoNirmalayaSection />

      {/* Sacred Process & Trust Sanctuary (Jersey Saffron Section) */}
      <section id="features" className="relative overflow-hidden py-20 px-5 sm:px-8 bg-gradient-to-br from-[#B53D04] via-[#D85208] to-[#C24405] text-white border-y border-[#FFE8A3]/45">
        <SacredEmbers />
        <div
          aria-hidden="true"
          className="pointer-events-none animate-orbit-slow absolute -right-40 -top-40 w-[440px] h-[440px] rounded-full border border-dashed border-[#FFE8A3]/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none animate-orbit-reverse absolute -right-28 -top-28 w-[340px] h-[340px] rounded-full border border-[#FFE8A3]/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none animate-diya-pulse absolute -left-24 bottom-0 w-80 h-80 rounded-full bg-[#FFD166]/20 blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          <RevealOnScroll className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFF4D6]">
              Trusted Devotional Flow
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-2 mb-4">
              How Mits Sadhana Serves You
            </h2>
            <p className="text-amber-50/95 text-sm sm:text-base">
              Verified Pandits, punctual Malis, and RBI-compliant 128-bit encrypted Razorpay escrow protection at every step.
            </p>
          </RevealOnScroll>

          <AnimatedWorkflowSteps steps={WORKFLOW_STEPS} />

          <RevealOnScroll delayMs={160} direction="scale" className="flex flex-wrap justify-center gap-4 text-xs sm:text-sm font-semibold">
            <span className="inline-flex items-center gap-2 bg-[#7A2302]/45 hover:bg-[#7A2302]/65 px-4 py-2.5 rounded-xl border border-[#FFE8A3]/40 hover:border-[#FFE8A3]/75 text-[#FFFDF7] transition-all duration-200 hover:-translate-y-0.5">
              <ShieldCheckIcon className="w-4 h-4 text-[#FFE8A3]" />
              Razorpay Verified Escrow
            </span>
            <span className="inline-flex items-center gap-2 bg-[#7A2302]/45 hover:bg-[#7A2302]/65 px-4 py-2.5 rounded-xl border border-[#FFE8A3]/40 hover:border-[#FFE8A3]/75 text-[#FFFDF7] transition-all duration-200 hover:-translate-y-0.5">
              <ShieldCheckIcon className="w-4 h-4 text-[#FFE8A3]" />
              128-Bit SSL Encrypted
            </span>
            <span className="inline-flex items-center gap-2 bg-[#7A2302]/45 hover:bg-[#7A2302]/65 px-4 py-2.5 rounded-xl border border-[#FFE8A3]/40 hover:border-[#FFE8A3]/75 text-[#FFFDF7] transition-all duration-200 hover:-translate-y-0.5">
              <ClockIcon className="w-4 h-4 text-[#FFE8A3]" />
              6:00 AM – 8:00 AM Delivery Window
            </span>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-saffron-shine inline-flex items-center gap-2 bg-[#FFF8EE]/20 hover:bg-[#FFF8EE]/30 text-[#FFFDF7] px-4 py-2.5 rounded-xl border border-[#FFE8A3]/65 transition-all duration-200 hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#4ADE80]" />
              <span>{SUPPORT_PHONE_DISPLAY} Support</span>
            </a>
          </RevealOnScroll>
        </div>
      </section>

      {/* Hyperlocal Pincode Checker & Area Coverage */}
      <LocalCoverageSection />

      {/* Co-Founders & Leadership 3D Showcase */}
      <section id="founders" aria-labelledby="founders-heading" className="py-20 px-5 sm:px-8 bg-[#FFF8EE]">
        <div className="max-w-6xl mx-auto">
          <RevealOnScroll className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#9A3412] bg-orange-100 border border-orange-200 px-4 py-1.5 rounded-full mb-4">
              Leadership &amp; Vision
            </span>
            <h2 id="founders-heading" className="font-serif text-3xl sm:text-4xl font-bold text-[#240B03] mb-4">
              Co-Founders of Mits Sadhana
            </h2>
            <p className="text-[#5E3A22] text-sm sm:text-base leading-relaxed">
              Mits Sadhana was co-founded by{' '}
              <strong className="text-[#240B03]">{CO_FOUNDERS_LINE}</strong>{' '}
              to bring verified Vedic Pandits, fresh morning puja flowers, and authentic spiritual services to households across India.
            </p>
          </RevealOnScroll>

          <RevealOnScroll direction="scale" className="max-w-4xl mx-auto mb-12">
            <FoundersPortrait priority />
          </RevealOnScroll>

          <CoFoundersGrid />
        </div>
      </section>

      {/* Frequently Asked Questions (Matches FAQPage Schema for Google Rich Snippets) */}
      <section id="faq" aria-labelledby="faq-heading" className="py-16 px-5 sm:px-8 bg-white border-t border-[#F2D3A8]">
        <div className="max-w-4xl mx-auto">
          <RevealOnScroll className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#9A3412] bg-orange-100 border border-orange-200 px-4 py-1.5 rounded-full mb-3">
              Devotee Guide &amp; Answers
            </span>
            <h2 id="faq-heading" className="font-serif text-3xl sm:text-4xl font-bold text-[#240B03] mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-[#5E3A22] text-sm sm:text-base">
              Everything you need to know about 6:00 AM – 8:00 AM flower deliveries, verified Pandits, and Eco Nirmalaya pickup.
            </p>
          </RevealOnScroll>

          <AnimatedFaq items={FAQS} />
        </div>
      </section>

      <SiteFooter />
      <FloatingStickyCta />
    </div>
  );
}
