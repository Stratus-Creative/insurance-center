'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';

export default function Footer() {
  const router = useRouter();
  const pathname = usePathname();

  const services = [
    { name: 'Home Insurance', href: '/services?tab=home' },
    { name: 'Auto Insurance', href: '/services?tab=auto' },
    { name: 'Life Insurance', href: '/services?tab=life' },
    { name: 'Umbrella Insurance', href: '/services?tab=umbrella' },
    { name: 'Bundle & Save', scrollTo: 'quote' },
  ];

  const company = [
    { name: 'About Us', href: '/about' },
    { name: 'Resources', href: '/resources' },
    { name: 'Claims & Payments', href: '/claims' },
    { name: 'Contact', href: '/contact' },
    { name: 'Get a Quote', scrollTo: 'quote' },
  ];

  const handleScrollLink = (elementId: string) => {
    if (pathname !== '/') {
      // Navigate to home first, then scroll
      router.push('/');
      setTimeout(() => {
        const element = document.getElementById(elementId);
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(elementId);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const serviceAreas = [
    'Augusta, GA',
    'Columbia, SC',
    'Greenville, SC',
    'Aiken, SC',
    'Evans, GA',
    'Martinez, GA',
  ];

  return (
    <footer id="contact" className="bg-[#0c2340] text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1a3a5c] to-[#234b6e] flex items-center justify-center shadow-lg">
                <svg className="w-7 h-7 text-[#c9a962]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7v10c0 5.55 4.47 9.74 10 10 5.53-.26 10-4.45 10-10V7L12 2zm0 2.18l7 3.82v8c0 4.15-3.13 7.56-7 8-3.87-.44-7-3.85-7-8V8l7-3.82z"/>
                  <path d="M12 6L6 9v6c0 3.31 2.69 6 6 6s6-2.69 6-6V9l-6-3zm0 2.18l4 2.18v4.64c0 2.21-1.79 4-4 4s-4-1.79-4-4v-4.64l4-2.18z"/>
                </svg>
              </div>
              <div>
                <span className="block text-lg font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                  The Insurance Center
                </span>
                <span className="block text-xs text-[#94a3b8] tracking-wider uppercase">
                  Since 1960
                </span>
              </div>
            </Link>

            <p className="text-[#94a3b8] mb-6 leading-relaxed">
              An independent insurance agency dedicated to finding you the best coverage at
              affordable rates. Serving Augusta and the Carolinas for over 60 years.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/people/The-Insurance-Center/100057550655036/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#c9a962] hover:text-[#0c2340] transition-all"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Insurance Services
            </h4>
            <ul className="space-y-1">
              {services.map((service, index) => (
                <li key={index}>
                  {service.href ? (
                    <Link
                      href={service.href}
                      scroll={true}
                      className="text-[#94a3b8] hover:text-[#c9a962] transition-colors flex items-center gap-2 py-2 min-h-[44px]"
                    >
                      <svg className="w-4 h-4 text-[#c9a962] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                      {service.name}
                    </Link>
                  ) : (
                    <button
                      onClick={() => handleScrollLink(service.scrollTo!)}
                      className="text-[#94a3b8] hover:text-[#c9a962] transition-colors flex items-center gap-2 py-2 min-h-[44px] w-full text-left"
                    >
                      <svg className="w-4 h-4 text-[#c9a962] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                      {service.name}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Quick Links
            </h4>
            <ul className="space-y-1">
              {company.map((link, index) => (
                <li key={index}>
                  {link.href ? (
                    <Link
                      href={link.href}
                      scroll={true}
                      className="text-[#94a3b8] hover:text-[#c9a962] transition-colors flex items-center gap-2 py-2 min-h-[44px]"
                    >
                      <svg className="w-4 h-4 text-[#c9a962] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                      {link.name}
                    </Link>
                  ) : (
                    <button
                      onClick={() => handleScrollLink(link.scrollTo!)}
                      className="text-[#94a3b8] hover:text-[#c9a962] transition-colors flex items-center gap-2 py-2 min-h-[44px] w-full text-left"
                    >
                      <svg className="w-4 h-4 text-[#c9a962] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                      {link.name}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Contact Us
            </h4>

            <div className="space-y-4">
              {/* Address */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-[#c9a962]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-semibold">Office Address</p>
                  <p className="text-[#94a3b8]">1499 Ellis St.</p>
                  <p className="text-[#94a3b8]">Augusta, GA 30901</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-[#c9a962]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-semibold">Phone</p>
                  <a href="tel:7067224818" className="text-[#c9a962] hover:text-white transition-colors">
                    (706) 722-4818
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-[#c9a962]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-semibold">Business Hours</p>
                  <p className="text-[#94a3b8]">Mon - Fri: 9:00 AM - 5:00 PM</p>
                  <p className="text-[#94a3b8]">Sat - Sun: Closed</p>
                </div>
              </div>
            </div>

            {/* Service Areas */}
            <div className="mt-6">
              <p className="text-sm font-semibold text-white mb-2">Service Areas:</p>
              <div className="flex flex-wrap gap-2">
                {serviceAreas.map((area, index) => (
                  <span key={index} className="text-xs bg-white/10 text-[#94a3b8] px-2 py-1 rounded">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[#94a3b8]">
              &copy; 2025 The Insurance Center. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-sm">
              <Link href="/privacy" className="text-[#94a3b8] hover:text-[#c9a962] transition-colors py-2 min-h-[44px] inline-flex items-center">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
