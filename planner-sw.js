/* Offline application shell. Never cache auth, cloud APIs or relay requests. */
const CACHE='cozy-planner-18fd78541a55';const PRECACHE=["./phone.html","./phone.webmanifest","./apple-touch-icon.png","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/main-DZT0S-82.js","./assets/phone-0oJTtipr.css","./assets/phone-C3qUz2iJ.js","./assets/styles-Cdbd_H3K.css","./assets/styles-WD9mC1OJ.js"];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(c=>c.addAll(PRECACHE)));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('cozy-planner-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.origin!==self.location.origin||url.pathname.includes('/api/')||url.searchParams.has('code'))return;
 if(event.request.mode==='navigate'){event.respondWith(fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();void caches.open(CACHE).then(c=>c.put('./phone.html',copy));}return response;}).catch(()=>caches.match('./phone.html')));return;}
 if(!url.pathname.includes('/assets/')&&!/\.(png|webmanifest)$/.test(url.pathname))return;
 event.respondWith(caches.match(event.request).then(hit=>hit||fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();void caches.open(CACHE).then(c=>c.put(event.request,copy));}return response;})));
});
self.addEventListener('push',event=>{
 const data=event.data?.json()??{};
 event.waitUntil(self.registration.showNotification(data.title||'Cozy Planner',{body:data.body||'Un élément de ton planning approche.',icon:'./apple-touch-icon.png',tag:data.id,data:{url:'./phone.html?planner='+encodeURIComponent(data.target||'')}}));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async clients=>{const url=new URL(event.notification.data?.url||'./phone.html',self.registration.scope).href;for(const client of clients){if(client.url.startsWith(self.registration.scope)){await client.navigate(url);return client.focus();}}return self.clients.openWindow(url);}));
});
