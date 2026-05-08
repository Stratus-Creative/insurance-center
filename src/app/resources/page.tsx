import type { Metadata } from "next";
import ResourcesPage from "./resources-client";

export const metadata: Metadata = {
  title: "Client Resources — Homebuyer Guide, Risk Tips & Coverage Decisions",
  description:
    "Free insurance resources from The Insurance Center: homebuyer insurance checklist, risk management tips, young driver guide, and coverage decision guides. Serving Augusta, GA and the Carolinas.",
  keywords:
    "insurance resources Augusta GA, homebuyer insurance checklist, home insurance risk tips, young driver insurance guide, insurance coverage decisions, free insurance guide",
  openGraph: {
    title: "Free Insurance Resources | The Insurance Center Augusta GA",
    description:
      "Homebuyer guides, risk management tips, young driver safety, and coverage decision tools — all free from your Augusta insurance experts.",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Insurance Resources | The Insurance Center",
    description: "Homebuyer guides, risk tips, and coverage tools from Augusta's insurance experts.",
  },
  alternates: {
    canonical: "https://www.the-insurance-center.com/resources",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.the-insurance-center.com" },
    { "@type": "ListItem", position: 2, name: "Resources", item: "https://www.the-insurance-center.com/resources" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What insurance coverage do new homebuyers need?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "New homebuyers should consider: replacement cost coverage for the dwelling structure, contents coverage for personal belongings, personal liability limits appropriate for their net worth, flood insurance if in a flood zone, and coverage for any special items like golf carts, boats, or trampolines.",
      },
    },
    {
      "@type": "Question",
      name: "How can young drivers lower their car insurance costs?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Young drivers can reduce auto insurance costs by maintaining a B average or better for the Good Student Discount, participating in extracurricular activities (statistically linked to fewer accidents), completing a defensive driving course, and using a vehicle monitoring device that rewards safe driving habits.",
      },
    },
    {
      "@type": "Question",
      name: "When should I drop collision coverage on my car?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Consider dropping collision coverage when the annual premium exceeds 10% of your vehicle's cash value. However, even when dropping collision, many experts recommend keeping comprehensive coverage for theft and weather damage. Consult your insurance agent before making changes.",
      },
    },
    {
      "@type": "Question",
      name: "What is uninsured motorist coverage and do I need it?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Uninsured/underinsured motorist coverage protects you when you're in an accident caused by a driver with no insurance or insufficient coverage. Roughly 50% of drivers lack adequate coverage, making UM/UIM protection critical — especially for serious injuries where medical bills and lost wages can quickly exceed a at-fault driver's policy limits.",
      },
    },
    {
      "@type": "Question",
      name: "How often should I replace my washing machine hoses to prevent flooding?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Replace rubber washing machine hoses before the 10-year mark. Upgrade to braided steel hoses for added durability. A failed washing machine hose is one of the most common causes of catastrophic home water damage claims.",
      },
    },
  ],
};

export default function ResourcesServerPage() {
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
      <ResourcesPage />
    </>
  );
}
