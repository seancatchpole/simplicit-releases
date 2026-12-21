const version = 'f9054bd4c4b5dae7bd70beae693fb5f5f3435e3b11687a530ea5d5fd908972c5';
const assets = ["app.webmanifest","assets/core-BL3NQqEA.js","assets/core-CSf8FaVs.js","assets/engine-protocol-BYn-Afd3.js","assets/engine-protocol-C7A4qyft.js","assets/event-BRvpqQoK.js","assets/fidget.worker-uHu8Yqj3.js","assets/field-slice.worker-S2bH4Fsr.js","assets/geometry.worker-BUzRT5ac.js","assets/index-BbzsXkaA.js","assets/index-CIuQ58Es.css","assets/lattice-check.worker-B4ge8G4r.js","assets/lattice-sampling.worker-Brc-x4mJ.js","assets/mesh-C4Fz4PgC.js","assets/mesh-Utl6Y0mw.js","assets/mesh-file.worker-BODiCe4S.js","assets/print-check.worker-DadKFDvi.js","assets/wasm-engine.worker-Uw2fpTdE.js","assets/webgpu-distance-BJOsBAay.wgsl","assets/webgpu-distance-JYNdy2bj.js","icon-192.png","icon-512.png","index.html","step.worker.js","vendor/OCCT-IMPORT-LICENSE.md","vendor/occt-import-js.js","vendor/occt-import-js.wasm","vendor/simplicit-engine-threads/simplicit_engine.d.ts","vendor/simplicit-engine-threads/simplicit_engine.js","vendor/simplicit-engine-threads/simplicit_engine_bg.wasm","vendor/simplicit-engine-threads/simplicit_engine_bg.wasm.d.ts","vendor/simplicit-engine-threads/snippets/wasm-bindgen-rayon-38edf6e439f6d70d/src/workerHelpers.js","vendor/simplicit-engine/simplicit_engine.d.ts","vendor/simplicit-engine/simplicit_engine.js","vendor/simplicit-engine/simplicit_engine_bg.wasm","vendor/simplicit-engine/simplicit_engine_bg.wasm.d.ts","vendor/three-LICENSE.txt","vendor/three-mesh-bvh-LICENSE.txt"];
const prefix = `simplicit:${self.registration.scope}:`;
const cacheName = prefix + version;
const urlFor = path => new URL(path, self.registration.scope).href;
const urls = new Set(assets.map(urlFor));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll([...urls].map(url => new Request(url, { cache: 'reload' })))));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key)))));
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const navigation = event.request.mode === 'navigate' && (url.href === urlFor('./') || url.href === urlFor('index.html'));
  if (!navigation && !urls.has(url.href)) return;
  event.respondWith(caches.open(cacheName).then(async cache =>
    isolated(await cache.match(navigation ? urlFor('index.html') : url.href) ?? await fetch(event.request))));
});

// Cross-origin isolation (COOP/COEP), which the Rust engine needs to run on several threads in the
// browser (src/wasm-engine.worker.js). GitHub Pages cannot send these headers, so this worker adds
// them to the app's own files; from the visit after it is installed, the page is isolated. The app
// loads nothing from other sites, so requiring same-origin resources costs nothing.
function isolated(response) {
  if (!response || response.status === 0 || response.type === 'opaque') return response;
  const headers = new Headers(response.headers);
  headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
  headers.set('Cross-Origin-Resource-Policy', 'same-origin');
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
