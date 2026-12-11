/* ================= step 5: bad question, fix a score, awards, hall of fame, prize order ================= */
/* ---------- numbers kept per player, for the awards ---------- */
function stat(p){if(!p.st||typeof p.st!=="object")p.st={};return p.st;}
function bump(p,k,n){if(!p||p.members)return;var s=stat(p);s[k]=(s[k]||0)+(n===undefined?1:n);}
function peak(p,k,n){if(!p||p.members)return;var s=stat(p);if(!(s[k]>=n))s[k]=n;}
function tally(P,right){
  var s=stat(P);
  s.asked=(s.asked||0)+1;
  if(right){s.right=(s.right||0)+1;s.run=(s.run||0)+1;peak(P,"streak",s.run);}
  else s.run=0;
}

/* ---------- bad question: put everything back and deal a new one, no penalty ---------- */
var flagged={};                                      // questions thrown out tonight
function snapQ(){
  return {rows:rows().map(function(x){return {score:x.score,badges:(x.badges||[]).slice(),pows:(x.pows||[]).slice()};}),
    players:G.players.map(function(p){return {streak:p.streak||0,cold:p.cold||0,lvl:p.lvl||0,dbl:!!p.dbl,st:JSON.stringify(p.st||{})};})};
}
function restoreQ(s){
  G.players.forEach(function(p,i){var o=s.players[i];if(!o)return;p.streak=o.streak;p.cold=o.cold;p.lvl=o.lvl;p.dbl=o.dbl;try{p.st=JSON.parse(o.st);}catch(e){p.st={};}});
  rows().forEach(function(x,i){var o=s.rows[i];if(!o)return;x.score=o.score;x.shown=o.score;x.badges=o.badges.slice();x.pows=o.pows.slice();});
}
function canFlag(ev){
  return !!ev&&ev.type==="trivia"&&!!ev.q&&!!ev.snap&&!(ev.phase==="q"&&ev.locked!==null)&&!(ev.phase==="steal"&&ev.slock!==null)&&(ev.phase==="q"||ev.phase==="steal"||ev.phase==="result");
}
function badQuestion(kind){
  var ev=G.event;
  closeHelp();
  if(!canFlag(ev))return;
  hush();
  flagged[ev.q.q]=1;
  markSeen("q",ev.q.q,2500);
  if(kind==="wrong")markSeen("bad",ev.q.q,400);       // a wrong answer never comes back
  restoreQ(ev.snap);
  var a=ev.ask0;
  ["right","delta","hot","harder","eased","badge","badgeSet","pow","stealer","stealWorth","slock","spick","stole","noSteal","shielded","spy","quip","said","doubled"].forEach(function(k){delete ev[k];});
  ev.shown=false;
  [].forEach.call(ST.querySelectorAll(".fly"),function(f){f.remove();});
  askTrivia(ev,a.diff,a.worth);
  render();
  toast("New question. No penalty.");
}
function openBad(){
  var ev=G.event;
  if(!canFlag(ev))return;
  closeHelp();sfx.tap();hush();
  var item=function(label,note,kind){return el("button",{type:"button",on:{click:function(){badQuestion(kind);}}},[document.createTextNode(label),el("small",{text:note})]);};
  helpHost=el("div",{class:"sheet help menu bad",role:"dialog","aria-label":"Bad question"},[
    el("div",{class:"rtop"},[pic("flag"),el("h3",{text:"Bad question?"})]),
    el("p",{class:"status",text:"Pick one and a new question is dealt. No penalty: any points this question moved go back."}),
    el("div",{class:"mgrid two"},[item("Wrong answer","The game got it wrong","wrong"),item("Seen it before","We already had this one","seen")]),
    el("div",{class:"foot"},[el("button",{class:"btn ghost",type:"button",text:"Never mind",on:{click:function(){closeHelp();sfx.tap();}}})])
  ]);
  ST.appendChild(helpHost);
}

