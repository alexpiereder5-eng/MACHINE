const CACHE='machine-rc1-cloud-20261230-1';
const ASSETS=["./", "./index.html", "./styles.css", "./app.js", "./model.js", "./sync.js", "./config.js", "./manifest.webmanifest", "./assets/LUCIDE-LICENSE.txt", "./assets/MEDIA-LICENSES.md", "./assets/SUPABASE-LICENSE.txt", "./assets/curl-1.png", "./assets/curl-2.png", "./assets/hammer-1.png", "./assets/hammer-2.png", "./assets/icon-192.png", "./assets/icon-512.png", "./assets/lat-1.png", "./assets/lateral-1.png", "./assets/lateral-2.png", "./assets/legcurl-1.png", "./assets/legcurl-2.png", "./assets/legpress-1.png", "./assets/lucide.min.js", "./assets/media.js", "./assets/plank-1.png", "./assets/plank-2.png", "./assets/supabase.js"];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('machine-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const allowed=new Set(ASSETS.map(a=>new URL(a,self.registration.scope).href));
self.addEventListener('fetch',event=>{const r=event.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
 if(r.mode==='navigate'){event.respondWith(fetch(r).catch(()=>caches.match(new URL('./index.html',self.registration.scope).href)));return;}
 if(!allowed.has(r.url))return;
 event.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();event.waitUntil(caches.open(CACHE).then(c=>c.put(r,copy)));}return res;}).catch(()=>caches.match(r).then(x=>x||Response.error())));
});
