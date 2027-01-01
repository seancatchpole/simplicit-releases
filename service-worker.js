const version = 'f367c85203ea93dac8f0858ffbd24101652899c21155f7a8b350c084aaee7cb5';
const assets = ["app.webmanifest","assets/MeshBVH-Bo_6dQEn.js","assets/beam-graph-Ct2prkUs.js","assets/cad-work.worker-Bd5m7sGQ.js","assets/core-BL3NQqEA.js","assets/core-CSf8FaVs.js","assets/engine-protocol-BYn-Afd3.js","assets/engine-protocol-C7A4qyft.js","assets/event-BRvpqQoK.js","assets/face-graph-DzmM28Bn.js","assets/face-graph-HGU23a0Q.js","assets/face-graph.worker-BNcbltQJ.js","assets/face-lattice-D_WJzRtO.js","assets/face-lattice-Dy6SWqlx.js","assets/fidget.worker-CtX8NcnW.js","assets/geometry.worker-BNQhcYNS.js","assets/helvetiker_bold.typeface-BUlyMz0-.js","assets/helvetiker_regular.typeface-BqVVNxEC.js","assets/index-CJSP7El5.js","assets/index-mE4376D5.css","assets/lattice-sampling.worker-Brc-x4mJ.js","assets/mesh-BHWgWTFh.js","assets/mesh-C7nUIOt1.js","assets/mesh-file.worker-DbirjDtn.js","assets/print-check.worker-D67XrdL0.js","assets/sketch-editor-C-RMDnej.js","assets/surface-patterns.worker-AZ3DrNxe.js","assets/view-tools-CidepXR0.js","assets/view-tools-CmfQHOja.css","assets/wasm-engine.worker-D38VXyNv.js","assets/webgpu-distance-BJOsBAay.wgsl","assets/webgpu-distance-JYNdy2bj.js","icon-192.png","icon-512.png","index.html","step.worker.js","vendor/OCCT-IMPORT-LICENSE.md","vendor/occt-import-js.js","vendor/occt-import-js.wasm","vendor/simplicit-engine-threads/simplicit_engine.d.ts","vendor/simplicit-engine-threads/simplicit_engine.js","vendor/simplicit-engine-threads/simplicit_engine_bg.wasm","vendor/simplicit-engine-threads/simplicit_engine_bg.wasm.d.ts","vendor/simplicit-engine-threads/snippets/wasm-bindgen-rayon-38edf6e439f6d70d/src/workerHelpers.js","vendor/simplicit-engine/simplicit_engine.d.ts","vendor/simplicit-engine/simplicit_engine.js","vendor/simplicit-engine/simplicit_engine_bg.wasm","vendor/simplicit-engine/simplicit_engine_bg.wasm.d.ts","vendor/three-LICENSE.txt","vendor/three-fonts-LICENSE.txt","vendor/three-mesh-bvh-LICENSE.txt"];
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
