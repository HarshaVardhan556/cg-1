import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #4F6EF7 0%, #06B6D4 100%)',
          padding: '80px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
            marginBottom: '40px',
          }}
        >
          <div
            style={{
              width: '80px',
              height: '80px',
              background: 'white',
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '48px',
              fontWeight: '900',
              color: '#4F6EF7',
              boxShadow: '0 12px 32px rgba(0,0,0,0.15)',
            }}
          >
            C
          </div>
          <span
            style={{
              fontSize: '84px',
              fontWeight: '900',
              color: 'white',
              letterSpacing: '-2px',
            }}
          >
            Cognera
          </span>
        </div>
        
        <h1
          style={{
            fontSize: '48px',
            fontWeight: 'bold',
            color: 'white',
            textAlign: 'center',
            maxWidth: '900px',
            lineHeight: '1.2',
            textShadow: '0 4px 16px rgba(0,0,0,0.1)',
            opacity: '0.95',
          }}
        >
          Privacy-First Behavioral Intelligence
        </h1>
        
        <div
          style={{
            marginTop: '48px',
            padding: '12px 32px',
            background: 'rgba(255,255,255,0.15)',
            borderRadius: '100px',
            border: '1px solid rgba(255,255,255,0.2)',
            fontSize: '24px',
            fontWeight: 'bold',
            color: 'rgba(255,255,255,0.9)',
            letterSpacing: '1px',
          }}
        >
          cogneradatalabs.com
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
