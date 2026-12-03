import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Noto_Serif, Geist_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import {
  BRAND_NAME,
  CO_FOUNDERS,
  CO_FOUNDERS_LINE,
  CONTACT_EMAIL,
  FOUNDERS_IMAGE,
  LEGAL_NAME,
  PLAY_STORE_URL,
  SERVICE_AREAS,
  SITE_URL,
} from "@/lib/company";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const notoSerif = Noto_Serif({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: BRAND_NAME,
  category: "Lifestyle & Spiritual Services",
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Mits Sadhana — Verified Pandits, 6–8 AM Fresh Flowers & Pooja Samagri",
    template: "%s | Mits Sadhana",
  },
  description: `India's trusted spiritual companion co-founded by ${CO_FOUNDERS_LINE}. Book 100% verified Vedic Pandits with PIN escrow, subscribe for fresh daily puja flowers delivered between 6:00 AM and 8:00 AM across Vasai-Virar, Palghar & Mumbai, and schedule free Eco Nirmalaya pickup.`,
  keywords: [
    "Mits Sadhana",
    "MitSadhana",
    "Mits Sadhana Founders",
    "Mits Sadhana Co-Founders",
    "Vivek Diwedi",
    "Rohan Shukla",
    "Subash Dubey",
    "Subhash Dubey",
    "Vedic Pandit booking",
    "Pandit ji booking Vasai Virar",
    "Pandit booking Palghar Mumbai",
    "daily puja flower subscription",
    "morning puja flowers 6 to 8 AM delivery",
    "pooja samagri delivery",
    "Eco Nirmalaya pickup",
    "puja flower recycling",
    "Griha Pravesh Pandit booking",
    "Satyanarayan Katha Pandit",
  ],
  authors: CO_FOUNDERS.map((founder) => ({ name: founder.name, url: SITE_URL })),
  creator: CO_FOUNDERS_LINE,
  publisher: LEGAL_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon.ico", sizes: "48x48 32x32 16x16", type: "image/x-icon" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Mits Sadhana — Verified Pandits, 6–8 AM Fresh Flowers & Pooja Samagri",
    description: `Doorstep verified Vedic Pandits, 6:00 AM – 8:00 AM fresh daily puja flower subscriptions, and free Eco Nirmalaya recycling. Co-founded by ${CO_FOUNDERS_LINE}.`,
    url: SITE_URL,
    siteName: BRAND_NAME,
    images: [
      {
        url: FOUNDERS_IMAGE.src,
        width: FOUNDERS_IMAGE.width,
        height: FOUNDERS_IMAGE.height,
        alt: FOUNDERS_IMAGE.alt,
      },
      {
        url: "/og-image.png",
        width: 512,
        height: 512,
        alt: "Mits Sadhana Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mits Sadhana — Verified Pandits, 6–8 AM Fresh Flowers & Pooja Samagri",
    description: `Doorstep Vedic Pandits & fresh flower subscription between 6:00 AM and 8:00 AM across Vasai-Virar, Palghar & Mumbai. Co-founded by ${CO_FOUNDERS_LINE}.`,
    images: [FOUNDERS_IMAGE.src, "/og-image.png"],
  },
};

const FOUNDERS_IMAGE_URL = `${SITE_URL}${FOUNDERS_IMAGE.src}`;

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#founders-photo`,
      url: FOUNDERS_IMAGE_URL,
      contentUrl: FOUNDERS_IMAGE_URL,
      name: FOUNDERS_IMAGE.alt,
      caption: FOUNDERS_IMAGE.caption,
      width: FOUNDERS_IMAGE.width,
      height: FOUNDERS_IMAGE.height,
      encodingFormat: "image/jpeg",
      representativeOfPage: true,
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: BRAND_NAME,
      legalName: LEGAL_NAME,
      alternateName: ["MitSadhana", "MitSadhana Spiritual Services"],
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#logo`,
        url: `${SITE_URL}/favicon-192x192.png`,
        contentUrl: `${SITE_URL}/favicon-192x192.png`,
        width: 192,
        height: 192,
        caption: `${BRAND_NAME} Logo`,
      },
      image: { "@id": `${SITE_URL}/#founders-photo` },
      description: `Mits Sadhana is India's trusted spiritual services platform offering verified Vedic Pandit bookings, fresh daily puja flower subscriptions delivered between 6:00 AM and 8:00 AM, authentic pooja samagri, and free Eco Nirmalaya recycling, co-founded by ${CO_FOUNDERS_LINE}.`,
      email: CONTACT_EMAIL,
      telephone: "+91-9580849709",
      areaServed: [...SERVICE_AREAS],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-9580849709",
        contactType: "customer support",
        email: CONTACT_EMAIL,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Marathi"],
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Vasai East",
        addressLocality: "Palghar",
        addressRegion: "Maharashtra",
        postalCode: "401208",
        addressCountry: "IN",
      },
      founder: CO_FOUNDERS.map((founder) => ({
        "@type": "Person",
        name: founder.name,
        ...(founder.alternateName ? { alternateName: founder.alternateName } : {}),
        jobTitle: "Co-Founder",
        description: founder.summary,
        image: FOUNDERS_IMAGE_URL,
        worksFor: { "@id": `${SITE_URL}/#organization` },
      })),
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#localbusiness`,
      name: BRAND_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/favicon-192x192.png`,
      telephone: "+91-9580849709",
      email: CONTACT_EMAIL,
      priceRange: "₹₹",
      areaServed: ["Vasai-Virar", "Palghar", "Mumbai Metropolitan Region"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Vasai East",
        addressLocality: "Palghar",
        addressRegion: "Maharashtra",
        postalCode: "401208",
        addressCountry: "IN",
      },
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "MobileApplication",
      "@id": `${SITE_URL}/#mobile-app`,
      name: BRAND_NAME,
      operatingSystem: "ANDROID",
      applicationCategory: "LifestyleApplication",
      downloadUrl: PLAY_STORE_URL,
      installUrl: PLAY_STORE_URL,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
      },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: BRAND_NAME,
      url: SITE_URL,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: "Mits Sadhana — Verified Pandits, Fresh Daily Flowers & Co-Founders",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      primaryImageOfPage: { "@id": `${SITE_URL}/#founders-photo` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakartaSans.variable} ${notoSerif.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FFF8EE] text-[#1F0E04] selection:bg-[#FF6B00]/25 selection:text-[#5E1E04]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
