'use client';

import { useState } from 'react';
import Image from 'next/image';

interface SamagriProduct {
  id: string;
  name: string;
  category: 'daily' | 'kit' | 'incense';
  price: number;
  oldPrice: number;
  badge: string;
  desc: string;
  itemsIncluded: string;
  icon: string;
}

const SAMAGRI_PRODUCTS: SamagriProduct[] = [
  {
    id: 'sp1',
    name: 'Maha-Aarti Daily Combo',
    category: 'daily',
    price: 249,
    oldPrice: 399,
    badge: 'MOST POPULAR',
    desc: 'Daily essential brass aarti set with red hibiscus, gangajal, pure kapoor, and cotton wicks.',
    itemsIncluded: 'Fresh flowers, 25g Bhimseni Kapoor, Cow Ghee Wicks (20pc), Gangajal (100ml), Chandan Agarbatti (15pc)',
    icon: '🪔',
  },
  {
    id: 'sp2',
    name: 'Pure Bhimseni Camphor (Kapoor)',
    category: 'daily',
    price: 49,
    oldPrice: 89,
    badge: '100% PURE ORGANIC',
    desc: 'Unrefined Ayurvedic flakes that burn completely without black soot or chemical residues.',
    itemsIncluded: '100g 100% Pure Bhimseni Camphor flakes in airtight brass-finish pouch',
    icon: '⚪',
  },
  {
    id: 'sp3',
    name: 'Consecrated Gangajal (250ml)',
    category: 'daily',
    price: 39,
    oldPrice: 75,
    badge: 'CONSECRATED',
    desc: 'Authentic Gangotri/Haridwar sacred holy water sealed in hygienic food-grade tamperproof bottles.',
    itemsIncluded: '250ml Sealed Sacred Gangajal with Vedic seal',
    icon: '💧',
  },
  {
    id: 'sp4',
    name: 'Desi Cow Ghee Diya Wicks (50pc)',
    category: 'daily',
    price: 99,
    oldPrice: 180,
    badge: 'CONVENIENT',
    desc: 'Ready-to-light pure Desi Gir Cow Ghee soaked wicks. Steady 35-minute burn without spilling.',
    itemsIncluded: '50 units Ready Ghee Baties infused with natural camphor & floral essence',
    icon: '🔥',
  },
  {
    id: 'sp5',
    name: 'Charcoal-Free Temple Agarbatti',
    category: 'incense',
    price: 45,
    oldPrice: 90,
    badge: 'ECO TEMPLE FLOWER',
    desc: 'Crafted from recycled sacred temple nirmalya flowers and natural essential oils. 0% chemical charcoal.',
    itemsIncluded: 'Pack of 35 premium long-burning sticks (Chandan, Loban, Kasturi notes)',
    icon: '🕯️',
  },
  {
    id: 'sp6',
    name: 'Pure Chandan & Roli Kumkum',
    category: 'daily',
    price: 35,
    oldPrice: 70,
    badge: 'TRADITIONAL',
    desc: 'Mysore red sandalwood powder and chemical-free organic turmeric kumkum for sacred tilak.',
    itemsIncluded: '50g Pure Sandalwood powder + 50g Sacred Shringaar Kumkum',
    icon: '🌸',
  },
  {
    id: 'sp7',
    name: 'Griha Pravesh Maha-Samagri Kit',
    category: 'kit',
    price: 999,
    oldPrice: 1499,
    badge: '51 VEDIC ITEMS',
    desc: 'Complete all-in-one housewarming ritual box verified by Gurukul Acharyas for complete Vastu shuddhi.',
    itemsIncluded: 'Navgrah Samidha, Havan Kund Samagri, Peeli Sarson, Kalash Vastra, Janeu, Betel nuts, Roli, Dhoop, Gangajal, Kapoor',
    icon: '🏠',
  },
  {
    id: 'sp8',
    name: 'Rudrabhishek Sacred Puja Kit',
    category: 'kit',
    price: 549,
    oldPrice: 899,
    badge: 'SHIVARPANAM',
    desc: 'Panchamrit vessels, pure Bhasma, Belpatra, Dhatura, Gangajal, and sacred attar for Abhishek.',
    itemsIncluded: 'Bhasma packet, Sugandhit Itra, Dhatura & Belpatra set, Janeu, Panchamrit bowl, Bilva ashtakam booklet',
    icon: '🔱',
  },
];

