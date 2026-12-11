/* ---------- turn flow: deal two cards, pick one ---------- */
/* one shared deck of games, so every game shows up before any repeats */
/* Draw it is in three times, the wheel once */
var GAMES=["draw","plinko","wordp","know","tod","simon","picture","closest","speed","vote","survey","stopc","hilo","bet","challenge","wyr","nobrainer","duel","draw","mystery","wheel","picture","pairs","don","ttt","draw"];
var TWO_OFTEN=.5;
var TWO_GAMES=.3;                 // how often a turn deals two games instead of trivia and a game
function gameOn(g){return !(opts.off&&opts.off[g]);}
function catOn(c){return !(opts.catOff&&opts.catOff[c]);}
function catsOn(){var l=CAT_IDS.filter(catOn);return l.length?l:CAT_IDS.slice();}
function newDeck(last){
  var L=GAMES.filter(gameOn), d, g=0;
  if(!L.length)L=GAMES.slice();
  do{d=shuffle(L);}while(g++<120&&(d[0]===last||d.some(function(x,i){return i>0&&x===d[i-1];})));
  return d;
}
function dealTurn(){
  var P=cur();
  var take=function(){
    var g, n=0;
    do{
      if(!Array.isArray(G.deck)||!G.deck.length)G.deck=newDeck(G.lastGame);
      g=G.deck.shift();
    }while(!gameOn(g)&&n++<80);          // a game switched off since the deck was built is skipped
    G.lastGame=g;return g;
  };
  var game=take();
  /* Most turns: one trivia card and one game. Sometimes: two different games. Never two trivia cards.
     Not twice running for the same player, and not while a double is waiting on a trivia question. */
  var dial=opts.two===0||opts.two===2?opts.two:1;          // Off, Sometimes, Often
  var both=!P.dbl&&(dial===2?Math.random()<TWO_OFTEN:dial===1&&!P.twoLast&&Math.random()<TWO_GAMES);
  P.twoLast=both;
  if(both){
    var g2=take(), n=0;
    while(g2===game&&n++<6)g2=take();
    G.deal=[{t:game},{t:g2}];
  }else{
    var cat, tries=0;
    do{
      if(!Array.isArray(P.cats)||!P.cats.length){P.cats=shuffle(catsOn());if(P.cats.length>1&&P.cats[0]===P.lastCat)P.cats.push(P.cats.shift());}
      cat=P.cats.shift();
    }while(!catOn(cat)&&tries++<40);          // a category switched off since this player's list was built is skipped
    P.lastCat=cat;
    var tri={t:"cat",c:cat}, gm={t:game};
    G.deal=Math.random()<.5?[tri,gm]:[gm,tri];
  }
  G.step="ready";G.event=null;G.space=null;
}
function beginTurn(first){
  dealTurn();
  if(!first)sfx.turn();
  saveGame();
  var t=pk(cur().age);ensureTrivia(t,false);ensureSurveys();ensureParty();
  render();
}
function flipCards(){
  if(G.step!=="ready"||ui.flipping)return;
  var cards=[].slice.call(ST.querySelectorAll(".dcard"));
  sfx.card();
  if(REDUCED||!cards.length||!cards[0].animate){G.step="choose";render();return;}
  ui.flipping=true;
  cards.forEach(function(c,i){c.animate([{transform:"rotateY(0deg)"},{transform:"rotateY(90deg)"}],{duration:170,delay:i*110,easing:"ease-in",fill:"forwards"});});
  setTimeout(function(){
    ui.flipping=false;
    if(G.phase!=="play"||G.step!=="ready")return;
    G.step="choose";render();
    [].slice.call(ST.querySelectorAll(".dcard")).forEach(function(c,i){c.animate([{transform:"rotateY(-90deg)"},{transform:"rotateY(0deg)"}],{duration:200,delay:i*110,easing:"ease-out",fill:"backwards"});});
    sfx.ding();
  },310);
}
function chooseCard(k){
  if(G.step!=="choose"||ui.flipping||!G.deal||!G.deal[k])return;
  var sp=G.deal[k];
  G.space=sp;G.pick=k;G.step="event";G.event=makeEvent(sp.t,sp.c);
  sfx.card();
  render();
}
/* what each card says on the table */
function blurb(sp,P){
  if(sp.t==="cat")return P.dbl?"Double points this turn. A miss still costs half.":small(P)?"Play for 100, 200 or 300.":"Play for 100, 200 or 300. A miss costs half.";
  if(sp.t==="wheel")return G.prizes>0?"Spin for points or the prize bag.":"Spin for up to 300 points.";
  if(sp.t==="plinko"&&G.prizes>0)return "Drop a chip. Win up to 500 or the prize bag.";
  return TYPES[sp.t].d||"";
}
/* what each card is worth, shown on the card */
function worthOf(sp,P){
  if(sp.t==="cat")return P.dbl?"Up to 600":"Up to 300";
  if(sp.t==="nobrainer"&&small(P))return "Win 150";
  var R=RULES[sp.t];return R?R.w:"";
}
/* ---------- save the game at the start of every turn, so a reload picks it back up ---------- */
function saveGame(){
  if(G.phase!=="play"){save("bt-game",null);return;}
  save("bt-game",{at:Date.now(),G:{teams:G.teams?G.teams.map(function(T){return {score:T.score,ptr:T.ptr,badges:T.badges||[],pows:T.pows||[]};}):null,slot:G.slot||0,half:G.half||0,tie:G.tie?1:0,prizes:G.prizes,turn:G.turn,round:G.round,rounds:G.rounds,extra:!!G.extra,deck:G.deck,lastGame:G.lastGame,deal:G.deal,art:Array.isArray(G.art)?G.art:[],
    final:G.final?{stage:G.final.stage,order:G.final.order,i:G.final.i,bids:G.final.bids}:null,
    players:G.players.map(function(p){return {ch:p.ch,age:p.age,name:p.name,col:p.col,score:p.score,dbl:!!p.dbl,streak:p.streak||0,cats:p.cats||[],lastCat:p.lastCat||null,team:p.team,badges:p.badges||[],pows:p.pows||[],lvl:p.lvl||0,cold:p.cold||0,st:p.st||{}};})}});
}
function resumeGame(){
  var s=load("bt-game",null);
  if(!s||!s.G||!Array.isArray(s.G.players)||!s.G.players.length||!(Date.now()-s.at<6*3600*1000))return false;
  var g=s.G;
  G={phase:"play",prizes:typeof g.prizes==="number"?g.prizes:0,turn:Math.max(0,Math.min(g.turn||0,g.players.length-1)),round:g.round||1,rounds:g.rounds||8,step:"ready",event:null,space:null,extra:!!g.extra,
     deck:Array.isArray(g.deck)?g.deck.filter(function(x){return TYPES[x];}):null,lastGame:g.lastGame||null,deal:null,final:null,tie:null,champ:null,tieDone:false,half:g.half===1?1:g.half===2?2:g.half===0?0:((g.round||1)>Math.ceil((g.rounds||8)/2)?2:0),
     players:g.players.map(function(p,i){return {ch:(IC[p.ch]||IMG[p.ch]||CH[p.ch])?p.ch:CHARS[i%CHARS.length],age:typeof p.age==="number"?p.age:40,name:String(p.name||"Player "+(i+1)),col:p.col||PCOL[i%PCOL.length],score:Math.max(0,Number(p.score)||0),shown:Math.max(0,Number(p.score)||0),
       dbl:!!p.dbl,streak:p.streak||0,cats:Array.isArray(p.cats)?p.cats.filter(function(c){return CATS[c];}):[],lastCat:p.lastCat||null,
       team:p.team,badges:Array.isArray(p.badges)?p.badges.filter(function(c){return CATS[c];}):[],pows:cleanPows(p.pows),lvl:p.lvl>0?1:p.lvl<0?-1:0,cold:p.cold||0,st:p.st&&typeof p.st==="object"?p.st:{}};})};
  G.teams=null;G.slot=0;G.art=artClean(g.art);
  if(Array.isArray(g.teams)&&g.teams.length>=2&&g.teams.length<=3&&G.players.every(function(p){return p.team>=0&&p.team<g.teams.length;})){
    G.teams=g.teams.map(function(T,t){return {name:TEAMS[t].name,col:TEAMS[t].col,ch:TEAMS[t].ch,score:Math.max(0,Number(T.score)||0),shown:Math.max(0,Number(T.score)||0),badges:Array.isArray(T.badges)?T.badges.filter(function(c){return CATS[c];}):[],pows:cleanPows(T.pows),ptr:Number(T.ptr)||0,members:[]};});
    G.players.forEach(function(p,i){G.teams[p.team].members.push(i);});
    if(G.teams.some(function(T){return !T.members.length;}))G.teams=null;
    else{linkTeams();G.slot=Math.max(0,Math.min(Number(g.slot)||0,turnsPerRound()-1));}
  }
  var tiers={};
  G.players.forEach(function(p){tiers[pk(p.age)]=1;});
  Object.keys(tiers).forEach(function(t){ensureTrivia(t,false);});
  ensureSurveys();ensureParty();
  if(g.final&&Array.isArray(g.final.order)&&g.final.order.length&&g.final.order.every(function(i){return !!G.players[i];})){
    if(g.tie&&tiedTop().length>1){setTie(tiedTop());return true;}
    if(g.final.stage!=="bid"&&g.final.stage!=="ask"){setFinal();return true;}           // a save from before the new final wager
    var bids={};
    Object.keys(g.final.bids||{}).forEach(function(k){var b=g.final.bids[k];if(b&&CATS[b.cat])bids[k]={cat:b.cat,bid:Math.max(0,Number(b.bid)||0)};});
    G.final={stage:g.final.stage,order:g.final.order,i:g.final.i,bids:bids};
    if(!(G.final.i>=0)){
      G.final.i=-1;G.step="event";
      if(G.final.stage==="bid"){G.turn=G.final.order[0];G.event={type:"finalintro"};}
      else{G.turn=G.final.order[G.final.order.length-1];G.event={type:"bidsin"};}
      return true;
    }
    G.final.i--;nextFinal();return true;
  }
  if(g.tie&&tiedTop().length>1){setTie(tiedTop());return true;}
  if(G.half===1){setHalf();return true;}
  var ok=Array.isArray(g.deal)&&g.deal.length===2&&g.deal.every(function(sp){return sp&&(sp.t==="cat"?CATS[sp.c]:TYPES[sp.t]);});
  if(ok)G.deal=g.deal;else dealTurn();
  return true;
}
