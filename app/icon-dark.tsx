import { ImageResponse } from 'next/og'

export const size = { width: 32, height: 32 }
export const contentType = 'image/png'

export default function IconDark() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0b0b0c',
          borderRadius: 8,
        }}
      >
        <div
          style={{
            fontFamily: 'serif',
            fontSize: 24,
            fontWeight: 700,
            lineHeight: 1,
            color: '#ffffff',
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
