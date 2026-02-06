import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Date Ideas',
    short_name: 'Date Ideas',
    description: 'Discover simple, meaningful date ideas for couples.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#fff7f0',
    theme_color: '#d16347',
    icons: [
      {
        src: '/icon.svg',
        sizes: '48x48 72x72 96x96 128x128 192x192 256x256 384x384 512x512',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: '/icon.svg',
        sizes: '180x180',
        type: 'image/svg+xml',
      },
    ],
  }
}
