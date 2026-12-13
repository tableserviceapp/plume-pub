import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const runtime = 'nodejs';
export const alt =
  'The Plume of Feathers, Ickleford — a proper pub in a proper village';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  let logoSrc = '';
  try {
    const buf = await readFile(join(process.cwd(), 'public/images/logo.jpg'));
    logoSrc = `data:image/jpeg;base64,${buf.toString('base64')}`;
  } catch {
    logoSrc = '';
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background:
            'radial-gradient(circle at 70% 20%, #84303B 0%, #6E1A26 45%, #2A0A12 100%)',
          color: '#F4EEE2',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            marginBottom: 40,
          }}
        >
          {logoSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logoSrc}
              alt=""
              width={96}
              height={96}
              style={{ borderRadius: 999, background: '#fff' }}
            />
          ) : null}
          <div
            style={{
              fontSize: 26,
              letterSpacing: 6,
              textTransform: 'uppercase',
              color: '#D9B26A',
            }}
          >
            Ickleford · Est. c.1762
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <div style={{ fontSize: 108, fontWeight: 800 }}>A proper pub.</div>
          <div
            style={{
              fontSize: 108,
              fontWeight: 700,
              fontStyle: 'italic',
              color: '#D9B26A',
            }}
          >
            In a proper village.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
