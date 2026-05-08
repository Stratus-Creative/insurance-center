import type { Metadata } from "next";
import ContactPage from "./contact-client";

export const metadata: Metadata = {
  title: "Contact Us — Get a Free Insurance Quote",
  description:
    "Contact The Insurance Center at (706) 722-4818. Located at 1499 Ellis St., Augusta, GA 30901. Open Monday–Friday 9AM–5PM. Serving Augusta, Evans, Martinez, Columbia SC, Greenville SC, and North Carolina.",
  keywords:
    "contact insurance agent Augusta GA, insurance quotes Augusta GA, The Insurance Center phone number, 1499 Ellis St Augusta GA, insurance office Augusta",
  openGraph: {
    title: "Contact The Insurance Center | Augusta GA Insurance Agency",
    description:
      "Call (706) 722-4818 or visit us at 1499 Ellis St., Augusta, GA. Free quotes for home, auto, life, and umbrella insurance.",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact The Insurance Center",
    description: "Call (706) 722-4818. Open Mon-Fri 9AM-5PM. Augusta, GA.",
  },
  alternates: {
    canonical: "https://www.the-insurance-center.com/contact",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.the-insurance-center.com" },
    { "@type": "ListItem", position: 2, name: "Contact", item: "https://www.the-insurance-center.com/contact" },
  ],
};

export default function ContactServerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ContactPage />
    </>
  );
}
