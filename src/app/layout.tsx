import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import CookieConsent from "@/components/CookieConsent";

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
  title: "The Insurance Center | Augusta's Trusted Independent Insurance Agency Since 1960",
  description: "Independent insurance agency serving Augusta, GA and the Carolinas since 1960. Get custom home, auto, life, and umbrella insurance solutions at affordable rates. Compare quotes from 15+ top carriers.",
  keywords: "insurance, Augusta GA, home insurance, auto insurance, life insurance, umbrella insurance, independent insurance agent, Steve Dekle, insurance quotes",
  authors: [{ name: "The Insurance Center" }],
  openGraph: {
    title: "The Insurance Center | Augusta's Trusted Independent Insurance Agency",
    description: "Custom insurance solutions at affordable rates. Serving Augusta and the Carolinas for over 60 years.",
    type: "website",
    locale: "en_US",
    siteName: "The Insurance Center",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${playfair.variable}`}>
      <body className="antialiased">
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
