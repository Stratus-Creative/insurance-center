import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0c2340 0%, #1a3a5c 100%)',
          color: '#c9a962',
          padding: 18,
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 110,
            fontWeight: 700,
            fontFamily: '"Playfair Display", Georgia, serif',
            fontStyle: 'italic',
            letterSpacing: '-0.04em',
            lineHeight: 1,
          }}
        >
          T
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 13,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#c9a962',
            marginTop: 4,
            fontFamily: '"Inter", system-ui, sans-serif',
            fontWeight: 600,
          }}
        >
          Est. 1960
        </div>
      </div>
    ),
    { ...size },
  );
}
