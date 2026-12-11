/* ================= step 6: three more games (memory match, double or nothing, tic-tac-toe) ================= */
IC.pairs=['<rect x="3" y="3.5" width="8.5" height="12" rx="1.6"/><rect x="12.5" y="8.5" width="8.5" height="12" rx="1.6"/><path d="M7.25 8v3M16.75 13v3"/>'];
IC.x2=['<path d="M3.5 9l6.5 7M10 9l-6.5 7"/><path d="M13.5 10.2a3.2 3.2 0 0 1 6.3.6c0 2.6-6.3 3.4-6.3 6.7h6.8"/>'];
IC.ttt=['<path d="M9 3.5v17M15 3.5v17M3.5 9h17M3.5 15h17"/>'];
TYPES.pairs={n:"Memory match",e:"pairs",d:"Flip the cards and find the pairs. Up to 300."};
TYPES.don={n:"Double or nothing",e:"x2",d:"Double your pot up to 400. One card busts it."};
TYPES.ttt={n:"Tic-tac-toe",e:"ttt",d:"Call out any player. Three in a row wins 150."};
RULES.pairs={n:"Memory match",e:"pairs",w:"Up to 300",r:["Flip two cards. A match stays up and pays you.","A miss flips them back. Run out of misses and it ends.","Find every pair to win 300. A miss never costs points."]};
RULES.don={n:"Double or nothing",e:"x2",w:"Up to 400",r:["You start with 50 in the pot.","Pick one of three cards. Two double the pot. One busts it.","Bank the pot any time, or keep doubling up to 400."]};
RULES.ttt={n:"Tic-tac-toe",e:"ttt",w:"Win 150",r:["Call out any player you want to take on.","Take turns tapping a square. They go first.","Three in a row wins 150. A tie pays you both 50."]};

/* ---------- memory match ---------- */
var PAIRFACES=[["e_crown","#FFE94A"],["e_bolt","#22E3FF"],["e_heart","#FF3DBD"],["e_leaf","#4BE39A"],["e_rocket","#FF9A3D"],["e_moon","#B99CFF"],["e_star","#FFFFFF"],["e_key","#5CA8FF"]];
function newPairs(kid){
  var n=kid?4:6, faces=shuffle(PAIRFACES).slice(0,n), deck=[];
  faces.forEach(function(f,i){deck.push(i,i);});
  return {type:"pairs",phase:"play",faces:faces,deck:shuffle(deck),up:[],found:{},got:0,n:n,each:kid?75:50,misses:kid?4:5,won:0,lock:false};
}
function pairsDone(ev,P){
  ev.phase="done";ev.won=ev.got*ev.each;
  if(ev.won)give(P,ev.won);
  if(ev.got>=ev.n){sfx.good();flash("#4BE39A");cheer("big");}else if(ev.won)sfx.ding();else sfx.bad();
}
function stagePairs(ev,P,body,next){
  var grid=el("div",{class:"pairs"+(ev.n===4?" few":"")});
  ev.deck.forEach(function(f,i){
    var isUp=ev.up.indexOf(i)>=0, done=!!ev.found[i], show=isUp||done||ev.phase==="done";
    var b=el("button",{class:"pc"+(done?" found":isUp?" up":show?" late":""),type:"button","aria-label":show?"Card "+(i+1):"Card "+(i+1)+", face down",style:show?"--fc:"+ev.faces[f][1]:"",on:{click:function(){
      if(ev.phase!=="play"||ev.lock||ev.found[i]||ev.up.indexOf(i)>=0)return;
      ev.up.push(i);sfx.card();
      if(ev.up.length<2){renderStage();return;}
      var a=ev.up[0], c=ev.up[1];
      if(ev.deck[a]===ev.deck[c]){
        ev.found[a]=ev.found[c]=true;ev.up=[];ev.got++;sfx.ding();
        if(ev.got>=ev.n)pairsDone(ev,P);
        renderStage();return;
      }
      ev.lock=true;ev.misses--;renderStage();
      setTimeout(function(){
        if(G.event!==ev)return;
        ev.lock=false;ev.up=[];
        if(ev.misses<=0)pairsDone(ev,P);
        renderStage();
      },1500*TS);
    }}},[show?icon(ev.faces[f][0]):el("span",{class:"q",text:"?"})]);
    if(ev.phase!=="play"||ev.lock||done||isUp)b.disabled=true;
    grid.appendChild(b);
  });
  var side=el("div",{class:"side"});
  body.appendChild(el("div",{class:"split"},[grid,side]));
  if(ev.phase==="play"){
    side.appendChild(el("p",{class:"prompt left",text:"Find the "+ev.n+" pairs."}));
    side.appendChild(el("p",{class:"kicker",text:"Each pair pays "+ev.each+". A miss costs no points."}));
    var dots=el("span",{class:"mdots"});
    for(var k=0;k<(ev.n===4?4:5);k++)dots.appendChild(el("i",{class:k<ev.misses?"on":""}));
    side.appendChild(el("p",{class:"tally",text:"Misses left "},[dots]));
    side.appendChild(el("p",{class:"tally",text:"Pairs "+ev.got+" of "+ev.n+" · Won "+(ev.got*ev.each)}));
  }else{
    var all=ev.got>=ev.n;
    side.appendChild(ban(all?"good":ev.won?"note":"bad",all?"happy":ev.won?"idle":"sad",all?"Every pair! +"+ev.won+" points":ev.won?"Out of misses. "+ev.got+(ev.got===1?" pair":" pairs")+": +"+ev.won+" points.":"Out of misses. No pairs this time.").box);
    side.appendChild(next());
  }
}

