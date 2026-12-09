'use client'

import { useEffect } from 'react'

// Chapitre 3 : enregistrement du Service Worker côté client
export function RegisterSW() {
  useEffect(() => {
    // Uniquement en production : en développement, le cache gênerait le rechargement à chaud
    if (process.env.NODE_ENV !== 'production') return

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js', { scope: '/' })
    }
  }, [])

  return null
}
