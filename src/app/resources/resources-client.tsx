'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ContactModalProvider, useContactModal } from '@/components/ContactModalProvider';

const homebuyerQuestions = [
  'What is the replacement cost estimator value for the property?',
  'Do I need replacement contents coverage?',
  'What liability limits should I choose?',
  'Do I have special items that need coverage (golf carts, boats, mopeds)?',
  'Do I need additional coverage for trampolines, pools, or pets?',
  'What about employee/worker injury protection?',
  'Do I need flood or earthquake coverage?',
];

const riskTipIcons = [
  <svg key="frozen" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" /></svg>,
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
  <svg key="pet" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" /></svg>,
];

const riskTips = [
  { title: 'Prevent Frozen Pipes', desc: 'Maintain 55°F minimum heat when away. Consider shutting off water for extended absences.' },
  { title: 'Replace Water Heaters', desc: 'Replace after 10-15 years. It\'s much cheaper than dealing with water damage claims.' },
  { title: 'Clean AC Lines', desc: 'Air conditioner condensation lines will gunk up and clog eventually. Clean twice yearly.' },
  { title: 'Toilet Maintenance', desc: 'Replace flappers and float components every 5 years to prevent water damage.' },
  { title: 'Ice Maker Lines', desc: 'Avoid crimping when moving refrigerators - a common cause of water leaks.' },
  { title: 'Washing Machine Hoses', desc: 'Replace within 10 years to prevent catastrophic flooding.' },
  { title: 'Tree Maintenance', desc: 'Trim heavy branches away from your roof to prevent storm damage.' },
  { title: 'Fire Extinguisher', desc: 'Know the location and check expiration dates regularly.' },
  { title: 'Lighting Deterrents', desc: 'Use timers on evening/night lamps when away to deter burglars.' },
  { title: 'Motion-Sensor Lights', desc: 'Install LED units for cost-effective outdoor security.' },
  { title: 'Alarm Systems', desc: 'Even non-monitored options significantly deter burglars and may lower premiums.' },
  { title: 'Pet Considerations', desc: 'Research dog breed restrictions before adopting - some breeds affect insurance coverage.' },
];

const youngDriverIcons = [
  <svg key="book" className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>,
  <svg key="activity" className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  <svg key="grad" className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>,
  <svg key="device" className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>,
];

const youngDriverTips = [
  { title: 'Good Student Discount', desc: 'A B average or better qualifies students for significant insurance discounts. Keep those grades up!' },
  { title: 'Extracurricular Activities', desc: 'Students involved in activities and part-time work statistically have fewer accidents.' },
  { title: 'Defensive Driving Courses', desc: 'Provides modest discounts plus valuable safety education that could save lives.' },
  { title: 'Vehicle Monitoring Devices', desc: 'Track location, speed, and mileage. Good driving habits can lead to lower rates.' },
];

const coverageDecisions = [
  {
    title: 'Liability Limits',
    desc: 'Set limits based on your net worth, working years remaining, and overall financial responsibility.',
  },
  {
    title: 'Uninsured/Underinsured Motorist',
    desc: 'Roughly 50% of drivers lack adequate coverage. UM/UIM protection is critical for serious injuries.',
  },
  {
    title: 'Collision Coverage',
    desc: 'Evaluate when to drop collision based on vehicle cash value. Consult us before making changes.',
  },
  {
    title: 'Comprehensive Coverage',
    desc: 'Consider maintaining this even after dropping collision for theft and weather protection.',
  },
  {
    title: 'Deductible Options',
    desc: 'Higher deductibles mean lower premiums but more out-of-pocket costs when filing claims.',
  },
];

