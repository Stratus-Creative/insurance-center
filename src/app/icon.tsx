import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0c2340',
          color: '#c9a962',
          fontSize: 22,
          fontWeight: 700,
          fontFamily: '"Playfair Display", Georgia, serif',
          fontStyle: 'italic',
          letterSpacing: '-0.04em',
        }}
      >
        T
      </div>
    ),
    { ...size },
  );
}
