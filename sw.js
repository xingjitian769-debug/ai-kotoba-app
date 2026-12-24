// 一度開いたあとは、保存したファイルで動く（オフライン対応）。
// ファイルを変えたら VERSION も変えること。新しい版は、アプリを閉じて開き直すと使われる。
const VERSION='ai-kotoba-3e58920cd8',FILES=["./", "manifest.webmanifest", "vectors.json", "play.json", "icon-192.png", "icon-512.png", "icon-maskable.png", "apple-touch-icon.png", "fonts/Regular.woff2", "fonts/Bold.woff2", "fonts/Black.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ai-kotoba-')&&n!==VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(caches.open(VERSION).then(async c=>(await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true}))||fetch(e.request)))});
