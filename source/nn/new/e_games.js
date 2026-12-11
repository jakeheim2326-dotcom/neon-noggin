/* ---------- prize wheel: wheel on the left, the words and the button on the right ---------- */
function stageWheel(ev,P,body,next){
  var W=ev.segs, seg=360/W.length;
  var grad=W.map(function(s,i){return s.c+" "+(i*seg)+"deg "+((i+1)*seg)+"deg";}).join(",");
  var wheel=el("div",{class:"wheel",style:"background:conic-gradient("+grad+");transform:rotate("+(ev.phase==="done"?ev.turns:0)+"deg)"+(ev.phase==="done"?";transition:none":"")},
    W.map(function(s,i){return el("span",{style:"transform:rotate("+((i+.5)*seg)+"deg)"},[el("b",{class:s.k==="pts"?"num":"",text:s.l})]);}));
  var side=el("div",{class:"side"});
  body.appendChild(el("div",{class:"split"},[el("div",{class:"wheelwrap"},[el("i",{class:"ptr"}),wheel,el("i",{class:"hubcap"})]),side]));
  if(ev.phase==="ready"){
    side.appendChild(el("p",{class:"prompt left",text:"Give it a spin, "+nm(P)+"."}));
    side.appendChild(el("p",{class:"kicker",text:"Points, a power-up, an extra turn, a steal, double points, Plinko"+(G.prizes>0?" or the prize bag.":".")}));
    side.appendChild(el("div",{class:"foot"},[el("button",{class:"btn big",type:"button","data-focus":true,text:"Spin",on:{click:function(){spinWheel(ev);}}})]));
  }else if(ev.phase==="spin"){
    side.appendChild(el("p",{class:"prompt left",text:"Round and round…"}));
  }else{
    if(ev.seg.k==="prize")side.appendChild(el("p",{class:"prize",text:"Prize bag!"}));
    side.appendChild(ban(ev.mood==="happy"?"good":"note",ev.mood,ev.text,ev.sub||null).box);
    if(ev.seg.k==="plinko")side.appendChild(el("div",{class:"foot"},[el("button",{class:"btn","data-focus":true,type:"button",text:"Drop the chip",on:{click:function(){G.event=makeEvent("plinko");sfx.card();renderStage();}}})]));
    else side.appendChild(next());
  }
}

/* ---------- copy cat ---------- */
function stageSimon(ev,P,body,next){
  var pads=el("div",{class:"pads"});
  PADCOL.forEach(function(c,i){
    pads.appendChild(el("button",{type:"button",style:"--pc:"+c,"aria-label":"Pad "+(i+1),on:{click:function(){
      if(ev.phase!=="input")return;
      padFlash(i,180);
      if(ev.seq[ev.input.length]!==i){ev.phase="done";ev.slip=true;ev.had=ev.won;if(!small(P))ev.won=Math.round(ev.won/2);give(P,ev.won);sfx.bad();renderStage();shake(ST.querySelector(".stage"));return;}
      ev.input.push(i);
      if(ev.input.length===ev.seq.length){
        ev.won+=100;ev.level++;sfx.ding();
        if(ev.level>=ev.lens.length){ev.phase="done";give(P,ev.won);sfx.good();flash("#4BE39A");cheer("big");renderStage();}
        else{ev.phase="show";setTimeout(function(){if(G.event===ev)padPlay(ev);},REDUCED?60:700);}
      }
    }}}));
  });
  var side=el("div",{class:"side"});
  body.appendChild(el("div",{class:"split"},[pads,side]));
  if(ev.phase==="ready"){
    side.appendChild(el("p",{class:"prompt left",text:"Watch the pads light up. Then tap them back in the same order."}));
    side.appendChild(el("p",{class:"kicker",text:"Three rounds, 100 points each. One slip ends it"+(small(P)?".":" and you keep half.")}));
    side.appendChild(el("div",{class:"foot"},[el("button",{class:"btn big",type:"button","data-focus":true,text:"Start",on:{click:function(){padPlay(ev);}}})]));
  }else if(ev.phase==="show"){
    side.appendChild(el("p",{class:"tally",text:"Round "+(ev.level+1)+" of 3"}));
    side.appendChild(el("p",{class:"prompt left",text:"Watch…"}));
  }else if(ev.phase==="input"){
    side.appendChild(el("p",{class:"tally",text:"Round "+(ev.level+1)+" of 3"}));
    side.appendChild(el("p",{class:"prompt left",text:"Your turn. Tap the pattern."}));
  }else{
    side.appendChild(ban(!ev.slip?"good":ev.won?"note":"bad",!ev.slip?"happy":ev.won?"idle":"sad",!ev.slip?"Perfect memory! +300 points":ev.won?(ev.won<ev.had?"A slip. You keep half: +"+ev.won+" points.":"A slip. You keep "+ev.won+" points."):"Missed the first one. No points.").box);
    side.appendChild(next());
  }
}

