import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import CookieConsent from "@/components/CookieConsent";
import PageTransition from "@/components/PageTransition";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.the-insurance-center.com"),
  title: {
    default: "The Insurance Center | Augusta's Trusted Independent Insurance Agency Since 1960",
    template: "%s | The Insurance Center",
  },
  description: "Independent insurance agency serving Augusta, GA and the Carolinas since 1960. Get custom home, auto, life, and umbrella insurance solutions at affordable rates. Compare quotes from 15+ top carriers.",
  keywords: "insurance Augusta GA, home insurance Augusta, auto insurance Augusta, life insurance, umbrella insurance, independent insurance agent Augusta Georgia, Steve Dekle insurance, insurance quotes Augusta",
  authors: [{ name: "The Insurance Center" }],
  openGraph: {
    title: "The Insurance Center | Augusta's Trusted Independent Insurance Agency",
    description: "Custom insurance solutions at affordable rates. Serving Augusta and the Carolinas for over 60 years.",
    type: "website",
    locale: "en_US",
    siteName: "The Insurance Center",
    url: "https://www.the-insurance-center.com",
    // OG image is generated dynamically by src/app/opengraph-image.tsx
    // via the Next.js file convention. No explicit `images` array needed.
  },
  twitter: {
    card: "summary_large_image",
    title: "The Insurance Center | Augusta's Trusted Independent Insurance Agency",
    description: "Custom insurance solutions at affordable rates. Serving Augusta and the Carolinas for over 60 years.",
    // Twitter image inherits from opengraph-image.tsx automatically.
  },
  alternates: {
    canonical: "https://www.the-insurance-center.com",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const insuranceAgencySchema = {
  "@context": "https://schema.org",
  "@type": ["InsuranceAgency", "LocalBusiness"],
  "@id": "https://www.the-insurance-center.com/#organization",
  name: "The Insurance Center",
  alternateName: "TIC Augusta",
  description:
    "Independent insurance agency serving Augusta, GA and the Carolinas since 1960. Home, auto, life, and umbrella insurance from 15+ top-rated carriers.",
  url: "https://www.the-insurance-center.com",
  telephone: "+17067224818",
  foundingDate: "1960",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1499 Ellis St.",
    addressLocality: "Augusta",
    addressRegion: "GA",
    postalCode: "30901",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 33.479995,
    longitude: -81.982641,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  areaServed: [
    { "@type": "City", name: "Augusta", containedInPlace: { "@type": "State", name: "Georgia" } },
    { "@type": "City", name: "Evans", containedInPlace: { "@type": "State", name: "Georgia" } },
    { "@type": "City", name: "Martinez", containedInPlace: { "@type": "State", name: "Georgia" } },
    { "@type": "City", name: "Macon", containedInPlace: { "@type": "State", name: "Georgia" } },
    { "@type": "City", name: "Columbia", containedInPlace: { "@type": "State", name: "South Carolina" } },
    { "@type": "City", name: "Greenville", containedInPlace: { "@type": "State", name: "South Carolina" } },
  ],
  sameAs: [
    "https://www.facebook.com/people/The-Insurance-Center/100057550655036/",
  ],
  employee: [
    {
      "@type": "Person",
      name: "Steve Dekle",
      jobTitle: "President & CEO",
      hasCredential: { "@type": "EducationalOccupationalCredential", credentialCategory: "CIC" },
    },
    {
      "@type": "Person",
      name: "Angela Mathews",
      jobTitle: "Vice President of Agency Operations",
      hasCredential: { "@type": "EducationalOccupationalCredential", credentialCategory: "CIC, CRM" },
    },
    {
      "@type": "Person",
      name: "Dennis Michael Leonard",
      jobTitle: "Life Insurance Specialist",
      hasCredential: { "@type": "EducationalOccupationalCredential", credentialCategory: "LUTCF" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="llms" href="/llms.txt" type="text/plain" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(insuranceAgencySchema) }}
        />
      </head>
      <body className="antialiased">
        <PageTransition>{children}</PageTransition>
        <CookieConsent />
      </body>
    </html>
  );
}
