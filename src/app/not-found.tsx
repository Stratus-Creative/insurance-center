import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#fefdfb] via-[#faf8f5] to-[#f5f1eb] flex items-center justify-center px-6">
      <div className="text-center max-w-xl">
        {/* Shield Icon */}
        <div className="mx-auto w-32 h-32 mb-8 relative">
          <div className="absolute inset-0 bg-[#c9a962]/20 rounded-full blur-xl" />
          <div className="relative w-full h-full bg-gradient-to-br from-[#0c2340] to-[#1a3a5c] rounded-full flex items-center justify-center">
            <svg className="w-16 h-16 text-[#c9a962]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>

        {/* Error Code */}
        <h1 className="text-8xl font-bold text-[#0c2340] mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
          4<span className="text-[#c9a962]">0</span>4
        </h1>

        {/* Message */}
        <h2 className="text-2xl font-bold text-[#0c2340] mb-4" style={{ fontFamily: 'var(--font-playfair), Playfair Display, serif' }}>
          Page Not Found
        </h2>
        <p className="text-lg text-[#64748b] mb-8">
          Oops! Looks like you&apos;ve taken a wrong turn. The page you&apos;re looking for
          doesn&apos;t exist or has been moved.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="btn-primary inline-flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Return Home
          </Link>
          <Link
            href="/contact"
            className="btn-secondary inline-flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Contact Us
          </Link>
        </div>

        {/* Quick Links */}
        <div className="mt-12 pt-8 border-t border-[#e2e8f0]">
          <p className="text-sm text-[#94a3b8] mb-4">Looking for something specific?</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link href="/services" className="text-[#0d9488] hover:text-[#0c2340] transition-colors">
              Services
            </Link>
            <span className="text-[#e2e8f0]">|</span>
            <Link href="/about" className="text-[#0d9488] hover:text-[#0c2340] transition-colors">
              About Us
            </Link>
            <span className="text-[#e2e8f0]">|</span>
            <Link href="/claims" className="text-[#0d9488] hover:text-[#0c2340] transition-colors">
              Claims
            </Link>
            <span className="text-[#e2e8f0]">|</span>
            <Link href="/resources" className="text-[#0d9488] hover:text-[#0c2340] transition-colors">
              Resources
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
