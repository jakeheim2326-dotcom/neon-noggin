/* ================= the 800 x 360 stage ================= */
var ST=document.getElementById("st"), FITIN=document.getElementById("fitin"), ROT=document.getElementById("rot"), SCALE=1;
function fitScreen(){
  var w=FITIN.clientWidth, h=FITIN.clientHeight;
  if(!w||!h)return;
  SCALE=Math.min(w/800,h/360);
  ST.style.transform="translate("+Math.round((w-800*SCALE)/2)+"px,"+Math.round((h-360*SCALE)/2)+"px) scale("+SCALE.toFixed(4)+")";
  ROT.hidden=!(window.innerHeight>window.innerWidth*1.05);
}
window.addEventListener("resize",fitScreen);
window.addEventListener("orientationchange",function(){setTimeout(fitScreen,250);});
var toastTimer=0;
function toast(text){
  var o=ST.querySelector(".toast");if(o)o.remove();
  var t=el("div",{class:"toast",role:"status",text:text});
  ST.appendChild(t);clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.remove();},2600);
}
function isFull(){return !!(document.fullscreenElement||document.webkitFullscreenElement);}
function goFull(quiet){
  var d=document.documentElement, req=d.requestFullscreen||d.webkitRequestFullscreen;
  if(isFull()){try{(document.exitFullscreen||document.webkitExitFullscreen).call(document);}catch(e){}return;}
  if(!req){if(!quiet)toast("Full screen is not available here.");return;}
  var lock=function(){try{if(screen.orientation&&screen.orientation.lock)screen.orientation.lock("landscape").catch(function(){});}catch(e){}};
  try{
    var p=req.call(d);
    if(p&&p.then)p.then(lock,function(){if(!quiet)toast("Full screen is blocked here.");});else lock();
  }catch(e){if(!quiet)toast("Full screen is blocked here.");}
}
document.addEventListener("fullscreenchange",function(){setTimeout(fitScreen,120);});

/* ================= logo ================= */
var LOGO=/*__LOGO__*/;
/* the couch: pink side for A, blue side for B, a bolt down the middle. The art is drawn ahead of time. */
function logoEl(){
  var w=el("span",{class:"logo",role:"img","aria-label":"Couch Clash"});
  w.innerHTML='<svg viewBox="0 0 '+LOGO.W+' '+LOGO.H+'" aria-hidden="true">'+LOGO.body+'</svg>';
  return w;
}
ROT.insertBefore(logoEl(),ROT.firstChild);
document.getElementById("rotfull").addEventListener("click",function(){goFull();});
fitScreen();
