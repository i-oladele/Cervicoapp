// The app lives at /app/. The reminder server sends '/', which is now the landing page.
const appUrl=url=>!url||url==='/'?'/app/':url;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('cervicoapp-'))await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('push', event => {
 let payload={};try{payload=event.data?.json()||{};}catch{payload={body:event.data?.text()};}
 event.waitUntil(self.registration.showNotification(payload.title||'CerviHealthCoApp',{body:payload.body||'',icon:'/web-app-manifest-192x192.png',badge:'/favicon-96x96.png',tag:payload.tag,data:{...payload.data,url:appUrl(payload.data?.url)}}));
});
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil((async()=>{const url=new URL(appUrl(event.notification.data?.url),self.location.origin);if(url.origin!==self.location.origin)return;const windows=await self.clients.matchAll({type:'window'});for(const client of windows){if('focus' in client){await client.navigate(url.href);return client.focus();}}return self.clients.openWindow(url.href);})());});
