import type { MetadataRoute } from 'next'
import { STUDIO } from '@/content/site'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: STUDIO.name,
    short_name: STUDIO.shortName,
    description: STUDIO.description,
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#0B0A14',
    theme_color: '#0B0A14',
    categories: ['business', 'design', 'productivity'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'See the work', url: '/work' },
      { name: 'Start a project', url: '/contact' },
    ],
  }
}
