
/* ================= step 11: game switches, two-game dial, drawing gallery ================= */
/* ---------- which games are in the deck ---------- */
var MIN_GAMES=6;
function gameList(){var u=[];GAMES.forEach(function(g){if(u.indexOf(g)<0)u.push(g);});return u;}
function gamesOn(){return gameList().filter(gameOn).length;}
var MIN_CATS=4;
function switchCount(){return gameList().filter(function(g){return !gameOn(g);}).length+CAT_IDS.filter(function(c){return !catOn(c);}).length;}
function openGames(quiet,tab){
  closeMenu();closeHelp();
  if(!quiet)sfx.tap();
  tab=tab==="cats"?"cats":"games";
  var two=opts.two===0||opts.two===2?opts.two:1, grid, on, total, noun;
  if(tab==="games"){
    var all=gameList().slice().sort(function(a,b){return TYPES[a].n<TYPES[b].n?-1:1;});
    on=gamesOn();total=all.length;noun="game";
    grid=el("div",{class:"ggrid"});
    all.forEach(function(g){
      var is=gameOn(g);
      grid.appendChild(el("button",{type:"button",class:is?"on":"","aria-pressed":is?"true":"false",on:{click:function(){
        if(is&&on<=MIN_GAMES){toast("Keep at least "+MIN_GAMES+" games on.");sfx.bad();return;}
        if(!opts.off||typeof opts.off!=="object")opts.off={};
        if(is)opts.off[g]=1;else delete opts.off[g];
        save("bt-opts",opts);sfx.tap();openGames(true,tab);
      }}},[el("span",{class:"gmark",text:is?"✓":"✕"}),el("span",{class:"gname",text:TYPES[g].n})]));
    });
  }else{
    on=catsOn().length;total=CAT_IDS.length;noun="category";
    grid=el("div",{class:"ggrid cats"});
    CAT_IDS.forEach(function(c){
      var is=catOn(c);
      grid.appendChild(el("button",{type:"button",class:is?"on":"","aria-pressed":is?"true":"false",on:{click:function(){
        if(is&&on<=MIN_CATS){toast("Keep at least "+MIN_CATS+" categories on.");sfx.bad();return;}
        if(!opts.catOff||typeof opts.catOff!=="object")opts.catOff={};
        if(is)opts.catOff[c]=1;else delete opts.catOff[c];
        save("bt-opts",opts);sfx.tap();openGames(true,tab);
      }}},[el("span",{class:"gmark",text:is?"✓":"✕"}),pic(CATS[c].e),el("span",{class:"gname",text:CATS[c].n})]));
    });
  }
  var tabs=el("div",{class:"seg tabs"});
  [["games","Games"],["cats","Trivia categories"]].forEach(function(o){
    var is=tab===o[0];
    tabs.appendChild(el("button",{type:"button",class:is?"on":"",text:o[1],"aria-pressed":is?"true":"false",on:{click:function(){if(!is)openGames(false,o[0]);}}}));
  });
  var seg=el("div",{class:"seg dial"});
  [[0,"Off"],[1,"Sometimes"],[2,"Often"]].forEach(function(o){
    var is=two===o[0];
    seg.appendChild(el("button",{type:"button",class:is?"on":"",text:o[1],"aria-pressed":is?"true":"false",on:{click:function(){opts.two=o[0];save("bt-opts",opts);sfx.tap();openGames(true,tab);}}}));
  });
  helpHost=el("div",{class:"sheet help games",role:"dialog","aria-label":"Games and trivia categories"},[
    el("div",{class:"rtop"},[tabs,el("span",{class:"step",text:"Two-game turns"}),seg]),
    grid,
    el("div",{class:"foot"},[
      el("p",{class:"status",text:on+" of "+total+" on. Tap a "+noun+" to turn it off or on. Changes start on the next turn."}),
      on<total?el("button",{class:"btn ghost",type:"button",text:"All on",on:{click:function(){if(tab==="games")opts.off={};else opts.catOff={};save("bt-opts",opts);sfx.tap();openGames(true,tab);}}}):null,
      el("button",{class:"btn","data-focus":true,type:"button",text:"Done",on:{click:function(){closeHelp();openMenu();}}})
    ])
  ]);
  ST.appendChild(helpHost);
}

