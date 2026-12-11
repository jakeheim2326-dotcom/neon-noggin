/* ================= step 4: power-ups, halftime, the final wager, the tiebreaker ================= */
IC.eye=['<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/>'];
IC.again=['<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20.5 3.5V9H15"/>'];
IC.redeal=['<rect x="3.5" y="6.5" width="9" height="12.5" rx="1.6" transform="rotate(-10 8 12.75)"/><rect x="11.5" y="5" width="9" height="12.5" rx="1.6" transform="rotate(10 16 11.25)"/>'];
IC.shield=['<path d="M12 2.5l8 3v6.2c0 4.6-3.2 8.2-8 9.8-4.8-1.6-8-5.2-8-9.8V5.5z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'];
TYPES.power={n:"Power-up",e:"bolt"};
TYPES.half={n:"Halftime",e:"clock"};
TYPES.tiebreak={n:"Tiebreaker",e:"target"};
TYPES.bid={n:"Final wager",e:"🏆"};
TYPES.bidsin={n:"Final wager",e:"🏆"};
var POWERS={
  redeal:{n:"Redeal",ic:"redeal",d:"Throw back both cards and get two new ones.",how:"Tap it after your cards flip."},
  extra:{n:"Extra turn",ic:"again",d:"Go again right after this turn.",how:"Tap it after your cards flip."},
  spy:{n:"Spy",ic:"eye",d:"Removes two wrong answers from a trivia question.",how:"Tap it when the question is up."},
  shield:{n:"Shield",ic:"shield",d:"Blocks the next steal against you.",how:"It works by itself."}
};
var POWER_IDS=["redeal","extra","spy","shield"];
function powsOf(x){var S=side(x);if(!Array.isArray(S.pows))S.pows=[];return S.pows;}
function hasPower(x,id){return powsOf(x).indexOf(id)>=0;}
function usePower(x,id){var a=powsOf(x), i=a.indexOf(id);if(i<0)return false;a.splice(i,1);return true;}
/* hand out a power-up, one they don't already hold when there is one. Two is the most anyone holds: after that it pays 100 instead. */
function grantPower(x){
  var a=powsOf(x);
  if(a.length>=2){give(side(x),100);return null;}
  var pool=POWER_IDS.filter(function(id){return a.indexOf(id)<0;});
  var id=rnd(pool.length?pool:POWER_IDS);
  a.push(id);bump(x,"pows");return id;
}
function powLine(id){return id?"Power-up won: "+POWERS[id].n+". "+POWERS[id].d:"Already holding two power-ups, so +100 points instead.";}
function powsEl(x){
  var a=x.pows||[];
  return a.length?el("span",{class:"pws","aria-label":"Power-ups: "+a.map(function(id){return POWERS[id].n;}).join(", ")},a.map(function(id){return el("span",{class:"pw"},[icon(POWERS[id].ic)]);})):null;
}
function powerFace(id,title){
  var W=POWERS[id];
  return el("div",{class:"cardface power"},[el("span",{class:"pwbig"},[icon(W.ic)]),el("h3",{text:title}),el("p",{text:W.d+" "+W.how})]);
}
function powBtn(id,fn,off,label){
  var b=el("button",{class:"btn pow",type:"button","aria-label":"Use "+POWERS[id].n,on:{click:fn}},[icon(POWERS[id].ic),document.createTextNode(label||POWERS[id].n)]);
  if(off)b.disabled=true;
  return b;
}
function cleanPows(a){return Array.isArray(a)?a.filter(function(id){return !!POWERS[id];}).slice(0,2):[];}
/* the power-ups the player can use at the table */
function powerBar(P){
  return powsOf(P).filter(function(id){return id==="redeal"||id==="extra";}).map(function(id){return powBtn(id,id==="redeal"?useRedeal:useExtra,id==="extra"&&G.extra);});
}
/* redeal and extra turn are played from the table, after the cards flip */
function useRedeal(){
  var P=cur();
  if(G.phase!=="play"||G.step!=="choose"||G.event||ui.flipping||!usePower(P,"redeal"))return;
  dealTurn();saveGame();
  ensureTrivia(pk(P.age),false);
  toast("Redeal! Two new cards.");
  render();flipCards();
}
function useExtra(){
  var P=cur();
  if(G.phase!=="play"||G.step!=="choose"||G.event||G.extra||!usePower(P,"extra"))return;
  G.extra=true;saveGame();sfx.ding();
  toast(nm(P)+" goes again after this turn.");
  render();
}
/* spy: two wrong answers come off the question */
function useSpy(){
  var ev=G.event, P=cur();
  if(!ev||ev.type!=="trivia"||ev.phase!=="q"||!ev.q||ev.locked!==null||ev.spy||ev.q.choices.length<4||!usePower(P,"spy"))return;
  ev.spy=shuffle(ev.q.choices.filter(function(c){return c!==ev.q.answer;})).slice(0,2);
  sfx.sting();render();
}
function stagePower(ev,P,body,next){
  if(ev.id)body.appendChild(powerFace(ev.id,"Power-up: "+POWERS[ev.id].n));
  else body.appendChild(el("div",{class:"cardface"},[pic("bolt"),el("h3",{text:"Hands full"}),el("p",{text:nm(side(P))+" already holds two power-ups, so take 100 points instead."})]));
  body.appendChild(next());
}

