import {
  CO_FOUNDERS,
  CO_FOUNDERS_LINE,
  FLOWER_PLANS,
  PLAY_STORE_URL,
  SUPPORT_PHONE_DISPLAY,
  WHATSAPP_URL,
} from '@/lib/company';
import { FoundersPortrait } from '@/components/FoundersPortrait';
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

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8EE] text-[#1F0E04]">
      <SiteHeader />

      {/* 3D Interactive WebGL Saffron Hero Sanctuary */}
      <main className="relative min-h-[600px] lg:min-h-[680px] flex items-center overflow-hidden bg-gradient-to-br from-[#190702] via-[#341003] to-[#5E1D05] text-white border-b border-[#FFD166]/35">
        {/* Ambient 3D WebGL Scene (Three.js Mandala, Lotus Petals, Sri Chakra Rings, Diya Sparks) */}
        <SacredCanvas3D />

        {/* Warm Temple Vignette for Razor-Sharp Typography Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#160602]/90 via-[#1E0802]/60 to-transparent z-[1]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none animate-diya-pulse absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full bg-[#FF6B00]/20 blur-3xl z-[1]"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Editorial Copy */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="animate-hero-enter inline-flex items-center gap-2 bg-[#FF6B00]/20 border border-[#FFD166]/45 text-[#FFD166] text-xs font-bold px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm shadow-[0_0_24px_rgba(255,107,0,0.2)]">
              <SparkleIcon className="w-3.5 h-3.5 text-[#FF8C1A] animate-pulse" />
              <span>ॐ India&apos;s Sacred Devotional Sanctuary • Est. 2026</span>
            </div>

            <h1 className="animate-hero-enter animate-hero-delay-1 font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] mb-8 drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)]">
              <span className="text-white block">Your Daily Path</span>
              <span className="text-saffron-shimmer block mt-1">to the Divine.</span>
            </h1>

            <div className="animate-hero-enter animate-hero-delay-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 mb-8">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-saffron-shine group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#FF6B00] via-[#FF8C1A] to-[#FFB703] hover:from-[#E85D04] hover:to-[#FF6B00] text-[#1A0702] px-7 py-4 rounded-2xl font-extrabold text-base shadow-[0_12px_36px_rgba(255,107,0,0.42)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_42px_rgba(255,107,0,0.55)]"
              >
                <PlayStoreIcon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                <span>Download on Google Play</span>
                <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-[#FFD166]/45 hover:border-[#FFD166] px-6 py-4 rounded-2xl font-semibold text-base transition-all duration-300 hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366] transition-transform duration-300 group-hover:scale-110" />
                <span>WhatsApp Instant Seva</span>
              </a>
            </div>

            <div className="animate-hero-enter animate-hero-delay-3 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 text-xs font-semibold text-[#FFD166]/90">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheckIcon className="w-4 h-4 text-[#FF8C1A]" />
                Razorpay PIN Escrow
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ClockIcon className="w-4 h-4 text-[#FFD166]" />
                6:00 AM Dawn SLA
              </span>
              <span className="inline-flex items-center gap-1.5 text-amber-200/70">
                <AppleIcon className="w-3.5 h-3.5" />
                iOS Coming Soon
              </span>
            </div>
          </div>
        </div>

        <a
          href="#services"
          aria-label="Scroll to Sacred Services"
          className="animate-scroll-cue hidden sm:inline-flex items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 z-10 rounded-full bg-[#190702]/65 hover:bg-[#190702]/90 backdrop-blur-md border border-[#FFD166]/35 px-4 py-1.5 text-[11px] font-semibold text-[#FFD166] transition-colors"
        >
          <span>Explore Sacred Services</span>
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </a>

        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:inline-flex items-center gap-2 absolute bottom-6 right-8 z-10 rounded-full bg-[#190702]/70 backdrop-blur-md border border-[#FFD166]/35 px-4 py-1.5 text-[11px] font-semibold text-[#FFD166]/90 shadow-lg"
        >
          <span className="font-serif text-sm text-[#FF8C1A] animate-pulse">ॐ</span>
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
                          ? 'animate-temple-glow bg-gradient-to-b from-[#2B0E03] via-[#3A1204] to-[#1D0802] text-white border-2 border-[#FFD166]'
                          : plan.accent === 'value'
                            ? 'bg-white text-[#1F0E04] border-2 border-[#FF8C1A]/75 hover:border-[#FF6B00] shadow-sm'
                            : 'bg-white text-[#1F0E04] border border-[#F2D3A8] hover:border-[#FF8C1A]/70 shadow-sm'
                        }`}
                    >
                      {plan.badge && (
                        <div
                          className={`animate-float-3d absolute -top-3.5 left-1/2 -translate-x-1/2 text-[11px] font-extrabold uppercase tracking-wider px-4 py-1 rounded-full shadow-md whitespace-nowrap ${isFeatured
                              ? 'bg-gradient-to-r from-[#FF6B00] via-[#FF8C1A] to-[#FFD166] text-[#1A0702]'
                              : 'bg-[#240B03] text-[#FFD166]'
                            }`}
                        >
                          {plan.badge}
                        </div>
                      )}

                      <div>
                        <span
                          className={`inline-block text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest ${isFeatured
                              ? 'bg-[#FF6B00]/25 text-[#FFD166] border border-[#FFD166]/30'
                              : 'bg-[#FFF4E0] text-[#9A4208]'
                            }`}
                        >
                          {plan.tag}
                        </span>

                        <h3 className={`font-serif text-xl font-bold mt-4 ${isFeatured ? 'text-white' : 'text-[#240B03]'}`}>
                          {plan.name}
                        </h3>
                        <p className={`text-xs mt-1 ${isFeatured ? 'text-amber-100/75' : 'text-[#6E492D]'}`}>
                          {plan.subtitle}
                        </p>

                        <div className="my-6 pb-5 border-b border-current/15">
                          <div className="flex items-baseline gap-1">
                            <span className={`text-4xl font-extrabold transition-transform duration-300 group-hover:scale-105 inline-block origin-left ${isFeatured ? 'text-[#FFD166]' : 'text-[#240B03]'}`}>
                              ₹{plan.price}
                            </span>
                            <span className={`text-xs font-medium ${isFeatured ? 'text-amber-100/65' : 'text-[#6E492D]'}`}>
                              / month
                            </span>
                          </div>
                          <p className={`text-xs font-semibold mt-1.5 ${isFeatured ? 'text-[#FF9F43]' : 'text-[#E85D04]'}`}>
                            {plan.highlightNote}
                          </p>
                        </div>

                        <ul className={`space-y-3 text-xs mb-8 ${isFeatured ? 'text-amber-50/90' : 'text-[#3D2210]'}`}>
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
                            ? 'btn-saffron-shine bg-gradient-to-r from-[#FF6B00] via-[#FF8C1A] to-[#FFB703] hover:from-[#DC2F02] hover:to-[#FF6B00] text-[#1A0702] shadow-lg shadow-orange-500/25'
                            : plan.accent === 'value'
                              ? 'bg-[#240B03] hover:bg-[#3A1204] text-[#FFD166]'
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

      {/* Sacred Process & Trust Sanctuary (Saffron Garnet Depth Section) */}
      <section id="features" className="relative overflow-hidden py-20 px-5 sm:px-8 bg-gradient-to-br from-[#1D0802] via-[#341003] to-[#240B03] text-white border-y border-[#FFD166]/35">
        <SacredEmbers />
        <div
          aria-hidden="true"
          className="pointer-events-none animate-orbit-slow absolute -right-40 -top-40 w-[440px] h-[440px] rounded-full border border-dashed border-[#FFD166]/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none animate-orbit-reverse absolute -right-28 -top-28 w-[340px] h-[340px] rounded-full border border-[#FF8C1A]/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none animate-diya-pulse absolute -left-24 bottom-0 w-80 h-80 rounded-full bg-[#FF6B00]/15 blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          <RevealOnScroll className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFD166]">
              Trusted Devotional Flow
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-2 mb-4">
              How Mits Sadhana Serves You
            </h2>
            <p className="text-amber-100/80 text-sm sm:text-base">
              Verified Pandits, punctual Malis, and RBI-compliant 128-bit encrypted Razorpay escrow protection at every step.
            </p>
          </RevealOnScroll>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute top-11 left-[16%] right-[16%] h-[2px] animate-dash-flow bg-gradient-to-r from-[#FF6B00]/20 via-[#FFD166]/70 to-[#FF6B00]/20"
            />
            {WORKFLOW_STEPS.map((item, idx) => (
              <RevealOnScroll
                key={item.step}
                delayMs={idx * 110}
                direction={idx === 0 ? 'left' : idx === 2 ? 'right' : 'up'}
              >
                <TiltCard3D glowVariant="dark" maxTilt={7} className="h-full rounded-3xl">
                  <div className="group h-full rounded-3xl p-7 bg-[#1F0903]/80 backdrop-blur-md border border-[#FFD166]/25 hover:border-[#FFD166]/70 transition-all duration-300 relative z-10">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-[#FF8C1A] bg-[#FF6B00]/15 border border-[#FFD166]/30 px-3 py-1 rounded-full mb-4 transition-transform duration-300 group-hover:scale-105">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FFD166] animate-pulse" />
                      STEP {item.step}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-[#FFD166] mb-2 group-hover:text-white transition-colors">{item.title}</h3>
                    <p className="text-sm text-amber-100/80 leading-relaxed">{item.desc}</p>
                  </div>
                </TiltCard3D>
              </RevealOnScroll>
            ))}
          </div>

          <RevealOnScroll delayMs={160} direction="scale" className="flex flex-wrap justify-center gap-4 text-xs sm:text-sm font-semibold">
            <span className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2.5 rounded-xl border border-[#FFD166]/20 hover:border-[#FFD166]/45 text-amber-100 transition-all duration-200 hover:-translate-y-0.5">
              <ShieldCheckIcon className="w-4 h-4 text-[#FFD166]" />
              Razorpay Verified Escrow
            </span>
            <span className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2.5 rounded-xl border border-[#FFD166]/20 hover:border-[#FFD166]/45 text-amber-100 transition-all duration-200 hover:-translate-y-0.5">
              <ShieldCheckIcon className="w-4 h-4 text-[#FFD166]" />
              128-Bit SSL Encrypted
            </span>
            <span className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2.5 rounded-xl border border-[#FFD166]/20 hover:border-[#FFD166]/45 text-amber-100 transition-all duration-200 hover:-translate-y-0.5">
              <ClockIcon className="w-4 h-4 text-[#FF8C1A]" />
              6:00 AM Dawn Delivery SLA
            </span>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-saffron-shine inline-flex items-center gap-2 bg-[#FF6B00]/20 hover:bg-[#FF6B00]/35 text-[#FFD166] px-4 py-2.5 rounded-xl border border-[#FF8C1A]/50 transition-all duration-200 hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CO_FOUNDERS.map((founder, idx) => (
              <RevealOnScroll
                key={founder.name}
                delayMs={idx * 100}
                direction={idx === 0 ? 'left' : idx === 2 ? 'right' : 'up'}
              >
                <TiltCard3D glowVariant="light" maxTilt={8} className="h-full rounded-3xl">
                  <article className="group h-full bg-white rounded-3xl p-8 border border-[#F2D3A8] hover:border-[#FF8C1A]/70 shadow-xs text-center transition-colors duration-300">
                    <div className="w-15 h-15 rounded-2xl bg-gradient-to-br from-[#FF6B00] to-[#B45309] border border-[#FFD166]/60 text-white font-serif font-bold text-lg flex items-center justify-center mx-auto mb-5 shadow-md shadow-orange-500/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-lg group-hover:shadow-orange-500/35">
                      {founder.initials}
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#240B03] group-hover:text-[#C2410C] transition-colors">{founder.name}</h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#E85D04] mt-1.5 mb-3">
                      {founder.role}
                    </p>
                    <p className="text-sm text-[#5E3A22] leading-relaxed">{founder.summary}</p>
                    <div
                      aria-hidden="true"
                      className="mt-5 mx-auto h-0.5 w-0 group-hover:w-16 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FFD166] transition-all duration-500"
                    />
                  </article>
                </TiltCard3D>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
