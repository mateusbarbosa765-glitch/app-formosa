/* Deixa o app abrir sem internet. Com internet, sempre busca a versão mais nova.
   As versões da Bíblia que a pessoa baixa ficam em outro espaço (formosa-biblia-1), controlado pela página. */
const APP='formosa-app-1',BIBLIA='formosa-biblia-1';
const BASE=['./','manifest.webmanifest',...['aneis','aurora','culto','dunas','luz','ondas','palco'].map(n=>`img/${n}.jpg`),'img/marca.png','img/nome.png','img/selo30.png','img/icone-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(APP).then(c=>c.addAll(BASE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('formosa-')&&n!==APP&&n!==BIBLIA).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/biblia/'))return;
 e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();e.waitUntil(caches.open(APP).then(k=>k.put(r.mode==='navigate'?'./':r,c)))}return x}).catch(async()=>await caches.match(r.mode==='navigate'?'./':r)||Response.error()));
});
