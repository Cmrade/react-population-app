// public/service-worker.js
const CACHE_NAME = 'app-v1';
const API_CACHE_NAME = 'api-v1';

const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  '/logo192.png',
  '/logo512.png',
  '/favicon.ico',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME && cacheName !== API_CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  
  // API запросы - network first, fallback to cache
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      caches.open(API_CACHE_NAME).then((cache) => {
        return fetch(event.request)
          .then((response) => {
            // Клонируем response чтобы использовать его дважды
            const clonedResponse = response.clone();
            
            // Кэшируем только успешные ответы
            if (response.status === 200) {
              cache.put(event.request, clonedResponse);
            }
            return response;
          })
          .catch(() => {
            // При ошибке сети, пытаемся получить из кэша
            return cache.match(event.request);
          });
      })
    );
    return;
  }
  
  // Для статических ресурсов - cache first
  if (url.pathname.startsWith('/static/') || 
      url.pathname.endsWith('.js') || 
      url.pathname.endsWith('.css') ||
      url.pathname.endsWith('.png') ||
      url.pathname.endsWith('.jpg') ||
      url.pathname.endsWith('.svg')) {
    event.respondWith(
      caches.match(event.request)
        .then((response) => response || fetch(event.request))
    );
    return;
  }
  
  // Для всех остальных - network first
  event.respondWith(
    fetch(event.request)
      .catch(() => caches.match(event.request))
  );
});