interface TempleItem {
  id: string;
  name: string;
  location: string;
  category: string;
  image: string;
  bestTime: string;
  officialUrl: string;
  rating: number;
  distance: string;
  desc: string;
}

const TEMPLES: TempleItem[] = [
  {
    id: 'kedarnath',
    name: 'Kedarnath Temple',
    location: 'Rudraprayag, Uttarakhand',
    category: 'Jyotirlinga & Char Dham',
    image: '/images/temples/Kedarnath_premium.png',
    bestTime: 'Apr – Jun, Sep – Oct',
    officialUrl: 'https://badrinath-kedarnath.gov.in/',
    rating: 4.9,
    distance: '1,411 km',
    desc: 'Supreme shrine of Lord Shiva in the Garhwal Himalayas. Direct BKTC official portal for helicopter & special pooja passes.',
  },
  {
    id: 'badrinath',
    name: 'Badrinath Temple',
    location: 'Chamoli, Uttarakhand',
    category: 'Char Dham & Divya Desam',
    image: '/images/temples/Badrinath.jpeg',
    bestTime: 'May – Jun, Sep – Oct',
    officialUrl: 'https://badrinath-kedarnath.gov.in/',
    rating: 4.9,
    distance: '1,467 km',
    desc: 'Abode of Lord Badri Vishal along the Alaknanda river. Direct Mahabhishek & Vishnu Sahasranama booking access.',
  },
  {
    id: 'tirupati',
    name: 'Tirupati Balaji (TTD)',
    location: 'Tirumala, Andhra Pradesh',
    category: 'Kaliyuga Vaikuntham',
    image: '/images/temples/tirupati balaji.jpeg',
    bestTime: 'Sep – Mar',
    officialUrl: 'https://www.tirumala.org/',
    rating: 4.9,
    distance: '1,840 km',
    desc: 'World’s most revered pilgrimage of Sri Venkateswara Swamy. Direct TTD portal for ₹300 Special Entry Darshan and Sevas.',
  },
  {
    id: 'vaishno-devi',
    name: 'Maa Vaishno Devi',
    location: 'Katra, Jammu & Kashmir',
    category: 'Maha Shakti Peeth',
    image: '/images/temples/Vaishnodevi.jpeg',
    bestTime: 'Mar – Oct',
    officialUrl: 'https://www.maavaishnodevi.org/',
    rating: 4.8,
    distance: '1,540 km',
    desc: 'Holy cave shrine of Mata Vaishno Devi atop Trikuta hills. Official Shrine Board helicopter, battery car & VIP Aarti portal.',
  },
  {
    id: 'mahakal',
    name: 'Mahakaleshwar Jyotirlinga',
    location: 'Ujjain, Madhya Pradesh',
    category: 'Dakshinmukhi Jyotirlinga',
    image: '/images/temples/Mahakaleshwar.jpeg',
    bestTime: 'Oct – Mar',
    officialUrl: 'https://www.shrimahakaleshwar.mp.gov.in/',
    rating: 4.9,
    distance: '870 km',
    desc: 'Famous world-over for the cosmic Bhasma Aarti at dawn. Direct trust portal for online Bhasma Aarti permission & Jalabhishek.',
  },
  {
    id: 'kashi',
    name: 'Kashi Vishwanath',
    location: 'Varanasi, Uttar Pradesh',
    category: 'Moksha Dayini Kashi',
    image: '/images/temples/KashiVishwanath.jpeg',
    bestTime: 'Oct – Mar',
    officialUrl: 'https://shrikashivishwanath.org/',
    rating: 4.9,
    distance: '1,210 km',
    desc: 'Ancient seat of Vishweshwara beside Mother Ganga. Direct temple trust portal for Sugam Darshan & Mangala Aarti passes.',
  },
  {
    id: 'jagannath',
    name: 'Shree Jagannath Dham',
    location: 'Puri, Odisha',
    category: 'Char Dham',
    image: '/images/temples/Jagannath_premium.jpg',
    bestTime: 'Oct – Feb',
    officialUrl: 'https://www.shreejagannatha.in/',
    rating: 4.8,
    distance: '1,980 km',
    desc: 'The eternal abode of Lord Jagannath, Balabhadra & Subhadra. Temple darshan guidelines, Mahaprasad details, and festival schedule.',
  },
  {
    id: 'siddhivinayak',
    name: 'Siddhivinayak Temple',
    location: 'Prabhadevi, Mumbai',
    category: 'Pratham Pujya Ganesha',
    image: '/images/temples/siddhivinayaktemple.jpeg',
    bestTime: 'Year Round',
    officialUrl: 'https://www.siddhivinayak.org/',
    rating: 4.8,
    distance: '1,320 km',
    desc: 'Wishes-fulfilling shrine of Lord Ganesha in Mumbai. Direct trust portal for fast-track VIP entry and Angarki Chaturthi bookings.',
  },
];

