const CACHE_NAME = 'globe-gl-cache-v1'
const OFFLINE_MAP = new Map([
  ['https://raw.githubusercontent.com/vasturiano/globe.gl/master/example/datasets/cities.json', new URL('./data/cities.min.json', self.registration.scope).toString()],
  ['https://raw.githubusercontent.com/vasturiano/globe.gl/master/example/datasets/ne_110m_admin_0_countries.geojson', new URL('./data/countries.min.geojson', self.registration.scope).toString()]
])

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME)
    await cache.addAll(['.', './index.html'])
    self.skipWaiting()
  })())
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    self.clients.claim()
  })())
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  // Ignore non-GET, dev HMR, and cross-origin (except our dataset fallbacks)
  if (request.method !== 'GET') return
  if (url.protocol === 'ws:' || url.protocol === 'wss:') return

  event.respondWith((async () => {
    // Try network first
    try {
      const netResp = await fetch(request)
      // Cache a copy for same-origin GETs
      if (netResp.ok && url.origin === self.location.origin) {
        const cache = await caches.open(CACHE_NAME)
        cache.put(request, netResp.clone())
      }
      return netResp
    } catch (err) {
      // On failure, try cache
      const cache = await caches.open(CACHE_NAME)
      const cached = await cache.match(request)
      if (cached) return cached

      // Dataset fallback mapping for known external resources
      for (const [remote, local] of OFFLINE_MAP.entries()) {
        if (request.url === remote) {
          const localReq = new Request(local, { mode: 'same-origin' })
          const localResp = await cache.match(localReq) || await fetch(localReq).then(r => {
            if (r.ok) { cache.put(localReq, r.clone()) }
            return r
          }).catch(() => undefined)
          if (localResp) return localResp
        }
      }

      // Last resort: generic offline page if available
      const offline = await cache.match('./index.html')
      if (offline) return offline
      throw err
    }
  })())
})
