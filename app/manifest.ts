import type { MetadataRoute } from 'next'

// Chapitre 3 : le Web App Manifest (identité + installation de la PWA)
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'CineHub',
    short_name: 'CineHub',
    description: 'Plateforme communautaire de découverte de films',
    start_url: '/',
    display: 'standalone',
    orientation: 'portrait',
    theme_color: '#1c1832',
    background_color: '#1c1832',
    lang: 'fr',
    icons: [
      { src: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512x512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
