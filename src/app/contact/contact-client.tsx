'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ContactModalProvider } from '@/components/ContactModalProvider';

const ServiceAreasMap = dynamic(() => import('@/components/ServiceAreasMap'), {
  ssr: false,
  loading: () => (
    <div className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="h-[500px] bg-[#e2e8f0] rounded-2xl flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-[#0c2340] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-[#64748b]">Loading map...</p>
          </div>
        </div>
      </div>
    </div>
  ),
});

const regionalContactIcons = [
  <svg key="columbia" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
  <svg key="georgia" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  <svg key="nc" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>,
  <svg key="atlanta" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" /></svg>,
];

const regionalContacts = [
  { name: 'Michelle', region: 'Greater Columbia, SC Area', phone: '803.772.9113' },
  { name: 'Peter', region: 'Middle Georgia (Macon, Warner Robins, Columbus)', phone: '706.722.4818' },
  { name: 'Barbara', region: 'North Carolina', phone: '704.752.1033', altPhone: '864.288.8214' },
  { name: 'Jay', region: 'North Atlanta, GA', phone: '678.339.9956' },
];

const serviceAreas = [
  { state: 'Georgia', cities: ['Augusta', 'Evans', 'Martinez', 'Macon', 'Warner Robins', 'Columbus', 'North Atlanta'] },
  { state: 'South Carolina', cities: ['Columbia', 'Greenville', 'Aiken'] },
  { state: 'North Carolina', cities: ['Charlotte area', 'Surrounding regions'] },
];