/* ---------- plinko ---------- */
function drawPlinko(ev,cv){
  if(!cv)return;
  var x=cv.getContext("2d"),P=cur();
  if(cv.width!==PK.W){cv.width=PK.W;cv.height=PK.H;}
  x.clearRect(0,0,PK.W,PK.H);
  PK.slots.forEach(function(v,i){
    var bag=ev.bag&&i===PK.bag;
    x.fillStyle=bag?"#FFFFFF":v>=500?"#FFE94A":v>=300?"#FF3DBD":v>=100?"#22E3FF":"#1E1E2C";
    x.fillRect(i*80+3,PK.floor+6,74,PK.H-PK.floor-10);
    x.fillStyle=v>=100?"#0A0A12":"#FFFFFF";x.font="400 "+(bag?28:32)+"px \"Russo One\", \"Arial Black\", sans-serif";x.textAlign="center";x.textBaseline="middle";
    x.fillText(bag?"BAG":String(v),i*80+40,PK.floor+42);
    if(ev.slot===i&&ev.phase==="done"){x.strokeStyle="#FFFFFF";x.lineWidth=6;x.strokeRect(i*80+5,PK.floor+8,70,PK.H-PK.floor-14);}
  });
  x.fillStyle="#3A3A55";
  for(var d=0;d<=7;d++)x.fillRect(d*80-3,PK.floor,6,PK.H-PK.floor);
  pkPegs().forEach(function(p){x.beginPath();x.arc(p[0],p[1],PK.pr,0,6.3);x.fillStyle="#FFFFFF";x.fill();});
  if(ev.phase==="aim"){
    x.fillStyle="#FFE94A";
    for(var a=0;a<7;a++){var ax=a*80+40;x.beginPath();x.moveTo(ax-16,22);x.lineTo(ax+16,22);x.lineTo(ax,50);x.closePath();x.fill();}
  }
  var b=ev.ball;
  if(b){
    x.beginPath();x.arc(b.x,b.y,PK.r,0,6.3);x.fillStyle=P.col;x.fill();x.lineWidth=4;x.strokeStyle="#FFFFFF";x.stroke();
    if(ev.img&&ev.img.complete&&ev.img.naturalWidth)x.drawImage(ev.img,b.x-PK.r*.85,b.y-PK.r*.85,PK.r*1.7,PK.r*1.7);
  }
}
function stagePlinko(ev,P,body,next){
  var cv=el("canvas",{class:"plinko","aria-label":"Plinko board",role:"img"});
  cv.addEventListener("click",function(e){var r=cv.getBoundingClientRect();dropPlinko(ev,(e.clientX-r.left)/r.width);});
  var side=el("div",{class:"side"});
  body.appendChild(el("div",{class:"split"},[cv,side]));
  drawPlinko(ev,cv);
  if(ev.phase==="aim"){
    side.appendChild(el("p",{class:"prompt left",text:"Tap along the top of the board to drop your chip."}));
    side.appendChild(el("p",{class:"kicker",text:"Wherever it lands is what you win. The middle slot pays 500."+(ev.bag?" BAG wins a pick from the prize bag.":"")}));
    side.appendChild(el("div",{class:"foot"},[el("button",{class:"btn ghost",type:"button",text:"Drop it for me",on:{click:function(){dropPlinko(ev,.15+Math.random()*.7);}}})]));
  }else if(ev.phase==="drop"){
    side.appendChild(el("p",{class:"prompt left",text:"Come on, big money…"}));
  }else{
    if(ev.prize){side.appendChild(el("p",{class:"prize",text:"Prize bag!"}));side.appendChild(ban("good","happy",nm(P)+" picks a prize from the prize bag!").box);}
    else side.appendChild(ban(ev.pts>=300?"good":"note",ev.pts>=300?"happy":"idle","It lands on "+ev.pts+" points!",ev.pts>=500?"Jackpot slot!":ev.pts<=150?"The pegs were not kind.":"").box);
    side.appendChild(next());
  }
}

