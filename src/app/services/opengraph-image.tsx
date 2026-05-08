import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Insurance Services — Home, Auto, Life, Umbrella';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function ServicesOpengraphImage() {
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
          <span style={{ display: 'flex' }}>Services</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center', marginTop: 20 }}>
          <div
            style={{
              display: 'flex',
              fontSize: 92,
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: '-0.01em',
              fontFamily: '"Playfair Display", Georgia, serif',
              maxWidth: 1000,
            }}
          >
            Coverage that&nbsp;<span style={{ color: '#c9a962', fontStyle: 'italic' }}>fits.</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 36 }}>
            {['Home', 'Auto', 'Life', 'Umbrella', 'Business', 'Flood'].map((s) => (
              <span
                key={s}
                style={{
                  display: 'flex',
                  padding: '10px 22px',
                  border: '1px solid rgba(201, 169, 98, 0.4)',
                  fontSize: 22,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  fontFamily: '"Inter", system-ui, sans-serif',
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>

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
            15+ top carriers
          </span>
          <span style={{ display: 'flex', opacity: 0.7 }}>706 · 722 · 4818</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
