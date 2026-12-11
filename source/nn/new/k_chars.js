/* ================= step 7: the Couch Clash characters. Original art, drawn here as shapes, each with three faces ================= */
var CK="#0A0A12", CW="#FFFFFF";
function cE(x,y,rx,ry,f,rot){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"'+(rot?' transform="rotate('+rot+' '+x+' '+y+')"':'')+'/>';}
function cC(x,y,r,f){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>';}
function cP(d,f){return '<path d="'+d+'" fill="'+f+'"/>';}
function cS(d,c,w){return '<path d="'+d+'" fill="none" stroke="'+(c||CK)+'" stroke-width="'+(w||2.6)+'" stroke-linecap="round" stroke-linejoin="round"/>';}
/* both mirror halves of a shape drawn on the left side */
function cM(s){return s+'<g transform="translate(64 0) scale(-1 1)">'+s+'</g>';}
/* one eye. o.dot = a dark dot eye, o.ink = its color, o.brow = brow color, o.pup = pupil color, o.side = -1 for the left eye */
function cEye(m,x,y,r,o){
  o=o||{};var s=o.side||1, ink=o.ink||CK, out;
  if(m==="happy")return cS("M"+(x-r)+" "+(y+r*.4)+"Q"+x+" "+(y-r*1.35)+" "+(x+r)+" "+(y+r*.4),ink,o.sw||Math.max(2.6,r*.6));
  var dy=m==="sad"?r*.28:0;
  if(o.dot)out=cE(x,y+dy,r,o.tall?r*1.3:r,ink)+cC(x+r*.3,y+dy-r*.4,r*.32,o.shine||CW);
  else out=cC(x,y,r,o.white||CW)+(o.slit?cE(x,y+dy,r*.3,r*.8,CK):cC(x-s*r*.12,y+dy,r*.56,o.pup||CK)+cC(x-s*r*.12+r*.2,y+dy-r*.22,r*.2,CW));
  if(m==="sad")out+=cS("M"+(x+s*r*1.15)+" "+(y-r*1.0-(o.by||0))+"L"+(x-s*r*.95)+" "+(y-r*1.9-(o.by||0)),o.brow||CK,2.6);
  return out;
}
function cEyes(m,lx,rx,y,r,o){o=o||{};var a={},b={},k;for(k in o){a[k]=o[k];b[k]=o[k];}a.side=-1;b.side=1;return cEye(m,lx,y,r,a)+cEye(m,rx,y,r,b);}
/* the mouth: a small smile, a big open laugh, or a frown */
function cMouth(m,x,y,w,o){
  o=o||{};var ink=o.ink||CK;
  if(m==="happy")return cP("M"+(x-w)+" "+y+"Q"+x+" "+(y+w*2)+" "+(x+w)+" "+y+"Z",ink)+(o.tongue===false?"":cE(x,y+w*.72,w*.42,w*.3,"#FF6FA5"));
  if(m==="sad")return cS("M"+(x-w*.8)+" "+(y+w*.75)+"Q"+x+" "+(y-w*.25)+" "+(x+w*.8)+" "+(y+w*.75),ink,o.sw||2.6);
  return cS("M"+(x-w*.8)+" "+y+"Q"+x+" "+(y+w*.95)+" "+(x+w*.8)+" "+y,ink,o.sw||2.6);
}
/* the cat-style mouth: a "w" under the nose */
function cWm(m,x,y,o){
  o=o||{};var ink=o.ink||CK;
  if(m==="happy")return cS("M"+x+" "+(y-2.5)+"V"+y,ink,2.2)+cP("M"+(x-5.5)+" "+y+"Q"+x+" "+(y+11)+" "+(x+5.5)+" "+y+"Z",ink)+cE(x,y+4.2,2.6,2,"#FF6FA5");
  if(m==="sad")return cS("M"+x+" "+(y-2.5)+"V"+(y+1),ink,2.2)+cS("M"+(x-4.5)+" "+(y+4.5)+"Q"+x+" "+(y-.5)+" "+(x+4.5)+" "+(y+4.5),ink,2.4);
  return cS("M"+x+" "+(y-2.5)+"V"+y+"M"+(x-5.5)+" "+(y+.5)+"Q"+(x-2.75)+" "+(y+4)+" "+x+" "+y+"Q"+(x+2.75)+" "+(y+4)+" "+(x+5.5)+" "+(y+.5),ink,2.4);
}
function cBlush(lx,rx,y,r,c,op){return '<g opacity="'+(op||.55)+'">'+cC(lx,y,r,c||"#FF6FA5")+cC(rx,y,r,c||"#FF6FA5")+'</g>';}
var CH={
"🦊":{n:"Fox",d:function(m){var O="#FF7A3D";return cM(cP("M7 29L8 5L27 16Z",O)+cP("M12 22L12.5 11L21 17Z",CK))+cE(32,37,26,22,O)
  +cP("M6.4 41C15 38 25 44 32 59C39 44 49 38 57.6 41C55 51 45 59 32 59C19 59 9 51 6.4 41Z",CW)
  +cEyes(m,21,43,33,5.6)+cE(32,49.5,4,3,CK)+cMouth(m,32,53,3.4,{tongue:false,sw:2.2});}},
"🐼":{n:"Panda",d:function(m){return cM(cC(12,15,9.5,"#3A3A55"))+cE(32,36,26,23,CW)+cM(cE(20.5,34,8,10,"#3A3A55",-18))
  +(m==="happy"?cEyes(m,21,43,34,4.2,{ink:CW}):cEyes(m,21,43,34,4.2,{by:7,brow:"#3A3A55"}))+cE(32,45,4,3,CK)+cMouth(m,32,48.5,4.2);}},
"🦖":{n:"Dino",d:function(m){var G="#4BE39A";return cP("M17 16L21 5L27 12L32 2L37 12L43 5L47 16Z","#FFE94A")+cE(32,36,26,23,G)+cE(32,47,19,11,"#7DF0B8")
  +cEyes(m,21,43,29,6.2)+cM(cC(27.5,41,1.5,CK))
  +(m==="happy"?cP("M18 46Q32 62 46 46Z",CK)+cP("M22 46.6L24.5 51L27 47.6L29.5 51.4L32 47.9L34.5 51.4L37 47.6L39.5 51L42 46.6Z",CW)
    :m==="sad"?cS("M22 52Q32 45 42 52",CK,2.8):cS("M19 47Q32 56 45 47",CK,2.8)+cP("M24 50L26.3 54.5L28.6 51.6Z",CW)+cP("M40 50L37.7 54.5L35.4 51.6Z",CW));}},
"🦄":{n:"Unicorn",d:function(m){return cC(13,27,9,"#FF3DBD")+cC(9,40,7.5,"#B99CFF")+cC(13,52,6,"#22E3FF")
  +cP("M32 0L38.5 19H25.5Z","#FFE94A")+cS("M28.6 11L35.4 8.4M27.2 16L37 12.6","#FF9A3D",1.8)
  +cM(cP("M14 24L15 9L26 17Z",CW)+cP("M17 21L17.6 13.5L23 17.6Z","#FF8AD8"))+cE(33,39,22.5,21,CW)
  +cP("M18 22C22 14 30 14 34 20C30 20 24 22 21 28Z","#FF3DBD")
  +cEyes(m,25,43,37,4,{dot:1,tall:1})+cBlush(20,48,46,3.6)+cM(cC(29,47,1.1,"#B99CFF"))+cMouth(m,34,50,4);}},
"🐙":{n:"Octopus",d:function(m){var P="#FF3DBD",L="#FF8AD8";return cE(32,27,25,23,P)+'<rect x="9" y="27" width="46" height="16" fill="'+P+'"/>'
  +[9,21,33,45].map(function(x,i){return '<rect x="'+x+'" y="34" width="10" height="'+(i%2?27:23)+'" rx="5" fill="'+P+'"/>'+cC(x+5,(i%2?55:51),1.9,L);}).join("")
  +cE(18,14,6,3.2,L,-28)+cEyes(m,22,42,27,6.6)+cBlush(13,51,36,3.2,L)+cMouth(m,32,36,4.2);}},
"🤖":{n:"Robot",d:function(m){var B="#22E3FF",Y="#FFE94A";return cS("M32 13V6","#8EF1FF",3)+cC(32,5,3.6,"#FF3DBD")+cM('<rect x="2" y="28" width="8" height="13" rx="3" fill="#5CA8FF"/>')
  +'<rect x="8" y="12" width="48" height="45" rx="11" fill="'+B+'"/><rect x="13" y="19" width="38" height="18" rx="9" fill="'+CK+'"/>'
  +(m==="happy"?cEyes(m,23,41,29,4.2,{ink:Y,sw:3}):cM(cC(23,28.5+(m==="sad"?1.5:0),4.3,Y))+(m==="sad"?cS("M18 23.5L27 21.5M46 23.5L37 21.5",Y,2):""))
  +(m==="happy"?cP("M21 42H43Q43 52 32 52Q21 52 21 42Z",CK)+cS("M26.5 42.5V49.5M32 42.5V51.5M37.5 42.5V49.5",B,1.8)
    :m==="sad"?cS("M23 50Q32 43 41 50",CK,3):'<rect x="21" y="42" width="22" height="8" rx="4" fill="'+CK+'"/>'+cS("M27 43V49M32 43V49M37 43V49",B,1.8))
  +cM(cC(13,49,1.6,"#0E9FB8"));}},
"🐸":{n:"Frog",d:function(m){var G="#4BE39A";return cM(cC(18,17,11,G))+cE(32,39,27,20,G)+cE(32,50,17,8,"#B6F36A")
  +cEyes(m,18,46,17,6.8)+cM(cC(29,33,1.3,CK))+cBlush(11,53,42,3.4,"#1FA971",1)
  +(m==="happy"?cP("M15 40Q32 61 49 40Z",CK)+cE(32,49,6,3.6,"#FF6FA5"):m==="sad"?cS("M18 48Q32 39 46 48",CK,2.8):cS("M14 41Q32 53 50 41",CK,2.8));}},
"🦁":{n:"Lion",d:function(m){var s="",i,a;for(i=0;i<12;i++){a=i*Math.PI/6;s+=cC((32+Math.cos(a)*23).toFixed(1),(34+Math.sin(a)*23).toFixed(1),7.6,"#FF7A3D");}
  return s+cC(32,34,24,"#FF7A3D")+cM(cC(16,17,6,"#FFD23F")+cC(16,17,3,"#FF7A3D"))+cE(32,36,19,19,"#FFD23F")+cE(32,44,9.5,7.5,"#FFF3C2")
  +cEyes(m,24,40,32,3.8,{dot:1})+cP("M28.4 39.4H35.6L32 43.6Z",CK)+cWm(m,32,46.2);}},
"🐧":{n:"Penguin",d:function(m){var B="#5CA8FF";return cE(32,35,26,25,B)+cP("M32 12C35 15 36 18 36 21H28C28 18 29 15 32 12Z",B)
  +cM(cC(23,37,13.5,CW))+cE(32,46,17,11,CW)+cEyes(m,23,41,34,3.9,{dot:1})+cBlush(15,49,43,3.4)
  +cP("M26 41H38L32 "+(m==="happy"?46:48.5)+"Z","#FF9A3D")+(m==="happy"?cP("M27.5 46.5H36.5L32 53Z","#FF7A3D"):"");}},
"👽":{n:"Alien",d:function(m){var G="#B6F36A";return cM(cS("M22 11L16 3","#7DBF3A",2.6)+cC(15.4,2.8,3,G))
  +cP("M32 7C48 7 58 18 58 30C58 46 42 60 32 60C22 60 6 46 6 30C6 18 16 7 32 7Z",G)
  +(m==="happy"?cEyes(m,20.5,43.5,31,7,{sw:4}):cM(cE(20.5,31,8,11.5,CK,m==="sad"?22:-22)+cC(22.8,m==="sad"?30:26.5,2.7,CW)))
  +cM(cC(30.4,42.5,.9,"#5E9A22"))+cMouth(m,32,48,4.2);}},
"🐯":{n:"Tiger",d:function(m){var O="#FFB02E";return cM(cC(12,16,8.5,O)+cC(12,16,4.2,CK))+cE(32,37,26,22,O)+cE(32,48,11.5,8.5,CW)
  +cP("M32 15L29 24H35Z",CK)+cM(cP("M21 17L23 25.5L27 23Z",CK)+cP("M6.2 34L16 36.5L7 40Z",CK)+cP("M8.4 44.5L16.5 44L11.6 49Z",CK))
  +cEyes(m,21.5,42.5,34,5.4)+cP("M28.4 43H35.6L32 47.2Z","#FF3DBD")+cWm(m,32,49.6);}},
"🐨":{n:"Koala",d:function(m){var G="#B9C0DA";return cM(cC(12.5,21,11.5,G)+cC(12.5,21,6.4,"#FF8AD8"))+cE(32,38,24,21.5,"#D3D8EC")
  +cEyes(m,20.5,43.5,35,3.6,{dot:1})+cE(32,41.5,6.2,8,CK)+cE(30.4,37.6,1.7,2.2,"#5A6078")+cBlush(15,49,44,3.4)+cMouth(m,32,52.4,3.4,{tongue:false,sw:2.2});}},
"🦉":{n:"Owl",d:function(m){var U="#B99CFF";return cM(cP("M9 22L7 5L24 14Z",U))+cE(32,36,25.5,24,U)+cM(cC(21,32,11.5,"#E6DBFF"))
  +cEyes(m,21,43,32,7.4,{pup:"#2A1B4D",sw:3.6})+cP("M27.6 39H36.4L32 47.5Z","#FF9A3D")
  +cS("M21 52q3.7 3 7.4 0q3.6 3 7.2 0q3.7 3 7.4 0","#8E6CE0",2.2);}},
"🐲":{n:"Dragon",d:function(m){var R="#FF5C5C";return cM(cP("M13 19L8 3L24 12Z","#FFE94A")+cP("M7 33L0 24L10 23Z","#FF9A3D"))+cP("M32 5L36.5 14H27.5Z","#FFE94A")
  +cE(32,34,25,22,R)+cE(32,47,18,12,"#FF9A9A")+cEyes(m,21.5,42.5,29,5.8,{white:"#FFE94A",slit:1})+cM(cE(26.5,44,2.1,1.6,CK,-20))
  +(m==="happy"?cP("M20 49Q32 63 44 49Z",CK)+cP("M23.6 49.6L26 53.4L28.4 50.6Z",CW)+cP("M40.4 49.6L38 53.4L35.6 50.6Z",CW):m==="sad"?cS("M23 54Q32 48 41 54",CK,2.6):cS("M21 50Q32 57 43 50",CK,2.6)+cP("M25 52.2L27 56L29 53.6Z",CW)+cP("M39 52.2L37 56L35 53.6Z",CW));}},
"🦈":{n:"Shark",d:function(m){var B="#5CA8FF";return cP("M31 1C37 6 42 12 44 19H22C25 12 28 6 31 1Z",B)+cE(32,37,26.5,22.5,B)
  +cP("M7.4 43C17 47 47 47 56.6 43C54.5 52.5 44.5 59.5 32 59.5C19.5 59.5 9.5 52.5 7.4 43Z",CW)+cEyes(m,20.5,43.5,31,5.2)+cM(cS("M8.6 36.5l4.4 1M9.4 40.5l4 .6","#2F6FED",1.8))
  +(m==="sad"?cS("M22 54Q32 47 42 54",CK,2.8):cP("M16.5 46Q32 "+(m==="happy"?51:50)+" 47.5 46Q32 "+(m==="happy"?66:59)+" 16.5 46Z",CK)
    +cP("M20.5 47.3L23.4 51.6L26.3 48.4L29.2 52.4L32 48.9L34.8 52.4L37.7 48.4L40.6 51.6L43.5 47.3Q32 50.6 20.5 47.3Z",CW));}},
"🐵":{n:"Monkey",d:function(m){var B="#C9793F",T="#FFD9A8";return cM(cC(8.5,34,8.5,B)+cC(8.5,34,4.6,T))+cE(32,33,23,23,B)
  +cM(cC(24,31,10.5,T))+cE(32,45,16,12,T)+cEyes(m,24,40,31,3.8,{dot:1})+cM(cC(30.2,40.5,1.1,"#8A5A3C"))+cMouth(m,32,45.5,6.2);}},
"👻":{n:"Ghost",d:function(m){return cP("M9 31C9 16 19 5 32 5C45 5 55 16 55 31V59L47.3 53L39.7 59L32 53L24.3 59L16.7 53L9 59Z",CW)
  +cEyes(m,23.5,40.5,28,4.6,{dot:1,tall:1})+cBlush(15.5,48.5,38,3.6,"#8EF1FF")
  +(m==="happy"?cMouth(m,32,38,5.4):m==="sad"?cS("M26.5 45Q32 39.5 37.5 45",CK,2.6):cE(32,41.5,3.4,4.4,CK));}},
"🐶":{n:"Dog",d:function(m){var T="#FFC978",B="#A9683C";return cE(32,36,23,23,T)+cC(43,31.5,8.8,"#E79A52")
  +cM(cP("M12 14C3 15 0 30 5 45C12 43 17 31 17 19Z",B))+cE(32,46.5,12.5,9.5,"#FFF3E0")
  +cEyes(m,23,43,32,3.9,{dot:1})+cE(32,42.3,4.6,3.3,CK)
  +(m==="happy"?cP("M25.5 47.5Q32 60 38.5 47.5Z",CK)+cE(32,52.2,3.6,4.2,"#FF6FA5"):cWm(m,32,48));}},
"🐱":{n:"Cat",d:function(m){var C="#B99CFF";return cM(cP("M7 29L8 5L27 16Z",C)+cP("M12 22L12.5 11L21 17Z","#FF8AD8"))+cE(32,37,26,22,C)+cE(32,47.5,10,7.5,"#E6DBFF")
  +cEyes(m,21,43,34,6,{white:"#B6F36A",slit:1})+cP("M28.8 42.6H35.2L32 46.2Z","#FF3DBD")+cWm(m,32,48.6)
  +cM(cS("M4 41.5L15 43.6M4.6 48.5L15 47.4",CW,1.6));}},
"🐰":{n:"Bunny",d:function(m){return cM(cE(21.5,15,6.8,14.5,CW,-9)+cE(21.5,16,3,10,"#FF8AD8",-9))+cE(32,41,23,19,CW)
  +cEyes(m,23.5,40.5,38,3.8,{dot:1})+cBlush(15.5,48.5,45.5,3.6)+cP("M29.2 43.4H34.8L32 46.4Z","#FF3DBD")+cWm(m,32,48.6)
  +(m==="happy"?"":'<rect x="30" y="50.4" width="4" height="4.4" rx="1" fill="#fff" stroke="'+CK+'" stroke-width="1.2"/>');}},
"🐝":{n:"Bee",d:function(m){var Y="#FFE94A";return cM(cE(7.5,41,7,10.5,"#8EF1FF",12)+cS("M24 13Q21 5 14.5 5.5",Y,2.6)+cC(13.8,5.6,3,Y))+cC(32,35,24,Y)
  +cP("M9.3 27C13 16 22 11 32 11C42 11 51 16 54.7 27C46 21.5 18 21.5 9.3 27Z","#3A3A55")+cP("M12 51C19 55 45 55 52 51C49 55.5 42 59 32 59C22 59 15 55.5 12 51Z","#3A3A55")
  +cEyes(m,23,41,34,4.4,{dot:1})+cBlush(15,49,42,3.6)+cMouth(m,32,42,5);}},
"🦩":{n:"Flamingo",d:function(m){var P="#FF8AD8";return cS("M27 45C19 53 32 57 29 66",P,10)+cE(12.5,14,4.4,8,"#FF3DBD",-42)+cE(20.5,8.5,4.4,8.4,"#FF3DBD",-16)
  +cC(28,29,20,P)+cP("M43 22C55 20.5 63 28 60.5 43C59.5 48 55 48.6 54 43.5C53 38.5 49.5 35.5 43 35.5Z",CW)
  +cP("M61.3 35.5C61.5 38 61.2 40.5 60.5 43C59.5 48 55 48.6 54 43.5C53.6 41.2 52.6 39.3 51 37.8C54.6 38.6 58.6 37.8 61.3 35.5Z",CK)
  +cEye(m,31,26,5.6,{side:-1})+'<g opacity=".6">'+cC(35,38,3.6,"#FF3DBD")+'</g>';}},
"🐢":{n:"Turtle",d:function(m){var G="#1FA971",L="#B6F36A";return cC(32,35,27.5,G)+cS("M32 8V15M11 21L18 25.5M53 21L46 25.5M5.5 42L13 41M58.5 42L51 41M20 60L23.5 54M44 60L40.5 54","#4BE39A",2.4)
  +cE(32,39,18.5,17.5,L)+cEyes(m,24.5,39.5,36,3.8,{dot:1})+cBlush(18.5,45.5,43,3.2,"#6FCB3A",1)+cMouth(m,32,44,5);}},
"🚀":{n:"Rocket",d:function(m){var R="#FF5C5C";return cP("M23 50H41L32 63.5Z","#FFE94A")+cP("M27.5 50H36.5L32 58Z","#FF9A3D")+cM(cP("M19 33L4 53L19 50Z",R))
  +cP("M32 1C45 12 49 30 46 51H18C15 30 19 12 32 1Z",CW)+cP("M32 1C38 6 42 12 44.6 19H19.4C22 12 26 6 32 1Z",R)
  +'<rect x="17.2" y="43.5" width="29.6" height="4" fill="#22E3FF"/>'+cEyes(m,25,39,28.5,3.8,{dot:1})+cBlush(20.5,43.5,35,3)+cMouth(m,32,35,4.4);}}
};
function chrSvg(id,mood){return '<svg class="chr" viewBox="0 0 64 64" width="64" height="64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+CH[id].d(mood||"idle")+'</svg>';}
function chr(id,mood){var w=document.createElement("span");w.innerHTML=chrSvg(id,mood);return w.firstChild;}

/* a character smiles or frowns for a moment when its points move */
var REACTS=[], calmT=0;
function react(p,d){
  if(!p||p.members||!CH[p.ch]||!d)return;
  var now=Date.now();
  p.mood=d>0?"happy":"sad";p.moodUntil=now+2600;
  REACTS.push({p:p,d:d,t:now});if(REACTS.length>16)REACTS.shift();
  [].forEach.call(document.querySelectorAll(".tok.live"),function(t){
    if(t.getAttribute("data-ch")!==p.ch)return;
    t.replaceChild(chr(p.ch,p.mood),t.firstChild);t.classList.add("mood");
  });
  clearTimeout(calmT);calmT=setTimeout(calmToks,2700);
}
function calmToks(){
  var now=Date.now(), busy=false;
  ((G&&G.players)||[]).forEach(function(p){
    if(!p.mood)return;
    if(p.moodUntil>now){busy=true;return;}
    p.mood=null;
    [].forEach.call(document.querySelectorAll(".tok.live.mood"),function(t){
      if(t.getAttribute("data-ch")!==p.ch)return;
      t.replaceChild(chr(p.ch),t.firstChild);t.classList.remove("mood");
    });
  });
  if(busy)calmT=setTimeout(calmToks,400);
}
/* whose face goes on a result banner: the one player whose points just moved that way. Nobody clear means no face. */
var SOLO={hilo:1,simon:1,pairs:1,don:1,stopc:1,wordp:1,speed:1,challenge:1,tod:1,plinko:1};
function banFace(mood,text){
  var ev=G&&G.event;
  if(!ev||G.phase!=="play"||(mood!=="happy"&&mood!=="sad"))return null;
  ev.faces=ev.faces||{};
  if(Object.prototype.hasOwnProperty.call(ev.faces,text))return ev.faces[text];
  var now=Date.now(), up=mood==="happy";
  var c=REACTS.filter(function(r){return now-r.t<700&&(r.d>0)===up;});
  var who=c.length&&c.every(function(r){return r.p===c[0].p;})?c[0].p:(!c.length&&SOLO[ev.type]&&CH[cur().ch])?cur():null;
  return ev.faces[text]=who?{p:who,mood:mood}:null;
}

/* ================= step 14: sports and more. Same style, same three faces ================= */
var MORE=["🏈","🏀","⚾","⚽","🏒","🎾","🎳","🧀","🍕","🌮","🍩","🎮","🎸","🥷","⛄","🏆"];
CH["🏈"]={n:"Football",d:function(m){var B="#B5622E";return cE(32,35,29,20,B)+cM(cS("M11.5 22.5Q7.5 35 11.5 47.5",CW,3.2))
  +cS("M23 19.5H41M26 16.5V22.5M32 16.5V22.5M38 16.5V22.5",CW,2.2)+cEyes(m,23,41,34,4.8)+cBlush(15.5,48.5,42,3,"#FF9A3D",.7)+cMouth(m,32,42,4.6);}};
CH["🏀"]={n:"Basketball",d:function(m){var O="#FF8A3D",L="#B8501A";return cC(32,34,27.5,O)+cS("M32 6.5V61.5M4.5 34H59.5",L,2.2)+cM(cS("M13 14.5Q25 34 13 53.5",L,2.2))
  +cEyes(m,22,42,30,5.4)+cMouth(m,32,43,5.2);}};
CH["⚾"]={n:"Baseball",d:function(m){var R="#FF5C5C";return cC(32,34,27.5,CW)+cM(cS("M13.5 14Q24 34 13.5 54",R,2.2)+cS("M12 22L17.5 20M14.5 30L20.5 29M14.5 39L20.5 40M12 47L17.5 49",R,1.8))
  +cEyes(m,25,39,31,4.2,{dot:1})+cBlush(22.5,41.5,39.5,3)+cMouth(m,32,40,4.6);}};
CH["⚽"]={n:"Soccer ball",d:function(m){var D="#3A3A55";return cC(32,34,27.5,CW)+cP("M32 8.5L40.5 14.5L37.5 23.5H26.5L23.5 14.5Z",D)
  +cM(cP("M5 28.5L12.5 25.5L17 32L13.5 41L5.5 40.5Q4.2 34 5 28.5Z",D)+cP("M17.5 56L22 50L29.5 53.5L29 61Q22.5 60 17.5 56Z",D))
  +cEyes(m,25,39,33,4.2,{dot:1})+cBlush(21,43,41,3)+cMouth(m,32,41,4.6);}};
CH["🏒"]={n:"Hockey mask",d:function(m){var R="#FF5C5C",D="#3A3A55";return cP("M32 5C49 5 57 18 57 31C57 46 46 62 32 62C18 62 7 46 7 31C7 18 15 5 32 5Z",CW)
  +cM(cP("M8.2 23L17 25.5L16 30.5L7.2 29Z",R)+cE(22,31,7.6,6.4,D)+cC(21,47,1.8,D)+cC(25.5,53,1.8,D))+cC(32,13,1.8,D)+cC(26.5,18,1.8,D)+cC(37.5,18,1.8,D)
  +cP("M29 5.3H35V9.5H29Z",R)+cEyes(m,22,42,31,4.4)+cMouth(m,32,43,4.8);}};
CH["🎾"]={n:"Tennis ball",d:function(m){return cC(32,34,27.5,"#C9F03C")+cM(cS("M9.5 17Q26 34 9.5 51",CW,2.8))+cEyes(m,25,39,31,4.4,{dot:1})+cBlush(22,42,39.5,3,"#8FCB1E",.9)+cMouth(m,32,40,4.8);}};
CH["🎳"]={n:"Bowling ball",d:function(m){return cC(32,34,27.5,"#7B5CFF")+cE(15.5,19,6.5,3.6,"#B9A8FF",-40)+cC(33,12.5,3,CK)+cC(42,15.5,3,CK)+cC(38.5,22.5,3.2,CK)
  +cEyes(m,22,42,36,5.2)+cMouth(m,32,46,5);}};
CH["🧀"]={n:"Cheese",d:function(m){var Y="#FFC93D",H="#E8961A";return cP("M32 5Q35 5 37 8L60 48Q63 58 53 59H11Q1 58 4 48L27 8Q29 5 32 5Z",Y)
  +cC(32,18,3.8,H)+cC(12.5,51.5,4.2,H)+cC(51,52.5,3.4,H)+cC(47,38.5,2.6,H)+cC(19,36,2.2,H)
  +cEyes(m,25,39,35,4.6)+cMouth(m,32,45,4.8);}};
CH["🍕"]={n:"Pizza",d:function(m){var R="#FF5C5C";return cP("M5 13Q32 0 59 13Q61 19 56 22Q32 11 8 22Q3 19 5 13Z","#E0A458")+cP("M9 21Q32 10.5 55 21L34.5 60Q32 63.5 29.5 60Z","#FFD23D")
  +cC(16.5,23.5,3.6,R)+cC(47.5,23.5,3.6,R)+cC(32,52,3.2,R)+cC(32,19.5,2.6,"#4BE39A")
  +cEyes(m,25.5,38.5,31,4.2)+cMouth(m,32,39.5,4);}};
CH["🌮"]={n:"Taco",d:function(m){var G="#4BE39A",R="#FF5C5C";return cC(11,28,7,G)+cC(20,18,7.5,G)+cC(32,13.5,8,G)+cC(44,18,7.5,G)+cC(53,28,7,G)+cC(15.5,21,4,R)+cC(47.5,20,4,R)+cC(27,12,3.4,"#FFE94A")
  +cP("M4 50A28 28 0 0 1 60 50Q60 57 53 57H11Q4 57 4 50Z","#FFC24A")+cS("M12 30Q14 27 17 26M47 26Q50 27 52 30","#E89A1F",2)
  +cEyes(m,23,41,38,4.8)+cBlush(15.5,48.5,46,3,"#FF9A3D",.7)+cMouth(m,32,46,4.8);}};
CH["🍩"]={n:"Donut",d:function(m){var S=function(x,y,r,c){return '<rect x="'+(x-2.6)+'" y="'+(y-1.1)+'" width="5.2" height="2.2" rx="1.1" fill="'+c+'" transform="rotate('+r+' '+x+' '+y+')"/>';};
  return cC(32,34,27.5,"#E0A458")+cP("M32 9.5C46 9.5 56.5 20 56.5 33C56.5 38 52 37 49.5 41C47 45 50 51 45 53.5C40 56 37 51 32 52C27 53 24 57 19 54C14 51 17 45 14 41C11.5 37 7.5 38 7.5 33C7.5 20 18 9.5 32 9.5Z","#FF8AD8")
  +cC(32,20,5.4,CK)+S(17,22,-30,"#22E3FF")+S(46.5,21,35,"#FFE94A")+S(13.5,33.5,70,"#FFE94A")+S(50.5,34,-65,"#4BE39A")+S(23,14.5,20,CW)+S(41,13.5,-20,"#22E3FF")+S(20,47,40,CW)+S(44.5,47,-35,"#FFE94A")
  +cEyes(m,24.5,39.5,34,4.2,{dot:1})+cMouth(m,32,41.5,4.6);}};
CH["🎮"]={n:"Controller",d:function(m){return cP("M15 15H49C58 15 63 29 63 45C63 56 54 58 50 51L46.5 45H17.5L14 51C10 58 1 56 1 45C1 29 6 15 15 15Z","#7B5CFF")
  +cS("M8.5 30H17.5M13 25.5V34.5",CW,3)+cC(51,25.5,2.5,"#FFE94A")+cC(55.5,30,2.5,"#FF5C5C")+cC(46.5,30,2.5,"#22E3FF")+cC(51,34.5,2.5,"#4BE39A")
  +cEyes(m,26,38,27,4)+cMouth(m,32,35.5,4.2);}};
CH["🎸"]={n:"Guitar",d:function(m){var O="#FF5C5C",D="#3A3A55";return cM(cC(24.5,3,2,CW)+cC(24.5,8,2,CW))+cP("M29 8H35V25H29Z","#E0A458")+cP("M27 0H37Q38 0 38 1V10Q38 11 37 11H27Q26 11 26 10V1Q26 0 27 0Z",D)
  +cS("M29 14.5H35M29 18.5H35M29 22.5H35",D,1.3)+cC(32,31,13,O)+cC(32,45,19.5,O)+cM(cC(13,37,4.2,CK))+cP("M24.5 56H39.5V59.5H24.5Z",D)+cP("M44 33C49 35 51.5 41 50 48C46.5 45 44 40 44 33Z",CW)
  +cEyes(m,25,39,40,4.4)+cMouth(m,32,48,4.6);}};
CH["🥷"]={n:"Ninja",d:function(m){var R="#FF5C5C";return cS("M55 20L63.5 13.5M55 22L63.5 27",R,3.6)+cC(32,35,26.5,"#3F3F62")
  +'<rect x="9.5" y="26" width="45" height="18" rx="9" fill="#FFD2A8"/>'+cS("M6.5 23Q32 11 57.5 23",R,5.5)
  +(m==="happy"?cEyes(m,23,41,36,4.6):cEyes(m,23,41,35.5,4.4,{dot:1,by:-2.5}))+(m==="sad"?"":cBlush(15,49,39.5,2.6));}};
CH["⛄"]={n:"Snowman",d:function(m){var D="#3A3A55";return cC(32,39,23.5,CW)+cP("M20 3Q20 1.5 21.5 1.5H42.5Q44 1.5 44 3V17H20Z",D)+'<rect x="20" y="11.5" width="24" height="4.5" fill="#FF5C5C"/>'+cS("M12.5 18H51.5",D,5)
  +cS("M13 57.5Q32 66 51 57.5","#22E3FF",6)+cEyes(m,24,40,33,3.8,{dot:1})+cBlush(19,45,41,3.2)+cP("M31 37.5L45.5 41L31 43.5Z","#FF9A3D")+cMouth(m,30,47.5,4.4);}};
CH["🏆"]={n:"Trophy",d:function(m){var Y="#FFD23D",D="#E8A91F";return cM(cS("M14 13.5C3 13 3.5 31 16.5 32",Y,4.2))+cP("M27.5 44H36.5V53H27.5Z",D)+cP("M19 52.5Q19 51 20.5 51H43.5Q45 51 45 52.5V61H19Z",D)
  +cP("M13 6H51V25C51 39 42.5 46 32 46C21.5 46 13 39 13 25Z",Y)+cP("M17 6H22V25C22 33 24 38 27.5 41.5C21 38.5 17 33 17 25Z","#FFE98A")
  +cEyes(m,25,39,21,4.4)+cMouth(m,32,30,4.8);}};
