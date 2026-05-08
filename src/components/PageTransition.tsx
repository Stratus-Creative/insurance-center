'use client';

import { usePathname } from 'next/navigation';

/**
 * Re-keys its children by pathname so each client-side navigation runs the
 * fade-rise animation defined in globals.css. Honors prefers-reduced-motion.
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="page-transition-enter">
      {children}
    </div>
  );
}
