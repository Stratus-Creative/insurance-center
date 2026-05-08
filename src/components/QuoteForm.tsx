'use client';

import { useEffect, useRef, useState } from 'react';

const insuranceIcons = {
  home: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  auto: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
    </svg>
  ),
  life: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  ),
  umbrella: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
};

const insuranceTypes = [
  { id: 'home', label: 'Home' },
  { id: 'auto', label: 'Auto' },
  { id: 'life', label: 'Life' },
  { id: 'umbrella', label: 'Umbrella' },
];

export default function QuoteForm() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedType, setSelectedType] = useState('');
  const [isBundleMode, setIsBundleMode] = useState(false);
  const [bundleSelections, setBundleSelections] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLDivElement>(null);

  const validateField = (name: string, value: string): string => {
    switch (name) {
      case 'name':
        return value.trim() ? '' : 'Please enter your full name';
      case 'email':
        if (!value.trim()) return 'Please enter your email address';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address';
        return '';
      case 'phone':
        if (!value.trim()) return 'Please enter your phone number';
        if (!/^[\d\s\-\(\)\+]+$/.test(value) || value.replace(/\D/g, '').length < 10) return 'Please enter a valid phone number';
        return '';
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

  const handleTypeClick = (typeId: string) => {
    if (isBundleMode) {
      // In bundle mode, toggle the selection
      setBundleSelections(prev =>
        prev.includes(typeId)
          ? prev.filter(id => id !== typeId)
          : [...prev, typeId]
      );
    } else {
      // Not in bundle mode, single select
      setSelectedType(typeId);
    }
  };

  const handleBundleClick = () => {
    if (isBundleMode) {
      // Turn off bundle mode
      setIsBundleMode(false);
      setBundleSelections([]);
      setSelectedType('');
    } else {
      // Turn on bundle mode
      setIsBundleMode(true);
      setSelectedType('');
      setBundleSelections([]);
    }
  };

  const isTypeSelected = (typeId: string) => {
    if (isBundleMode) {
      return bundleSelections.includes(typeId);
    }
    return selectedType === typeId;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all required fields
    const newErrors: Record<string, string> = {};
    const requiredFields = ['name', 'email', 'phone'] as const;

    requiredFields.forEach(field => {
      const error = validateField(field, formData[field]);
      if (error) newErrors[field] = error;
    });

    // Mark all fields as touched
    setTouched({ name: true, email: true, phone: true });
    setErrors(newErrors);

    // If there are errors, don't submit
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // Form submission logic would go here
    const insuranceData = isBundleMode
      ? { type: 'bundle', bundledTypes: bundleSelections }
      : { type: selectedType };
    console.log({ ...formData, insurance: insuranceData });
    alert('Thank you! We will contact you shortly with your free quote.');
  };

  return (
    <section id="quote" ref={sectionRef} className="relative section-padding overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0c2340] via-[#122d4d] to-[#1a3a5c]" />

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#c9a962]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#0d9488]/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <div className={`${isVisible ? 'animate-slide-in-left' : 'opacity-0'}`}>
            <div className="w-12 h-1 bg-[#c9a962] rounded mb-6" />

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Get Your{' '}
              <span className="text-[#c9a962]">Free Quote</span>{' '}
              Today
            </h2>

            <p className="text-lg text-[#94a3b8] mb-8 leading-relaxed">
              Take the first step towards better protection and savings. Fill out the form and
              one of our experienced agents will provide you with a personalized quote within
              24 hours.
            </p>

            {/* Benefits List */}
            <div className="space-y-4 mb-8">
              {[
                'No obligation free quote',
                'Compare rates from 15+ carriers',
                'Personalized coverage recommendations',
                'Expert advice from certified agents',
              ].map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-[#0d9488] rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#cbd5e1]">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Contact Info */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <p className="text-[#94a3b8] mb-4">Prefer to speak with someone directly?</p>
              <a
                href="tel:7067224818"
                className="inline-flex items-center gap-3 text-xl font-bold text-white hover:text-[#c9a962] transition-colors"
              >
                <div className="w-12 h-12 bg-[#c9a962] rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-[#0c2340]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                (706) 722-4818
              </a>
            </div>
          </div>

          {/* Right Content - Form */}
          <div className={`${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`}>
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-5 sm:p-8 lg:p-10 shadow-2xl">
              <h3 className="text-2xl font-bold text-[#0c2340] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                Request a Quote
              </h3>

              {/* Insurance Type Selection */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-[#334155] mb-3">
                  What type of insurance do you need?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
                  {insuranceTypes.map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => handleTypeClick(type.id)}
                      className={`relative flex flex-col items-center p-3 min-h-[60px] rounded-xl border-2 transition-all ${
                        isTypeSelected(type.id)
                          ? 'border-[#0d9488] bg-[#0d9488]/10'
                          : 'border-[#e2e8f0] hover:border-[#c9a962]/50'
                      }`}
                    >
                      {isBundleMode && isTypeSelected(type.id) && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#0d9488] rounded-full flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                      <span className={`mb-1 ${isTypeSelected(type.id) ? 'text-[#0d9488]' : 'text-[#0c2340]'}`}>{insuranceIcons[type.id as keyof typeof insuranceIcons]}</span>
                      <span className="text-xs font-medium text-[#475569]">{type.label}</span>
                    </button>
                  ))}
                </div>

                {/* Bundle Option */}
                <button
                  type="button"
                  onClick={handleBundleClick}
                  className={`w-full flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all ${
                    isBundleMode
                      ? 'border-[#c9a962] bg-[#c9a962]/10'
                      : 'border-[#e2e8f0] hover:border-[#c9a962]/50'
                  }`}
                >
                  <svg className={`w-5 h-5 ${isBundleMode ? 'text-[#c9a962]' : 'text-[#0c2340]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                  <span className="text-sm font-medium text-[#475569]">Bundle & Save</span>
                  {isBundleMode && (
                    <span className="text-xs bg-[#c9a962] text-[#0c2340] px-2 py-0.5 rounded-full font-semibold">
                      Select multiple above
                    </span>
                  )}
                </button>

                {/* Bundle hint - always reserve space to prevent layout shift */}
                <p className={`text-xs mt-2 text-center h-4 transition-opacity ${isBundleMode ? 'opacity-100 text-[#0d9488]' : 'opacity-0'}`}>
                  {isBundleMode && bundleSelections.length === 0 && 'Click on the insurance types above to add them to your bundle'}
                  {isBundleMode && bundleSelections.length > 0 && `${bundleSelections.length} type${bundleSelections.length > 1 ? 's' : ''} selected for bundling`}
                  {!isBundleMode && '\u00A0'}
                </p>
              </div>

              {/* Form Fields */}
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-[#334155] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    onBlur={() => handleBlur('name')}
                    className={`form-input ${touched.name && errors.name ? 'input-error' : ''}`}
                    placeholder="John Smith"
                  />
                  {touched.name && errors.name && (
                    <div className="validation-message">
                      <svg fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.name}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-[#334155] mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      className={`form-input ${touched.email && errors.email ? 'input-error' : ''}`}
                      placeholder="john@email.com"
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
                      Phone *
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
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-[#334155] mb-2">
                    Additional Details
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="form-input resize-none"
                    placeholder="Tell us about your coverage needs..."
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button type="submit" className="w-full btn-primary mt-6 text-lg">
                Get My Free Quote
              </button>

              {/* Trust Note */}
              <p className="text-xs text-[#94a3b8] text-center mt-4">
                <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                Your information is secure and will never be shared.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
