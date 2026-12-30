'use strict';
// Deliberately no fetch handler: private data and game assets are never cached here.
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
 e.waitUntil(self.registration.showNotification('Новое сообщение',{tag:'winter-mail',icon:new URL('winter-192.png',self.registration.scope).href,lang:'ru',silent:false}));
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 e.waitUntil((async()=>{
  const url=new URL(self.registration.scope);
  const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  const tab=windows.find(w=>{const u=new URL(w.url);return u.origin===url.origin&&(u.pathname===url.pathname||u.pathname===url.pathname+'index.html')});
  if(tab){await tab.focus();tab.postMessage({type:'open-winter-chat'});return}
  url.hash='chat';await self.clients.openWindow(url.href)
 })());
});
