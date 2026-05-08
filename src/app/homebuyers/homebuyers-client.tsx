'use client';

import { useState, useRef, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ContactModalProvider } from '@/components/ContactModalProvider';

const riskTipIcons = [
  <svg key="temp" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" /></svg>,
  <svg key="heater" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" /></svg>,
  <svg key="ac" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
  <svg key="toilet" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>,
  <svg key="ice" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>,
  <svg key="washer" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>,
  <svg key="tree" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>,
  <svg key="fire" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" /></svg>,
  <svg key="light" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
  <svg key="motion" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>,
  <svg key="alarm" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>,
];

const riskTips = [
  { title: 'Temperature Control', tip: 'Maintain minimum 55°F when away. Shut off water supply for extended absences to prevent frozen pipe damage.' },
  { title: 'Water Heater Maintenance', tip: 'Replace water heaters after 10-15 years to prevent leaks and potential flooding.' },
  { title: 'AC Maintenance', tip: 'Clean air conditioner condensation lines twice yearly to prevent water damage.' },
  { title: 'Toilet Components', tip: 'Inspect and replace toilet fill valves, flappers, and supply lines over 5 years old.' },
  { title: 'Ice Maker Lines', tip: 'Protect ice maker water lines from damage and replace plastic lines with braided steel.' },
  { title: 'Washing Machine Hoses', tip: 'Replace rubber washing machine hoses before the 10-year mark with steel-braided ones.' },
  { title: 'Tree Maintenance', tip: 'Trim tree branches near your roof to prevent damage during storms.' },
  { title: 'Fire Safety', tip: 'Maintain accessible fire extinguishers on each floor and check them annually.' },
  { title: 'Light Timers', tip: 'Use timers on interior lights to create a lived-in appearance when away.' },
  { title: 'Motion Lighting', tip: 'Install motion-sensor outdoor lighting (LED recommended) for security.' },
  { title: 'Alarm Systems', tip: 'Consider monitored alarm systems for additional security and potential insurance discounts.' },
];

const coverageQuestions = [
  'Is my home insured for replacement cost or market value?',
  'Do I have adequate contents coverage for my belongings?',
  'What are my liability limits and are they sufficient?',
  'Are my college students covered while away at school?',
  'Do I need separate coverage for golf carts, boats, or ATVs?',
  'How does my pool or trampoline affect my coverage?',
  'Am I covered if my pet injures someone?',
  'What happens if a worker is injured on my property?',
  'Do I need flood insurance? (Not included in standard policies)',
  'Should I consider earthquake coverage?',
];

const STATE_ABBREVIATIONS: Record<string, string> = {
  'Alabama': 'AL', 'Alaska': 'AK', 'Arizona': 'AZ', 'Arkansas': 'AR',
  'California': 'CA', 'Colorado': 'CO', 'Connecticut': 'CT', 'Delaware': 'DE',
  'Florida': 'FL', 'Georgia': 'GA', 'Hawaii': 'HI', 'Idaho': 'ID',
  'Illinois': 'IL', 'Indiana': 'IN', 'Iowa': 'IA', 'Kansas': 'KS',
  'Kentucky': 'KY', 'Louisiana': 'LA', 'Maine': 'ME', 'Maryland': 'MD',
  'Massachusetts': 'MA', 'Michigan': 'MI', 'Minnesota': 'MN', 'Mississippi': 'MS',
  'Missouri': 'MO', 'Montana': 'MT', 'Nebraska': 'NE', 'Nevada': 'NV',
  'New Hampshire': 'NH', 'New Jersey': 'NJ', 'New Mexico': 'NM', 'New York': 'NY',
  'North Carolina': 'NC', 'North Dakota': 'ND', 'Ohio': 'OH', 'Oklahoma': 'OK',
  'Oregon': 'OR', 'Pennsylvania': 'PA', 'Rhode Island': 'RI', 'South Carolina': 'SC',
  'South Dakota': 'SD', 'Tennessee': 'TN', 'Texas': 'TX', 'Utah': 'UT',
  'Vermont': 'VT', 'Virginia': 'VA', 'Washington': 'WA', 'West Virginia': 'WV',
  'Wisconsin': 'WI', 'Wyoming': 'WY', 'District of Columbia': 'DC',
};