/* ---------- fix a score, from the menu ---------- */
function fixScore(x,d){
  var b=x.score;
  x.score=Math.max(0,x.score+d);x.shown=x.score;
  var s=load("bt-game",null), i=rowOf(x), real=x.score-b;
  if(s&&s.G&&real){                                   // keep the saved game in step, so a reload does not undo the fix
    var list=s.G.teams||s.G.players;
    if(list&&list[i]){list[i].score=Math.max(0,(Number(list[i].score)||0)+real);save("bt-game",s);}
  }
  var rk=ranks();
  rows().forEach(function(r,k){
    var sc=ST.querySelector('.scores [data-sc="'+k+'"]'), rn=ST.querySelector('.scores [data-rk="'+k+'"]');
    if(sc)sc.textContent=String(r.score);if(rn)rn.textContent=String(rk[k]);
  });
}
/* confetti sits on top of everything, so clear it before a sheet people need to read */
function calm(){parts.length=0;}
function openFix(){calm();
  closeMenu();closeHelp();sfx.tap();
  var grid=el("div",{class:"fixgrid"});
  rows().forEach(function(x){
    var num=el("b",{class:"fixnum",text:String(x.score)});
    var b=function(d){return el("button",{type:"button","aria-label":(d>0?"Add ":"Take off ")+Math.abs(d)+" for "+nm(x),text:(d>0?"+":"−")+Math.abs(d),on:{click:function(){fixScore(x,d);num.textContent=String(x.score);sfx.tap();}}});};
    grid.appendChild(el("div",{class:"fixrow",style:"--pc:"+x.col},[el("span",{class:"who"},[tok(x),el("span",{class:"ag",text:nm(x)})]),b(-100),b(-25),num,b(25),b(100)]));
  });
  helpHost=el("div",{class:"sheet help fix",role:"dialog","aria-label":"Fix a score"},[
    el("div",{class:"rtop"},[logoEl(),el("h3",{text:"Fix a score"})]),
    grid,
    el("div",{class:"foot"},[el("button",{class:"btn big",type:"button","data-focus":true,text:"Done",on:{click:function(){closeHelp();sfx.tap();}}})])
  ]);
  ST.appendChild(helpHost);
}

/* ---------- how the game ended: the order, the winner, and who picks from the prize bag first ---------- */
function youngest(x){return x.members?Math.min.apply(null,x.members.map(function(m){return G.players[m].age;})):x.age;}
function endInfo(){
  var R=rows();
  var ranked=R.slice().sort(function(a,b){return b.score-a.score||youngest(a)-youngest(b)||rowOf(a)-rowOf(b);});   // a tie lets the youngest pick first
  var best=ranked[0].score, champs=ranked.filter(function(p){return p.score===best;});
  var C=G.champ!==null&&G.champ!==undefined?R[G.champ]:null, broke=!!(C&&C.score===best&&champs.length>1);       // the tiebreaker picked one winner
  if(broke){champs=[C];ranked.splice(ranked.indexOf(C),1);ranked.unshift(C);}
  var place=ranked.map(function(p){return 1+ranked.filter(function(x){return x.score>p.score;}).length+(broke&&p.score===best&&p!==C?1:0);});
  return {ranked:ranked,best:best,champs:champs,broke:broke,C:C,place:place,
    tied:place.some(function(v,i){return i>0&&v===place[i-1];})};
}