function ResourcesContent() {
  const [activeSection, setActiveSection] = useState('homebuyer');
  const { openContactModal } = useContactModal();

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
              Client <span className="text-[#c9a962]">Resources</span>
            </h1>
            <p className="text-lg sm:text-xl text-[#94a3b8]">
              Helpful guides, tips, and information to help you make informed insurance decisions
              and protect what matters most.
            </p>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="bg-white border-b border-[#e2e8f0] sticky top-[72px] z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center overflow-x-auto gap-2 py-3" style={{ WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none' }}>
            {[
              { id: 'homebuyer', label: 'Homebuyer Guide', icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg> },
              { id: 'risk', label: 'Risk Management', icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg> },
              { id: 'young', label: 'Young Drivers', icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" /></svg> },
              { id: 'coverage', label: 'Coverage Decisions', icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id)}
                className={`flex items-center gap-2 px-4 sm:px-6 py-3 min-h-[44px] rounded-full font-semibold whitespace-nowrap transition-all ${
                  activeSection === tab.id
                    ? 'bg-[#0c2340] text-white'
                    : 'bg-[#f1f5f9] text-[#475569] hover:bg-[#e2e8f0]'
                }`}
              >
                <span className={activeSection === tab.id ? 'text-[#c9a962]' : 'text-[#0c2340]'}>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Homebuyer Guide */}
          {activeSection === 'homebuyer' && (
            <div className="animate-fade-in">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#0c2340] mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                    Insurance Guide for New Homebuyers
                  </h2>
                  <p className="text-lg text-[#64748b] mb-6">
                    Buying a home is exciting! Make sure you&apos;re asking the right insurance questions.
                  </p>
                  <Link
                    href="/homebuyers"
                    className="inline-flex items-center gap-2 bg-[#0d9488] text-white font-semibold py-3 px-6 rounded-lg hover:bg-[#0f766e] transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    Get Your New Home Quote
                  </Link>
                </div>

                <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-lg mb-12">
                  <h3 className="text-xl font-bold text-[#0c2340] mb-6">Key Questions to Ask</h3>
                  <div className="space-y-4">
                    {homebuyerQuestions.map((question, index) => (
                      <div key={index} className="flex gap-4 items-start p-4 bg-[#faf8f5] rounded-xl">
                        <div className="w-8 h-8 bg-[#c9a962] rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-bold text-[#0c2340]">{index + 1}</span>
                        </div>
                        <p className="text-[#475569]">{question}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-[#0c2340] to-[#1a3a5c] rounded-3xl p-8 lg:p-12 text-center">
                  <h3 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                    Get a Professional Home Inspection
                  </h3>
                  <p className="text-[#94a3b8] mb-6">
                    We recommend having a professional inspect the home before purchase,
                    particularly assessing shingle condition and roof integrity.
                  </p>
                  <button onClick={openContactModal} className="btn-gold">
                    Speak with an Agent
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Risk Management */}
          {activeSection === 'risk' && (
            <div className="animate-fade-in">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-[#0c2340] mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                  12 Tips to Reduce Your Risk
                </h2>
                <p className="text-lg text-[#64748b]">
                  A little preventative maintenance will take you a long way!
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {riskTips.map((tip, index) => (
                  <div key={index} className="bg-white rounded-2xl p-6 shadow-lg card-hover">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#0c2340] rounded-xl flex items-center justify-center flex-shrink-0 text-[#c9a962]">
                        {riskTipIcons[index]}
                      </div>
                      <div>
                        <h3 className="font-bold text-[#0c2340] mb-2">{tip.title}</h3>
                        <p className="text-sm text-[#64748b]">{tip.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center mt-12">
                <p className="text-[#64748b] mb-4">
                  Want a personalized risk assessment for your property?
                </p>
                <button onClick={openContactModal} className="btn-primary">
                  Schedule a Consultation
                </button>
              </div>
            </div>
          )}

          {/* Young Drivers */}
          {activeSection === 'young' && (
            <div className="animate-fade-in">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#0c2340] mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                    Tips for Young Drivers & Parents
                  </h2>
                  <p className="text-lg text-[#64748b]">
                    Help your teen stay safe on the road and save on insurance.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                  {youngDriverTips.map((tip, index) => (
                    <div key={index} className="bg-white rounded-2xl p-8 shadow-lg card-hover">
                      <div className="w-16 h-16 bg-[#c9a962]/10 rounded-2xl flex items-center justify-center mb-4 text-[#c9a962]">
                        {youngDriverIcons[index]}
                      </div>
                      <h3 className="text-xl font-bold text-[#0c2340] mb-2">{tip.title}</h3>
                      <p className="text-[#64748b]">{tip.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-gradient-to-br from-[#0c2340] to-[#1a3a5c] rounded-3xl p-8 lg:p-12">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                        Adding a Teen Driver?
                      </h3>
                      <p className="text-[#94a3b8] mb-6">
                        We can help you find the best rates and coverage options for young drivers.
                        Ask about our multi-policy discounts.
                      </p>
                      <button onClick={openContactModal} className="btn-gold">
                        Get a Quote for Teen Driver
                      </button>
                    </div>
                    <div className="hidden md:flex items-center justify-center">
                      <svg className="w-24 h-24 text-[#c9a962]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Coverage Decisions */}
          {activeSection === 'coverage' && (
            <div className="animate-fade-in">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#0c2340] mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                    Understanding Your Coverage Options
                  </h2>
                  <p className="text-lg text-[#64748b]">
                    Making informed decisions about your auto insurance coverage.
                  </p>
                </div>

                <div className="space-y-6 mb-12">
                  {coverageDecisions.map((decision, index) => (
                    <div key={index} className="bg-white rounded-2xl p-6 shadow-lg">
                      <div className="flex gap-4 items-start">
                        <div className="w-10 h-10 bg-[#0d9488] rounded-xl flex items-center justify-center flex-shrink-0">
                          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-bold text-[#0c2340] text-lg mb-2">{decision.title}</h3>
                          <p className="text-[#64748b]">{decision.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-[#faf8f5] rounded-3xl p-8 border-2 border-[#c9a962] text-center">
                  <h3 className="text-xl font-bold text-[#0c2340] mb-4">
                    Not Sure What Coverage You Need?
                  </h3>
                  <p className="text-[#64748b] mb-6">
                    Our agents can review your specific situation and recommend the right coverage levels.
                    We&apos;ll help you understand your options without any pressure.
                  </p>
                  <button onClick={openContactModal} className="btn-primary">
                    Get Personalized Recommendations
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </section>

      <Footer />
    </>
  );
}

export default function ResourcesPage() {
  return (
    <ContactModalProvider>
      <ResourcesContent />
    </ContactModalProvider>
  );
}
