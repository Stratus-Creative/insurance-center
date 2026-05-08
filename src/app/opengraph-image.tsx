import { ImageResponse } from 'next/og';

// Next.js convention: this generates /opengraph-image at build time and is
// referenced automatically in <meta property="og:image"> on every page that
// doesn't override it. Replaces the missing /og-image.jpg.

export const runtime = 'edge';
export const alt = "The Insurance Center — Augusta's Independent Insurance Agency Since 1960";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: 'linear-gradient(135deg, #0c2340 0%, #1a3a5c 100%)',
          color: '#fefcf8',
          padding: 80,
        }}
      >
        {/* Top: agency mark */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 22, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a962' }}>
          <span style={{ display: 'flex' }}>EST. 1960</span>
          <span style={{ width: 60, height: 1, background: '#c9a962' }} />
          <span style={{ display: 'flex' }}>Augusta · Georgia</span>
        </div>

        {/* Body */}
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center', marginTop: 20 }}>
          <div
            style={{
              display: 'flex',
              fontSize: 88,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: '-0.01em',
              fontFamily: '"Playfair Display", Georgia, serif',
              maxWidth: 980,
            }}
          >
            The&nbsp;<span style={{ color: '#c9a962', fontStyle: 'italic' }}>Insurance Center.</span>
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 30,
              marginTop: 28,
              opacity: 0.85,
              maxWidth: 920,
              lineHeight: 1.4,
              fontFamily: '"Inter", system-ui, sans-serif',
            }}
          >
            Independent insurance agency serving Augusta, GA and the Carolinas. Home, auto, life, and umbrella from 15+ top-rated carriers.
          </div>
        </div>

        {/* Bottom: CTA strip */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 28,
            borderTop: '1px solid rgba(201, 169, 98, 0.4)',
            fontSize: 22,
            fontFamily: '"Inter", system-ui, sans-serif',
          }}
        >
          <span style={{ display: 'flex', color: '#c9a962', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600 }}>
            706 · 722 · 4818
          </span>
          <span style={{ display: 'flex', opacity: 0.7 }}>the-insurance-center.com</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
