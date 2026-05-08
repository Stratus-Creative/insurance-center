'use client';

import { useEffect, useState } from 'react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats = [
    { number: '60+', label: 'Years of Experience' },
    { number: '15+', label: 'Insurance Carriers' },
    { number: '10K+', label: 'Policies Protected' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#fefdfb] via-[#faf8f5] to-[#f5f1eb]" />
      <div className="absolute inset-0 hero-pattern" />

      {/* Decorative Shapes */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-[#c9a962]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#0d9488]/10 rounded-full blur-3xl" />

      {/* Floating Elements */}
      <div className="absolute top-1/4 right-1/4 w-3 h-3 bg-[#c9a962] rounded-full animate-float opacity-60" />
      <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-[#0d9488] rounded-full animate-float delay-300 opacity-60" />
      <div className="absolute bottom-1/3 right-1/4 w-4 h-4 bg-[#0c2340] rounded-full animate-float delay-500 opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 items-center">
          {/* Left Content */}
          <div className={`space-y-8 ${isVisible ? 'animate-slide-in-left' : 'opacity-0'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 shadow-sm border border-[#e2e8f0]">
              <span className="w-2 h-2 bg-[#0d9488] rounded-full animate-pulse" />
              <span className="text-sm font-medium text-[#475569]">Independent Agency - Working For You</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
              <span className="text-[#0c2340]">Protecting What</span>
              <br />
              <span className="text-[#0c2340]">Matters Most,</span>
              <br />
              <span className="gradient-text">Since 1960</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-[#64748b] max-w-xl leading-relaxed">
              Custom insurance solutions at affordable rates. As an independent agency, we work for
              <span className="font-semibold text-[#0c2340]"> you</span>, not the insurance companies,
              ensuring you get the best coverage at competitive prices.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary inline-flex items-center justify-center gap-2 text-lg"
              >
                Get Your Free Quote
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <button
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-secondary inline-flex items-center justify-center gap-2 text-lg"
              >
                Explore Services
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-br from-[#0c2340] to-[#1a3a5c] flex items-center justify-center shadow-md"
                  >
                    <span className="text-xs font-bold text-[#c9a962]">{i * 5}K</span>
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <svg key={i} className="w-4 h-4 text-[#c9a962]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-[#64748b]">Trusted by thousands of families</p>
              </div>
            </div>
          </div>

          {/* Right Content - Visual */}
          <div className={`hidden lg:block relative ${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`}>
            {/* Main Card */}
            <div className="relative">
              {/* Shield Illustration */}
              <div className="relative bg-gradient-to-br from-[#0c2340] to-[#122d4d] rounded-3xl p-8 lg:p-12 shadow-2xl">
                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#c9a962]/20 rounded-bl-full" />

                <div className="relative text-center">
                  {/* Large Shield Icon */}
                  <div className="mx-auto w-32 h-32 mb-6 relative">
                    <div className="absolute inset-0 bg-[#c9a962]/20 rounded-full blur-xl" />
                    <svg className="w-full h-full text-[#c9a962] relative z-10 animate-float" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
                    </svg>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Complete Protection
                  </h3>
                  <p className="text-[#94a3b8] mb-6">
                    Home, Auto, Life & More
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    {stats.map((stat, index) => (
                      <div key={index} className="text-center">
                        <div className="text-2xl lg:text-3xl font-bold text-[#c9a962]">{stat.number}</div>
                        <div className="text-xs text-[#94a3b8] mt-1">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Info Cards */}
              <div className="hidden sm:block absolute -left-6 top-1/4 bg-white rounded-xl p-4 shadow-xl border border-[#e2e8f0] animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#0d9488]/10 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#0d9488]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#0c2340]">Bundle & Save</div>
                    <div className="text-xs text-[#64748b]">Home + Auto discounts</div>
                  </div>
                </div>
              </div>

              <div className="hidden sm:block absolute -right-4 bottom-1/4 bg-white rounded-xl p-4 shadow-xl border border-[#e2e8f0] animate-float delay-500">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#c9a962]/10 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#c9a962]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#0c2340]">Local Experts</div>
                    <div className="text-xs text-[#64748b]">Serving since 1960</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}
