import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Dr. Amrit Koirala — Consultant Diagnostic & Interventional Radiologist';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#fdfcf9',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '70px',
          position: 'relative',
          fontFamily: 'serif',
        }}
      >
        {/* Top bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 48, height: 1, background: '#b88a32' }} />
          <span
            style={{
              fontSize: 18,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#283f68',
            }}
          >
            Consultant · Interventional Radiologist
          </span>
        </div>

        {/* Main */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontSize: 120,
              lineHeight: 1,
              color: '#0e1d3a',
              letterSpacing: '-0.04em',
              fontWeight: 600,
            }}
          >
            Dr. Amrit Koirala
          </div>
          <div
            style={{
              fontSize: 36,
              color: '#5f83b5',
              marginTop: 16,
              fontStyle: 'italic',
              fontWeight: 300,
            }}
          >
            MBBS · MD · FBIR
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            borderTop: '1px solid #c4d2e6',
            paddingTop: 30,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span
              style={{
                fontSize: 14,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#5f83b5',
              }}
            >
              Special Interest
            </span>
            <span style={{ fontSize: 28, color: '#0e1d3a', marginTop: 6 }}>
              Interventional Oncology
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 16, color: '#b88a32', letterSpacing: '0.05em' }}>NMC</span>
            <span style={{ fontSize: 24, color: '#0e1d3a', fontFamily: 'monospace' }}>7738</span>
          </div>
        </div>

        {/* Decorative gold mark */}
        <div
          style={{
            position: 'absolute',
            top: 70,
            right: 70,
            width: 12,
            height: 12,
            background: '#b88a32',
          }}
        />
      </div>
    ),
    { ...size }
  );
}
