/* 덩어리숲 · çevrimdışı önbellek. Yeni sürüm yayınlarken VERSION'ı değiştirin. */
const VERSION='deongi-cn-v48';
const FILES=['./','index.html','app.js','sori.js','sinav.js','pron.js','tsc.js','hsk.js','gece.js','sula.js','kedi.js','manzara.js','cizgi.js','hava.js','evrim.js','ucus.js','icons.js','beijing.js','jump.js','char.js','config.js','manifest.webmanifest','icons/icon-192.png','logo.js','icons/icon-512.png','og-image.png','scenes.js','pencil.js','ads.js','fonts/deongi-title.woff','fonts/lora-italic.woff','fonts/nunito-latin.woff2','fonts/nunito-latin-ext.woff2','fonts/intro-kr.woff2','sfx/flip.wav',
 'data/hsk1.js','data/hsk2.js','data/hsk3.js','data/hsk4.js','data/hsk5.js','data/daily.js','data/tsc1.js','data/tsc4o.js','data/duoyin.js','data/hsk4x.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('deongi-cn-v')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Önce ağ, olmazsa önbellek: güncellemeler hemen görünür, internet yokken de çalışır.
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin||e.request.url.includes('/audio/')||e.request.url.includes('/voice/v2/')||e.request.url.includes('/p/a/')||e.request.url.includes('/music/'))return;
 // 덩이점프 그림: 주소의 ?v= 가 같으면 저장된 것을 바로 씀 (그림을 고치면 ?v= 를 꼭 올리기)
 const u=new URL(e.request.url);if(u.pathname.includes('/jump/')&&u.search){e.respondWith(caches.open('deongi-cn-jump').then(async c=>{const h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);if(r.ok){const k=r.clone();c.keys().then(ks=>Promise.all(ks.filter(q=>{const v=new URL(q.url);return v.pathname===u.pathname&&v.search!==u.search}).map(q=>c.delete(q)))).then(()=>c.put(e.request,k)).catch(()=>{})}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||Response.error())));return}
 // HTTP önbelleğini atla (GitHub Pages 10 dk önbellekliyor): her açılışta en yeni sürüm
 e.respondWith(fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}).then(r=>{const c=r.clone();caches.open(VERSION).then(x=>{if(r.ok)x.put(e.request,c)});return r.ok?r:caches.match(e.request,{ignoreSearch:true}).then(h=>h||r)}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
