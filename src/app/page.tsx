import {
  CO_FOUNDERS_LINE,
  FLOWER_PLANS,
  PLAY_STORE_URL,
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
import {
  AppleIcon,
  ArrowRightIcon,
  BookOpenIcon,
  CheckCircleIcon,
  ClockIcon,
  FlameIcon,
  FlowerIcon,
  PlayStoreIcon,
  ShieldCheckIcon,
  SparkleIcon,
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
    title: 'Fresh Flowers Before 6:00 AM',
    description:
      'Daily marigold, rose, lotus, belpatra, and durva plucked at dawn and delivered straight by your local verified Mali with photo proof.',
    tag: 'Brahmamuhurta SLA',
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
    desc: 'Receive fresh offerings before 6:00 AM with doorstep photo proof, or confirm Pandit Puja completion via 4-digit PIN.',
  },
] as const;

const FAQS = [
  {
    question: 'What time does Mits Sadhana deliver daily puja flowers?',
    answer:
      'Daily Puja Basic and Daily + Nimbu Mirchi subscriptions arrive before 6:00 AM every morning. Premium Devotion and Premium + Nimbu subscribers get a priority 5:30 AM Brahmamuhurta doorstep delivery slot with photo proof.',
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
    question: 'Which areas does Mits Sadhana currently serve?',
    answer:
      'Mits Sadhana actively serves households and residential societies across Vasai-Virar, Palghar, and the Mumbai Metropolitan Region, with new pincodes added regularly inside the app.',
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
      name: 'Verified Vedic Pandit Booking & 6:00 AM Daily Puja Flower Subscription',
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

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Editorial Copy */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="animate-hero-enter inline-flex items-center gap-2 bg-[#7A2302]/55 border border-[#FFE8A3]/65 text-[#FFF9EC] text-xs font-bold px-4 py-1.5 rounded-full mb-6 backdrop-blur-md shadow-[0_0_24px_rgba(255,209,102,0.18)]">
              <SparkleIcon className="w-3.5 h-3.5 text-[#FFD166] animate-pulse" />
              <span>ॐ India&apos;s Sacred Devotional Sanctuary • Est. 2026</span>
            </div>

            <h1 className="animate-hero-enter animate-hero-delay-1 font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] mb-8 drop-shadow-[0_4px_20px_rgba(92,24,2,0.38)]">
              <span className="text-white block">Your Daily Path</span>
              <span className="text-saffron-shimmer block mt-1">to the Divine.</span>
            </h1>

            <div className="animate-hero-enter animate-hero-delay-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 mb-8">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-saffron-shine group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#FFFFFF] via-[#FFF4D6] to-[#FFE199] hover:from-white hover:to-[#FFD166] text-[#6E2102] px-7 py-4 rounded-2xl font-extrabold text-base shadow-[0_12px_36px_rgba(92,24,2,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_42px_rgba(92,24,2,0.4)]"
              >
                <PlayStoreIcon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                <span>Download on Google Play</span>
                <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#7A2302]/45 hover:bg-[#7A2302]/65 backdrop-blur-md text-white border border-[#FFE8A3]/65 hover:border-white px-6 py-4 rounded-2xl font-semibold text-base transition-all duration-300 hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#4ADE80] transition-transform duration-300 group-hover:scale-110" />
                <span>WhatsApp Instant Seva</span>
              </a>
            </div>

            <div className="animate-hero-enter animate-hero-delay-3 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 text-xs font-semibold text-[#FFFDF7]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheckIcon className="w-4 h-4 text-[#FFE8A3]" />
                Razorpay PIN Escrow
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ClockIcon className="w-4 h-4 text-[#FFE8A3]" />
                6:00 AM Dawn SLA
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#FFF4D6]/90">
                <AppleIcon className="w-3.5 h-3.5" />
                iOS Coming Soon
              </span>
            </div>
          </div>
        </div>

        <a
          href="#services"
          aria-label="Scroll to Sacred Services"
          className="animate-scroll-cue hidden sm:inline-flex items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 z-10 rounded-full bg-[#7A2302]/65 hover:bg-[#7A2302]/85 backdrop-blur-md border border-[#FFE8A3]/55 px-4 py-1.5 text-[11px] font-semibold text-[#FFFDF7] transition-colors"
        >
          <span>Explore Sacred Services</span>
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </a>

        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:inline-flex items-center gap-2 absolute bottom-6 right-8 z-10 rounded-full bg-[#7A2302]/65 backdrop-blur-md border border-[#FFE8A3]/55 px-4 py-1.5 text-[11px] font-semibold text-[#FFFDF7] shadow-lg"
        >
          <span className="font-serif text-sm text-[#FFE8A3] animate-pulse">ॐ</span>
          <span>Pranava Naad 3D • Move cursor or tap hero</span>
        </div>
      </main>

      {/* Scrolling Sacred Sanskrit Shloka Ribbon */}
      <ShlokaMarquee />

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

      {/* 3D Daily Flower Subscription Plans */}
      <section id="plans" className="py-20 px-5 sm:px-8 bg-gradient-to-b from-[#FFF1DC]/70 via-[#FFF8EE] to-white border-t border-[#F2D3A8]">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#C2410C] bg-orange-100 border border-orange-200 px-4 py-1 rounded-full mb-3">
              Morning Doorstep Puja Flowers
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#240B03] mb-4">
              Daily Flower Subscription Plans
            </h2>
            <p className="text-[#5E3A22] text-sm sm:text-base leading-relaxed">
              Fresh blooms plucked at dawn and delivered before 6:00 AM — pause anytime during travel without losing days.
            </p>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
            {FLOWER_PLANS.map((plan, idx) => {
              const isFeatured = plan.featured;
              return (
                <RevealOnScroll key={plan.id} delayMs={idx * 90} direction="scale" className="flex">
                  <TiltCard3D
                    glowVariant={isFeatured ? 'dark' : 'light'}
                    maxTilt={7}
                    className={`w-full rounded-3xl flex ${isFeatured ? 'xl:-translate-y-2' : ''}`}
                  >
                    <div
                      className={`group relative w-full rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 ${isFeatured
                        ? 'animate-temple-glow bg-gradient-to-b from-[#8A2C04] via-[#C44907] to-[#983204] text-white border-2 border-[#FFD166]'
                        : plan.accent === 'value'
                          ? 'bg-white text-[#1F0E04] border-2 border-[#C84B07]/75 hover:border-[#B84205] shadow-sm'
                          : 'bg-white text-[#1F0E04] border border-[#F2D3A8] hover:border-[#C84B07]/70 shadow-sm'
                        }`}
                    >
                      {plan.badge && (
                        <div
                          className={`animate-float-3d absolute -top-3.5 left-1/2 -translate-x-1/2 text-[11px] font-extrabold uppercase tracking-wider px-4 py-1 rounded-full shadow-md whitespace-nowrap ${isFeatured
                            ? 'bg-gradient-to-r from-[#FFF9F0] via-[#FFE9B3] to-[#FFD166] text-[#5C1B02] border border-[#FFD166]'
                            : 'bg-[#9A3405] text-[#FFF4D6]'
                            }`}
                        >
                          {plan.badge}
                        </div>
                      )}

                      <div>
                        <span
                          className={`inline-block text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest ${isFeatured
                            ? 'bg-[#5A1A02]/45 text-[#FFEBB8] border border-[#FFD166]/45'
                            : 'bg-[#FFF4E0] text-[#9A4208]'
                            }`}
                        >
                          {plan.tag}
                        </span>

                        <h3 className={`font-serif text-xl font-bold mt-4 ${isFeatured ? 'text-white' : 'text-[#240B03]'}`}>
                          {plan.name}
                        </h3>
                        <p className={`text-xs mt-1 ${isFeatured ? 'text-amber-50/90' : 'text-[#6E492D]'}`}>
                          {plan.subtitle}
                        </p>

                        <div className="my-6 pb-5 border-b border-current/15">
                          <div className="flex items-baseline gap-1">
                            <span className={`text-4xl font-extrabold transition-transform duration-300 group-hover:scale-105 inline-block origin-left ${isFeatured ? 'text-[#FFF4D6]' : 'text-[#240B03]'}`}>
                              ₹{plan.price}
                            </span>
                            <span className={`text-xs font-medium ${isFeatured ? 'text-amber-100/80' : 'text-[#6E492D]'}`}>
                              / month
                            </span>
                          </div>
                          <p className={`text-xs font-semibold mt-1.5 ${isFeatured ? 'text-[#FFE099]' : 'text-[#C84B07]'}`}>
                            {plan.highlightNote}
                          </p>
                        </div>

                        <ul className={`space-y-3 text-xs mb-8 ${isFeatured ? 'text-amber-50/95' : 'text-[#3D2210]'}`}>
                          {plan.features.map((feat) => (
                            <li key={feat} className="flex items-start gap-2.5 transition-transform duration-200 group-hover:translate-x-0.5">
                              <CheckCircleIcon
                                className={`w-4 h-4 shrink-0 mt-0.5 ${isFeatured ? 'text-[#FFD166]' : 'text-[#E85D04]'}`}
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <a
                        href={PLAY_STORE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full text-center font-bold py-3.5 rounded-2xl text-sm transition-all duration-300 hover:-translate-y-0.5 ${isFeatured
                          ? 'btn-saffron-shine bg-gradient-to-r from-[#FFF9F0] via-[#FFE9B3] to-[#FFD166] hover:from-white hover:to-[#FFE294] text-[#5C1B02] shadow-lg shadow-orange-950/25'
                          : plan.accent === 'value'
                            ? 'bg-[#9A3405] hover:bg-[#7D2703] text-[#FFF4D6]'
                            : 'bg-[#FFF4E0] hover:bg-[#FFE4BD] text-[#9A3412] border border-[#F2D3A8]'
                          }`}
                      >
                        {plan.ctaLabel}
                      </a>
                    </div>
                  </TiltCard3D>
                </RevealOnScroll>
              );
            })}
          </div>

          <RevealOnScroll delayMs={180} className="mt-12 text-center">
            <div className="inline-flex flex-col sm:flex-row items-center gap-3 bg-white border border-[#F2D3A8] rounded-2xl px-6 py-4 shadow-xs">
              <span className="text-sm text-[#4A2511]">
                Need a custom temple or residential society flower supply?
              </span>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#C2410C] hover:text-[#7C2D12] underline underline-offset-4"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#16A34A]" />
                <span>Chat with our team</span>
              </a>
            </div>
          </RevealOnScroll>
        </div>
      </section>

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

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute top-11 left-[16%] right-[16%] h-[2px] animate-dash-flow bg-gradient-to-r from-[#FFE8A3]/25 via-[#FFF4D6]/85 to-[#FFE8A3]/25"
            />
            {WORKFLOW_STEPS.map((item, idx) => (
              <RevealOnScroll
                key={item.step}
                delayMs={idx * 110}
                direction={idx === 0 ? 'left' : idx === 2 ? 'right' : 'up'}
              >
                <TiltCard3D glowVariant="dark" maxTilt={7} className="h-full rounded-3xl">
                  <div className="group h-full rounded-3xl p-7 bg-[#8C2B03]/60 backdrop-blur-md border border-[#FFE8A3]/40 hover:border-white/75 transition-all duration-300 relative z-10">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#FFF4D6] bg-[#6E2102]/45 border border-[#FFE8A3]/45 px-3 py-1 rounded-full mb-4 transition-transform duration-300 group-hover:scale-105">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FFE8A3] animate-pulse" />
                      STEP {item.step}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-[#FFFDF7] mb-2 group-hover:text-white transition-colors">{item.title}</h3>
                    <p className="text-sm text-amber-50/90 leading-relaxed">{item.desc}</p>
                  </div>
                </TiltCard3D>
              </RevealOnScroll>
            ))}
          </div>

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
              6:00 AM Dawn Delivery SLA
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
              Everything you need to know about 6:00 AM flower deliveries, verified Pandits, and Eco Nirmalaya pickup.
            </p>
          </RevealOnScroll>

          <div className="space-y-3.5">
            {FAQS.map((item, idx) => (
              <RevealOnScroll key={item.question} delayMs={idx * 50} direction="up">
                <details className="group rounded-2xl border border-[#F2D3A8] bg-[#FFFDF9] open:border-[#C84B07]/60 open:bg-[#FFF8EE] transition-colors">
                  <summary className="flex items-center justify-between gap-4 px-6 py-4 cursor-pointer list-none font-serif text-base sm:text-lg font-bold text-[#240B03] select-none">
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className="w-7 h-7 rounded-full bg-[#FFF4E0] border border-[#F2D3A8] text-[#9A3412] flex items-center justify-center text-sm font-bold shrink-0 transition-transform duration-200 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="px-6 pb-5 pt-1 text-sm text-[#5E3A22] leading-relaxed border-t border-[#F2D3A8]/50">
                    {item.answer}
                  </p>
                </details>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
