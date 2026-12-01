self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', () => self.clients.claim())

self.addEventListener('push', function(event) {
  const data = event.data ? event.data.json() : {}
  event.waitUntil(
    self.registration.showNotification(data.title || 'SoulSync AI 😊', {
      body: data.body || 'How are you feeling today?',
      icon: '/SoulSyncAI.png',
      badge: '/SoulSyncAI.png',
      vibrate: [100, 50, 100],
      data: { url: data.url || '/' }
    })
  )
})

self.addEventListener('notificationclick', function(event) {
  event.notification.close()
  event.waitUntil(clients.openWindow(event.notification.data.url))
})