/* ---------- who is on top, and who is at the bottom ---------- */
function names(list){
  var n=list.map(nm);
  return n.length<2?n.join(""):n.slice(0,-1).join(", ")+" and "+n[n.length-1];
}
function tiedTop(){
  var R=rows(), best=Math.max.apply(null,R.map(function(x){return x.score;}));
  return R.filter(function(x){return x.score===best;});
}
function tiedLast(){
  var R=rows(), low=Math.min.apply(null,R.map(function(x){return x.score;}));
  return R.filter(function(x){return x.score===low;});
}
function closestQ(){var cl=fresh("closest",CLOSEST,function(x){return x[0];});return {q:cl[0],ans:cl[1]};}

/* ---------- halftime: standings, one closest guess for everybody, a free power-up for last place ---------- */
function halfRound(){return Math.ceil(G.rounds/2);}
function setHalf(){
  var c=closestQ();
  G.half=1;G.step="event";G.space=null;G.deal=null;
  if(!G.teams){var rk=ranks();G.players.forEach(function(p,i){stat(p).half=rk[i];});}      // for the comeback award
  G.event={type:"half",phase:"show",q:c.q,ans:c.ans};
}
function startHalf(){
  setHalf();saveGame();
  sfx.sting();sfx.applause(1.4);cheer("medium");
  render();
}
function halfLead(){
  var T=tiedTop(), R=rows();
  if(!T[0].score)return "Nobody is on the board yet.";
  if(T.length===R.length)return "All tied up at "+T[0].score+" points.";
  if(T.length>1)return names(T)+" are tied for the lead at "+T[0].score+".";
  return nm(T[0])+" leads with "+T[0].score+" points.";
}
function stageHalf(ev,body,next){
  var go=function(ph){return function(){ev.phase=ph;ev.shown=false;sfx.tap();renderStage();};};
  if(ev.phase==="show"){
    body.appendChild(el("div",{class:"cardface"},[pic("clock"),el("h3",{text:"Halftime!"}),el("p",{class:"lead",text:halfLead()}),
      el("p",{text:"Next: one closest-guess question for everybody, worth 150. Then last place gets a free power-up."})]));
    body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn big",type:"button","data-focus":true,text:"Let’s go",on:{click:go("ask")}})]));
    return;
  }
  if(ev.phase==="gift"){
    var g=ev.gifts;
    if(g.length===1&&g[0].id)body.appendChild(powerFace(g[0].id,nm(g[0].who)+" gets a "+POWERS[g[0].id].n));
    else{
      var box=el("div",{class:"cardface gifts"},[pic("bolt"),el("h3",{text:g.length===rows().length&&g.length>1?"A power-up for everybody":g.length>1?"Tied for last":"Last place"})]);
      g.forEach(function(x){box.appendChild(el("p",{},[el("b",{text:nm(x.who)+": "}),document.createTextNode(x.id?POWERS[x.id].n+". "+POWERS[x.id].d:"already holds two power-ups, so +100 points.")]));});
      body.appendChild(box);
    }
    body.appendChild(next("Back to the game"));
    return;
  }
  body.appendChild(el("p",{class:"kicker",text:"Halftime question. Everybody plays. Closest guess wins 150 points."}));
  body.appendChild(el("p",{class:"prompt",text:ev.q}));
  if(ev.phase==="ask"){
    body.appendChild(el("p",{class:"kicker",style:"text-align:center",text:"Everyone says a number out loud, youngest first. No changing it."}));
    body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn",type:"button","data-focus":true,text:"Show the answer",on:{click:function(){ev.phase="reveal";sfx.sting();renderStage();}}})]));
    return;
  }
  body.appendChild(el("p",{class:"bigclock",style:"font-size:3.6em",text:ev.ans.toLocaleString("en-US")}));
  if(ev.phase==="reveal"){
    body.appendChild(el("p",{class:"kicker",style:"text-align:center",text:"Who was closest?"}));
    var grid=el("div",{class:"grid4"});
    G.players.forEach(function(w,i){
      grid.appendChild(el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.who=w;ev.phase="won";give(w,150);sfx.good();flash("#FFE94A");cheer("medium");renderStage();}}},[tok(w),el("span",{class:"pname",text:nm(w)})]));
    });
    body.appendChild(grid);
    return;
  }
  body.appendChild(ban("good","happy",nm(ev.who)+" was closest. +150 points").box);
  body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn",type:"button","data-focus":true,text:"Free power-up",on:{click:function(){
    ev.gifts=tiedLast().map(function(x){return {who:x,id:grantPower(x)};});
    ev.phase="gift";ev.shown=false;sfx.sting();flash("#22E3FF");render();
  }}})]));
}

