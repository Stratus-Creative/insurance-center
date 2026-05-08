import type { Metadata } from "next";
import { Suspense } from "react";
import ServicesPage from "./services-client";

export const metadata: Metadata = {
  title: "Insurance Services — Home, Auto, Life & Umbrella",
  description:
    "Compare home, auto, life, and umbrella insurance coverage from 15+ top carriers. The Insurance Center shops multiple carriers so you get the best protection at competitive rates in Augusta, GA.",
  keywords:
    "home insurance Augusta GA, auto insurance Augusta GA, life insurance Augusta, umbrella insurance, insurance coverage options, independent insurance agent",
  openGraph: {
    title: "Insurance Services | The Insurance Center Augusta GA",
    description:
      "Home, auto, life, and umbrella insurance from 15+ carriers. Compare coverage options with Augusta's independent insurance experts.",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Insurance Services | The Insurance Center",
    description: "Home, auto, life, and umbrella insurance from 15+ carriers in Augusta, GA.",
  },
  alternates: {
    canonical: "https://www.the-insurance-center.com/services",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.the-insurance-center.com" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://www.the-insurance-center.com/services" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does home insurance cover?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Home insurance typically covers your dwelling structure, personal property, other structures on your property (fences, sheds, detached garages), personal liability for injuries that occur on your property, and additional living expenses if your home becomes uninhabitable.",
      },
    },
    {
      "@type": "Question",
      name: "What auto insurance coverage do I need?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Key auto coverages include liability insurance (set based on your net worth and financial responsibility), uninsured/underinsured motorist protection (roughly 50% of drivers lack adequate coverage), collision coverage for accident damage, comprehensive coverage for theft and weather events, and roadside assistance.",
      },
    },
    {
      "@type": "Question",
      name: "What is umbrella insurance and do I need it?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A Personal Umbrella Policy provides supplemental liability coverage that activates after your home and auto insurance limits are exhausted. For example, if you're found liable for $1 million in damages but your auto policy covers only $250,000, umbrella coverage bridges the gap. You don't have to be wealthy to be sued as if you were.",
      },
    },
    {
      "@type": "Question",
      name: "What types of life insurance are available?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The main types of life insurance are: Term Life (affordable coverage for a specific period, ideal for young families), Whole Life (permanent coverage with cash value accumulation), Universal Life (flexible premiums and death benefits with a savings component), and Final Expense coverage (covers funeral costs and end-of-life expenses).",
      },
    },
    {
      "@type": "Question",
      name: "How can I reduce my home insurance costs?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can reduce home insurance costs and claims risk by: maintaining at least 55°F when away to prevent frozen pipes, replacing water heaters after 10-15 years, cleaning AC condensation lines twice yearly, replacing washing machine hoses before the 10-year mark, trimming heavy tree branches away from your roof, installing alarm systems, and using motion-sensor outdoor lighting.",
      },
    },
    {
      "@type": "Question",
      name: "Can young drivers get discounts on auto insurance?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Young drivers can qualify for the Good Student Discount with a B average or better. Students involved in extracurricular activities statistically have fewer accidents. Completing a defensive driving course provides modest discounts. Vehicle monitoring devices that track location, speed, and mileage may also reduce premiums.",
      },
    },
  ],
};

export default function ServicesServerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Suspense fallback={null}>
        <ServicesPage />
      </Suspense>
    </>
  );
}
