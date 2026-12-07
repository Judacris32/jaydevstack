import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const alt = 'JayDev Stack, websites that win you clients'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** Share preview for links to the site on WhatsApp, LinkedIn, X and elsewhere. */
const font = (weight: number) =>
  readFile(join(process.cwd(), `node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-${weight}-normal.woff`))

export default async function OpengraphImage() {
  const [bold, medium] = await Promise.all([font(800), font(500)])
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: 'linear-gradient(160deg, #0B0A14 0%, #14121F 55%, #2A1408 100%)',
          color: '#FFF4EC',
          fontFamily: 'Jakarta',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <svg width="112" height="88" viewBox="240 284 802 632">
            <rect x="489" y="292" width="108" height="108" fill="#FF6A00" />
            <path fill="#FFF4EC" d="M489 428H597V735A173 173 0 0 1 424 908A176 176 0 0 1 248 732V720H356V732A68 68 0 0 0 424 800A65 65 0 0 0 489 735Z" />
            <path fill="#FFF4EC" d="M625 292H725A308 308 0 0 1 725 908H625V800H725A200 200 0 0 0 725 400H625Z" />
            <g fill="none" stroke="#FF6A00" strokeWidth="20">
              <path d="M743 566L711 600L743 634" />
              <path d="M793 548L773 652" />
              <path d="M823 566L855 600L823 634" />
            </g>
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', fontSize: 46, fontWeight: 800, letterSpacing: -1.5 }}>
              JayDev
              <div style={{ width: 11, height: 11, background: '#FF6A00', marginLeft: 3, marginBottom: 11 }} />
            </div>
            <div style={{ fontSize: 18, letterSpacing: 7, opacity: 0.6 }}>STACK</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 82, fontWeight: 800, letterSpacing: -3, lineHeight: 1.02, display: 'flex', flexWrap: 'wrap' }}>
            <span>Websites that</span>
            <span style={{ color: '#FF9E5E', margin: '0 20px' }}>win</span>
            <span>you clients.</span>
          </div>
          <div style={{ marginTop: 22, fontSize: 30, opacity: 0.72, fontWeight: 500 }}>Premium websites, online stores and web apps. Made for phones first.</div>
        </div>
        <div style={{ display: 'flex', height: 8, width: '100%', borderRadius: 8, background: 'linear-gradient(90deg,#FF6A00,#FF9E5E,#C9B6FF,#7C3AED)' }} />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Jakarta', data: bold, weight: 800, style: 'normal' },
        { name: 'Jakarta', data: medium, weight: 500, style: 'normal' },
      ],
    },
  )
}
