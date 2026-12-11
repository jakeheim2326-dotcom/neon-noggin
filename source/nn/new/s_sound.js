/* ================= sound ================= */
/* Every sound is made here from plain tones and noise. Nothing is sampled or copied. */
var opts=load("bt-opts",{sound:true,read:true,music:1});
if(typeof opts.music!=="number")opts.music=1;
var AC=null, noiseBuf=null, OUT=null, SFXBUS=null, MUSBUS=null, LEADF=null;
function ctx(){
  try{
    if(!AC){
      AC=new (window.AudioContext||window.webkitAudioContext)();
      OUT=AC.createGain();OUT.gain.value=.9;
      try{var lim=AC.createDynamicsCompressor();lim.threshold.value=-8;lim.knee.value=6;lim.ratio.value=12;lim.attack.value=.003;lim.release.value=.15;OUT.connect(lim);lim.connect(AC.destination);}catch(e){OUT.connect(AC.destination);}
      SFXBUS=AC.createGain();SFXBUS.gain.value=2.4;SFXBUS.connect(OUT);
      MUSBUS=AC.createGain();MUSBUS.gain.value=.0001;MUSBUS.connect(OUT);
      LEADF=AC.createBiquadFilter();LEADF.type="lowpass";LEADF.frequency.value=3200;LEADF.connect(MUSBUS);
    }
    if(AC.state==="suspended"&&!document.hidden)AC.resume();
    return AC;
  }catch(e){return null;}
}
function ac(){return opts.sound?ctx():null;}
/* one plucked tone */
function tone(c,out,f,t,dur,type,vol,slideTo){
  var o=c.createOscillator(),g=c.createGain();
  o.type=type||"triangle";o.frequency.setValueAtTime(f,t);
  if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.012);
  g.gain.exponentialRampToValueAtTime(.0008,t+dur);
  o.connect(g);g.connect(out);o.start(t);o.stop(t+dur+.03);
}
/* one held tone, for the music */
function held(c,out,f,t,dur,type,vol){
  var o=c.createOscillator(),g=c.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.008);
  g.gain.linearRampToValueAtTime(vol*.5,t+dur*.7);g.gain.linearRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(out);o.start(t);o.stop(t+dur+.02);
}
function hiss(c,out,t,dur,freq,vol,q,kind){
  if(!noiseBuf){noiseBuf=c.createBuffer(1,c.sampleRate,c.sampleRate);var d=noiseBuf.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
  var s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();
  s.buffer=noiseBuf;s.loop=true;f.type=kind||"bandpass";f.frequency.value=freq;f.Q.value=q||1;
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.005);g.gain.exponentialRampToValueAtTime(.0008,t+dur);
  s.connect(f);f.connect(g);g.connect(out);s.start(t,Math.random()*.5);s.stop(t+dur+.02);
}
function note(f,at,dur,type,vol,slideTo){var c=ac();if(!c)return;tone(c,SFXBUS,f,c.currentTime+at,dur,type,vol||.16,slideTo);}
function noise(at,dur,freq,vol,q){var c=ac();if(!c)return;hiss(c,SFXBUS,c.currentTime+at,dur,freq||2500,vol||.12,q||1);}
var sfx={
  tap:function(){note(880,0,.045,"square",.045,1320);},
  card:function(){noise(0,.09,3000,.07,.7);note(523,0,.06,"square",.06);note(784,.06,.1,"square",.06);},
  turn:function(){note(659,0,.09,"square",.05);note(988,.1,.18,"square",.05);},
  drum:function(sec){var n=Math.floor(sec*18);for(var i=0;i<n;i++){noise(i/18,.035,1800,.03+.08*(i/n),1.5);note(220*Math.pow(2,i/n),i/18,.04,"square",.015+.03*(i/n));}},
  good:function(){[523,659,784,1047,1319].forEach(function(f,i){note(f,i*.06,i===4?.32:.09,"square",.07);});note(2093,.3,.25,"triangle",.08);noise(.3,.2,7000,.04,.7);},
  bad:function(){note(233,0,.22,"square",.09,175);note(175,.24,.42,"square",.09,110);},
  tick:function(hi){note(hi?1568:1047,0,.03,"square",.045);},
  coin:function(){note(784,0,.04,"square",.05);note(1047,.04,.04,"square",.05);note(1568,.08,.13,"square",.05);},
  strike:function(){note(110,0,.42,"square",.12);note(117,0,.42,"square",.1);noise(0,.1,400,.1,1);},
  ding:function(){note(1568,0,.45,"triangle",.16);note(3136,0,.3,"sine",.06);},
  sting:function(){[392,523,659,784].forEach(function(f,i){note(f,i*.045,.08,"square",.06);});note(1047,.18,.4,"square",.07);note(784,.18,.4,"triangle",.07);},
  fly:function(neg){if(neg)note(660,0,.24,"triangle",.08,220);else note(440,0,.2,"triangle",.07,1320);},
  applause:function(sec){var n=Math.floor((sec||2)*130);for(var i=0;i<n;i++){var t=Math.random()*(sec||2);noise(t,.012+Math.random()*.02,1200+Math.random()*3800,.05*(1-t/(sec||2)*.7),.6);}},
  win:function(){
    [[392,0,.12],[523,.14,.12],[659,.28,.12],[784,.42,.24],[659,.7,.1],[784,.84,.14],[1047,1,1]].forEach(function(n){note(n[0],n[1],n[2]+.06,"square",.08);note(n[0]/2,n[1],n[2]+.06,"triangle",.09);});
    note(659,1,1,"square",.05);note(784,1,1,"square",.05);
    sfx.applause(3);
  }
};