/* ---------- awards: one for every player ---------- */
var AWARDS=[
  ["Brainiac","sci",function(s){return s.right>=3?[s.right,s.right+" right answers"]:null;}],
  ["Hot hand","flame",function(s){return s.streak>=3?[s.streak,s.streak+" right in a row"]:null;}],
  ["Sticky fingers","hand",function(s){return s.steals>=1?[s.steals,s.steals+(s.steals===1?" steal":" steals")]:null;}],
  ["Comeback kid","up",function(s){return s.climb>=2?[s.climb,"Up "+s.climb+" places since halftime"]:null;}],
  ["Game champ","dice",function(s){return s.games>=300?[s.games,s.games+" points from games"]:null;}],
  ["High roller","coins",function(s){return s.bet>=200?[s.bet,"Bet "+s.bet+" on the final question"]:null;}],
  ["Sharpshooter","target",function(s){return s.asked>=4&&s.right/s.asked>=.7?[s.right/s.asked,s.right+" of "+s.asked+" right"]:null;}],
  ["Badge collector","star",function(s){return s.badges>=3?[s.badges,s.badges+" badges"]:null;}],
  ["Big moment","bolt",function(s){return s.big>=300?[s.big,"+"+s.big+" in one go"]:null;}],
  ["Power player","swap",function(s){return s.pows>=2?[s.pows,s.pows+" power-ups"]:null;}],
  ["Daredevil","alert",function(s){return s.lost>=200?[s.lost,"Lost "+s.lost+" and kept swinging"]:null;}]
];
var KIND=[["Good sport","Kept the game fun"],["Wild card","Full of surprises"],["Crowd favorite","Got the loudest cheers"],["Team spirit","Cheered for everybody"],["Cool head","Never got rattled"],["Class act","Played it classy"]];
function awardList(){
  var E=endInfo(), out=[], used=[];
  var S=G.players.map(function(p){
    var s={};Object.keys(p.st||{}).forEach(function(k){s[k]=p.st[k];});
    ["right","asked","streak","steals","games","bet","badges","big","pows","lost"].forEach(function(k){s[k]=Number(s[k])||0;});
    s.climb=!G.teams&&s.half>0?s.half-E.place[E.ranked.indexOf(p)]:0;
    return s;
  });
  AWARDS.forEach(function(A){
    var bestI=-1, bestV=null;
    G.players.forEach(function(p,i){
      if(used[i])return;
      var r=A[2](S[i]);
      if(r&&(bestV===null||r[0]>bestV[0])){bestI=i;bestV=r;}
    });
    if(bestI>=0){used[bestI]=true;out.push({who:G.players[bestI],title:A[0],ic:A[1],text:bestV[1],i:bestI});}
  });
  var k=0;
  G.players.forEach(function(p,i){if(!used[i]){var K=KIND[k++%KIND.length];out.push({who:p,title:K[0],ic:"face",text:K[1],i:i});}});
  return out.sort(function(a,b){return a.i-b.i;});
}
function openAwards(quiet){calm();
  quiet=quiet===true;
  closeHelp();sfx.tap();
  var list=awardList();
  var grid=el("div",{class:"awgrid"+(list.length<=4?" two":"")});
  list.forEach(function(a,i){
    grid.appendChild(el("div",{class:"award",style:"--i:"+i+";--pc:"+a.who.col},[
      el("span",{class:"awic"},[pic(a.ic)]),
      el("span",{class:"awtx"},[el("b",{text:a.title}),el("span",{class:"awwho"},[tok(a.who),el("span",{text:nm(a.who)})]),el("small",{text:a.text})])
    ]));
  });
  helpHost=el("div",{class:"sheet help awards",role:"dialog","aria-label":"Awards"},[
    el("div",{class:"rtop"},[logoEl(),el("h3",{text:"Tonight’s awards"})]),
    grid,
    el("div",{class:"foot"},[
      artClean(G.art).length?el("button",{class:"btn ghost",type:"button",text:"Tonight’s drawings",on:{click:function(){openGallery(0);}}}):null,
      el("button",{class:"btn big",type:"button","data-focus":true,text:"Back",on:{click:function(){closeHelp();sfx.tap();}}})
    ])
  ]);
  ST.appendChild(helpHost);
  if(quiet)return;
  sfx.applause(1.2);
  say("Tonight’s awards. "+list.map(function(a){return a.title+": "+nm(a.who)+".";}).join(" "));
}

