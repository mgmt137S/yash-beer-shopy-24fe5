const SW_VERSION='yash-beer-shop-shell-v1';
self.addEventListener('install',event=>{self.skipWaiting()});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('yash-beer-shop-')&&k!==SW_VERSION).map(k=>caches.delete(k)));await self.clients.claim()})())});
// Intentionally no offline/API caching: stock, prices, sales and authentication always require the live backend.
