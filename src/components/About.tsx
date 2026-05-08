'use client';

import { useEffect, useRef, useState } from 'react';
import { useContactModal } from './ContactModalProvider';

const values = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Trust & Integrity',
    description: 'We build lasting relationships based on honesty and transparency.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Personal Service',
    description: 'Your dedicated agent knows you by name, not a policy number.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Best Value',
    description: 'We shop multiple carriers to find you the best coverage at the best price.',
  },
];

export default function About() {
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

  return (
    <section id="about" ref={sectionRef} className="bg-[#faf8f5] section-padding overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content - Visual */}
          <div className={`relative ${isVisible ? 'animate-slide-in-left' : 'opacity-0'}`}>
            {/* Main Image Card */}
            <div className="relative">
              <div className="bg-gradient-to-br from-[#0c2340] to-[#1a3a5c] rounded-3xl p-8 lg:p-12 shadow-2xl">
                {/* Years Badge */}
                <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 w-20 h-20 sm:w-28 sm:h-28 bg-[#c9a962] rounded-full flex flex-col items-center justify-center shadow-xl">
                  <span className="text-2xl sm:text-3xl font-bold text-[#0c2340]">60+</span>
                  <span className="text-xs font-semibold text-[#0c2340] uppercase tracking-wide">Years</span>
                </div>

                <div className="space-y-6">
                  {/* Profile Card */}
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-[#c9a962] rounded-xl flex items-center justify-center">
                        <span className="text-2xl font-bold text-[#0c2340]" style={{ fontFamily: 'Playfair Display, serif' }}>SD</span>
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>Steve Dekle, CIC</h4>
                        <p className="text-[#94a3b8]">President & CEO</p>
                      </div>
                    </div>
                    <p className="text-[#cbd5e1] mt-4 text-sm leading-relaxed">
                      &ldquo;My father founded this agency in 1960 with a simple belief: insurance should
                      work for people, not against them. That principle guides everything we do today.&rdquo;
                    </p>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                      <div className="text-3xl font-bold text-[#c9a962]">1960</div>
                      <div className="text-xs text-[#94a3b8] mt-1">Founded</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                      <div className="text-3xl font-bold text-[#c9a962]">CIC</div>
                      <div className="text-xs text-[#94a3b8] mt-1">Certified</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="hidden sm:block absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-xl animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#0d9488]/10 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#0d9488]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#0c2340]">Independent Agent</div>
                    <div className="text-xs text-[#64748b]">We work for YOU</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Text */}
          <div className={`${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`}>
            <div className="decorative-line mb-6" />

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0c2340] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              A Legacy of{' '}
              <span className="gradient-text">Protection</span>
            </h2>

            <p className="text-lg text-[#64748b] mb-6 leading-relaxed">
              Since 1960, The Insurance Center has been a trusted name in Augusta and the surrounding
              regions. As an independent agency, we&apos;re not tied to any single insurance company. This
              means we can shop your coverage across multiple top-rated carriers to find the perfect
              fit for your needs and budget.
            </p>

            <p className="text-lg text-[#64748b] mb-8 leading-relaxed">
              Unlike captive agents who only represent one company, we have the freedom to compare
              rates and coverage options from over 15 insurance carriers. This independence allows
              us to find you the best value without compromising on protection.
            </p>

            {/* Values */}
            <div className="space-y-4 mb-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 bg-white rounded-xl border border-[#e2e8f0] card-hover"
                >
                  <div className="w-12 h-12 bg-[#0c2340] rounded-lg flex items-center justify-center text-[#c9a962] flex-shrink-0">
                    {value.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0c2340] mb-1">{value.title}</h4>
                    <p className="text-sm text-[#64748b]">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#quote" className="btn-primary inline-flex items-center justify-center gap-2">
                Start Your Quote
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <button onClick={openContactModal} className="btn-secondary inline-flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call Us Today
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
