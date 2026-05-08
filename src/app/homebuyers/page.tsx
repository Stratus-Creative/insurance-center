import type { Metadata } from "next";
import HomebuyersPage from "./homebuyers-client";

export const metadata: Metadata = {
  title: "Homebuyers Insurance Guide — New Home Insurance in Augusta GA",
  description:
    "Buying a new home in Augusta, GA or the Carolinas? Get insurance tips, a service area checker, and expert guidance on home insurance coverage from The Insurance Center. Call (706) 722-4818.",
  keywords:
    "new home insurance Augusta GA, homebuyer insurance guide, first home insurance, home insurance Evans GA, home insurance Martinez GA, home insurance Columbia SC",
  openGraph: {
    title: "New Home Insurance Guide | The Insurance Center Augusta GA",
    description:
      "Expert home insurance guidance for new homebuyers in Augusta and the Carolinas. Coverage tips, risk management advice, and a service area checker.",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Homebuyers Insurance Guide | The Insurance Center",
    description: "New home in Augusta? Get coverage guidance and a free quote.",
  },
  alternates: {
    canonical: "https://www.the-insurance-center.com/homebuyers",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.the-insurance-center.com" },
    { "@type": "ListItem", position: 2, name: "Homebuyers Guide", item: "https://www.the-insurance-center.com/homebuyers" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is my home insured for replacement cost or market value?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "This is one of the most important coverage questions for new homebuyers. Replacement cost coverage pays to rebuild your home at current construction costs, while market value coverage is based on what the home would sell for. Most homeowners should carry replacement cost coverage.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need flood insurance for my new home?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Standard home insurance policies do not cover flood damage. If your new home is in a flood-prone area, you will need a separate flood insurance policy through the National Flood Insurance Program (NFIP) or a private carrier.",
      },
    },
    {
      "@type": "Question",
      name: "How does a pool or trampoline affect my home insurance?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pools and trampolines are considered attractive nuisances and increase your liability risk. Most insurers will require higher liability limits and may charge additional premium. Some carriers may decline coverage or require a fence and other safety measures.",
      },
    },
    {
      "@type": "Question",
      name: "Are my college students covered by my home insurance while away at school?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Many standard homeowners policies extend some coverage to college students living in dorms. However, coverage may be limited for students living off-campus. Ask your agent whether a renters insurance policy makes more sense for your student.",
      },
    },
    {
      "@type": "Question",
      name: "How do I prevent water damage in my new home?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "To prevent water damage: maintain a minimum 55°F heat when away to prevent frozen pipes, replace water heaters after 10-15 years, clean AC condensation lines twice yearly, replace toilet fill valves and flappers every 5 years, replace rubber washing machine hoses before 10 years with steel-braided ones, and protect ice maker lines from damage.",
      },
    },
    {
      "@type": "Question",
      name: "What should I know about home insurance if I have a pet?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Some dog breeds (such as pit bulls, Rottweilers, and German shepherds) are restricted by certain carriers, which can affect your eligibility or premium. Research dog breed restrictions before adopting. If your pet injures someone on your property, liability coverage in your home insurance may apply.",
      },
    },
  ],
};

export default function HomebuyersServerPage() {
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
      <HomebuyersPage />
    </>
  );
}