// Cities and communities TIC actively serves
const SERVICE_AREAS: Record<string, string[]> = {
  GA: [
    'augusta', 'martinez', 'evans', 'grovetown', 'harlem', 'hephzibah',
    'thomson', 'waynesboro', 'wrens', 'blythe', 'gracewood', 'fort gordon',
  ],
  SC: [
    'columbia', 'aiken', 'greenville', 'north augusta', 'beech island',
    'graniteville', 'warrenville', 'bath', 'wagener', 'west columbia',
    'lexington', 'mauldin', 'simpsonville', 'greer', 'taylors', 'travelers rest',
    'fountain inn', 'pelzer', 'williamston',
  ],
};

function checkServiceArea(city: string, state: string): 'in' | 'out' | 'unknown' {
  if (!city || !state) return 'unknown';
  const normalizedCity = city.toLowerCase().trim();
  const upperState = state.toUpperCase().trim();
  const served = SERVICE_AREAS[upperState];
  if (!served) return 'out';
  return served.some(s => normalizedCity.includes(s) || s.includes(normalizedCity)) ? 'in' : 'out';
}

interface NominatimResult {
  display_name: string;
  address: {
    house_number?: string;
    road?: string;
    city?: string;
    town?: string;
    village?: string;
    municipality?: string;
    county?: string;
    state?: string;
    postcode?: string;
  };
}

