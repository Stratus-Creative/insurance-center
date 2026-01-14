'use client';

import { useEffect, useRef, useState } from 'react';

const carriers = [
  { name: 'Progressive', logo: 'https://the-insurance-center.com/wp-content/uploads/company-logo-progressive.png' },
  { name: 'Travelers', logo: 'https://the-insurance-center.com/wp-content/uploads/insurance-logos-travelers-companies.png' },
  { name: 'Allstate', logo: 'https://the-insurance-center.com/wp-content/uploads/company-logo-allstate.png' },
  { name: 'Auto Owners', logo: 'https://the-insurance-center.com/wp-content/uploads/insurance-logos-auto-owners.png' },
  { name: 'State Auto', logo: 'https://the-insurance-center.com/wp-content/uploads/insurance-logos-state-auto.png' },
  { name: 'Mercury', logo: 'https://the-insurance-center.com/wp-content/uploads/insurance-logos-mercury-insurance.png' },
  { name: 'Universal', logo: 'https://the-insurance-center.com/wp-content/uploads/UniversalLogo.jpg' },
  { name: 'Foremost', logo: 'https://the-insurance-center.com/wp-content/uploads/company-logo-foremost.png' },
  { name: 'National General', logo: 'https://the-insurance-center.com/wp-content/uploads/insurance-logos-national-general.png' },
  { name: 'Southern Trust', logo: 'https://the-insurance-center.com/wp-content/uploads/insurance-logos-southern-trust.png' },
  { name: 'Main Street America', logo: 'https://the-insurance-center.com/wp-content/uploads/insurance-logos-main-street.png' },
  { name: 'Grange', logo: 'https://the-insurance-center.com/wp-content/uploads/insurance-logos-grange.png' },
  { name: 'Safeco', logo: 'https://the-insurance-center.com/wp-content/uploads/logo-safeco.png' },
  { name: 'Acuity', logo: 'https://the-insurance-center.com/wp-content/uploads/logo-acuitypng.png' },
  { name: 'Openly', logo: 'https://the-insurance-center.com/wp-content/uploads/logo-openly.png' },
];

export default function Carriers() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="carriers" ref={sectionRef} className="bg-white section-padding">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="decorative-line mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0c2340] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Partnered with{' '}
            <span className="gradient-text">Top Carriers</span>
          </h2>
          <p className="text-lg text-[#64748b]">
            We work with over 15 of the nation&apos;s most trusted insurance companies to bring you
            competitive rates and comprehensive coverage options.
          </p>
        </div>

        {/* Carriers Grid */}
        <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-12 ${isVisible ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
          {carriers.map((carrier, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl p-4 border-2 border-[#e2e8f0] hover:border-[#c9a962]/40 card-hover flex items-center justify-center min-h-[80px]"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <img
                src={carrier.logo}
                alt={`${carrier.name} logo`}
                className="max-h-10 max-w-full object-contain group-hover:scale-105 transition-transform"
              />
            </div>
          ))}
        </div>

        {/* Benefits Section */}
        <div className={`bg-[#faf8f5] rounded-3xl p-8 lg:p-12 ${isVisible ? 'animate-fade-in-up delay-400' : 'opacity-0'}`}>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#0d9488]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-[#0d9488]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0c2340] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                More Options
              </h3>
              <p className="text-[#64748b]">
                Access to multiple carriers means more coverage options tailored to your specific needs.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#c9a962]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-[#c9a962]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0c2340] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                Better Rates
              </h3>
              <p className="text-[#64748b]">
                We compare rates from multiple carriers to ensure you get the best value for your coverage.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#0c2340]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-[#0c2340]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0c2340] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                Trusted Partners
              </h3>
              <p className="text-[#64748b]">
                Every carrier we work with is vetted for financial stability and customer service excellence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
