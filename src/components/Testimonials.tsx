'use client';

import { useEffect, useRef, useState } from 'react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Homeowner',
    location: 'Augusta, GA',
    content: 'The Insurance Center saved us over $800 a year by bundling our home and auto insurance. Steve took the time to explain every option and found us better coverage at a lower price.',
    rating: 5,
  },
  {
    name: 'Michael Roberts',
    role: 'Business Owner',
    location: 'Columbia, SC',
    content: 'As a small business owner, I needed an agent who understood my unique needs. The team here went above and beyond to protect both my business and family. Highly recommend!',
    rating: 5,
  },
  {
    name: 'Jennifer Martinez',
    role: 'Family of Four',
    location: 'Greenville, SC',
    content: 'After a car accident, the claims process was seamless. They handled everything and kept us informed every step of the way. This is what real customer service looks like.',
    rating: 5,
  },
  {
    name: 'David Thompson',
    role: 'Retiree',
    location: 'Augusta, GA',
    content: "I've been a customer for over 20 years. The Dekle family treats you like their own. When my wife passed, they helped us navigate everything with compassion and professionalism.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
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

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#faf8f5] section-padding">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="decorative-line mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0c2340] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            What Our Clients{' '}
            <span className="gradient-text">Say</span>
          </h2>
          <p className="text-lg text-[#64748b]">
            Don&apos;t just take our word for it. Here&apos;s what families and businesses across
            Augusta and the Carolinas have to say about working with us.
          </p>
        </div>

        {/* Featured Testimonial */}
        <div className={`mb-12 ${isVisible ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
          <div className="bg-white rounded-3xl p-5 sm:p-8 lg:p-12 shadow-xl max-w-4xl mx-auto relative">
            {/* Quote Icon */}
            <div className="absolute -top-6 left-8 w-12 h-12 bg-[#c9a962] rounded-xl flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-[#0c2340]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>

            <div className="text-center">
              {/* Rating */}
              <div className="flex items-center justify-center gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-6 h-6 text-[#c9a962]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Testimonial Content */}
              <p className="text-base sm:text-xl lg:text-2xl text-[#334155] leading-relaxed mb-8 italic" style={{ fontFamily: 'Playfair Display, serif' }}>
                &ldquo;{testimonials[activeIndex].content}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center justify-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-[#0c2340] to-[#1a3a5c] rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold text-[#c9a962]">
                    {testimonials[activeIndex].name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="text-left">
                  <div className="font-bold text-[#0c2340]">{testimonials[activeIndex].name}</div>
                  <div className="text-sm text-[#64748b]">
                    {testimonials[activeIndex].role} • {testimonials[activeIndex].location}
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Dots */}
            <div className="flex items-center justify-center gap-1 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className="flex items-center justify-center min-w-[44px] min-h-[44px]"
                  aria-label={`Go to testimonial ${index + 1}`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                >
                  <span className={`block rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? 'bg-[#c9a962] w-8 h-3'
                      : 'bg-[#e2e8f0] hover:bg-[#cbd5e1] w-3 h-3'
                  }`} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Testimonial Cards Grid */}
        <div className={`grid md:grid-cols-2 lg:grid-cols-4 gap-6 ${isVisible ? 'animate-fade-in-up delay-400' : 'opacity-0'}`}>
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-6 border-2 transition-all cursor-pointer ${
                index === activeIndex
                  ? 'border-[#c9a962] shadow-lg'
                  : 'border-[#e2e8f0] hover:border-[#c9a962]/50'
              }`}
              onClick={() => setActiveIndex(index)}
            >
              <div className="flex items-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-4 h-4 text-[#c9a962]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-[#64748b] line-clamp-3 mb-4">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#0c2340] rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-[#c9a962]">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#0c2340]">{testimonial.name}</div>
                  <div className="text-xs text-[#94a3b8]">{testimonial.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
