'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useContactModal } from './ContactModalProvider';

const services = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    title: 'Home Insurance',
    description: 'Comprehensive coverage for your home, belongings, and liability. Protect your biggest investment with customizable policies.',
    features: ['Dwelling Coverage', 'Personal Property', 'Liability Protection', 'Additional Living Expenses'],
    color: 'teal',
    tab: 'home',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
      </svg>
    ),
    title: 'Auto Insurance',
    description: 'Drive with confidence knowing you\'re protected. From liability to comprehensive coverage, we\'ve got you covered.',
    features: ['Collision Coverage', 'Comprehensive', 'Uninsured Motorist', 'Roadside Assistance'],
    color: 'gold',
    tab: 'auto',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: 'Life Insurance',
    description: 'Secure your family\'s financial future with the right life insurance policy. Peace of mind for what matters most.',
    features: ['Term Life', 'Whole Life', 'Universal Life', 'Final Expense'],
    color: 'navy',
    tab: 'life',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Umbrella Insurance',
    description: 'Extra liability protection that goes beyond your standard policies. Safeguard your assets from unexpected claims.',
    features: ['Extended Liability', 'Asset Protection', 'Legal Defense', 'Worldwide Coverage'],
    color: 'teal',
    tab: 'umbrella',
  },
];

export default function Services() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { openContactModal } = useContactModal();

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

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'teal':
        return {
          iconBg: 'bg-[#0d9488]/10',
          iconColor: 'text-[#0d9488]',
          hoverBorder: 'hover:border-[#0d9488]/30',
          featureIcon: 'text-[#0d9488]',
        };
      case 'gold':
        return {
          iconBg: 'bg-[#c9a962]/10',
          iconColor: 'text-[#c9a962]',
          hoverBorder: 'hover:border-[#c9a962]/30',
          featureIcon: 'text-[#c9a962]',
        };
      case 'navy':
        return {
          iconBg: 'bg-[#0c2340]/10',
          iconColor: 'text-[#0c2340]',
          hoverBorder: 'hover:border-[#0c2340]/30',
          featureIcon: 'text-[#0c2340]',
        };
      default:
        return {
          iconBg: 'bg-[#0d9488]/10',
          iconColor: 'text-[#0d9488]',
          hoverBorder: 'hover:border-[#0d9488]/30',
          featureIcon: 'text-[#0d9488]',
        };
    }
  };

  return (
    <section id="services" ref={sectionRef} className="bg-white section-padding">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="decorative-line mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0c2340] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Comprehensive Coverage for{' '}
            <span className="gradient-text">Every Need</span>
          </h2>
          <p className="text-lg text-[#64748b]">
            From protecting your home to securing your family&apos;s future, we offer a full range of
            insurance solutions tailored to your unique situation.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const colors = getColorClasses(service.color);
            return (
              <div
                key={index}
                className={`group bg-white rounded-2xl p-8 border-2 border-[#e2e8f0] ${colors.hoverBorder} card-hover ${
                  isVisible ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col h-full">
                  {/* Icon */}
                  <div className={`w-16 h-16 ${colors.iconBg} rounded-2xl flex items-center justify-center mb-6 ${colors.iconColor} group-hover:scale-110 transition-transform`}>
                    {service.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-[#0c2340] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#64748b] mb-6 flex-grow">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {service.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-center gap-2">
                        <svg className={`w-4 h-4 ${colors.featureIcon} flex-shrink-0`} fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-sm text-[#475569]">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="flex items-center justify-between">
                    <a
                      href="#quote"
                      className="inline-flex items-center gap-2 text-[#0c2340] font-semibold hover:text-[#0d9488] transition-colors"
                    >
                      Get a Quote
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                    <Link
                      href={`/services?tab=${service.tab}`}
                      scroll={true}
                      className="text-sm text-[#94a3b8] hover:text-[#0c2340] transition-colors"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className={`text-center mt-16 ${isVisible ? 'animate-fade-in-up delay-500' : 'opacity-0'}`}>
          <p className="text-[#64748b] mb-6">
            Not sure which coverage is right for you? Our experts are here to help.
          </p>
          <button onClick={openContactModal} className="btn-secondary inline-flex items-center gap-2">
            Speak with an Expert
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
