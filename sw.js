// Bump CACHE_NAME on every deployment that changes cached files.
const CACHE_NAME = 'ds-pocket-v5';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './app.js',
  './services/storage.js',
  './services/learning-engine.js',
  './services/python-runtime.js',
  './services/pyodide-worker.js',
  './modules/datasets.js',
  './modules/projects.js',
  './modules/curriculum-registry.js',
  './modules/python-foundation/phase1.js',
  './modules/eda/phase2.js',
  './modules/statistics/phase3.js',
  './modules/data-preparation/phase4.js',
  './modules/supervised-ml/phase5.js',
  './modules/unsupervised-ml/phase6.js',
  './modules/advanced-ml/phase7.js',
  './components/simulators.js',
  './components/quiz.js',
  './components/playground.js',
  './components/dashboard.js',
  './components/learning-path.js',
  './components/lesson-viewer.js',
  './components/projects-view.js',
  './components/progress-view.js',
  './components/settings-view.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

// Network-first: a new deployment is picked up on the next load, while the
// cache keeps the app usable offline. Same-origin and CDN files are both
// cached after a successful fetch (Pyodide/Chart.js/KaTeX work offline once seen).
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches.match(e.request).then((hit) => hit || (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))
      )
  );
});
