# Builds the installable app version into ../app  (index.html, manifest, service worker, icons, fonts)
import json,hashlib,shutil,os
def rd(p,b=False): return open(p,'rb').read() if b else open(p,encoding='utf8').read()
OUT='../app'
os.makedirs(OUT+'/fonts',exist_ok=True)
for f in ('inter-latin.woff2','russo-latin.woff2'): shutil.copy('../fontdl/'+f,OUT+'/fonts/'+f)
if os.path.isdir('../logo/appicons'):
    os.makedirs(OUT+'/icons',exist_ok=True)
    for f in os.listdir('../logo/appicons'): shutil.copy('../logo/appicons/'+f,OUT+'/icons/'+f)
logo=json.dumps(json.loads(rd('../logo/logo-data.json')),separators=(',',':'))
js=rd('src/game.js')
js=js.replace('/*__LOGO__*/',logo).replace('/*__IMG__*/',rd('orig/img.js').strip())
assert '</script>' not in js
UR="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD"
reset='''/* the same starting point the Claude page gives the game */
:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
body{margin:0;font:14px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
img{max-width:100%}
[hidden]{display:none!important}
@font-face{font-family:"Inter";font-style:normal;font-weight:100 900;font-display:swap;src:url(fonts/inter-latin.woff2) format("woff2");unicode-range:@UR@}
@font-face{font-family:"Russo One";font-style:normal;font-weight:400;font-display:swap;src:url(fonts/russo-latin.woff2) format("woff2");unicode-range:@UR@}
#inst{position:fixed;left:50%;top:max(10px,env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:120;display:flex;align-items:center;gap:12px;padding:8px 8px 8px 16px;border-radius:14px;background:#1E1E2C;box-shadow:inset 0 0 0 2px #3A3A55,0 8px 24px rgba(0,0,0,.5);color:#fff;font:600 15px/1.2 Inter,system-ui,sans-serif;white-space:nowrap}
#inst button{height:40px;padding:0 16px;border-radius:10px;font:400 15px/1 "Russo One","Arial Black",sans-serif;text-transform:uppercase}
#inst .go{background:#FFE94A;color:#0A0A12}
#inst .no{color:#A3A9C2;box-shadow:inset 0 0 0 2px #3A3A55}
'''.replace('@UR@',UR)
mid='''<div id="fit"><div id="fitin"><div id="st"><div id="app"></div></div></div></div>
<div id="rot" hidden><h2>Turn your phone sideways</h2><p>Couch Clash plays wide. If it does not turn, switch on Auto rotate.</p><button id="rotfull" class="btn" type="button">Full screen</button></div>
<canvas id="fx" aria-hidden="true"></canvas>
<div id="inst" hidden><span>Add Couch Clash to your home screen</span><button class="go" type="button">Install</button><button class="no" type="button">Not now</button></div>
'''
appjs='''(function(){
  /* works offline after the first visit */
  if("serviceWorker" in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){});});}
  /* offer to install when the browser allows it, and never inside the installed app */
  var box=document.getElementById("inst"), ask=null;
  var installed=function(){return (window.matchMedia&&(matchMedia("(display-mode: fullscreen)").matches||matchMedia("(display-mode: standalone)").matches))||navigator.standalone===true;};
  var later=false;try{later=sessionStorage.getItem("nn-inst")==="no";}catch(e){}
  window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();ask=e;if(!installed()&&!later)box.hidden=false;});
  box.querySelector(".go").addEventListener("click",function(){box.hidden=true;if(ask){ask.prompt();ask=null;}});
  box.querySelector(".no").addEventListener("click",function(){box.hidden=true;try{sessionStorage.setItem("nn-inst","no");}catch(e){}});
  window.addEventListener("appinstalled",function(){box.hidden=true;});
})();'''
html='''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Couch Clash</title>
<meta name="description" content="Family game night trivia.">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#0A0A12">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Couch Clash">
<meta name="application-name" content="Couch Clash">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/icon-192.png">
<style>
'''+reset+rd('src/game.css')+'''
</style>
</head>
<body>
'''+mid+'<script>\n'+js+'\n</script>\n<script>\n'+appjs+'\n</script>\n</body>\n</html>\n'
open(OUT+'/index.html','w',encoding='utf8').write(html)
man={"name":"Couch Clash","short_name":"Couch Clash","description":"Family game night trivia.","start_url":"./","scope":"./","id":"./",
 "display":"fullscreen","display_override":["fullscreen","standalone"],"orientation":"landscape","background_color":"#0A0A12","theme_color":"#0A0A12",
 "icons":[{"src":"icons/icon-192.png","sizes":"192x192","type":"image/png","purpose":"any"},{"src":"icons/icon-512.png","sizes":"512x512","type":"image/png","purpose":"any"},{"src":"icons/maskable-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]}
open(OUT+'/manifest.webmanifest','w',encoding='utf8').write(json.dumps(man,indent=1))
files=['index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','fonts/inter-latin.woff2','fonts/russo-latin.woff2']
h=hashlib.sha256()
for f in files: h.update(rd(OUT+'/'+f,True))
ver=h.hexdigest()[:10]
sw='''/* Couch Clash: keeps a copy of the game on the phone so it opens with no connection. */
var CACHE="neon-noggin-%s";
var SHELL=["./"].concat(%s);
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
'''%(ver,json.dumps(files))
open(OUT+'/sw.js','w',encoding='utf8').write(sw)
open(OUT+'/.nojekyll','w').write('')
print('app built',ver,len(html.encode()))
