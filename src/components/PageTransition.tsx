'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Replays the fade-rise animation on every client-side navigation by
 * removing and re-adding the animation class with a forced reflow in
 * between. Does NOT use `key={pathname}` because that forces the entire
 * subtree (including any Header inside child pages) to unmount/remount,
 * which leaves a brief window where click handlers aren't attached and
 * occasional clicks get lost. This approach keeps the React tree stable
 * while still re-running the CSS animation.
 *
 * Honors prefers-reduced-motion via the CSS media query in globals.css.
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove('page-transition-enter');
    // Force a reflow so the animation actually re-plays.
    void el.offsetHeight;
    el.classList.add('page-transition-enter');
  }, [pathname]);

  return (
    <div ref={ref} className="page-transition-enter">
      {children}
    </div>
  );
}
