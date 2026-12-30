// 离线用：先看手机里存好的，没有才上网
const C='gra-files',SHELL='gra-shell-c7bdfb50',F=['./','index.html','map.js','data.js','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(SHELL).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('gra-shell-')&&n!=SHELL).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||!q.url.startsWith(self.registration.scope))return;e.respondWith((async()=>{
  const nav=q.mode=='navigate';
  const r=await(await caches.open(SHELL)).match(nav?'index.html':q.url,{ignoreSearch:true})||await(await caches.open(C)).match(q.url);
  if(!r)return fetch(q);
  const g=/bytes=(\d+)-(\d*)/.exec(q.headers.get('range')||'');if(!g)return r;
  const b=await r.blob(),s=+g[1],n=g[2]?Math.min(+g[2],b.size-1):b.size-1;
  return new Response(b.slice(s,n+1),{status:206,headers:{'content-type':r.headers.get('content-type')||'audio/mpeg','content-length':n-s+1,'content-range':`bytes ${s}-${n}/${b.size}`,'accept-ranges':'bytes'}});
})())});
