// Chapitre 3 : Service Worker de CineHub
const CACHE = 'cinehub-v1'
const PRECACHE = ['/offline.html', '/icon-192x192.png', '/icon-512x512.png']

// install : on prépare le cache minimal (page hors ligne + icônes)
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)))
  self.skipWaiting()
})

// activate : on supprime les anciennes versions du cache
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  const url = new URL(request.url)

  // On ne touche qu'aux requêtes GET de notre propre site
  if (request.method !== 'GET' || url.origin !== self.location.origin) return

  // Jamais de cache pour l'API (session, connexion) : données privées
  if (url.pathname.startsWith('/api/')) return

  // Navigations (pages) : Network First → page hors ligne si pas de réseau
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.match('/offline.html')))
    return
  }

  // Fichiers statiques versionnés de Next.js et icônes : Cache First
  if (url.pathname.startsWith('/_next/static/') || url.pathname.startsWith('/icon-')) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ??
          fetch(request).then((response) => {
            if (response.ok) {
              const copy = response.clone()
              caches.open(CACHE).then((cache) => cache.put(request, copy))
            }
            return response
          })
      )
    )
  }
})
