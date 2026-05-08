import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Contact The Insurance Center — Augusta, Georgia';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function ContactOpengraphImage() {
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
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 22, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9a962' }}>
          <span style={{ display: 'flex' }}>The Insurance Center</span>
          <span style={{ width: 60, height: 1, background: '#c9a962' }} />
          <span style={{ display: 'flex' }}>Contact</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center', marginTop: 20 }}>
          <div
            style={{
              display: 'flex',
              fontSize: 84,
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: '-0.01em',
              fontFamily: '"Playfair Display", Georgia, serif',
              maxWidth: 1000,
            }}
          >
            Talk to a&nbsp;<span style={{ color: '#c9a962', fontStyle: 'italic' }}>real person.</span>
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 28,
              marginTop: 26,
              opacity: 0.85,
              maxWidth: 920,
              lineHeight: 1.45,
              fontFamily: '"Inter", system-ui, sans-serif',
            }}
          >
            1499 Ellis St, Augusta GA · Mon–Fri 9–5 · Independent agents since 1960.
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 24,
              marginTop: 36,
            }}
          >
            <span
              style={{
                display: 'flex',
                background: '#c9a962',
                color: '#0c2340',
                padding: '14px 28px',
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: '0.05em',
                fontFamily: '"Inter", system-ui, sans-serif',
              }}
            >
              📞 706 · 722 · 4818
            </span>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            paddingTop: 28,
            borderTop: '1px solid rgba(201, 169, 98, 0.4)',
            fontSize: 22,
            fontFamily: '"Inter", system-ui, sans-serif',
            opacity: 0.7,
          }}
        >
          <span style={{ display: 'flex' }}>the-insurance-center.com</span>
          <span style={{ display: 'flex' }}>Augusta · Evans · Martinez · Macon · Columbia · Greenville</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