/* ---------- the final wager: leader bets first, last place bets last, then one question each ---------- */
function finalRep(x){return x.members?teamUp(x):x;}                  // who plays the final for a side
function setFinal(){
  var R=rows().slice().sort(function(a,b){return b.score-a.score||rowOf(a)-rowOf(b);});
  G.final={stage:"bid",order:R.map(function(x){return G.players.indexOf(finalRep(x));}),i:-1,bids:{}};
  G.turn=G.final.order[0];G.step="event";G.space=null;G.deal=null;G.event={type:"finalintro"};
}
function startFinal(){setFinal();saveGame();sfx.sting();render();}
function nextFinal(){
  var F=G.final, n=F.order.length;
  F.i++;G.step="event";G.space=null;
  if(F.stage==="bid"&&F.i>=n){
    F.stage="ask";F.i=-1;G.turn=F.order[n-1];G.event={type:"bidsin"};
    saveGame();sfx.sting();render();return;
  }
  if(F.stage==="bid"){
    G.turn=F.order[F.i];
    G.event={type:"bid",phase:"cat",cats:shuffle(catsOn()).slice(0,3),cat:null,text:""};
    saveGame();sfx.card();render();return;
  }
  if(F.i>=n){finishGame();return;}
  G.turn=F.order[n-1-F.i];                                            // questions run the other way: last place first
  var P=cur(), b=F.bids[rowOf(side(P))]||{cat:rnd(CAT_IDS),bid:0};
  G.event={type:"trivia",mode:"final",cat:b.cat,phase:"go",bid:b.bid,fdiff:(P.lvl||0)>0?"hard":"medium"};
  saveGame();
  ensureTrivia(pk(P.age),false);
  sfx.card();render();
}
function bidCap(P){return Math.max(100,P.score);}
function lockBid(){
  var ev=G.event, P=cur();
  if(!ev||ev.type!=="bid"||ev.phase!=="amount"||!G.final)return;
  var bid=Math.max(0,Math.min(bidCap(P),Number(ev.text)||0));
  G.final.bids[rowOf(side(P))]={cat:ev.cat,bid:bid};peak(P,"bet",bid);
  sfx.ding();flash("#FFE94A");
  endTurn();
}
function stageBid(ev,P,body){
  var S=side(P), cap=bidCap(P);
  if(ev.phase==="cat"){
    body.appendChild(el("p",{class:"kicker",text:nm(S)+" has "+S.score+" points. "+(G.teams?nm(P)+" answers. ":"")+"Pick the category for your final question."}));
    var g=el("div",{class:"grid3"});
    ev.cats.forEach(function(c,i){
      g.appendChild(el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.cat=c;ev.phase="amount";ev.text="";ev.shown=false;sfx.tap();renderStage();}}},[pic(CATS[c].e),el("span",{text:CATS[c].n})]));
    });
    body.appendChild(g);
    return;
  }
  var num=el("p",{class:"bidnum","aria-live":"polite",text:ev.text||"0"});
  var show=function(){num.textContent=ev.text||"0";};
  var key=function(d){
    var t=(ev.text||"")+d;
    t=String(Math.min(cap,Number(t)||0));
    ev.text=t==="0"?"":t;sfx.tap();show();
  };
  var pad=el("div",{class:"keypad"});
  "123456789".split("").forEach(function(d){pad.appendChild(el("button",{type:"button",text:d,on:{click:function(){key(d);}}}));});
  pad.appendChild(el("button",{type:"button",class:"wide",text:"Delete",on:{click:function(){ev.text=(ev.text||"").slice(0,-1);sfx.tap();show();}}}));
  pad.appendChild(el("button",{type:"button",text:"0",on:{click:function(){key("0");}}}));
  pad.appendChild(el("button",{type:"button",class:"wide",text:"All in",on:{click:function(){ev.text=String(cap);sfx.tap();show();}}}));
  var left=el("div",{class:"side"},[
    el("p",{class:"kicker",text:CATS[ev.cat].n+". "+nm(S)+" has "+S.score+" points."}),
    el("p",{class:"prompt left",text:"How much do you bet?"}),
    num,
    el("p",{class:"kicker",text:"Any number from 0 to "+cap+". Right wins it, wrong loses it."}),
    el("div",{class:"foot"},[
      el("button",{class:"btn ghost",type:"button",text:"Back",on:{click:function(){ev.phase="cat";ev.shown=false;sfx.tap();renderStage();}}}),
      el("button",{class:"btn big",type:"button","data-focus":true,text:"Lock it in",on:{click:lockBid}})
    ])
  ]);
  body.appendChild(el("div",{class:"split bidbox"},[left,pad]));
}

