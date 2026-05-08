import type { Metadata } from "next";
import AboutPage from "./about-client";

export const metadata: Metadata = {
  title: "About Us — Our Story Since 1960",
  description:
    "Meet the team behind The Insurance Center. Learn about Steve Dekle, Angela Mathews, Dennis Michael Leonard, and 60+ years of serving Augusta, GA and the Carolinas with honesty and integrity.",
  keywords:
    "The Insurance Center Augusta GA, Steve Dekle insurance, independent insurance agency history, Augusta insurance agent, Angela Mathews CIC",
  openGraph: {
    title: "About The Insurance Center | Augusta's Independent Insurance Agency Since 1960",
    description:
      "60+ years of protecting families in Augusta, GA and the Carolinas. Meet our experienced team of insurance professionals.",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About The Insurance Center",
    description: "60+ years protecting Augusta families. Meet our team.",
  },
  alternates: {
    canonical: "https://www.the-insurance-center.com/about",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.the-insurance-center.com" },
    { "@type": "ListItem", position: 2, name: "About Us", item: "https://www.the-insurance-center.com/about" },
  ],
};

export default function AboutServerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <AboutPage />
    </>
  );
}
