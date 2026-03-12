import { ImageResponse } from 'next/og'

export const size = { width: 32, height: 32 }
export const contentType = 'image/png'

export default function IconLight() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#ffffff',
          borderRadius: 8,
        }}
      >
        <div
          style={{
            fontFamily: 'serif',
            fontSize: 24,
            fontWeight: 700,
            lineHeight: 1,
            color: '#111111',
            transform: 'translateY(1px)',
          }}
        >
          B
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