/* ---------- a tie at the top goes to one closest-guess question ---------- */
function setTie(T){
  var c=closestQ();
  G.champ=null;G.tie={rows:T.map(rowOf)};G.step="event";G.space=null;G.deal=null;
  G.event={type:"tiebreak",phase:"ask",q:c.q,ans:c.ans};
}
function finishGame(){
  var T=tiedTop();
  if(T.length>1&&!G.tieDone){setTie(T);saveGame();sfx.sting();render();return;}
  G.done=true;G.phase="over";render();
}
function stageTie(ev,body,next){
  var T=G.tie.rows.map(function(i){return rows()[i];}), who=names(T);
  body.appendChild(el("p",{class:"kicker",text:"Tiebreaker! "+who+" are tied at "+T[0].score+". Closest guess wins the game."}));
  body.appendChild(el("p",{class:"prompt",text:ev.q}));
  if(ev.phase==="ask"){
    body.appendChild(el("p",{class:"kicker",style:"text-align:center",text:"Only "+who+" guess. Say a number out loud. No changing it."}));
    body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn",type:"button","data-focus":true,text:"Show the answer",on:{click:function(){ev.phase="reveal";sfx.sting();renderStage();}}})]));
    return;
  }
  body.appendChild(el("p",{class:"bigclock",style:"font-size:3.6em",text:ev.ans.toLocaleString("en-US")}));
  if(ev.phase==="reveal"){
    body.appendChild(el("p",{class:"kicker",style:"text-align:center",text:"Who was closest?"}));
    var g=el("div",{class:"grid4"});
    T.forEach(function(w,i){
      g.appendChild(el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.who=w;ev.phase="done";G.champ=rowOf(w);G.tieDone=true;sfx.good();flash("#FFE94A");cheer("big");renderStage();}}},[tok(w),el("span",{class:"pname",text:nm(w)})]));
    });
    body.appendChild(g);
    return;
  }
  body.appendChild(ban("good","happy",nm(ev.who)+" wins the tiebreaker!").box);
  body.appendChild(next("See the winner"));
}
