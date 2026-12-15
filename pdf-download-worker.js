const pdfDirectory = new URL('pdf-files/', self.registration.scope).href;
const cacheName = 'pokemon-word-chain-pdf-v1';

self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const { request } = event;
  if ((request.method === 'GET' || request.method === 'HEAD') && request.url.startsWith(pdfDirectory)) {
    event.respondWith(servePdf(request));
  }
});

async function servePdf(request) {
  const url = new URL(request.url);
  const download = url.searchParams.has('download');
  url.search = '';
  const cached = await (await caches.open(cacheName)).match(url.href);
  if (!cached) {
    return new Response('게임 화면에서 PDF를 다시 만들어 주세요.', {
      status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' }
    });
  }
  const headers = new Headers(cached.headers);
  if (download) headers.set('Content-Disposition', headers.get('Content-Disposition').replace(/^inline/, 'attachment'));
  return new Response(request.method === 'HEAD' ? null : cached.body, { headers });
}
