const C='cuadrante-v74',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','pdf-lib.min.js','form-vacaciones.pdf','form-fs.pdf','form-ap.pdf'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
/* primero la red (la página siempre se revalida con el servidor, sin la caché del navegador); sin red, la copia guardada */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url),mio=u.origin===location.origin,pag=e.request.mode==='navigate'||/\.html$|\/$/.test(u.pathname);
  const red=mio&&pag?fetch(u.origin+u.pathname,{cache:'no-cache'}):fetch(e.request);
  e.respondWith(red.then(r=>{if(mio&&r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(u.origin+u.pathname,cp))}return r}).catch(()=>caches.match(mio?u.origin+u.pathname:e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
