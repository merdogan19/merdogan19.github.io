/* Speichert das Scoreboard auf dem iPad. Neue Versionen gelten ab dem naechsten Start. */
var C='scoreboard-2',F=['./','manifest.json','icon-180.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F.map(function(f){return new Request(f,{cache:'reload'})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('scoreboard-')===0&&n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  var key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(C).then(function(c){return c.match(key).then(function(hit){
    var net=fetch(e.request,e.request.mode==='navigate'?{}:{cache:'no-cache'}).then(function(r){if(r.ok)c.put(key,r.clone());return r});
    if(hit){e.waitUntil(net.catch(function(){}));return hit}
    return net;
  })}));
});
