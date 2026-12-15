const pdfDownloadCache = 'pokemon-word-chain-pdf-v1';
const pdfDownloadWorker = new URL('pdf-download-worker.js', document.baseURI).href;
const pdfDownloadReady = preparePdfDownloadWorker();

async function preparePdfDownloadWorker() {
  try {
    if (!navigator.serviceWorker || !window.caches) return false;
    const workers = navigator.serviceWorker;
    await workers.register(pdfDownloadWorker);
    if (workers.controller?.scriptURL === pdfDownloadWorker) return true;
    return await new Promise(resolve => {
      function finished(event) {
        if (event && workers.controller?.scriptURL !== pdfDownloadWorker) return;
        clearTimeout(timer);
        workers.removeEventListener('controllerchange', finished);
        resolve(workers.controller?.scriptURL === pdfDownloadWorker);
      }
      const timer = setTimeout(finished, 1500);
      workers.addEventListener('controllerchange', finished);
      if (workers.controller?.scriptURL === pdfDownloadWorker) finished();
    });
  } catch {
    return false;
  }
}

async function stagePdfDownload(blob, name) {
  const controlled = navigator.serviceWorker?.controller?.scriptURL === pdfDownloadWorker;
  if (!controlled && !await Promise.race([pdfDownloadReady, new Promise(resolve => setTimeout(() => resolve(false), 1800))])) return null;
  try {
    const cache = await caches.open(pdfDownloadCache);
    const now = Date.now();
    const url = new URL(`pdf-files/${now}-${crypto.randomUUID()}/${encodeURIComponent(name)}`, document.baseURI);
    await cache.put(url.href, new Response(blob, { headers: {
      'Content-Type': 'application/pdf',
      'Content-Length': String(blob.size),
      'Content-Disposition': `inline; filename="word-chain.pdf"; filename*=UTF-8''${encodeURIComponent(name)}`,
      'Cache-Control': 'no-store'
    } }));
    // Keep files available for the browser viewer independently of the game tab.
    cache.keys().then(requests => Promise.all(requests.map(request => {
      const created = Number(new URL(request.url).pathname.split('/').at(-2).split('-')[0]);
      if (created < now - 24 * 60 * 60 * 1000) return cache.delete(request);
    }))).catch(() => {});
    return { open: url.href, download: `${url.href}?download=1` };
  } catch {
    return null;
  }
}
