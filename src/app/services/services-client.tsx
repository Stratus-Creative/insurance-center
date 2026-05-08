'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ContactModalProvider, useContactModal } from '@/components/ContactModalProvider';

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
  umbrella: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2C6.48 2 2 6.48 2 12h20c0-5.52-4.48-10-10-10zM12 12v10" />
    </svg>
  ),
  life: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  ),
};

const insuranceTypes = [
  { id: 'home', label: 'Home' },
  { id: 'auto', label: 'Auto' },
  { id: 'umbrella', label: 'Umbrella' },
  { id: 'life', label: 'Life' },
];

const homeContent = {
  title: 'Home Insurance',
  subtitle: 'Your home is your biggest investment',
  description: 'Protecting your home means protecting your family\'s future. Our agents evaluate your home\'s location, size, materials, additions, and unique features to find optimal coverage at competitive rates.',
  coverageTypes: [
    { name: 'Dwelling Coverage', desc: 'Protects the physical structure of your home from covered perils' },
    { name: 'Personal Property', desc: 'Covers your belongings - electronics, clothing, furniture, and more' },
    { name: 'Other Structures', desc: 'Protection for fences, sheds, detached garages on your property' },
    { name: 'Personal Liability', desc: 'Legal coverage for injuries that occur on your property' },
    { name: 'Additional Living Expenses', desc: 'Covers temporary housing if your home becomes uninhabitable' },
  ],
  tips: [
    { title: 'Prevent Frozen Pipes', desc: 'Maintain 55°F minimum when away; consider shutting off water for extended absences' },
    { title: 'Replace Water Heaters', desc: 'Replace after 10-15 years - much cheaper than dealing with water damage claims' },
    { title: 'Clean AC Lines', desc: 'Clean condensation lines twice yearly to prevent backup water damage' },
    { title: 'Toilet Maintenance', desc: 'Replace flappers and float components every 5 years' },
    { title: 'Ice Maker Lines', desc: 'Avoid crimping when moving refrigerators - a common cause of leaks' },
    { title: 'Washing Machine Hoses', desc: 'Replace within 10 years to prevent catastrophic flooding' },
    { title: 'Tree Maintenance', desc: 'Trim heavy branches away from your roof to prevent damage' },
    { title: 'Fire Extinguisher', desc: 'Know the location and check expiration dates regularly' },
    { title: 'Lighting Deterrents', desc: 'Use timers on evening/night lamps when away' },
    { title: 'Motion-Sensor Lights', desc: 'Install LED units for cost-effective security' },
    { title: 'Alarm Systems', desc: 'Even non-monitored options significantly deter burglars' },
  ],
};

const autoContent = {
  title: 'Auto Insurance',
  subtitle: 'Drive with confidence',
  description: 'From liability to comprehensive coverage, we help you find the right protection for your vehicles. Our agents compare rates across multiple carriers to ensure you get the best value.',
  coverageTypes: [
    { name: 'Liability Insurance', desc: 'Set limits based on your net worth, working years remaining, and financial responsibility' },
    { name: 'Uninsured/Underinsured Motorist', desc: 'Critical protection since roughly 50% of drivers lack adequate coverage' },
    { name: 'Collision Coverage', desc: 'Covers damage to your vehicle in an accident regardless of fault' },
    { name: 'Comprehensive Coverage', desc: 'Protection from theft, vandalism, weather, and other non-collision events' },
    { name: 'Roadside Assistance', desc: 'Peace of mind with towing, flat tire, and lockout services' },
  ],
  youngDriverTips: [
    { title: 'Good Student Discount', desc: 'B average or better qualifies for significant insurance discounts' },
    { title: 'Extracurricular Activities', desc: 'Students involved in activities statistically have fewer accidents' },
    { title: 'Defensive Driving Courses', desc: 'Provides modest discounts plus valuable safety education' },
    { title: 'Vehicle Monitoring Devices', desc: 'Track location, speed, and mileage for potential savings' },
  ],
};

const umbrellaContent = {
  title: 'Umbrella Insurance',
  subtitle: 'Extra protection when you need it most',
  description: 'A Personal Umbrella Policy provides supplemental liability coverage that activates after your home and auto insurance limits are exhausted. In today\'s litigious society, this extra layer of protection is essential.',
  scenarios: [
    {
      title: 'Traffic Accident Scenario',
      desc: 'If you\'re found liable for $1 million in damages but your auto policy covers only $250,000, you\'d owe the remaining $750,000 out of pocket. Umbrella coverage bridges this gap.',
    },
    {
      title: 'Multi-Vehicle Collisions',
      desc: 'Accidents involving multiple occupants, particularly minors with promising futures, can result in substantial damage awards based on projected lifetime earnings.',
    },
    {
      title: 'Property Liability',
      desc: 'If someone is seriously injured on your property, medical bills and legal judgments can quickly exceed standard homeowner policy limits.',
    },
  ],
  benefits: [
    'Extended liability protection beyond standard policies',
    'Asset protection for your home, savings, and future earnings',
    'Legal defense coverage included',
    'Worldwide coverage for most situations',
    'Relatively affordable for the amount of protection provided',
  ],
  callout: 'You don\'t have to be wealthy to be sued as if you were.',
};

