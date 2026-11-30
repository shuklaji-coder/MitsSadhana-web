import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Noto_Serif, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CO_FOUNDERS, CO_FOUNDERS_LINE, FOUNDERS_IMAGE, SITE_URL } from "@/lib/company";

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
  alternates: {
    canonical: "/",
  },
  title: "Mits Sadhana — Verified Pandits, Fresh Daily Flowers & Pooja Samagri",
  description: `India's trusted spiritual companion co-founded by ${CO_FOUNDERS_LINE}. Book 100% verified Vedic Pandits, subscribe for fresh puja flowers delivered before 7:30 AM, and get authentic pooja samagri.`,
  keywords: [
    "Mits Sadhana",
    "Mits Sadhana Founders",
    "Mits Sadhana Co-Founders",
    "Vivek Diwedi",
    "Rohan Shukla",
    "Subash Dubey",
    "Subhash Dubey",
    "Vedic Pandit booking",
    "daily puja flower subscription",
    "pooja samagri delivery",
  ],
  authors: CO_FOUNDERS.map((founder) => ({ name: founder.name, url: SITE_URL })),
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "Mits Sadhana — Verified Pandits, Fresh Daily Flowers & Pooja Samagri",
    description: `Doorstep Vedic Pandits & fresh flower subscription before 7:30 AM every morning. Co-founded by ${CO_FOUNDERS_LINE}.`,
    url: SITE_URL,
    siteName: "Mits Sadhana",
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
        alt: "Mits Sadhana",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mits Sadhana — Verified Pandits, Fresh Daily Flowers & Pooja Samagri",
    description: `Doorstep Vedic Pandits & fresh flower subscription before 7:30 AM. Co-founded by ${CO_FOUNDERS_LINE}.`,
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
      name: "Mits Sadhana",
      legalName: "Mits Sadhana Services Pvt. Ltd.",
      alternateName: ["MitSadhana", "MitSadhana Spiritual Services"],
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      image: { "@id": `${SITE_URL}/#founders-photo` },
      description: `Mits Sadhana is India's trusted spiritual services platform offering verified Vedic Pandit bookings, fresh daily puja flower subscriptions, and authentic pooja samagri, co-founded by ${CO_FOUNDERS_LINE}.`,
      email: "contact@mitsadhana.com",
      telephone: "+91-9580849709",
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
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Mits Sadhana",
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: "Mits Sadhana — Founders & Spiritual Services",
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
        {children}
      </body>
    </html>
  );
}
