const version = '0ac40a2dd4a7ddb93d99f324925f17cc08511af9d01bf03500f5c19350776b12';
const assets = ["app.webmanifest","assets/core-BL3NQqEA.js","assets/core-CSf8FaVs.js","assets/engine-protocol-BYn-Afd3.js","assets/engine-protocol-C7A4qyft.js","assets/event-BRvpqQoK.js","assets/fidget.worker-uHu8Yqj3.js","assets/geometry.worker-CxL5AhBy.js","assets/helvetiker_bold.typeface-BUlyMz0-.js","assets/helvetiker_regular.typeface-BqVVNxEC.js","assets/index-Cgl2cWx9.css","assets/index-DOEj5nxf.js","assets/lattice-sampling.worker-Brc-x4mJ.js","assets/mesh-B-yKzJ_-.js","assets/mesh-DG-3K0i1.js","assets/mesh-file.worker-BJI0yhWg.js","assets/print-check.worker-D67XrdL0.js","assets/sketch-editor-C-RMDnej.js","assets/view-tools-CidepXR0.js","assets/view-tools-CmfQHOja.css","assets/wasm-engine.worker-CUahKez_.js","assets/webgpu-distance-BJOsBAay.wgsl","assets/webgpu-distance-JYNdy2bj.js","icon-192.png","icon-512.png","index.html","step.worker.js","vendor/OCCT-IMPORT-LICENSE.md","vendor/occt-import-js.js","vendor/occt-import-js.wasm","vendor/simplicit-engine-threads/simplicit_engine.d.ts","vendor/simplicit-engine-threads/simplicit_engine.js","vendor/simplicit-engine-threads/simplicit_engine_bg.wasm","vendor/simplicit-engine-threads/simplicit_engine_bg.wasm.d.ts","vendor/simplicit-engine-threads/snippets/wasm-bindgen-rayon-38edf6e439f6d70d/src/workerHelpers.js","vendor/simplicit-engine/simplicit_engine.d.ts","vendor/simplicit-engine/simplicit_engine.js","vendor/simplicit-engine/simplicit_engine_bg.wasm","vendor/simplicit-engine/simplicit_engine_bg.wasm.d.ts","vendor/three-LICENSE.txt","vendor/three-fonts-LICENSE.txt","vendor/three-mesh-bvh-LICENSE.txt"];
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