export function SamagriTemplesSection() {
  const [activeTab, setActiveTab] = useState<'samagri' | 'temples'>('samagri');
  const [samagriFilter, setSamagriFilter] = useState<'all' | 'daily' | 'kit' | 'incense'>('all');

  const filteredSamagri = SAMAGRI_PRODUCTS.filter(
    (p) => samagriFilter === 'all' || p.category === samagriFilter
  );

  return (
    <section id="samagri-temples" className="relative py-24 bg-[#0a0503] text-white overflow-hidden">
      {/* Background radial highlights */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/40 text-amber-300 text-xs font-semibold tracking-wider uppercase mb-4">
            <span>🪔</span>
            <span>PUJA SAMAGRI &amp; VVIP DARSHAN</span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            Consecrated Puja Samagri &amp; <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-amber-400 bg-clip-text text-transparent">VVIP Temple Darshan</span>
          </h2>

          <p className="text-base sm:text-lg text-amber-100/80 leading-relaxed">
            Order 100% natural pure ritual ingredients with transparent pricing, or plan priority VIP darshan at Bharat&rsquo;s most revered pilgrimage trusts with zero queue delays.
          </p>

          {/* Primary View Toggle (Tabs) */}
          <div className="inline-flex p-1.5 rounded-2xl bg-stone-900/90 border border-amber-500/30 mt-8 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setActiveTab('samagri')}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
                activeTab === 'samagri'
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 shadow-md shadow-amber-500/20'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              <span>🪔</span>
              <span>Consecrated Samagri &amp; Kits</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('temples')}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
                activeTab === 'temples'
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 shadow-md shadow-amber-500/20'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              <span>🛕</span>
              <span>VVIP Temple Portals ({TEMPLES.length})</span>
            </button>
          </div>
        </div>

        {/* TAB 1: CONSECRATED SAMAGRI & KITS */}
        {activeTab === 'samagri' && (
          <div>
            {/* Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
              {[
                { id: 'all', label: 'All Samagri' },
                { id: 'daily', label: 'Daily Essentials (Kapoor, Ghee, Gangajal)' },
                { id: 'kit', label: 'Ceremony Kits (Griha Pravesh, Rudrabhishek)' },
                { id: 'incense', label: 'Eco Incense & Dhoop' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setSamagriFilter(f.id as typeof samagriFilter)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    samagriFilter === f.id
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                      : 'bg-stone-900/50 border-white/10 text-stone-400 hover:text-stone-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredSamagri.map((item) => {
                const discount = Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100);
                return (
                  <div
                    key={item.id}
                    className="group bg-gradient-to-b from-stone-900/90 via-stone-950 to-black rounded-3xl border border-amber-500/20 p-5 flex flex-col justify-between hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/10 transition-all"
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          {item.badge}
                        </span>
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                          {discount}% OFF
                        </span>
                      </div>

                      {/* Icon & Title */}
                      <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-2xl mb-3 group-hover:scale-105 transition-transform">
                        {item.icon}
                      </div>

                      <h3 className="text-base font-bold text-white group-hover:text-amber-200 transition-colors mb-1.5">
                        {item.name}
                      </h3>

                      <p className="text-xs text-stone-300/80 line-clamp-2 mb-3 leading-relaxed">
                        {item.desc}
                      </p>

                      {/* Items Included Preview Box */}
                      <div className="p-2.5 rounded-xl bg-black/40 border border-amber-500/10 mb-4">
                        <span className="text-[10px] font-bold text-amber-400/90 uppercase block mb-1">Items Included:</span>
                        <p className="text-[11px] text-stone-400 line-clamp-2 leading-relaxed">
                          {item.itemsIncluded}
                        </p>
                      </div>
                    </div>

                    <div>
                      {/* Price Row */}
                      <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-2xl font-black text-amber-200">₹{item.price}</span>
                        <span className="text-xs text-stone-500 line-through">₹{item.oldPrice}</span>
                        <span className="text-[10px] text-amber-400/70 font-medium">Incl. all taxes</span>
                      </div>

                      {/* Order CTA Buttons */}
                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href="https://play.google.com/store/apps/details?id=com.mitssadhana.app"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-2 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 font-bold text-xs text-center transition-colors flex items-center justify-center gap-1"
                        >
                          <span>App Order</span>
                        </a>

                        <a
                          href={`https://wa.me/919580849709?text=${encodeURIComponent(`Jai Shree Ram! I would like to order: ${item.name} (₹${item.price}) from Mits Sadhana.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-2 px-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 font-bold text-xs text-center transition-colors flex items-center justify-center gap-1"
                        >
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: VVIP TEMPLE PORTALS SHOWCASE */}
        {activeTab === 'temples' && (
          <div>
            <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/30 mb-8 max-w-2xl mx-auto text-center">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-widest block mb-1">
                ⭐ Verified Official Trust Links &bull; Zero Commission Markup
              </span>
              <p className="text-xs text-amber-100/80">
                Direct official shrine trust booking portals for Garbhagriha Abhishek, Special Entry Darshan, and Aarti passes. Our concierge also provides on-ground guidance.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {TEMPLES.map((temple) => (
                <div
                  key={temple.id}
                  className="group bg-gradient-to-b from-stone-900/90 to-black rounded-3xl border border-amber-500/20 overflow-hidden hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/10 transition-all flex flex-col justify-between"
                >
                  {/* Temple Image */}
                  <div className="relative h-44 w-full overflow-hidden bg-stone-950">
                    <Image
                      src={temple.image}
                      alt={temple.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Category pill */}
                    <span className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-amber-300 border border-amber-500/30">
                      {temple.category}
                    </span>

                    {/* Rating badge */}
                    <span className="absolute bottom-3 left-3 text-xs font-bold text-amber-300 flex items-center gap-1 drop-shadow-md">
                      <span>★</span>
                      <span>{temple.rating}</span>
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-amber-200 transition-colors mb-0.5">
                        {temple.name}
                      </h3>
                      <p className="text-xs text-amber-400/80 font-medium mb-2.5">
                        📍 {temple.location}
                      </p>
                      <p className="text-xs text-stone-300/80 line-clamp-3 mb-4 leading-relaxed">
                        {temple.desc}
                      </p>

                      <div className="flex items-center justify-between text-[11px] text-stone-400 mb-4 pb-3 border-b border-white/5">
                        <span>Best: <strong className="text-stone-300">{temple.bestTime}</strong></span>
                        <span>Distance: <strong className="text-stone-300">{temple.distance}</strong></span>
                      </div>
                    </div>

                    {/* CTAs */}
                    <div className="space-y-2">
                      <a
                        href={temple.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-bold text-xs text-center shadow-md transition-all flex items-center justify-center gap-1.5"
                      >
                        <span>Official Trust Portal</span>
                        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </a>

                      <a
                        href={`https://wa.me/919580849709?text=${encodeURIComponent(`Jai Shree Ram! I need assistance with VVIP Darshan booking for ${temple.name}.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-emerald-400 hover:text-emerald-300 font-semibold text-xs text-center transition-colors flex items-center justify-center gap-1"
                      >
                        <span>WhatsApp VIP Concierge</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
