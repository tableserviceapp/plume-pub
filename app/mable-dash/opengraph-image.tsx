import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';
export const alt = "Mable's Sausage Dash — a free game from the Plume of Feathers";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: '80px',
          background:
            'radial-gradient(circle at 50% 20%, #84303B 0%, #6E1A26 45%, #2A0A12 100%)',
          color: '#F4EEE2',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            fontSize: 24,
            letterSpacing: 6,
            textTransform: 'uppercase',
            color: '#D9B26A',
            marginBottom: 24,
          }}
        >
          A free game from the Plume of Feathers
        </div>
        <div style={{ fontSize: 96, fontWeight: 800, lineHeight: 1 }}>
          Mable&apos;s
        </div>
        <div style={{ fontSize: 96, fontWeight: 800, lineHeight: 1, color: '#D9B26A' }}>
          Sausage Dash
        </div>
      </div>
    ),
    { ...size }
  );
}