const lifeContent = {
  title: 'Life Insurance',
  subtitle: 'Protect your family\'s future',
  description: 'Life insurance provides financial security for your loved ones. Our specialist, Dennis Michael Leonard, LUTCF, brings over 37 years of experience to help you find the right policy.',
  agent: {
    name: 'Dennis Michael Leonard, LUTCF',
    title: 'Life Insurance Specialist',
    experience: '37+ years in the industry',
    tenure: '23+ years with The Insurance Center',
    achievements: [
      'LUTCF designation (Life Underwriter Training Council Fellow)',
      'Million Dollar Round Table member',
      'United Insurance Company President\'s Club (10 consecutive years)',
      'Protective Life Insurance Company President\'s Club (20 consecutive years)',
      'First LIFETIME Achievement award recipient with Agents Marketing Group',
    ],
  },
  policyTypes: [
    { name: 'Term Life', desc: 'Affordable coverage for a specific period - ideal for young families' },
    { name: 'Whole Life', desc: 'Permanent coverage with cash value accumulation' },
    { name: 'Universal Life', desc: 'Flexible premiums and death benefits with savings component' },
    { name: 'Final Expense', desc: 'Covers funeral costs and end-of-life expenses' },
  ],
};

function ServicesContent() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState('home');
  const { openContactModal } = useContactModal();

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab && ['home', 'auto', 'umbrella', 'life'].includes(tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);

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
              Insurance <span className="text-[#c9a962]">Services</span>
            </h1>
            <p className="text-lg sm:text-xl text-[#94a3b8]">
              Comprehensive coverage options tailored to your unique needs. As an independent agency,
              we shop multiple carriers to find you the best protection at competitive rates.
            </p>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="bg-white border-b border-[#e2e8f0] sticky top-[72px] z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto gap-2 py-3" style={{ WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none' }}>
            {insuranceTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setActiveTab(type.id)}
                className={`flex items-center gap-2 px-4 sm:px-6 py-3 min-h-[44px] rounded-full font-semibold whitespace-nowrap transition-all ${
                  activeTab === type.id
                    ? 'bg-[#0c2340] text-white'
                    : 'bg-[#f1f5f9] text-[#475569] hover:bg-[#e2e8f0]'
                }`}
              >
                <span className={activeTab === type.id ? 'text-[#c9a962]' : 'text-[#0c2340]'}>{insuranceIcons[type.id as keyof typeof insuranceIcons]}</span>
                <span>{type.label} Insurance</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="section-padding bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          {/* Home Insurance */}
          {activeTab === 'home' && (
            <div className="animate-fade-in">
              <div className="grid lg:grid-cols-2 gap-12 mb-16">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-[#0c2340] mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                    {homeContent.title}
                  </h2>
                  <p className="text-xl text-[#c9a962] font-medium mb-6">{homeContent.subtitle}</p>
                  <p className="text-[#64748b] text-lg leading-relaxed mb-8">{homeContent.description}</p>
                  <button onClick={openContactModal} className="btn-primary">
                    Get a Home Insurance Quote
                  </button>
                </div>
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <h3 className="text-xl font-bold text-[#0c2340] mb-6">Coverage Types</h3>
                  <div className="space-y-4">
                    {homeContent.coverageTypes.map((coverage, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="w-8 h-8 bg-[#0d9488]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <svg className="w-4 h-4 text-[#0d9488]" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-semibold text-[#0c2340]">{coverage.name}</h4>
                          <p className="text-sm text-[#64748b]">{coverage.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Risk Management Tips */}
              <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-lg">
                <div className="text-center mb-10">
                  <h3 className="text-2xl md:text-3xl font-bold text-[#0c2340] mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                    11 Tips to Reduce Your Risk & Save Money
                  </h3>
                  <p className="text-[#64748b]">A little preventative maintenance will take you a long way!</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {homeContent.tips.map((tip, index) => (
                    <div key={index} className="flex gap-4 p-4 bg-[#faf8f5] rounded-xl">
                      <div className="w-8 h-8 bg-[#c9a962] rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-bold text-[#0c2340]">{index + 1}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-[#0c2340] text-sm">{tip.title}</h4>
                        <p className="text-xs text-[#64748b] mt-1">{tip.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Auto Insurance */}
          {activeTab === 'auto' && (
            <div className="animate-fade-in">
              <div className="grid lg:grid-cols-2 gap-12 mb-16">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-[#0c2340] mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                    {autoContent.title}
                  </h2>
                  <p className="text-xl text-[#c9a962] font-medium mb-6">{autoContent.subtitle}</p>
                  <p className="text-[#64748b] text-lg leading-relaxed mb-8">{autoContent.description}</p>
                  <button onClick={openContactModal} className="btn-primary">
                    Get an Auto Insurance Quote
                  </button>
                </div>
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <h3 className="text-xl font-bold text-[#0c2340] mb-6">Coverage Options</h3>
                  <div className="space-y-4">
                    {autoContent.coverageTypes.map((coverage, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="w-8 h-8 bg-[#c9a962]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <svg className="w-4 h-4 text-[#c9a962]" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-semibold text-[#0c2340]">{coverage.name}</h4>
                          <p className="text-sm text-[#64748b]">{coverage.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Young Driver Tips */}
              <div className="bg-gradient-to-br from-[#0c2340] to-[#1a3a5c] rounded-3xl p-8 lg:p-12 text-white">
                <div className="text-center mb-10">
                  <h3 className="text-2xl md:text-3xl font-bold mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                    Tips for Young Drivers & Parents
                  </h3>
                  <p className="text-[#94a3b8]">Help your teen stay safe and save on insurance</p>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {autoContent.youngDriverTips.map((tip, index) => (
                    <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                      <h4 className="font-bold text-[#c9a962] mb-2">{tip.title}</h4>
                      <p className="text-[#cbd5e1] text-sm">{tip.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Umbrella Insurance */}
          {activeTab === 'umbrella' && (
            <div className="animate-fade-in">
              <div className="grid lg:grid-cols-2 gap-12 mb-16">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-[#0c2340] mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                    {umbrellaContent.title}
                  </h2>
                  <p className="text-xl text-[#c9a962] font-medium mb-6">{umbrellaContent.subtitle}</p>
                  <p className="text-[#64748b] text-lg leading-relaxed mb-8">{umbrellaContent.description}</p>

                  <div className="bg-[#0c2340] rounded-2xl p-6 mb-8">
                    <p className="text-[#c9a962] text-lg font-semibold italic text-center">
                      &ldquo;{umbrellaContent.callout}&rdquo;
                    </p>
                  </div>

                  <button onClick={openContactModal} className="btn-primary">
                    Get an Umbrella Insurance Quote
                  </button>
                </div>
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <h3 className="text-xl font-bold text-[#0c2340] mb-6">Why You Need It</h3>
                  <div className="space-y-4">
                    {umbrellaContent.benefits.map((benefit, index) => (
                      <div key={index} className="flex gap-3 items-start">
                        <div className="w-6 h-6 bg-[#0d9488] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <p className="text-[#475569]">{benefit}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Scenarios */}
              <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-lg">
                <h3 className="text-2xl md:text-3xl font-bold text-[#0c2340] mb-8 text-center" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                  Real-World Scenarios
                </h3>
                <div className="grid md:grid-cols-3 gap-8">
                  {umbrellaContent.scenarios.map((scenario, index) => (
                    <div key={index} className="text-center">
                      <div className="w-16 h-16 bg-[#c9a962]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-[#c9a962]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      </div>
                      <h4 className="font-bold text-[#0c2340] mb-2">{scenario.title}</h4>
                      <p className="text-sm text-[#64748b]">{scenario.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Life Insurance */}
          {activeTab === 'life' && (
            <div className="animate-fade-in">
              <div className="grid lg:grid-cols-2 gap-12 mb-16">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-[#0c2340] mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                    {lifeContent.title}
                  </h2>
                  <p className="text-xl text-[#c9a962] font-medium mb-6">{lifeContent.subtitle}</p>
                  <p className="text-[#64748b] text-lg leading-relaxed mb-8">{lifeContent.description}</p>
                  <button onClick={openContactModal} className="btn-primary">
                    Get a Life Insurance Quote
                  </button>
                </div>

                {/* Agent Profile */}
                <div className="bg-gradient-to-br from-[#0c2340] to-[#1a3a5c] rounded-2xl p-8 text-white">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-20 h-20 bg-[#c9a962] rounded-xl flex items-center justify-center">
                      <span className="text-2xl font-bold text-[#0c2340]">DL</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{lifeContent.agent.name}</h3>
                      <p className="text-[#94a3b8]">{lifeContent.agent.title}</p>
                      <p className="text-sm text-[#c9a962]">{lifeContent.agent.experience}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {lifeContent.agent.achievements.map((achievement, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <svg className="w-4 h-4 text-[#c9a962] mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <p className="text-sm text-[#cbd5e1]">{achievement}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Policy Types */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {lifeContent.policyTypes.map((policy, index) => (
                  <div key={index} className="bg-white rounded-2xl p-6 shadow-lg card-hover">
                    <div className="w-12 h-12 bg-[#0c2340] rounded-xl flex items-center justify-center mb-4">
                      <svg className="w-6 h-6 text-[#c9a962]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </div>
                    <h4 className="font-bold text-[#0c2340] mb-2">{policy.name}</h4>
                    <p className="text-sm text-[#64748b]">{policy.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white section-padding">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0c2340] mb-6" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
            Ready to Get Protected?
          </h2>
          <p className="text-lg text-[#64748b] mb-8">
            Our experienced agents are here to help you find the perfect coverage.
            Get a free, no-obligation quote today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center">
            <button onClick={openContactModal} className="btn-primary text-lg text-center">
              Speak with an Expert
            </button>
            <a href="/#quote" className="btn-secondary text-lg text-center">
              Request a Quote Online
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default function ServicesPage() {
  return (
    <ContactModalProvider>
      <ServicesContent />
    </ContactModalProvider>
  );
}