/* ---------- hall of fame, kept on this phone ---------- */
function fameLoad(){
  var f=load("bt-fame",null);
  if(!f||typeof f!=="object"||!f.names||typeof f.names!=="object")f={names:{},games:0,top:null,last:null};
  return f;
}
function recordFame(){
  if(G.famed||!(G.done||G.half===2)||!G.players.length)return;        // a game counts once it finishes, or is ended after halftime
  G.famed=true;
  var E=endInfo(), f=fameLoad(), now=Date.now();
  f.games=(Number(f.games)||0)+1;
  G.players.forEach(function(p){
    var key=norm(nm(p))||nm(p).toLowerCase(), e=f.names[key];
    if(!e||typeof e!=="object")e=f.names[key]={n:nm(p),w:0,g:0,best:0};
    e.n=nm(p);e.g=(Number(e.g)||0)+1;
    if(E.champs.indexOf(side(p))>=0)e.w=(Number(e.w)||0)+1;
    if(!G.teams){
      if(p.score>(Number(e.best)||0))e.best=p.score;
      if(!f.top||p.score>(Number(f.top.score)||0))f.top={n:nm(p),score:p.score,at:now};
    }
  });
  f.last={n:E.champs.map(nm),score:E.best,at:now};
  var keys=Object.keys(f.names);
  if(keys.length>40){                                                // old guests fall off the end
    keys.sort(function(a,b){return (f.names[b].w-f.names[a].w)||(f.names[b].g-f.names[a].g);}).slice(40).forEach(function(k){delete f.names[k];});
  }
  save("bt-fame",f);
}
function openFame(){calm();
  closeMenu();closeHelp();sfx.tap();
  var f=fameLoad(), list=Object.keys(f.names).map(function(k){return f.names[k];}).filter(function(e){return e&&e.n;})
    .sort(function(a,b){return (b.w-a.w)||(b.best-a.best)||(a.g-b.g);}).slice(0,6);
  var body;
  if(!list.length)body=el("div",{class:"cardface"},[pic("trophy"),el("h3",{text:"Nobody yet"}),el("p",{text:"Finish a game and the winner goes on the wall."})]);
  else{
    body=el("div",{class:"famegrid"});
    list.forEach(function(e,i){
      body.appendChild(el("div",{class:"famerow"+(i===0&&e.w>0?" top":"")},[
        el("span",{class:"rk",text:String(i+1)}),el("span",{class:"ag",text:e.n}),
        el("span",{class:"fw"},[el("b",{text:String(e.w||0)}),document.createTextNode(e.w===1?" win":" wins")]),
        el("span",{class:"fg",text:"in "+(e.g||0)+(e.g===1?" game":" games")}),
        el("span",{class:"fb",text:e.best?"Best "+e.best:""})
      ]));
    });
  }
  var wipe=el("button",{class:"btn ghost",type:"button",text:"Erase",on:{click:function(){
    if(wipe.dataset.sure){save("bt-fame",null);openFame();return;}
    wipe.dataset.sure="1";wipe.textContent="Tap again to erase";sfx.tap();
  }}});
  helpHost=el("div",{class:"sheet help fame",role:"dialog","aria-label":"Hall of fame"},[
    el("div",{class:"rtop"},[logoEl(),el("h3",{text:"Hall of fame"}),el("span",{class:"step",text:(f.games||0)+(f.games===1?" game played":" games played")})]),
    body,
    f.top&&f.top.score>0?el("p",{class:"status",text:"Record score: "+f.top.score+" by "+f.top.n+"."}):null,
    el("div",{class:"foot"},[list.length?wipe:null,el("button",{class:"btn big",type:"button","data-focus":true,text:"Close",on:{click:function(){closeHelp();sfx.tap();}}})])
  ]);
  ST.appendChild(helpHost);
}
