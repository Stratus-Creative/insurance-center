'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ContactModalProvider, useContactModal } from '@/components/ContactModalProvider';

const coreValueIcons = [
  <svg key="honesty" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
  <svg key="integrity" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" /></svg>,
  <svg key="diligence" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
  <svg key="patience" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  <svg key="development" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>,
];

const coreValues = [
  { title: 'Honesty', description: 'Building solid foundations of trust with clients for lasting relationships' },
  { title: 'Integrity', description: 'Prioritizing client needs over company profits when selecting policies' },
  { title: 'Diligence', description: 'Searching for the best insurance carrier match from available providers' },
  { title: 'Patience', description: 'Refusing to rush the process to deliver highest-quality service' },
  { title: 'Self Development', description: 'Continuously advancing industry knowledge and expertise' },
];

const teamMembers = [
  {
    name: 'Steve Dekle, CIC',
    title: 'President & CEO',
    initials: 'SD',
    bio: 'Started as a teenager helping in the office and now holds a Risk Management and Insurance degree from University of Georgia (cum laude). Steve\'s key responsibilities include selecting insurance carriers and building a trusted team.',
    quote: 'Clients stay based on keeping our promise and delivering top-notch personal service.',
  },
  {
    name: 'Angela Mathews, CIC, CRM',
    title: 'Vice President of Agency Operations',
    initials: 'AM',
    bio: 'Holds certifications earned over 20+ years ago. Manages daily operations, staff training, product development, and automation.',
    quote: '100% committed to the staff\'s professional development.',
  },
  {
    name: 'Dennis Michael Leonard, LUTCF',
    title: 'Life Insurance Specialist',
    initials: 'DL',
    bio: '37+ years in the insurance industry and over 23 years serving The Insurance Center. Million Dollar Round Table member with multiple President\'s Club recognitions.',
    quote: 'Helping thousands of families secure their financial future.',
  },
];

const awards = [
  'Universal North America President\'s Circle',
  'Travelers Elite Agency & Agency of the Year Award',
  'Grange Senior Partner Agency',
  'Hanover Excellence Agency Award',
  'CNA Pace Setter Award',
  'Continental Insurance Company Circle Agent Award',
];

const testimonials = [
  {
    name: 'Geri Tate',
    title: 'Hanover Insurance Manager',
    quote: 'The Insurance Center has become a major force in Augusta, with its reputation of being a leader in the personal lines marketplace.',
  },
  {
    name: 'Bill Trotter, III',
    title: 'Attorney',
    quote: 'Appreciation for persistent insurance recommendations that provided adequate coverage and protected interests.',
  },
  {
    name: 'Laurie Rogers',
    title: 'CFO Keymarket Communications',
    quote: 'It is apparent that the standard is set high in determining the pace and quality at which services are delivered.',
  },
  {
    name: 'Brian Mahoney',
    title: 'Continental Insurance Company',
    quote: 'It is a pleasure working with an agency who is extremely knowledgeable. Continental commends your agency.',
  },
];