function HomebuyersContent() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    lenderName: '',
    lenderPhone: '',
    closingDate: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [suggestions, setSuggestions] = useState<NominatimResult[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [serviceAreaStatus, setServiceAreaStatus] = useState<'in' | 'out' | 'unknown'>('unknown');
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setServiceAreaStatus(checkServiceArea(formData.city, formData.state));
  }, [formData.city, formData.state]);

  const fetchSuggestions = async (query: string) => {
    if (query.length < 3) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }
    setLoadingSuggestions(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&addressdetails=1&countrycodes=us&limit=6`,
        { headers: { 'Accept-Language': 'en-US' } }
      );
      const data: NominatimResult[] = await res.json();
      const filtered = data.filter(r => r.address?.road);
      setSuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
    } catch {
      setSuggestions([]);
    } finally {
      setLoadingSuggestions(false);
    }
  };

  const handleAddressInput = (value: string) => {
    handleChange('address', value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchSuggestions(value), 350);
  };

  const handleSuggestionSelect = (result: NominatimResult) => {
    const a = result.address;
    const street = [a.house_number, a.road].filter(Boolean).join(' ');
    const city = a.city || a.town || a.village || a.municipality || a.county || '';
    const stateAbbr = STATE_ABBREVIATIONS[a.state ?? ''] || a.state || '';
    const zip = a.postcode?.split('-')[0] || '';

    setFormData(prev => ({ ...prev, address: street, city, state: stateAbbr, zip }));
    setErrors(prev => ({ ...prev, address: '', city: '', state: '', zip: '' }));
    setTouched(prev => ({ ...prev, address: true, city: true, state: true, zip: true }));
    setSuggestions([]);
    setShowSuggestions(false);
  };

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
      case 'address':
        return value.trim() ? '' : 'Please enter the property address';
      case 'city':
        return value.trim() ? '' : 'Please enter the city';
      case 'state':
        return value.trim() ? '' : 'Please select a state';
      case 'zip':
        if (!value.trim()) return 'Please enter the ZIP code';
        if (!/^\d{5}(-\d{4})?$/.test(value)) return 'Please enter a valid ZIP code';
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all required fields
    const newErrors: Record<string, string> = {};
    const requiredFields = ['name', 'email', 'phone', 'address', 'city', 'state', 'zip'] as const;

    requiredFields.forEach(field => {
      const error = validateField(field, formData[field]);
      if (error) newErrors[field] = error;
    });

    // Mark all required fields as touched
    const allTouched: Record<string, boolean> = {};
    requiredFields.forEach(field => { allTouched[field] = true; });
    setTouched(allTouched);
    setErrors(newErrors);

    // If there are errors, don't submit
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // Block out-of-service-area submissions
    if (serviceAreaStatus === 'out') {
      return;
    }

    console.log('Homebuyer form submitted:', formData);
    setSubmitted(true);
  };

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="pt-28 pb-10 sm:pt-32 sm:pb-16 bg-gradient-to-br from-[#0c2340] via-[#122d4d] to-[#1a3a5c] relative overflow-hidden">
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
              Buying a <span className="text-[#c9a962]">New Home?</span>
            </h1>
            <p className="text-lg sm:text-xl text-[#94a3b8]">
              Congratulations! Let us help you protect your investment with the right homeowners insurance coverage.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">

            {/* Form */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#0c2340] mb-2" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                Get Your Home Insurance Quote
              </h2>
              <p className="text-[#64748b] mb-8">
                Fill out the form below and we&apos;ll provide a personalized quote before your closing date.
              </p>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Info */}
                  <div className="bg-[#faf8f5] rounded-2xl p-6">
                    <h3 className="font-bold text-[#0c2340] mb-4 flex items-center gap-2">
                      <span className="w-6 h-6 bg-[#0c2340] text-white rounded-full flex items-center justify-center text-sm">1</span>
                      Your Information
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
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
                  </div>

                  {/* Property Info */}
                  <div className="bg-[#faf8f5] rounded-2xl p-6">
                    <h3 className="font-bold text-[#0c2340] mb-4 flex items-center gap-2">
                      <span className="w-6 h-6 bg-[#0c2340] text-white rounded-full flex items-center justify-center text-sm">2</span>
                      New Property Address
                    </h3>
                    <div className="space-y-4">
                      <div className="relative" ref={suggestionsRef}>
                        <label htmlFor="address" className="block text-sm font-semibold text-[#334155] mb-2">
                          Street Address *
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            id="address"
                            value={formData.address}
                            onChange={(e) => handleAddressInput(e.target.value)}
                            onBlur={() => handleBlur('address')}
                            className={`form-input ${touched.address && errors.address ? 'input-error' : ''}`}
                            placeholder="123 Main Street"
                            autoComplete="off"
                          />
                          {loadingSuggestions && (
                            <div className="absolute right-3 top-1/2 -translate-y-1/2">
                              <svg className="w-4 h-4 animate-spin text-[#64748b]" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                              </svg>
                            </div>
                          )}
                        </div>
                        {showSuggestions && suggestions.length > 0 && (
                          <ul className="absolute z-50 left-0 right-0 mt-1 bg-white border border-[#e2e8f0] rounded-xl shadow-lg overflow-hidden">
                            {suggestions.map((s, i) => {
                              const a = s.address;
                              const street = [a.house_number, a.road].filter(Boolean).join(' ');
                              const locale = [a.city || a.town || a.village, STATE_ABBREVIATIONS[a.state ?? ''] || a.state, a.postcode?.split('-')[0]].filter(Boolean).join(', ');
                              return (
                                <li
                                  key={i}
                                  onMouseDown={() => handleSuggestionSelect(s)}
                                  className="px-4 py-3 cursor-pointer hover:bg-[#f1f5f9] border-b border-[#f1f5f9] last:border-0 transition-colors"
                                >
                                  <div className="text-sm font-semibold text-[#0c2340]">{street}</div>
                                  <div className="text-xs text-[#64748b]">{locale}</div>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                        {touched.address && errors.address && (
                          <div className="validation-message">
                            <svg fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            {errors.address}
                          </div>
                        )}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="sm:col-span-2">
                          <label htmlFor="city" className="block text-sm font-semibold text-[#334155] mb-2">
                            City *
                          </label>
                          <input
                            type="text"
                            id="city"
                            value={formData.city}
                            onChange={(e) => handleChange('city', e.target.value)}
                            onBlur={() => handleBlur('city')}
                            className={`form-input ${touched.city && errors.city ? 'input-error' : ''}`}
                            placeholder="Augusta"
                          />
                          {touched.city && errors.city && (
                            <div className="validation-message">
                              <svg fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                              </svg>
                              {errors.city}
                            </div>
                          )}
                        </div>
                        <div>
                          <label htmlFor="state" className="block text-sm font-semibold text-[#334155] mb-2">
                            State *
                          </label>
                          <select
                            id="state"
                            value={formData.state}
                            onChange={(e) => handleChange('state', e.target.value)}
                            onBlur={() => handleBlur('state')}
                            className={`form-input ${touched.state && errors.state ? 'input-error' : ''}`}
                          >
                            <option value="">Select</option>
                            {Object.entries(STATE_ABBREVIATIONS).map(([name, abbr]) => (
                              <option key={abbr} value={abbr}>{abbr}</option>
                            ))}
                          </select>
                          {touched.state && errors.state && (
                            <div className="validation-message">
                              <svg fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                              </svg>
                              {errors.state}
                            </div>
                          )}
                        </div>
                        <div>
                          <label htmlFor="zip" className="block text-sm font-semibold text-[#334155] mb-2">
                            ZIP *
                          </label>
                          <input
                            type="tel"
                            inputMode="numeric"
                            id="zip"
                            value={formData.zip}
                            onChange={(e) => handleChange('zip', e.target.value)}
                            onBlur={() => handleBlur('zip')}
                            className={`form-input ${touched.zip && errors.zip ? 'input-error' : ''}`}
                            placeholder="30901"
                          />
                          {touched.zip && errors.zip && (
                            <div className="validation-message">
                              <svg fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                              </svg>
                              {errors.zip}
                            </div>
                          )}
                        </div>
                      </div>
                      {serviceAreaStatus === 'out' && (
                        <div className="flex gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4">
                          <svg className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                          <div>
                            <p className="text-sm font-semibold text-amber-800">This address may be outside our service area</p>
                            <p className="text-sm text-amber-700 mt-1">
                              We primarily serve Augusta, GA and surrounding communities, plus Columbia, Aiken, and Greenville, SC.
                              If you think we can still help, give us a call at{' '}
                              <a href="tel:7067224818" className="font-semibold underline">(706) 722-4818</a>.
                            </p>
                          </div>
                        </div>
                      )}

                      {serviceAreaStatus === 'in' && formData.city && (
                        <div className="flex gap-3 bg-teal-50 border border-teal-200 rounded-xl p-4">
                          <svg className="w-5 h-5 text-[#0d9488] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <p className="text-sm font-semibold text-teal-800">Great — we serve your area!</p>
                        </div>
                      )}

                      <div>
                        <label htmlFor="closingDate" className="block text-sm font-semibold text-[#334155] mb-2">
                          Estimated Closing Date
                        </label>
                        <input
                          type="date"
                          id="closingDate"
                          value={formData.closingDate}
                          onChange={(e) => setFormData({ ...formData, closingDate: e.target.value })}
                          className="form-input"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Lender Info */}
                  <div className="bg-[#faf8f5] rounded-2xl p-6">
                    <h3 className="font-bold text-[#0c2340] mb-4 flex items-center gap-2">
                      <span className="w-6 h-6 bg-[#0c2340] text-white rounded-full flex items-center justify-center text-sm">3</span>
                      Lender Information
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="lenderName" className="block text-sm font-semibold text-[#334155] mb-2">
                          Mortgage Banker Name
                        </label>
                        <input
                          type="text"
                          id="lenderName"
                          value={formData.lenderName}
                          onChange={(e) => setFormData({ ...formData, lenderName: e.target.value })}
                          className="form-input"
                          placeholder="Lender's name"
                        />
                      </div>
                      <div>
                        <label htmlFor="lenderPhone" className="block text-sm font-semibold text-[#334155] mb-2">
                          Lender Phone
                        </label>
                        <input
                          type="tel"
                          id="lenderPhone"
                          value={formData.lenderPhone}
                          onChange={(e) => setFormData({ ...formData, lenderPhone: e.target.value })}
                          className="form-input"
                          placeholder="(706) 555-0123"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Additional Notes */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-[#334155] mb-2">
                      Additional Information
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="form-input resize-none"
                      placeholder="Any special coverage needs or questions?"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={serviceAreaStatus === 'out'}
                    className={`w-full btn-primary text-lg transition-opacity ${serviceAreaStatus === 'out' ? 'opacity-40 cursor-not-allowed' : ''}`}
                  >
                    Request My Quote
                  </button>

                  <p className="text-xs text-[#94a3b8] text-center">
                    We&apos;ll contact you within 24 hours with your personalized quote.
                  </p>
                </form>
              ) : (
                <div className="bg-[#0d9488]/10 rounded-2xl p-8 text-center">
                  <div className="w-20 h-20 bg-[#0d9488] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-[#0c2340] mb-2">Quote Request Received!</h3>
                  <p className="text-[#64748b] mb-4">
                    Thank you for choosing The Insurance Center. We&apos;ll prepare your personalized homeowners insurance quote and contact you within 24 hours.
                  </p>
                  <p className="text-sm text-[#0d9488] font-semibold">
                    Questions? Call us at (706) 722-4818
                  </p>
                </div>
              )}
            </div>

            {/* Info Sidebar */}
            <div>
              <div className="bg-[#0c2340] rounded-2xl p-8 mb-8">
                <h3 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                  Why Choose Us for Your New Home?
                </h3>
                <ul className="space-y-4">
                  {[
                    'Compare rates from 15+ top carriers',
                    'Fast quotes to meet your closing deadline',
                    'Local experts who understand your area',
                    'Bundle with auto insurance and save more',
                    'Serving homebuyers since 1960',
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-[#c9a962] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-[#0c2340]" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-[#cbd5e1]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Coverage Questions */}
              <div className="bg-[#faf8f5] rounded-2xl p-8">
                <h3 className="text-xl font-bold text-[#0c2340] mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                  Questions to Ask About Your Coverage
                </h3>
                <p className="text-[#64748b] text-sm mb-4">
                  Make sure you understand your policy. Here are key questions we&apos;ll help you answer:
                </p>
                <ul className="space-y-3">
                  {coverageQuestions.slice(0, 6).map((question, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <svg className="w-4 h-4 text-[#0d9488] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                      </svg>
                      <span className="text-[#475569]">{question}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Risk Management Tips */}
      <section className="section-padding bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="decorative-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-[#0c2340] mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
              New Homeowner <span className="gradient-text">Risk Tips</span>
            </h2>
            <p className="text-lg text-[#64748b]">
              Preventative maintenance can save you thousands and keep your home safe. Follow these tips to protect your investment.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {riskTips.map((tip, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#0c2340] rounded-xl flex items-center justify-center flex-shrink-0 text-[#c9a962]">
                    {riskTipIcons[index]}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0c2340] mb-1">{tip.title}</h3>
                    <p className="text-sm text-[#64748b]">{tip.tip}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#0d9488] to-[#0f766e]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
            Need Help Before Your Closing?
          </h2>
          <p className="text-white/90 text-lg mb-8">
            Our team is ready to help you get the coverage you need on time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:7067224818"
              className="inline-flex items-center justify-center gap-2 bg-white text-[#0c2340] font-semibold py-4 px-8 rounded-lg hover:bg-[#f8fafc] transition-colors min-h-[52px]"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call (706) 722-4818
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center justify-center gap-2 bg-[#0c2340] text-white font-semibold py-4 px-8 rounded-lg hover:bg-[#1a3a5c] transition-colors min-h-[52px]"
            >
              Get Your Quote
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default function HomebuyersPage() {
  return (
    <ContactModalProvider>
      <HomebuyersContent />
    </ContactModalProvider>
  );
}
