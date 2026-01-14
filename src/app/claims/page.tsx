'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ContactModalProvider } from '@/components/ContactModalProvider';

const carriers = [
  {
    name: 'Acuity',
    logo: 'https://the-insurance-center.com/wp-content/uploads/logo-acuitypng.png',
    claimsPhone: '800-242-7666',
    claimsUrl: 'https://www.acuity.com/claims',
    payUrl: 'https://www.acuity.com/make-a-payment',
  },
  {
    name: 'Allstate',
    logo: 'https://the-insurance-center.com/wp-content/uploads/company-logo-allstate.png',
    claimsPhone: '800-255-7828',
    claimsUrl: 'https://www.allstate.com/claims.aspx',
    payUrl: 'https://www.allstate.com/support/payment-and-billing.aspx',
  },
  {
    name: 'American Strategic',
    logo: 'https://the-insurance-center.com/wp-content/uploads/insurance-logos-american-strategic.png',
    claimsPhone: '866-274-5677',
    claimsUrl: 'https://www.americanstrategic.com/claims-center/report-a-claim',
    payUrl: 'https://auth.americanstrategic.com/core/login?signin=4609c06b76f26227bab34a830e82adbb',
  },
  {
    name: 'Auto Owners',
    logo: 'https://the-insurance-center.com/wp-content/uploads/insurance-logos-auto-owners.png',
    claimsPhone: '888-252-4626',
    claimsUrl: 'https://www.auto-owners.com/claims/report-a-claim',
    payUrl: 'https://customercenter.auto-owners.com/cp/login',
  },
  {
    name: 'Foremost',
    logo: 'https://the-insurance-center.com/wp-content/uploads/company-logo-foremost.png',
    claimsPhone: '800-527-3907',
    claimsUrl: 'https://claims.foremost.com/eFNOL/eFNOL_Login?SO=03',
    payUrl: 'https://www.foremost.com/payonline/agent.asp',
  },
  {
    name: 'Grange',
    logo: 'https://the-insurance-center.com/wp-content/uploads/insurance-logos-grange.png',
    claimsPhone: '800-445-3030',
    claimsUrl: 'https://www.grangeinsurance.com/claims/report-or-track-a-claim',
    payUrl: 'https://www.grangeinsurance.com/login',
  },
  {
    name: 'Main Street America',
    logo: 'https://the-insurance-center.com/wp-content/uploads/insurance-logos-main-street.png',
    claimsPhone: '877-425-2467',
    claimsUrl: 'https://www.msagroup.com/claims',
    payUrl: 'https://www.msagroup.com/payments',
  },
  {
    name: 'Mercury Insurance',
    logo: 'https://the-insurance-center.com/wp-content/uploads/insurance-logos-mercury-insurance.png',
    claimsPhone: '800-503-3724',
    claimsUrl: 'https://www.mercuryinsurance.com/insurance-claims/how-to-file-insurance-claim.html',
    payUrl: 'https://cp.mercuryinsurance.com/cas/login?service=https%3A%2F%2Fcp.mercuryinsurance.com%2Fc%2Fportal%2Flogin%3Fredirect%3D%252F%26p_l_id%3D10183',
  },
  {
    name: 'National General',
    logo: 'https://the-insurance-center.com/wp-content/uploads/insurance-logos-national-general.png',
    claimsPhone: '800-325-1088',
    claimsUrl: 'https://claims.nationalgeneral.com/report-claim',
    payUrl: 'https://m-service.nationalgeneral.com/Account/QuickPay',
  },
  {
    name: 'Openly',
    logo: 'https://the-insurance-center.com/wp-content/uploads/logo-openly.png',
    claimsPhone: '888-808-4842',
    claimsUrl: 'https://openly.com/claims',
    payUrl: 'https://openly.com/',
  },
  {
    name: 'Progressive',
    logo: 'https://the-insurance-center.com/wp-content/uploads/company-logo-progressive.png',
    claimsPhone: '800-776-4737',
    claimsUrl: 'https://www.progressive.com/claims/process/',
    payUrl: 'https://account.progressive.com/access/ez-payment/policy-info',
  },
  {
    name: 'Safeco',
    logo: 'https://the-insurance-center.com/wp-content/uploads/logo-safeco.png',
    claimsPhone: '800-332-3226',
    claimsUrl: 'https://www.safeco.com/claims',
    payUrl: 'https://customer.safeco.com/accountmanager/billing/guest-payment?view=customerSearch',
  },
  {
    name: 'Southern Trust',
    logo: 'https://the-insurance-center.com/wp-content/uploads/insurance-logos-southern-trust.png',
    claimsPhone: '844-812-2660',
    claimsUrl: 'https://www.stins.com/customer-center/report-a-claim',
    payUrl: 'https://www.stins.com/customer-center/make-a-payment',
  },
  {
    name: 'State Auto',
    logo: 'https://the-insurance-center.com/wp-content/uploads/insurance-logos-state-auto.png',
    claimsPhone: '877-722-5246',
    claimsUrl: 'https://www-legacy.stateauto.com/claims',
    payUrl: 'https://www.stateauto.com/paynow',
  },
  {
    name: 'Travelers',
    logo: 'https://the-insurance-center.com/wp-content/uploads/insurance-logos-travelers-companies.png',
    claimsPhone: '800-252-4633',
    claimsUrl: 'https://www.travelers.com/claims/index.aspx',
    payUrl: 'https://selfservice.travelers.com/login/#/',
  },
  {
    name: 'Universal',
    logo: 'https://the-insurance-center.com/wp-content/uploads/UniversalLogo.jpg',
    claimsPhone: '866-999-0898',
    claimsUrl: 'https://www.uihna.com/en-US/Consumer-Information/Report-a-Claim/',
    payUrl: 'https://www.uihna.com/Consumer/MyProfile.aspx',
  },
];