/* ---------- double or nothing ---------- */
var DONMAX=3;
function stageDon(ev,P,body,next){
  var soft=small(P);
  body.appendChild(el("p",{class:"kicker",text:"Pick a card. Two double your pot and one busts it"+(soft?", but you still keep half.":".")+" Bank it any time."}));
  var open=ev.phase!=="play"&&!!ev.cards;
  var row=el("div",{class:"don3"});
  for(var i=0;i<3;i++)(function(i){
    var kind=open?ev.cards[i]:null;
    var b=el("button",{class:"donc"+(open?(kind==="x2"?" x2":" bust")+(ev.pick===i?" mine":""):""),type:"button","aria-label":open?(kind==="x2"?"Double":"Bust"):"Card "+(i+1),on:{click:function(){
      if(ev.phase!=="play")return;
      ev.cards=shuffle(["x2","x2","bust"]);ev.pick=i;
      if(ev.cards[i]==="x2"){
        ev.pot*=2;ev.step++;sfx.ding();
        if(ev.step>=DONMAX){ev.phase="done";ev.top=true;give(P,ev.pot);sfx.good();flash("#4BE39A");cheer("big");}
        else ev.phase="hit";
        renderStage();
      }else{
        ev.bust=true;ev.had=ev.pot;ev.pot=soft?Math.round(ev.pot/2):0;ev.phase="done";
        if(ev.pot)give(P,ev.pot);
        sfx.bad();renderStage();shake(ST.querySelector(".stage"));
      }
    }}},[open?el("b",{text:kind==="x2"?"×2":"Bust"}):el("span",{class:"q",text:"?"})]);
    if(ev.phase!=="play")b.disabled=true;
    row.appendChild(b);
  })(i);
  body.appendChild(row);
  var bank=function(){ev.banked=true;ev.phase="done";give(P,ev.pot);sfx.good();flash("#4BE39A");cheer("medium");renderStage();};
  if(ev.phase==="play"){
    body.appendChild(el("div",{class:"foot"},[el("p",{class:"pot",text:"Pot "},[el("b",{text:String(ev.pot)})]),
      el("button",{class:"btn ghost",type:"button",text:"Bank "+ev.pot,on:{click:bank}})]));
  }else if(ev.phase==="hit"){
    body.appendChild(el("div",{class:"foot"},[el("p",{class:"pot",text:"Doubled! Pot "},[el("b",{text:String(ev.pot)})]),
      el("button",{class:"btn ghost",type:"button",text:"Bank "+ev.pot,on:{click:bank}}),
      el("button",{class:"btn",type:"button","data-focus":true,text:"Go for "+(ev.pot*2),on:{click:function(){ev.phase="play";ev.cards=null;ev.pick=null;sfx.card();renderStage();}}})]));
  }else{
    body.appendChild(ban(ev.bust?(ev.pot?"note":"bad"):"good",ev.bust?(ev.pot?"idle":"sad"):"happy",
      ev.top?"Three doubles! +"+ev.pot+" points":ev.banked?"Banked. +"+ev.pot+" points":ev.pot?"Bust! You keep half: +"+ev.pot+" points.":"Bust! The pot of "+ev.had+" is gone.").box);
    body.appendChild(next());
  }
}