/* ---------- drawing gallery: every Draw it sketch from tonight, shown from the awards ---------- */
var ART_MAX=12, ART_PTS=420;
/* fewer points per line, so a night of drawings stays small in the saved game */
function artThin(strokes){
  var gap=6, out, n;
  do{
    n=0;
    out=strokes.map(function(s){
      var o=[s[0]];
      for(var i=1;i<s.length;i++){var l=o[o.length-1];if(Math.abs(s[i][0]-l[0])+Math.abs(s[i][1]-l[1])>=gap||i===s.length-1)o.push(s[i]);}
      n+=o.length;return o;
    });
    gap+=4;
  }while(n>ART_PTS&&gap<60);
  return out;
}
function artClean(a){
  if(!Array.isArray(a))return [];
  return a.filter(function(d){
    return d&&typeof d.w==="string"&&Array.isArray(d.s)&&d.s.length&&d.s.every(function(s){return Array.isArray(s)&&s.length&&s.every(function(p){return Array.isArray(p)&&p.length===2&&isFinite(p[0])&&isFinite(p[1]);});});
  }).slice(-ART_MAX);
}
function artKeep(ev,P){
  if(ev.kept)return;ev.kept=true;
  var s=(ev.strokes||[]).filter(function(x){return x&&x.length;});
  if(!s.length)return;
  if(!Array.isArray(G.art))G.art=[];
  G.art.push({p:G.players.indexOf(P),w:String(ev.word||""),g:ev.got?1:0,s:artThin(s)});
  if(G.art.length>ART_MAX)G.art.shift();
}
function artCanvas(d){
  var cv=el("canvas",{class:"gpad",width:"700",height:"524",role:"img","aria-label":"Drawing of "+d.w});
  var x=cv.getContext("2d");
  x.lineCap="round";x.lineJoin="round";x.lineWidth=13;x.strokeStyle="#FFFFFF";x.fillStyle="#FFFFFF";
  d.s.forEach(function(s){
    if(s.length===1){x.beginPath();x.arc(s[0][0],s[0][1],6.5,0,6.3);x.fill();return;}
    x.beginPath();x.moveTo(s[0][0],s[0][1]);
    for(var i=1;i<s.length;i++)x.lineTo(s[i][0],s[i][1]);
    x.stroke();
  });
  return cv;
}
function openGallery(page){
  closeHelp();sfx.tap();
  var art=artClean(G.art), per=6, pages=Math.max(1,Math.ceil(art.length/per));
  page=Math.max(0,Math.min(pages-1,page||0));
  var show=art.slice(page*per,page*per+per);
  var grid=el("div",{class:"galgrid"+(show.length<=2?" duo":show.length===3?" trio":"")});
  show.forEach(function(d,i){
    var who=G.players[d.p];
    grid.appendChild(el("div",{class:"gtile",style:"--i:"+i+";--pc:"+(who?who.col:"#FFFFFF")},[
      artCanvas(d),
      el("span",{class:"gtx"},[el("b",{text:d.w}),who?el("span",{class:"awwho"},[tok(who),el("span",{text:nm(who)})]):null,el("small",{class:d.g?"hit":"",text:d.g?"Guessed":"Nobody got it"})])
    ]));
  });
  helpHost=el("div",{class:"sheet help gallery",role:"dialog","aria-label":"Drawings"},[
    el("div",{class:"rtop"},[logoEl(),el("h3",{text:"Tonight’s drawings"}),pages>1?el("span",{class:"step",text:(page+1)+" of "+pages}):null]),
    grid,
    el("div",{class:"foot"},[
      pages>1?el("button",{class:"btn ghost",type:"button",text:"More drawings",on:{click:function(){openGallery((page+1)%pages);}}}):null,
      el("button",{class:"btn big",type:"button","data-focus":true,text:"Back to awards",on:{click:function(){openAwards(true);}}})
    ])
  ]);
  ST.appendChild(helpHost);
}

