// Duo 2600 offline cache: the page and its emulator files load from here once installed.
const CACHE='duo2600-v3',FILES=['./','index.html','vcs-core.js','coleco-core.js','coleco-bios.js','pdf.min.js','pdf.worker.min.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  // opening the app always asks GitHub for the newest page, not a copy the browser saved a few minutes ago
  const ask=e.request.mode==='navigate'?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request);
  e.respondWith(ask.then(r=>{if(r.ok&&(new URL(e.request.url).origin===location.origin||/fonts\.(googleapis|gstatic)\.com/.test(e.request.url))){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
