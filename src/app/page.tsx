import Image from 'next/image';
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
    accentClass: 'bg-orange-50 text-[#D95D00] border-orange-200',
  },
  {
    title: 'Fresh Flowers Before 6:00 AM',
    description:
      'Daily marigold, rose, lotus, belpatra, and durva plucked at dawn and delivered straight by your local verified Mali with photo proof.',
    tag: 'Brahmamuhurta SLA',
    icon: FlowerIcon,
    accentClass: 'bg-amber-50 text-[#B45309] border-amber-200',
  },
  {
    title: 'Samagri, Aarti & Gita Wisdom',
    description:
      'Consecrated puja kits paired with soothing morning Aarti audio, a tactile 108 Japa counter, Bhagavad Gita study, and eco-waste pickup.',
    tag: 'All-in-One Sanctuary',
    icon: BookOpenIcon,
    accentClass: 'bg-emerald-50 text-[#0F5132] border-emerald-200',
  },
] as const;

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Choose Your Puja or Flower Plan',
    desc: 'Select a monthly morning flower subscription or pick an auspicious Muhurat slot for a Vedic Pandit ceremony.',
  },
  {
    step: '02',
    title: 'Verified Partner Allotted',
    desc: 'Our operations team matches your pincode with a background-verified local Mali or Vedic Acharya and confirms transparently.',
  },
  {
    step: '03',
    title: 'Dawn Delivery & PIN Completion',
    desc: 'Receive fresh offerings before 6:00 AM with doorstep photo proof, or release Dakshina securely via 4-digit completion PIN.',
  },
] as const;

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBF5] text-[#1B1612]">
      <SiteHeader />

      {/* Hero Section */}
      <main className="relative overflow-hidden border-b border-[#EADBC8] bg-gradient-to-b from-[#FFF7EC] via-[#FFFBF5] to-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 w-[520px] h-[520px] rounded-full bg-gradient-to-br from-[#F48C06]/15 via-[#D4A843]/10 to-transparent blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-[380px] h-[380px] rounded-full bg-[#091E15]/5 blur-3xl"
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-22 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative">
          {/* Hero Copy */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-[#091E15]/5 border border-[#D4A843]/40 text-[#091E15] text-xs font-bold px-4 py-1.5 rounded-full mb-6">
              <SparkleIcon className="w-3.5 h-3.5 text-[#D95D00]" />
              <span>100% Verified Vedic Pandits &amp; Dawn Flower Subscriptions</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#091E15] leading-[1.1] mb-6">
              Your Daily Path{' '}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#D95D00] via-[#E85D04] to-[#B45309]">
                to the Divine.
              </span>
            </h1>

            <p className="max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg text-[#4B3E33] leading-relaxed mb-8">
              Mits Sadhana is India&apos;s trusted spiritual companion — verified Vedic Pandit bookings,
              fresh morning puja flowers delivered before 6:00 AM, consecrated Samagri kits, Aarti audio, and daily Gita wisdom.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 mb-8">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#E85D04] to-[#F48C06] hover:from-[#DC2F02] hover:to-[#E85D04] text-white px-7 py-4 rounded-2xl font-bold text-base shadow-lg shadow-orange-500/25 transition-all hover:-translate-y-0.5"
              >
                <PlayStoreIcon className="w-5 h-5" />
                <span>Download on Google Play</span>
                <ArrowRightIcon className="w-4 h-4" />
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#091E15] text-[#091E15] hover:text-white border border-[#D4A843]/50 px-6 py-4 rounded-2xl font-semibold text-base shadow-xs transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#16A34A]" />
                <span>Book via WhatsApp</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 text-xs font-semibold text-[#5C4C3E]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheckIcon className="w-4 h-4 text-[#15803D]" />
                Razorpay Escrow Protected
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ClockIcon className="w-4 h-4 text-[#D95D00]" />
                6:00 AM Doorstep Delivery SLA
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#7A6958]">
                <AppleIcon className="w-3.5 h-3.5" />
                iOS Coming Soon
              </span>
            </div>
          </div>

          {/* Hero Sanctuary Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-[2rem] bg-gradient-to-br from-[#091E15] via-[#0E2B1E] to-[#07160F] text-white p-6 sm:p-8 border border-[#D4A843]/40 shadow-2xl shadow-[#091E15]/20">
              <div className="flex items-center justify-between gap-3 pb-5 mb-5 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl overflow-hidden border border-[#D4A843]/60 bg-[#0A2218]">
                    <Image src="/icon.png" alt="Mits Sadhana App" width={44} height={44} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-serif font-bold text-base text-[#F6E3B4]">Mits Sadhana App</p>
                    <p className="text-xs text-emerald-200/75">Brahmamuhurta Morning Dispatch</p>
                  </div>
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider bg-emerald-400/15 text-emerald-300 border border-emerald-400/30 px-2.5 py-1 rounded-full">
                  Live Daily
                </span>
              </div>

              <div className="space-y-3.5">
                <div className="rounded-2xl bg-white/5 border border-white/10 p-4 flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#D4A843]/15 text-[#F6E3B4] flex items-center justify-center shrink-0">
                    <FlowerIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-sm text-white">Morning Flower Subscription</p>
                      <span className="text-xs font-bold text-[#F6E3B4]">From ₹299/mo</span>
                    </div>
                    <p className="text-xs text-emerald-100/70 mt-1">
                      Fresh Mala, Belpatra, Durva &amp; Lotus before 6:00 AM with live Mali tracking.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/5 border border-white/10 p-4 flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#E85D04]/20 text-orange-300 flex items-center justify-center shrink-0">
                    <FlameIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-sm text-white">Vedic Acharya Booking</p>
                      <span className="text-xs font-bold text-emerald-300">PIN Escrow</span>
                    </div>
                    <p className="text-xs text-emerald-100/70 mt-1">
                      Griha Pravesh, Satyanarayan &amp; Rudrabhishek with optional pure Samagri kit.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/5 border border-white/10 p-4 flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-400/15 text-emerald-300 flex items-center justify-center shrink-0">
                    <BookOpenIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-sm text-white">Nirmalya Recycle &amp; Gita</p>
                      <span className="text-xs font-bold text-[#F6E3B4]">Earn Karma</span>
                    </div>
                    <p className="text-xs text-emerald-100/70 mt-1">
                      Schedule sacred flower waste recycling pickups and redeem Karma Points for rewards.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-emerald-100/70">
                <span>100% Pure Temple-Grade Offerings</span>
                <span className="text-[#F6E3B4] font-semibold">Zero Cash Hassle</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Services Section */}
      <section id="services" className="py-20 px-5 sm:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D95D00]">
              Sacred Pillars
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#091E15] mt-2 mb-3">
              Everything for Your Sacred Journey
            </h2>
            <p className="text-[#5C4C3E] text-sm sm:text-base">
              Authentic, pure, and punctual spiritual services thoughtfully designed for modern Indian households.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="rounded-3xl p-8 bg-[#FFFBF5] border border-[#EADBC8] hover:border-[#D4A843] shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div className={`w-13 h-13 rounded-2xl border flex items-center justify-center ${service.accentClass}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C6226] bg-[#FBF2E3] border border-[#EADBC8] px-3 py-1 rounded-full">
                        {service.tag}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#091E15] mb-3">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#5C4C3E] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Subscription Plans Section */}
      <section id="plans" className="py-20 px-5 sm:px-8 bg-gradient-to-b from-[#FFF7EC]/70 to-[#FFFBF5] border-t border-[#EADBC8]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#D95D00] bg-orange-100/80 px-3.5 py-1 rounded-full mb-3">
              Morning Doorstep Puja Flowers
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#091E15] mb-4">
              Daily Flower Subscription Plans
            </h2>
            <p className="text-[#5C4C3E] text-sm sm:text-base leading-relaxed">
              Fresh, sacred blossoms plucked at dawn and delivered before 6:00 AM by your verified local Mali — pause anytime for travel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
            {FLOWER_PLANS.map((plan) => {
              const isDark = plan.featured;
              return (
                <div
                  key={plan.id}
                  className={`relative rounded-3xl p-7 flex flex-col justify-between transition-all ${
                    isDark
                      ? 'bg-[#091E15] text-white border-2 border-[#D4A843] shadow-2xl shadow-[#091E15]/20 xl:-translate-y-2'
                      : plan.accent === 'value'
                      ? 'bg-white text-[#1B1612] border-2 border-[#D4A843]/70 shadow-sm hover:shadow-md'
                      : 'bg-white text-[#1B1612] border border-[#EADBC8] shadow-sm hover:shadow-md'
                  }`}
                >
                  {plan.badge && (
                    <div
                      className={`absolute -top-3.5 left-1/2 -translate-x-1/2 text-[11px] font-extrabold uppercase tracking-wider px-4 py-1 rounded-full shadow-sm whitespace-nowrap ${
                        isDark
                          ? 'bg-gradient-to-r from-[#D4A843] to-[#F48C06] text-[#091E15]'
                          : 'bg-[#091E15] text-[#F6E3B4]'
                      }`}
                    >
                      {plan.badge}
                    </div>
                  )}

                  <div>
                    <span
                      className={`inline-block text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest ${
                        isDark
                          ? 'bg-white/10 text-[#F6E3B4]'
                          : 'bg-[#FFF5E8] text-[#9A5B13]'
                      }`}
                    >
                      {plan.tag}
                    </span>

                    <h3 className={`font-serif text-xl font-bold mt-4 ${isDark ? 'text-white' : 'text-[#091E15]'}`}>
                      {plan.name}
                    </h3>
                    <p className={`text-xs mt-1 ${isDark ? 'text-emerald-100/70' : 'text-[#6E5E4F]'}`}>
                      {plan.subtitle}
                    </p>

                    <div className="my-6 pb-5 border-b border-current/10">
                      <div className="flex items-baseline gap-1">
                        <span className={`text-4xl font-extrabold ${isDark ? 'text-[#F6E3B4]' : 'text-[#091E15]'}`}>
                          ₹{plan.price}
                        </span>
                        <span className={`text-xs font-medium ${isDark ? 'text-emerald-100/65' : 'text-[#6E5E4F]'}`}>
                          / month
                        </span>
                      </div>
                      <p className={`text-xs font-semibold mt-1.5 ${isDark ? 'text-emerald-300' : 'text-[#D95D00]'}`}>
                        {plan.highlightNote}
                      </p>
                    </div>

                    <ul className={`space-y-3 text-xs mb-8 ${isDark ? 'text-emerald-50/90' : 'text-[#3B3026]'}`}>
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <CheckCircleIcon
                            className={`w-4 h-4 shrink-0 mt-0.5 ${isDark ? 'text-[#D4A843]' : 'text-[#15803D]'}`}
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
                    className={`w-full text-center font-bold py-3.5 rounded-2xl text-sm transition-all ${
                      isDark
                        ? 'bg-gradient-to-r from-[#E85D04] to-[#F48C06] hover:from-[#DC2F02] hover:to-[#E85D04] text-white shadow-md shadow-orange-500/20'
                        : plan.accent === 'value'
                        ? 'bg-[#091E15] hover:bg-[#0E2B1E] text-[#F6E3B4]'
                        : 'bg-[#FFF5E8] hover:bg-[#FDE8CA] text-[#9A4208] border border-[#EADBC8]'
                    }`}
                  >
                    {plan.ctaLabel}
                  </a>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <div className="inline-flex flex-col sm:flex-row items-center gap-3 bg-white border border-[#EADBC8] rounded-2xl px-6 py-4 shadow-xs">
              <span className="text-sm text-[#4B3E33]">
                Need a custom temple or residential society flower supply?
              </span>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#115E3B] hover:text-[#091E15] underline underline-offset-4"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#16A34A]" />
                <span>Chat with our team</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works & Trust Sanctuary Banner */}
      <section id="features" className="py-20 px-5 sm:px-8 bg-[#091E15] text-white border-y border-[#D4A843]/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D4A843]">
              Trusted Experience
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-2 mb-4">
              Secure, Verified &amp; Punctual Seva
            </h2>
            <p className="text-emerald-100/75 text-sm sm:text-base">
              Every Pandit and Mali undergoes verification. Payments are protected by 128-bit SSL encrypted RBI-compliant gateways.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl p-7 bg-white/5 border border-[#D4A843]/25 hover:border-[#D4A843]/60 transition-colors"
              >
                <span className="font-mono text-xs font-bold tracking-widest text-[#D4A843] block mb-3">
                  STEP {item.step}
                </span>
                <h3 className="font-serif text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-emerald-100/75 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-xs sm:text-sm font-semibold">
            <span className="inline-flex items-center gap-2 bg-white/5 px-4 py-2.5 rounded-xl border border-white/10 text-emerald-100">
              <ShieldCheckIcon className="w-4 h-4 text-[#D4A843]" />
              Razorpay Verified Escrow
            </span>
            <span className="inline-flex items-center gap-2 bg-white/5 px-4 py-2.5 rounded-xl border border-white/10 text-emerald-100">
              <ShieldCheckIcon className="w-4 h-4 text-[#D4A843]" />
              128-Bit SSL Encrypted
            </span>
            <span className="inline-flex items-center gap-2 bg-white/5 px-4 py-2.5 rounded-xl border border-white/10 text-emerald-100">
              <ClockIcon className="w-4 h-4 text-[#D4A843]" />
              6:00 AM Dawn Delivery SLA
            </span>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 px-4 py-2.5 rounded-xl border border-emerald-400/30 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{SUPPORT_PHONE_DISPLAY} Support</span>
            </a>
          </div>
        </div>
      </section>

      {/* Co-Founders & Leadership Section */}
      <section id="founders" aria-labelledby="founders-heading" className="py-20 px-5 sm:px-8 bg-[#FFFBF5]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#9A5B13] bg-[#FBF2E3] border border-[#EADBC8] px-4 py-1.5 rounded-full mb-4">
              Leadership &amp; Vision
            </span>
            <h2 id="founders-heading" className="font-serif text-3xl sm:text-4xl font-bold text-[#091E15] mb-4">
              Co-Founders of Mits Sadhana
            </h2>
            <p className="text-[#4B3E33] text-sm sm:text-base leading-relaxed">
              Mits Sadhana was co-founded by{' '}
              <strong className="text-[#091E15]">{CO_FOUNDERS_LINE}</strong>{' '}
              to bring verified Vedic Pandits, fresh morning puja flowers, and authentic spiritual services to households across India.
            </p>
          </div>

          <div className="max-w-4xl mx-auto mb-12">
            <FoundersPortrait priority />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CO_FOUNDERS.map((founder) => (
              <article
                key={founder.name}
                className="bg-white rounded-3xl p-8 border border-[#EADBC8] hover:border-[#D4A843] shadow-xs hover:shadow-md transition-all text-center"
              >
                <div className="w-15 h-15 rounded-2xl bg-gradient-to-br from-[#091E15] to-[#133A29] border border-[#D4A843]/50 text-[#F6E3B4] font-serif font-bold text-lg flex items-center justify-center mx-auto mb-5 shadow-sm">
                  {founder.initials}
                </div>
                <h3 className="font-serif text-xl font-bold text-[#091E15]">{founder.name}</h3>
                <p className="text-xs font-bold uppercase tracking-wider text-[#D95D00] mt-1.5 mb-3">
                  {founder.role}
                </p>
                <p className="text-sm text-[#5C4C3E] leading-relaxed">{founder.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
