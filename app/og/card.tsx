import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

const assets = join(process.cwd(), 'app', 'og')
const reflections = readFileSync(join(assets, 'reflections.png')).toString('base64')
const cormorant = readFileSync(join(assets, 'fonts/cormorant-garamond-latin-700-normal.woff'))
const plex = readFileSync(join(assets, 'fonts/ibm-plex-sans-latin-400-normal.woff'))

export function shareCard(title: string, publishedAt?: string) {
  const date = publishedAt && new Date(publishedAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  })
  // Let long titles wrap instead of shrinking the type below 60px.
  const fontSize = Math.max(60, Math.min(96, Math.floor(2100 / title.length)))

  return new ImageResponse(
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      width: '100%', height: '100%',
      backgroundColor: '#faf6ed', fontFamily: 'Cormorant Garamond', color: '#000000',
    }}>
      <img
        src={`data:image/png;base64,${reflections}`}
        style={{ position: 'absolute', top: 0, left: 0 }}
        width={1200}
        height={630}
        alt=""
      />
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', height: title.length > 36 ? 460 : 512, width: 1140,
      }}>
        <div style={{
          fontSize, fontWeight: 700,
          lineHeight: 1.12, textAlign: 'center',
          maxWidth: '100%',
        }}>
          {title}
        </div>
        <div style={{ fontSize: 30, marginTop: 23, color: '#525252', fontFamily: 'Plex' }}>
          {date ? `Sarthak Mangla · ${date}` : 'sarthakmangla.com'}
        </div>
      </div>
    </div>,
    {
      width: 1200, height: 630,
      fonts: [
        { name: 'Cormorant Garamond', data: cormorant, weight: 700, style: 'normal' },
        { name: 'Plex', data: plex, style: 'normal' },
      ],
    }
  )
}
