var CACHE="bilancio-familiare-v1";
var FILES=["./","./index.html","./styles.css","./app.js","./manifest.webmanifest"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES)}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}))});
self.addEventListener("fetch",function(e){e.respondWith(caches.match(e.request).then(function(hit){return hit||fetch(e.request)}))});