function AboutContent() {
  const { openContactModal } = useContactModal();

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-[#0c2340] via-[#122d4d] to-[#1a3a5c] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#c9a962]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0d9488]/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="w-12 h-1 bg-[#c9a962] rounded mx-auto mb-6" />
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
              Our <span className="text-[#c9a962]">Story</span>
            </h1>
            <p className="text-lg sm:text-xl text-[#94a3b8]">
              Serving Augusta and the Carolinas with integrity, dedication, and
              personalized service since 1960.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="decorative-line mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-[#0c2340] mb-6" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                A Family Legacy of <span className="gradient-text">Protection</span>
              </h2>
              <p className="text-lg text-[#64748b] mb-6 leading-relaxed">
                The Insurance Center was founded in 1960 with a simple mission: to serve our
                community&apos;s insurance needs with honesty, integrity, and personal attention.
                What started as a small family business has grown into one of Augusta&apos;s most
                trusted independent agencies.
              </p>
              <p className="text-lg text-[#64748b] mb-6 leading-relaxed">
                As an independent agency, we&apos;re not tied to any single insurance company.
                This freedom allows us to shop your coverage across multiple top-rated carriers,
                ensuring you get the best protection at competitive rates.
              </p>
              <div className="bg-[#faf8f5] rounded-2xl p-6 border-l-4 border-[#c9a962]">
                <p className="text-[#0c2340] italic text-lg" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                  &ldquo;We are selling a promise. It is a unique brand of trust and commitment
                  which must be earned each and every day.&rdquo;
                </p>
                <p className="text-[#64748b] mt-2">— Steve Dekle, President & CEO</p>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-[#0c2340] to-[#1a3a5c] rounded-3xl p-8 lg:p-12 shadow-2xl">
                <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 w-20 h-20 sm:w-28 sm:h-28 bg-[#c9a962] rounded-full flex flex-col items-center justify-center shadow-xl">
                  <span className="text-2xl sm:text-3xl font-bold text-[#0c2340]">60+</span>
                  <span className="text-xs font-semibold text-[#0c2340] uppercase">Years</span>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                    <div className="text-4xl font-bold text-[#c9a962]">15+</div>
                    <div className="text-sm text-[#94a3b8] mt-1">Insurance Carriers</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                    <div className="text-4xl font-bold text-[#c9a962]">4</div>
                    <div className="text-sm text-[#94a3b8] mt-1">States Served</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                    <div className="text-4xl font-bold text-[#c9a962]">10K+</div>
                    <div className="text-sm text-[#94a3b8] mt-1">Policies Protected</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                    <div className="text-4xl font-bold text-[#c9a962]">3</div>
                    <div className="text-sm text-[#94a3b8] mt-1">Generations</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="decorative-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-[#0c2340] mb-6" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
              Our Core <span className="gradient-text">Values</span>
            </h2>
            <p className="text-lg text-[#64748b]">
              We are in a people business. These principles guide every interaction
              and decision we make.
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {coreValues.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg card-hover text-center">
                <div className="w-16 h-16 bg-[#0c2340] rounded-2xl flex items-center justify-center mx-auto mb-4 text-[#c9a962]">
                  {coreValueIcons[index]}
                </div>
                <h3 className="font-bold text-[#0c2340] mb-2">{value.title}</h3>
                <p className="text-sm text-[#64748b]">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="decorative-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-[#0c2340] mb-6" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
              Meet Our <span className="gradient-text">Team</span>
            </h2>
            <p className="text-lg text-[#64748b]">
              Experienced professionals dedicated to finding the best coverage for you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-[#faf8f5] rounded-3xl p-8 card-hover">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#0c2340] to-[#1a3a5c] rounded-2xl flex items-center justify-center flex-shrink-0">
                    <span className="text-xl sm:text-2xl font-bold text-[#c9a962]">{member.initials}</span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-[#0c2340] text-base sm:text-lg">{member.name}</h3>
                    <p className="text-[#64748b] text-sm">{member.title}</p>
                  </div>
                </div>
                <p className="text-[#64748b] mb-4">{member.bio}</p>
                <div className="bg-white rounded-xl p-4 border-l-4 border-[#c9a962]">
                  <p className="text-sm text-[#0c2340] italic">&ldquo;{member.quote}&rdquo;</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="section-padding bg-gradient-to-br from-[#0c2340] to-[#1a3a5c]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="w-12 h-1 bg-[#c9a962] rounded mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
              Awards & <span className="text-[#c9a962]">Recognition</span>
            </h2>
            <p className="text-lg text-[#94a3b8]">
              Our commitment to excellence has been recognized by leading insurance carriers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {awards.map((award, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 flex items-center gap-4">
                <div className="w-12 h-12 bg-[#c9a962] rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-[#0c2340]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-white font-medium">{award}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="decorative-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-[#0c2340] mb-6" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
              What People <span className="gradient-text">Say</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg">
                <svg className="w-10 h-10 text-[#c9a962] mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-[#475569] mb-6 italic">&ldquo;{testimonial.quote}&rdquo;</p>
                <div>
                  <p className="font-bold text-[#0c2340]">{testimonial.name}</p>
                  <p className="text-sm text-[#64748b]">{testimonial.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0c2340] mb-6" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
            Ready to Experience the Difference?
          </h2>
          <p className="text-lg text-[#64748b] mb-8">
            Join the thousands of families who trust The Insurance Center for their protection needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center">
            <button onClick={openContactModal} className="btn-primary text-lg text-center">
              Speak with Our Team
            </button>
            <a href="/#quote" className="btn-secondary text-lg text-center">
              Get a Free Quote
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default function AboutPage() {
  return (
    <ContactModalProvider>
      <AboutContent />
    </ContactModalProvider>
  );
}
