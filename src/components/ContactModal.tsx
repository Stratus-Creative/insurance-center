'use client';

import { useEffect, useState } from 'react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    bestTime: 'morning',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would send the callback request
    console.log('Callback requested:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
      setFormData({ name: '', phone: '', bestTime: 'morning' });
    }, 3000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#0c2340]/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full animate-fade-in-up overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#f1f5f9] hover:bg-[#e2e8f0] flex items-center justify-center transition-colors z-10"
          aria-label="Close modal"
        >
          <svg className="w-5 h-5 text-[#64748b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {!submitted ? (
          <>
            {/* Header */}
            <div className="bg-gradient-to-br from-[#0c2340] to-[#1a3a5c] p-8 text-center">
              <div className="w-16 h-16 bg-[#c9a962] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-[#0c2340]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
                Let&apos;s Talk Insurance
              </h3>
              <p className="text-[#94a3b8]">
                Choose how you&apos;d like to connect with our team
              </p>
            </div>

            {/* Content */}
            <div className="p-8">
              {/* Call Now - Primary Action */}
              <a
                href="tel:7067224818"
                className="flex items-center gap-4 p-4 bg-[#0d9488] hover:bg-[#0f766e] rounded-2xl text-white mb-4 transition-colors group"
              >
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div className="flex-grow">
                  <div className="font-bold text-lg">Call Us Now</div>
                  <div className="text-white/80 text-sm">(706) 722-4818</div>
                </div>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>

              {/* Divider */}
              <div className="flex items-center gap-4 my-6">
                <div className="flex-grow h-px bg-[#e2e8f0]" />
                <span className="text-sm text-[#94a3b8] font-medium">or request a callback</span>
                <div className="flex-grow h-px bg-[#e2e8f0]" />
              </div>

              {/* Callback Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="callback-name" className="block text-sm font-semibold text-[#334155] mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="callback-name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="form-input"
                    placeholder="John Smith"
                  />
                </div>

                <div>
                  <label htmlFor="callback-phone" className="block text-sm font-semibold text-[#334155] mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="callback-phone"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="form-input"
                    placeholder="(706) 555-0123"
                  />
                </div>

                <div>
                  <label htmlFor="callback-time" className="block text-sm font-semibold text-[#334155] mb-2">
                    Best Time to Call
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'morning', label: 'Morning', time: '9am-12pm' },
                      { id: 'afternoon', label: 'Afternoon', time: '12pm-3pm' },
                      { id: 'evening', label: 'Late Day', time: '3pm-5pm' },
                    ].map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, bestTime: option.id })}
                        className={`p-3 rounded-xl border-2 text-center transition-all ${
                          formData.bestTime === option.id
                            ? 'border-[#0d9488] bg-[#0d9488]/10'
                            : 'border-[#e2e8f0] hover:border-[#c9a962]/50'
                        }`}
                      >
                        <div className="text-sm font-semibold text-[#0c2340]">{option.label}</div>
                        <div className="text-xs text-[#64748b]">{option.time}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <button type="submit" className="w-full btn-gold text-lg mt-2">
                  Request Callback
                </button>
              </form>

              {/* Office Hours Note */}
              <p className="text-xs text-[#94a3b8] text-center mt-4">
                <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Office hours: Mon-Fri, 9:00 AM - 5:00 PM
              </p>
            </div>
          </>
        ) : (
          /* Success State */
          <div className="p-12 text-center">
            <div className="w-20 h-20 bg-[#0d9488]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-[#0d9488]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-[#0c2340] mb-2" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
              Callback Requested!
            </h3>
            <p className="text-[#64748b]">
              One of our insurance experts will call you during your preferred time.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
