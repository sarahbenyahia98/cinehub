import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/manrope'
import '@fontsource/barlow-condensed/700.css'
import '@fontsource/barlow-condensed/800.css'
import './globals.css'
import Header from '@/components/Header'
import BottomNav from '@/components/BottomNav'
import Providers from '@/components/Providers'
import { RegisterSW } from '@/components/RegisterSW'

export const metadata: Metadata = {
  title: 'CineHub',
  description: 'Plateforme communautaire de découverte de films',
  appleWebApp: {
    capable: true,
    title: 'CineHub',
    statusBarStyle: 'black-translucent',
  },
  icons: {
    icon: '/icon-192x192.png',
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#1c1832',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className="flex min-h-screen flex-col bg-canvas font-sans text-slate-800 antialiased">
        <RegisterSW />
        <Providers>
          <Header />

          {/* pb-28 sur téléphone : laisse la place à la barre d'onglets du bas */}
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-28 md:px-6 md:pb-12">{children}</main>

          <footer className="hidden border-t border-slate-200 py-6 text-center text-sm text-slate-500 md:block">
            © 2026 CineHub · Découvrez, notez et partagez vos films
          </footer>

          <BottomNav />
        </Providers>
      </body>
    </html>
  )
}