/* ---------- draw it: draw a secret word with a finger ---------- */
function paintPad(cv,strokes){
  var x=cv.getContext("2d");
  x.clearRect(0,0,cv.width,cv.height);
  x.lineCap="round";x.lineJoin="round";x.lineWidth=9;x.strokeStyle="#FFFFFF";x.fillStyle="#FFFFFF";
  strokes.forEach(function(s){
    if(s.length===1){x.beginPath();x.arc(s[0][0],s[0][1],4.5,0,6.3);x.fill();return;}
    x.beginPath();x.moveTo(s[0][0],s[0][1]);
    for(var i=1;i<s.length;i++)x.lineTo(s[i][0],s[i][1]);
    x.stroke();
  });
}
function drawPad(ev,live){
  var cv=el("canvas",{class:"pad"+(live?"":" still"),width:"700",height:"524",role:"img","aria-label":"Drawing"});
  paintPad(cv,ev.strokes);
  if(!live)return cv;
  var cur2=null;
  function at(e){var r=cv.getBoundingClientRect();return [Math.round((e.clientX-r.left)/r.width*cv.width),Math.round((e.clientY-r.top)/r.height*cv.height)];}
  cv.addEventListener("pointerdown",function(e){
    e.preventDefault();
    try{cv.setPointerCapture(e.pointerId);}catch(x){}
    cur2=[at(e)];ev.strokes.push(cur2);paintPad(cv,ev.strokes);
  });
  cv.addEventListener("pointermove",function(e){
    if(!cur2)return;
    e.preventDefault();
    var p=at(e), l=cur2[cur2.length-1];
    if(Math.abs(p[0]-l[0])+Math.abs(p[1]-l[1])<3)return;
    cur2.push(p);
    var x=cv.getContext("2d");x.beginPath();x.moveTo(l[0],l[1]);x.lineTo(p[0],p[1]);x.stroke();
  });
  var up=function(){cur2=null;};
  cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
  return cv;
}
function stageDraw(ev,P,body,next){
  if(ev.phase==="eyes"){
    body.appendChild(el("div",{class:"cardface"},[pic("pencil"),el("h3",{text:"Everyone but "+nm(P)+", close your eyes"}),el("p",{text:nm(P)+" gets a secret word and draws it with a finger. No letters, no numbers, no talking. If someone guesses it, "+nm(P)+" wins 150 and the guesser wins 100."})]));
    body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn big",type:"button","data-focus":true,text:"Show me",on:{click:function(){
      ev.phase="word";renderStage();
      startCount(ev,4,function(){ev.phase="run";startCount(ev,60,function(){ev.phase="done";ev.got=false;sfx.strike();renderStage();});sfx.sting();renderStage();});
    }}})]));
  }else if(ev.phase==="word"){
    body.appendChild(el("p",{class:"kicker",style:"text-align:center",text:"Only "+nm(P)+" looks. It disappears in a few seconds."}));
    body.appendChild(el("p",{class:"secret",text:ev.word}));
    body.appendChild(timerBar(ev));
  }else if(ev.phase==="run"){
    var pad=drawPad(ev,true), side=el("div",{class:"side"});
    side.appendChild(el("p",{class:"count",text:countNow(ev)}));
    side.appendChild(timerBar(ev));
    side.appendChild(el("p",{class:"kicker",text:"Eyes open! Guess out loud."}));
    side.appendChild(el("div",{class:"foot stack"},[
      el("div",{class:"pair"},[
        el("button",{class:"btn ghost",type:"button",text:"Undo",on:{click:function(){if(ev.strokes.length){ev.strokes.pop();paintPad(pad,ev.strokes);}sfx.tap();}}}),
        el("button",{class:"btn ghost",type:"button",text:"Clear",on:{click:function(){ev.strokes.length=0;paintPad(pad,ev.strokes);sfx.tap();}}})
      ]),
      el("button",{class:"btn ghost",type:"button",text:"Give up",on:{click:function(){clearInterval(gameTimer);ev.phase="done";ev.got=false;sfx.bad();renderStage();}}}),
      el("button",{class:"btn",type:"button",text:"Got it!",on:{click:function(){clearInterval(gameTimer);ev.phase=G.players.length>1?"who":"done";ev.got=true;if(ev.phase==="done"){give(P,150);sfx.good();}renderStage();}}})
    ]));
    body.appendChild(el("div",{class:"split draw"},[pad,side]));
  }else if(ev.phase==="who"){
    body.appendChild(el("p",{class:"prompt",text:"It was “"+ev.word+"”. Who guessed it?"}));
    var g=el("div",{class:"grid4"});
    G.players.filter(function(x){return x!==P;}).forEach(function(w,i){
      g.appendChild(el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.guesser=w;ev.phase="done";give(P,150);give(w,100);sfx.good();flash("#4BE39A");cheer("medium");renderStage();}}},[tok(w),el("span",{class:"pname",text:nm(w)})]));
    });
    body.appendChild(g);
  }else{
    artKeep(ev,P);
    var side2=el("div",{class:"side"});
    side2.appendChild(el("p",{class:"tally",text:"The word was"}));
    side2.appendChild(el("p",{class:"prompt left",text:ev.word}));
    side2.appendChild(ban(ev.got?"good":"bad",ev.got?"happy":"sad",ev.got?nm(P)+" +150"+(ev.guesser?", "+nm(ev.guesser)+" +100":""):"Nobody got it.").box);
    side2.appendChild(next());
    body.appendChild(el("div",{class:"split draw"},[drawPad(ev,false),side2]));
  }
}
