import type { Metadata } from "next";
import ClaimsPage from "./claims-client";

export const metadata: Metadata = {
  title: "Claims & Payments — File a Claim or Pay Your Bill",
  description:
    "File an insurance claim or make a payment with your carrier. The Insurance Center serves 16 major carriers including Travelers, Progressive, Allstate, Auto Owners, Safeco, and more. Questions? Call (706) 722-4818.",
  keywords:
    "file insurance claim Augusta GA, insurance payment Augusta, Travelers claims, Progressive claims, auto insurance claim, home insurance claim Augusta",
  openGraph: {
    title: "Insurance Claims & Payments | The Insurance Center Augusta GA",
    description:
      "Find your carrier to file a claim or make a payment. 16 carriers available. Call (706) 722-4818 if your carrier isn't listed.",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Insurance Claims & Payments | The Insurance Center",
    description: "File a claim or pay your bill. 16 carriers. Call (706) 722-4818.",
  },
  alternates: {
    canonical: "https://www.the-insurance-center.com/claims",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.the-insurance-center.com" },
    { "@type": "ListItem", position: 2, name: "Claims & Payments", item: "https://www.the-insurance-center.com/claims" },
  ],
};

export default function ClaimsServerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ClaimsPage />
    </>
  );
}
