/* Couch Clash: keeps a copy of the game on the phone so it opens with no connection. */
var CACHE="neon-noggin-9330d2b79a";
var SHELL=["./"].concat(["index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "fonts/inter-latin.woff2", "fonts/russo-latin.woff2"]);
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(SHELL.map(function(u){return new Request(u,{cache:"reload"});}));}).then(function(){return self.skipWaiting();}));
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){return k.indexOf("neon-noggin-")===0&&k!==CACHE;}).map(function(k){return caches.delete(k);}));
  }).then(function(){return self.clients.claim();}));
});
self.addEventListener("fetch",function(e){
  var req=e.request;
  if(req.method!=="GET"||new URL(req.url).origin!==self.location.origin)return;
  if(req.mode==="navigate"){
    /* the page itself: newest copy when online, saved copy when not (or when the connection is slow) */
    e.respondWith(new Promise(function(done){
      var settled=false, saved=function(){return caches.match("./",{ignoreSearch:true}).then(function(r){return r||caches.match("index.html");});};
      var timer=setTimeout(function(){saved().then(function(r){if(r&&!settled){settled=true;done(r);}});},3500);
      /* ask the server every time, so an update shows on the first open, not ten minutes later */
      fetch(req.url,{cache:"no-store"}).then(function(res){return res&&res.redirected?fetch(req):res;}).then(function(res){
        if(res&&res.ok){var copy=res.clone();caches.open(CACHE).then(function(c){c.put("./",copy);});}
        clearTimeout(timer);if(!settled){settled=true;done(res);}
      }).catch(function(){
        clearTimeout(timer);saved().then(function(r){if(!settled){settled=true;done(r||Response.error());}});
      });
    }));
    return;
  }
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(function(hit){
    return hit||fetch(req).then(function(res){
      if(res&&res.ok){var copy=res.clone();caches.open(CACHE).then(function(c){c.put(req,copy);});}
      return res;
    });
  }));
});
