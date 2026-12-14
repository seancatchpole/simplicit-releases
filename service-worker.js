const version = '6f5463be7319590f2ef3bb5b2251e76c6f6a1a550572b87585f95700a989832d';
const assets = ["app.webmanifest","assets/MeshBVH-BT3scuak.js","assets/core-BL3NQqEA.js","assets/core-CSf8FaVs.js","assets/engine-protocol-B1M_CQ7J.js","assets/engine-protocol-PWyBMLTu.js","assets/event-BRvpqQoK.js","assets/fidget.worker-uHu8Yqj3.js","assets/geometry.worker-C9P4Eav9.js","assets/index-B8ePb10O.js","assets/index-BcGFOeOG.css","assets/lattice-sampling.worker-DQ_yq5WG.js","assets/mesh-DDY_kIOQ.js","assets/mesh-file.worker-BFgQAY9H.js","assets/mesh-qfSw_KGT.js","assets/topology-BOGW3JWJ.js","assets/topology-BOlA8jsj.js","assets/webgpu-collapse-Do24eXeW.js","assets/webgpu-collapse-G6Lat7Mh.js","assets/webgpu-distance-BD1RYk49.js","assets/webgpu-distance-BJOsBAay.wgsl","assets/webgpu-distance-Dle1Y2i6.js","assets/webgpu-mesh-tolerance-BbMxm79D.js","assets/webgpu-mesh-tolerance-C5BMEDSN.js","assets/webgpu-surface-Co8thwJH.wgsl","assets/webgpu-tolerance-build-BpYqEB5r.js","icon-192.png","icon-512.png","index.html","step.worker.js","vendor/OCCT-IMPORT-LICENSE.md","vendor/occt-import-js.js","vendor/occt-import-js.wasm","vendor/three-LICENSE.txt","vendor/three-mesh-bvh-LICENSE.txt"];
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
    await cache.match(navigation ? urlFor('index.html') : url.href) ?? fetch(event.request)));
});
