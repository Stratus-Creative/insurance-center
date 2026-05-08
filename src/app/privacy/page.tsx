import type { Metadata } from "next";
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ContactModalProvider } from '@/components/ContactModalProvider';

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for The Insurance Center website. Learn how we collect, use, and protect your personal information.",
  alternates: {
    canonical: "https://www.the-insurance-center.com/privacy",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function PrivacyPolicy() {
  return (
    <ContactModalProvider>
      <main>
        <Header />

        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-gradient-to-br from-[#0c2340] via-[#122d4d] to-[#1a3a5c] relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <svg width="100%" height="100%">
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto">
              <div className="w-12 h-1 bg-[#c9a962] rounded mx-auto mb-6" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                Privacy <span className="text-[#c9a962]">Policy</span>
              </h1>
              <p className="text-xl text-[#94a3b8]">
                How we collect, use, and protect your information
              </p>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="section-padding bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">

              {/* Introduction */}
              <div className="bg-[#faf8f5] rounded-2xl p-8 mb-12">
                <p className="text-[#64748b] m-0">
                  At The Insurance Center, we are committed to protecting your privacy. This policy outlines
                  how we collect, use, and safeguard your personal information when you use our website
                  or services.
                </p>
              </div>

              {/* Section 1 */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-[#0c2340] mb-6" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                  What Personal Data We Collect and Why
                </h2>

                <div className="space-y-6">
                  <div className="border-l-4 border-[#c9a962] pl-6">
                    <h3 className="font-bold text-[#0c2340] mb-2">Form Submissions</h3>
                    <p className="text-[#64748b]">
                      When you submit a form on our website (such as a quote request or contact form),
                      we collect the information you provide including your name, email, phone number,
                      and any additional details you share. We also collect your IP address and browser
                      user agent string to help with spam detection. All form submissions are filtered
                      through automated spam detection services.
                    </p>
                  </div>

                  <div className="border-l-4 border-[#0d9488] pl-6">
                    <h3 className="font-bold text-[#0c2340] mb-2">Cookies</h3>
                    <p className="text-[#64748b]">
                      We use cookies to enhance your browsing experience. If you submit a form or leave
                      a comment, you may opt to save your name, email, and related information in cookies.
                      These cookies last for one year and eliminate the need to re-enter your details on
                      subsequent visits.
                    </p>
                  </div>

                  <div className="border-l-4 border-[#0c2340] pl-6">
                    <h3 className="font-bold text-[#0c2340] mb-2">Embedded Content</h3>
                    <p className="text-[#64748b]">
                      Our website may include embedded content from third parties (such as videos, images,
                      or articles). These embedded materials function as if you visited those external sites
                      directly. These external sources may collect data about you, use cookies, embed
                      additional third-party tracking, and monitor your interactions with that embedded content.
                    </p>
                  </div>
                </div>
              </div>

              {/* Section 2 */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-[#0c2340] mb-6" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                  Data Retention
                </h2>
                <p className="text-[#64748b] mb-4">
                  Form submissions and associated metadata are retained indefinitely to enable us to
                  serve you better and maintain records of our communications with you.
                </p>
                <p className="text-[#64748b]">
                  If you create an account on our website, your profile information is stored indefinitely.
                  You may view, modify, or request deletion of your personal data at any time (except for
                  usernames, which cannot be changed). Site administrators have access to view and edit
                  user information as necessary for providing our services.
                </p>
              </div>

              {/* Section 3 */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-[#0c2340] mb-6" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                  Your Rights
                </h2>
                <p className="text-[#64748b] mb-4">
                  If you have an account on our website, have submitted forms, or left comments, you may
                  request:
                </p>
                <ul className="space-y-2 text-[#64748b] mb-4">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-[#0d9488] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    An exported file of your personal data that we hold
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-[#0d9488] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Deletion of your personal data from our systems
                  </li>
                </ul>
                <p className="text-[#64748b]">
                  Please note that certain data we are obliged to keep for administrative, legal, or
                  security purposes will not be removed upon request.
                </p>
              </div>

              {/* Section 4 */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-[#0c2340] mb-6" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                  Contact Us
                </h2>
                <p className="text-[#64748b] mb-4">
                  If you have any questions about this Privacy Policy or wish to exercise your data rights,
                  please contact us:
                </p>
                <div className="bg-[#faf8f5] rounded-2xl p-6">
                  <p className="font-bold text-[#0c2340] mb-2">The Insurance Center</p>
                  <p className="text-[#64748b]">1499 Ellis St.</p>
                  <p className="text-[#64748b]">Augusta, GA 30901</p>
                  <p className="text-[#64748b] mt-2">
                    Phone: <a href="tel:7067224818" className="text-[#0d9488] hover:underline">(706) 722-4818</a>
                  </p>
                </div>
              </div>

              {/* Last Updated */}
              <div className="text-center text-sm text-[#94a3b8] pt-8 border-t border-[#e2e8f0]">
                Last updated: January 2025
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </ContactModalProvider>
  );
}