/* ---------- music: one original chiptune loop, written out as notes ---------- */
var NOTE={};
(function(){var n=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];for(var o=1;o<=7;o++)n.forEach(function(k,i){NOTE[k+o]=440*Math.pow(2,(i-9)/12+(o-4));});})();
var SONG={
  chords:["C","Em","F","G","Am","Em","F","G","F","G","Em","Am","Dm","G","C","C"],
  half:{15:"G"},                                  // the last bar turns around on G
  tones:{C:["C","E","G"],Em:["E","G","B"],F:["F","A","C"],G:["G","B","D"],Am:["A","C","E"],Dm:["D","F","A"]},
  bass:{C:"C3",Em:"E3",F:"F3",G:"G2",Am:"A2",Dm:"D3"},
  lead:[
    "E5 . G5 . C6 - . G5 E5 . G5 . A5 - G5 .",
    "B5 - . G5 E5 . G5 . B5 - A5 G5 E5 - . .",
    "A5 . C6 . F5 - . A5 C6 . A5 . G5 - F5 .",
    "G5 - . B5 D6 - B5 . G5 . A5 B5 D6 - - .",
    "C6 . A5 . E5 - . A5 C6 . E6 . D6 - C6 .",
    "B5 - . G5 B5 . D6 . E6 - D6 B5 G5 - . .",
    "A5 . F5 . A5 C6 - A5 F5 . A5 . C6 - D6 .",
    "D6 - B5 . G5 . B5 . D6 - - . G5 A5 B5 D6",
    "C6 - - A5 F5 - A5 - C6 - F6 - E6 - C6 -",
    "D6 - - B5 G5 - B5 - D6 - G6 - F6 - D6 -",
    "E6 - - . B5 - G5 - E5 - G5 - B5 - - .",
    "C6 - - . A5 - E5 - A5 - C6 - E6 - - .",
    "F5 . A5 . D6 - . A5 F5 . A5 . D6 - F6 .",
    "G5 . B5 . D6 - . B5 G6 - F6 - D6 - B5 .",
    "C6 - G5 . E5 . G5 . C6 - E6 - G6 - - .",
    "E6 . C6 . G5 . E5 . D5 . G5 . B5 . D6 ."
  ].map(function(b){return b.split(" ");})
};
var MUS={timer:0,step:0,next:0,mode:"lobby",dur:60/116/4,duck:false,count:0};
function arpTone(name,k){
  var T=SONG.tones[name], root=NOTE[T[0]+"4"], f=NOTE[T[k%3]+"4"];
  if(f<root)f*=2;
  return f*(k>=3?2:1);
}
function musStep(c,i,t){
  var d=MUS.dur, bar=Math.floor(i/16), s=i%16, m=MUS.mode, name=(s>=8&&SONG.half[bar])||SONG.chords[bar];
  var full=m==="lobby"||m==="win", rush=m==="rush";
  MUS.count++;
  /* drums */
  if(full||rush){
    if(s===0||s===8||(s===10&&bar%2===1)){var o=c.createOscillator(),g=c.createGain();o.type="sine";o.frequency.setValueAtTime(160,t);o.frequency.exponentialRampToValueAtTime(48,t+.11);g.gain.setValueAtTime(.42,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(MUSBUS);o.start(t);o.stop(t+.18);}
    var fill=bar%8===7&&s>=12;
    if(s===4||s===12||fill){hiss(c,MUSBUS,t,.11,1900,fill&&s!==12?.08:.13,.8);tone(c,MUSBUS,196,t,.07,"triangle",.08,120);}
    if(rush||s%2===0)hiss(c,MUSBUS,t,.03,8000,s%4===0?.05:.03,1,"highpass");
  }else if(s%4===2)hiss(c,MUSBUS,t,.03,8000,.025,1,"highpass");
  /* bass, on the eighth notes */
  if(s%2===0){
    var r=NOTE[SONG.bass[name]], e=s/2, bf=e===2||e===6?r*2:e===5||e===7?r*1.5:r;
    held(c,MUSBUS,bf,t,d*1.8,"triangle",.15);
    held(c,LEADF,bf*2,t,d*1.2,"square",.016);
  }
  /* chord notes rippling underneath */
  if(full||rush){held(c,LEADF,arpTone(name,[0,1,2,1,0,2,1,3][(s+(bar%2?4:0))%8]),t,d*.85,"square",.017);}
  else if(s%2===0)held(c,LEADF,arpTone(name,[0,1,2,1][(s/2)%4]),t,d*1.6,"triangle",.03);
  /* the tune, only while nobody has to think */
  if(full){
    var tk=SONG.lead[bar][s];
    if(tk!=="."&&tk!=="-"){
      var len=1;while(s+len<16&&SONG.lead[bar][s+len]==="-")len++;
      held(c,LEADF,NOTE[tk],t,len*d*.94,"square",.05);
      held(c,MUSBUS,NOTE[tk]/2,t,len*d*.94,"triangle",.03);
    }
  }
}
function musTick(){
  var c=AC;
  if(!c||c.state!=="running")return;
  if(MUS.next<c.currentTime-.05)MUS.next=c.currentTime+.04;
  while(MUS.next<c.currentTime+.18){musStep(c,MUS.step,MUS.next);MUS.next+=MUS.dur;MUS.step=(MUS.step+1)%256;}
}
function musLevel(){
  if(!AC||!MUSBUS)return;
  var v=[0,.28,.6][opts.music]||0, m=MUS.mode;
  v*=m==="mute"?0:m==="card"?.6:m==="rush"?.8:1;
  if(MUS.duck)v*=.35;
  if(!MUS.timer)v=0;
  MUSBUS.gain.setTargetAtTime(Math.max(.0001,v),AC.currentTime,.1);
}
function musicStart(){
  var c=ctx();
  if(!c||!opts.music)return;
  if(!MUS.timer){MUS.step=0;MUS.next=c.currentTime+.1;MUS.timer=setInterval(musTick,40);}
  musLevel();
}
function musicStop(){
  if(MUS.timer){clearInterval(MUS.timer);MUS.timer=0;}
  musLevel();
}
/* the tune plays on the turn screen, drops back to a quiet bed on a game card, speeds up against the clock */
function musicSync(){
  var m="lobby", ev=G.event;
  if(G.phase==="over")m="win";
  else if(G.phase==="play"&&ev){
    m="card";
    if((ev.type==="simon"&&(ev.phase==="show"||ev.phase==="input"))||(ev.type==="stopc"&&ev.phase==="run"))m="mute";
    else if(ev.phase==="run"&&(ev.type==="challenge"||ev.type==="draw"||ev.type==="speed"||ev.type==="picture"))m="rush";
  }
  MUS.mode=m;MUS.dur=60/(m==="rush"?138:m==="win"?126:116)/4;
  musLevel();
}
/* start the song over after a gap, so a fanfare has room */
function musicRestart(gap){if(AC&&MUS.timer){MUS.step=0;MUS.next=AC.currentTime+gap;}}
var duckT=0;
function duck(on){clearTimeout(duckT);MUS.duck=!!on;if(on)duckT=setTimeout(function(){duck(false);},20000);musLevel();}
document.addEventListener("pointerdown",function(){if(opts.music)musicStart();else if(opts.sound)ctx();},true);
document.addEventListener("keydown",function(){if(opts.music)musicStart();},true);
document.addEventListener("visibilitychange",function(){
  if(!AC)return;
  try{if(document.hidden)AC.suspend();else{AC.resume();MUS.next=AC.currentTime+.06;}}catch(e){}
});