/* ---------- tic-tac-toe ---------- */
var TTTLINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function tttWho(ev,P,m){return m==="X"?ev.opp:P;}                       // the player who got called out is X and goes first
function stageTtt(ev,P,body,next){
  if(ev.phase==="pick"){
    body.appendChild(el("p",{class:"kicker",text:"Tic-tac-toe! Three in a row wins 150 points."}));
    body.appendChild(el("p",{class:"prompt",text:nm(P)+", who do you want to take on?"}));
    var g=el("div",{class:"grid4"});
    foes(P).forEach(function(w,i){
      g.appendChild(el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.opp=w;ev.phase="play";sfx.sting();renderStage();}}},[tok(w),el("span",{class:"pname",text:nm(w)})]));
    });
    body.appendChild(g);
    return;
  }
  var board=el("div",{class:"ttt"});
  ev.b.forEach(function(m,i){
    var b=el("button",{class:"tc"+(m?" "+m.toLowerCase():"")+(ev.line&&ev.line.indexOf(i)>=0?" win":""),type:"button","aria-label":"Square "+(i+1)+(m?", "+m:""),style:m?"--pc:"+(tttWho(ev,P,m).col||"#22E3FF"):"",on:{click:function(){
      if(ev.phase!=="play"||ev.b[i])return;
      var me=ev.turn;ev.b[i]=me;
      var line=TTTLINES.filter(function(L){return L.every(function(k){return ev.b[k]===me;});})[0];
      if(line){
        ev.line=line;ev.winner=tttWho(ev,P,me);ev.phase="done";give(ev.winner,150);sfx.good();flash("#FFE94A");cheer("medium");
      }else if(ev.b.every(Boolean)){
        ev.phase="done";ev.tie=true;give(P,50);give(ev.opp,50);sfx.ding();
      }else{ev.turn=me==="X"?"O":"X";sfx.card();}
      renderStage();
    }}},[m?el("b",{text:m}):null]);
    if(ev.phase!=="play"||m)b.disabled=true;
    board.appendChild(b);
  });
  var side=el("div",{class:"side"});
  body.appendChild(el("div",{class:"split"},[board,side]));
  var row=function(m){var w=tttWho(ev,P,m), on=ev.phase==="play"&&ev.turn===m;
    return el("div",{class:"tttrow"+(on?" on":""),style:"--pc:"+(w.col||"#22E3FF")},[el("b",{class:"mk",text:m}),tok(w),el("span",{class:"ag",text:nm(w)}),on?el("span",{class:"go",text:"Your turn"}):null]);};
  side.appendChild(row("X"));side.appendChild(row("O"));
  if(ev.phase==="play"){
    side.appendChild(el("p",{class:"kicker",text:"Three in a row wins 150. A tie pays you both 50."}));
  }else{
    side.appendChild(ban(ev.tie?"note":"good",ev.tie?"idle":"happy",ev.tie?"A tie! +50 points each.":nm(ev.winner)+" wins! +150 points").box);
    side.appendChild(next());
  }
}
