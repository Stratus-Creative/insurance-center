import type { Metadata } from 'next';

// /flows is an internal/dev visualization page — exclude from search and AI
// crawlers. The page itself is a client component, so we scope the noindex
// directive here at the route layout level.
export const metadata: Metadata = {
  title: 'Workflows (internal)',
  description: 'Internal workflow visualization for The Insurance Center.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
};

export default function FlowsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
