'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Check if user has already accepted cookies
    const hasAccepted = localStorage.getItem('cookiesAccepted');
    if (!hasAccepted) {
      // Delay showing the banner slightly for better UX
      const timer = setTimeout(() => setShowBanner(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookiesAccepted', 'true');
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 max-w-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-[#e2e8f0] p-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-[#c9a962]/10 rounded-xl flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-[#c9a962]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-[#0c2340] mb-1">Cookie Notice</h4>
            <p className="text-sm text-[#64748b] mb-4">
              We use cookies to enhance your browsing experience and analyze site traffic.
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={acceptCookies}
                className="bg-[#0c2340] text-white text-sm font-semibold py-2 px-4 rounded-lg hover:bg-[#1a3a5c] transition-colors"
              >
                Accept
              </button>
              <Link
                href="/privacy"
                className="text-sm text-[#0d9488] hover:underline"
              >
                Learn more
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