function ContactContent() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const validateField = (name: string, value: string): string => {
    switch (name) {
      case 'firstName':
        return value.trim() ? '' : 'Please enter your first name';
      case 'lastName':
        return value.trim() ? '' : 'Please enter your last name';
      case 'email':
        if (!value.trim()) return 'Please enter your email address';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address';
        return '';
      case 'phone':
        if (!value.trim()) return 'Please enter your phone number';
        if (!/^[\d\s\-\(\)\+]+$/.test(value) || value.replace(/\D/g, '').length < 10) return 'Please enter a valid phone number';
        return '';
      case 'message':
        return value.trim() ? '' : 'Please enter your message';
      default:
        return '';
    }
  };

  const handleBlur = (name: string) => {
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validateField(name, formData[name as keyof typeof formData]);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all required fields
    const newErrors: Record<string, string> = {};
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'message'] as const;

    requiredFields.forEach(field => {
      const error = validateField(field, formData[field]);
      if (error) newErrors[field] = error;
    });

    // Mark all fields as touched
    const allTouched: Record<string, boolean> = {};
    requiredFields.forEach(field => { allTouched[field] = true; });
    setTouched(allTouched);
    setErrors(newErrors);

    // If there are errors, don't submit
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ firstName: '', lastName: '', email: '', phone: '', message: '' });
      setTouched({});
      setErrors({});
    }, 5000);
  };

  return (
    <>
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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="w-12 h-1 bg-[#c9a962] rounded mx-auto mb-6" />
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
              Contact <span className="text-[#c9a962]">Us</span>
            </h1>
            <p className="text-lg sm:text-xl text-[#94a3b8]">
              We&apos;re here to help you find the right coverage. Reach out to our team today.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">

            {/* Contact Form */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#0c2340] mb-6" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                Send Us a Message
              </h2>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-semibold text-[#334155] mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => handleChange('firstName', e.target.value)}
                        onBlur={() => handleBlur('firstName')}
                        className={`form-input ${touched.firstName && errors.firstName ? 'input-error' : ''}`}
                        placeholder="John"
                      />
                      {touched.firstName && errors.firstName && (
                        <div className="validation-message">
                          <svg fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                          {errors.firstName}
                        </div>
                      )}
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-semibold text-[#334155] mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => handleChange('lastName', e.target.value)}
                        onBlur={() => handleBlur('lastName')}
                        className={`form-input ${touched.lastName && errors.lastName ? 'input-error' : ''}`}
                        placeholder="Smith"
                      />
                      {touched.lastName && errors.lastName && (
                        <div className="validation-message">
                          <svg fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                          {errors.lastName}
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-[#334155] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      className={`form-input ${touched.email && errors.email ? 'input-error' : ''}`}
                      placeholder="john@example.com"
                    />
                    {touched.email && errors.email && (
                      <div className="validation-message">
                        <svg fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {errors.email}
                      </div>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-[#334155] mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      onBlur={() => handleBlur('phone')}
                      className={`form-input ${touched.phone && errors.phone ? 'input-error' : ''}`}
                      placeholder="(706) 555-0123"
                    />
                    {touched.phone && errors.phone && (
                      <div className="validation-message">
                        <svg fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {errors.phone}
                      </div>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-[#334155] mb-2">
                      How Can We Help? *
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      onBlur={() => handleBlur('message')}
                      className={`form-input resize-none ${touched.message && errors.message ? 'input-error' : ''}`}
                      placeholder="Tell us about your insurance needs..."
                    />
                    {touched.message && errors.message && (
                      <div className="validation-message">
                        <svg fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {errors.message}
                      </div>
                    )}
                  </div>

                  <button type="submit" className="w-full btn-primary text-lg">
                    Send Message
                  </button>
                </form>
              ) : (
                <div className="bg-[#0d9488]/10 rounded-2xl p-8 text-center">
                  <div className="w-16 h-16 bg-[#0d9488] rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-[#0c2340] mb-2">Message Sent!</h3>
                  <p className="text-[#64748b]">We&apos;ll get back to you as soon as possible.</p>
                </div>
              )}
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#0c2340] mb-6" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                Get in Touch
              </h2>

              {/* Main Office */}
              <div className="bg-[#faf8f5] rounded-2xl p-6 mb-6">
                <h3 className="font-bold text-[#0c2340] mb-4">Main Office</h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#0c2340] rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-[#c9a962]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-[#0c2340]">Address</p>
                      <p className="text-[#64748b]">1499 Ellis St.</p>
                      <p className="text-[#64748b]">Augusta, GA 30901</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#0c2340] rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-[#c9a962]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-[#0c2340]">Phone</p>
                      <a href="tel:7067224818" className="text-[#0d9488] hover:text-[#0c2340] font-semibold transition-colors">
                        (706) 722-4818
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#0c2340] rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-[#c9a962]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-[#0c2340]">Business Hours</p>
                      <p className="text-[#64748b]">Monday - Friday: 9:00 AM - 5:00 PM</p>
                      <p className="text-[#64748b]">Saturday - Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="rounded-2xl mb-6 overflow-hidden" style={{ aspectRatio: '16/9', minHeight: '200px' }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3322.0!2d-81.982641!3d33.479995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDI4JzQ4LjAiTiA4McKwNTgnNTcuNSJX!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: 'block' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="The Insurance Center Location"
                />
              </div>

              <a
                href="https://www.google.com/maps/dir//1499+Ellis+St,+Augusta,+GA+30901"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full inline-flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Contacts */}
      <section className="section-padding bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="decorative-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-[#0c2340] mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
              Regional <span className="gradient-text">Contacts</span>
            </h2>
            <p className="text-lg text-[#64748b]">
              Reach out to a local representative in your area.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {regionalContacts.map((contact, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg card-hover text-center">
                <div className="w-16 h-16 bg-[#0c2340] rounded-2xl flex items-center justify-center mx-auto mb-4 text-[#c9a962]">
                  {regionalContactIcons[index]}
                </div>
                <h3 className="font-bold text-[#0c2340] text-lg mb-1">{contact.name}</h3>
                <p className="text-sm text-[#64748b] mb-4">{contact.region}</p>
                <a
                  href={`tel:${contact.phone.replace(/\./g, '')}`}
                  className="text-[#0d9488] hover:text-[#0c2340] font-semibold transition-colors block"
                >
                  {contact.phone}
                </a>
                {contact.altPhone && (
                  <a
                    href={`tel:${contact.altPhone.replace(/\./g, '')}`}
                    className="text-[#64748b] hover:text-[#0c2340] text-sm transition-colors block mt-1"
                  >
                    or {contact.altPhone}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Map */}
      <ServiceAreasMap />

      {/* Service Areas */}
      <section className="section-padding bg-gradient-to-br from-[#0c2340] to-[#1a3a5c]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="w-12 h-1 bg-[#c9a962] rounded mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
              Service <span className="text-[#c9a962]">Areas</span>
            </h2>
            <p className="text-lg text-[#94a3b8]">
              Proudly serving families and businesses across the Southeast.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {serviceAreas.map((area, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="text-xl font-bold text-[#c9a962] mb-4">{area.state}</h3>
                <div className="flex flex-wrap gap-2">
                  {area.cities.map((city, cityIndex) => (
                    <span
                      key={cityIndex}
                      className="bg-white/10 text-white px-3 py-1 rounded-full text-sm"
                    >
                      {city}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default function ContactPage() {
  return (
    <ContactModalProvider>
      <ContactContent />
    </ContactModalProvider>
  );
}