const downloadIcons = [
  <svg key="forms" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
  <svg key="home" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>,
  <svg key="car" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" /></svg>,
];

const downloads = [
  { name: 'General Forms', desc: 'Common insurance forms and documents' },
  { name: 'Home Inventory Worksheet', desc: 'Document your belongings for claims' },
  { name: 'Parent-Teen Driving Contract', desc: 'Safety agreement for young drivers' },
];

function ClaimsContent() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCarriers = carriers.filter(carrier =>
    carrier.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="w-12 h-1 bg-[#c9a962] rounded mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
              Claims & <span className="text-[#c9a962]">Payments</span>
            </h1>
            <p className="text-xl text-[#94a3b8]">
              File a claim or make a payment directly with your insurance carrier.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="bg-white py-12 border-b border-[#e2e8f0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[#0d9488] rounded-2xl p-6 text-white text-center card-hover">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2">File a Claim</h3>
              <p className="text-white/80 text-sm">Report an incident to your carrier</p>
            </div>

            <div className="bg-[#c9a962] rounded-2xl p-6 text-[#0c2340] text-center card-hover">
              <div className="w-14 h-14 bg-white/30 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2">Make a Payment</h3>
              <p className="text-[#0c2340]/70 text-sm">Pay your premium online</p>
            </div>

            <a href="tel:7067224818" className="bg-[#0c2340] rounded-2xl p-6 text-white text-center card-hover block">
              <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2">Call Us</h3>
              <p className="text-white/80 text-sm">(706) 722-4818</p>
            </a>
          </div>
        </div>
      </section>

      {/* Carrier Directory */}
      <section className="section-padding bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0c2340] mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
              Insurance Carrier <span className="gradient-text">Directory</span>
            </h2>
            <p className="text-lg text-[#64748b] mb-8">
              Find your insurance company below to file a claim or make a payment.
            </p>

            {/* Search */}
            <div className="max-w-md mx-auto">
              <div className="relative">
                <svg className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-[#94a3b8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search for your carrier..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="form-input"
                  style={{ paddingLeft: '48px' }}
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCarriers.map((carrier, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg card-hover">
                {/* Logo */}
                <div className="h-16 flex items-center justify-center mb-4">
                  <img
                    src={carrier.logo}
                    alt={`${carrier.name} logo`}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                <h3 className="text-lg font-bold text-[#0c2340] mb-3 text-center">{carrier.name}</h3>

                <div className="flex items-center justify-center gap-2 text-sm mb-4">
                  <svg className="w-4 h-4 text-[#64748b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href={`tel:${carrier.claimsPhone.replace(/-/g, '')}`} className="text-[#0d9488] hover:underline font-medium">
                    {carrier.claimsPhone}
                  </a>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={carrier.claimsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#0c2340] text-white text-sm font-semibold py-2.5 px-4 rounded-lg text-center hover:bg-[#1a3a5c] transition-colors"
                  >
                    File Claim
                  </a>
                  <a
                    href={carrier.payUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#c9a962] text-[#0c2340] text-sm font-semibold py-2.5 px-4 rounded-lg text-center hover:bg-[#b8954a] transition-colors"
                  >
                    Pay Bill
                  </a>
                </div>
              </div>
            ))}
          </div>

          {filteredCarriers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-[#64748b]">No carriers found. Try a different search term.</p>
            </div>
          )}

          {/* Not listed notice */}
          <div className="bg-white rounded-2xl p-8 mt-12 text-center border-2 border-[#c9a962]">
            <h3 className="text-xl font-bold text-[#0c2340] mb-2">Don&apos;t see your carrier?</h3>
            <p className="text-[#64748b] mb-4">
              Call The Insurance Center and we&apos;ll help you file your claim or make a payment.
            </p>
            <a href="tel:7067224818" className="btn-primary inline-flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call (706) 722-4818
            </a>
          </div>
        </div>
      </section>

      {/* Downloads Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="decorative-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-[#0c2340] mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
              Helpful <span className="gradient-text">Downloads</span>
            </h2>
            <p className="text-lg text-[#64748b]">
              Free resources to help you manage your insurance needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {downloads.map((download, index) => (
              <div key={index} className="bg-[#faf8f5] rounded-2xl p-6 text-center card-hover cursor-pointer">
                <div className="w-16 h-16 bg-[#0c2340] rounded-2xl flex items-center justify-center mx-auto mb-4 text-[#c9a962]">
                  {downloadIcons[index]}
                </div>
                <h3 className="font-bold text-[#0c2340] mb-2">{download.name}</h3>
                <p className="text-sm text-[#64748b] mb-4">{download.desc}</p>
                <span className="text-[#0d9488] font-semibold text-sm inline-flex items-center gap-1">
                  Download PDF
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default function ClaimsPage() {
  return (
    <ContactModalProvider>
      <ClaimsContent />
    </ContactModalProvider>
  );
}