/* ================= step 13: how hard each player's questions are ================= */
var SKILL=["Easier","Normal","Harder"];
function openSkill(quiet){
  closeHelp();
  if(!quiet)sfx.tap();
  var grid=el("div",{class:"skgrid"});
  setup.players.forEach(function(p,i){
    var s=skillOf(p), seg=el("div",{class:"seg"});
    [-1,0,1].forEach(function(v){
      var is=s===v;
      seg.appendChild(el("button",{type:"button",class:is?"on":"",text:SKILL[v+1],"aria-pressed":is?"true":"false",on:{click:function(){p.skill=v;save("bt-setup",setup);sfx.tap();openSkill(true);}}}));
    });
    grid.appendChild(el("div",{class:"skrow",style:"--pc:"+(p.col||PCOL[i%PCOL.length])},[
      tok(p),
      el("span",{class:"skwho"},[el("b",{text:(p.name||"").trim()||"Player "+(i+1)}),el("small",{text:bandById(p.band).l})]),
      seg
    ]));
  });
  helpHost=el("div",{class:"sheet help skill",role:"dialog","aria-label":"Question difficulty"},[
    el("div",{class:"rtop"},[logoEl(),el("h3",{text:"Question difficulty"})]),
    grid,
    el("div",{class:"foot"},[
      el("p",{class:"status",text:"Easier and Harder move that player’s trivia questions one notch. Points stay the same."}),
      el("button",{class:"btn big","data-focus":true,type:"button",text:"Done",on:{click:function(){closeHelp();sfx.tap();render();}}})
    ])
  ]);
  ST.appendChild(helpHost);
}

/* ================= step 14: New one. Swap what is on the card for a fresh one, before anyone has answered ================= */
function drawGo(ev){
  ev.phase="word";renderStage();
  startCount(ev,4,function(){ev.phase="run";startCount(ev,60,function(){ev.phase="done";ev.got=false;sfx.strike();renderStage();});sfx.sting();renderStage();});
}
function canSwap(ev){
  if(!ev||G.phase!=="play")return false;
  var t=ev.type, ph=ev.phase;
  if(t==="trivia")return ph==="q"&&ev.locked===null&&canFlag(ev);
  if(t==="know"||t==="vote"||t==="challenge"||t==="tod"||t==="duel")return ph==="show";
  if(t==="wyr")return ph==="predict";
  if(t==="closest")return ph==="ask";
  if(t==="draw")return ph==="word"||(ph==="run"&&!ev.strokes.length);
  if(t==="wordp")return ph==="play"&&!Object.keys(ev.got).length&&!Object.keys(ev.tried).length;
  if(t==="survey")return !ev.over&&!ev.strikes&&!ev.answers.some(function(a){return a.open;});
  if(t==="picture")return ph==="guess"&&!ev.picked;          // shadows, flags, states, puzzles. The memory, count and odd-one rounds are random every time
  return false;
}
function swapNow(){
  var ev=G.event, t, n;
  if(!canSwap(ev))return;
  t=ev.type;
  if(t==="trivia"){badQuestion("seen");return;}
  stopTimers();closeKbd();
  if(t==="tod"){
    var kid=tier(cur().age)==="kid", set=(ev.kind==="truth"?TRUTHS:DARES)[kid?"kid":"big"], pt=partyTake(ev.kind+(kid?"Kid":"Big"));
    ev.text=pt?pt.t:fresh(ev.kind+(kid?"-kid":"-big"),set,function(x){return x;});ev.shown=false;
  }else if(t==="duel"){n=makeEvent("duel");if(n.type==="duel")ev.text=n.text;}
  else if(t==="draw"){n=makeEvent("draw");if(n.type==="draw")ev.word=n.word;ev.strokes=[];sfx.card();drawGo(ev);toast("New one.");return;}
  else if(t==="survey")G.event=newSurvey();
  else if(t==="picture")G.event=newPicture();
  else{n=makeEvent(t);if(n.type===t)G.event=n;}
  sfx.card();render();toast("New one.");
  if(t==="tod")say(ev.text);
}
