const V='ac-v7',F=['./','index.html','manifest.json','icon.png','exceljs.min.js','html2canvas.min.js','jspdf.umd.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const p=new URL(e.request.url).pathname,nav=e.request.mode==='navigate'||p.endsWith('/index.html')||p.endsWith('/');
 e.respondWith(nav?fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(V).then(k=>k.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))):caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
