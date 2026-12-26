// Guarda la app en el celu para que abra sin internet. Con internet siempre trae la última versión.
const C='cuaderno-12',A=['./','index.html','config.js','dibujos.js','vendor/nube.js','vendor/qr.js','manifest.webmanifest','icons/192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),f=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(e.request.method!=='GET'||(u.origin!==location.origin&&!f))return;
  const red=()=>(f?fetch(e.request):fetch(e.request.url,{cache:'no-cache'})).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r});
  e.respondWith(f?caches.match(e.request).then(r=>r||red()):red().catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
