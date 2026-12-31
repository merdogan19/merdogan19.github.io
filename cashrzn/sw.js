/* Cashrzn: App-Dateien auf dem Geraet halten, damit sie ohne Internet startet.
   Neue Fassungen werden im Hintergrund geladen und gelten ab dem naechsten Start.
   Gespeichert werden nur die Dateien der App, nie Buchungen. */
var C='cashrzn-app-4',F=['./','anleitung.html','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F.map(function(f){return new Request(f,{cache:'reload'})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('cashrzn-app-')===0&&n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  var name=u.pathname.split('/').pop(),key=(name===''||name==='index.html')?'./':name;
  if(F.indexOf(key)<0)return;
  e.respondWith(caches.open(C).then(function(c){return c.match(key).then(function(hit){
    var net=fetch(key,{cache:'no-cache'}).then(function(r){if(r.ok)return c.put(key,r.clone()).then(function(){return r});return r});
    if(hit){e.waitUntil(net.catch(function(){}));return hit}
    return net;
  })}));
});
