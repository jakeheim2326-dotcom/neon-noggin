/* ================= screens ================= */
function sheetHead(title,sub){
  return el("div",{class:"sethead"},[logoEl(),el("p",{class:"tag"},[el("b",{text:title}),document.createTextNode(sub)]),
    el("button",{class:"iconbtn",type:"button","aria-label":"Menu",on:{click:function(){openMenu();}}},[icon("menu")])]);
}
function renderSetup(){
  if(ui.picker>=setup.players.length)ui.picker=-1;
  var root=el("div",{class:"setup"});
  if(ui.page===2){
    root.appendChild(sheetHead("Game options","Pick how long to play and what is on the line."));
    var list2=el("div",{class:"optlist"});
    var seg=el("div",{class:"seg"});
    [[5,"Quick: 5 rounds"],[8,"Classic: 8 rounds"],[12,"Marathon: 12 rounds"]].forEach(function(o){
      seg.appendChild(el("button",{type:"button",class:setup.rounds===o[0]?"on":"",text:o[1],"aria-pressed":setup.rounds===o[0]?"true":"false",on:{click:function(){setup.rounds=o[0];save("bt-setup",setup);sfx.tap();render();}}}));
    });
    list2.appendChild(el("div",{class:"srow"},[el("b",{text:"Game length"}),seg]));
    var fseg=el("div",{class:"seg"});
    [[true,"On"],[false,"Off"]].forEach(function(o){
      var on=(setup.final!==false)===o[0];
      fseg.appendChild(el("button",{type:"button",class:on?"on":"",text:o[1],"aria-pressed":on?"true":"false",on:{click:function(){setup.final=o[0];save("bt-setup",setup);sfx.tap();render();}}}));
    });
    list2.appendChild(el("div",{class:"srow"},[el("b",{text:"Final wager round"}),fseg]));
    if(typeof setup.prizes!=="number")setup.prizes=2;
    var pseg=el("div",{class:"seg"});
    [[0,"Off"],[1,"1 pick"],[2,"2 picks"],[3,"3 picks"]].forEach(function(o){
      var on=setup.prizes===o[0];
      pseg.appendChild(el("button",{type:"button",class:on?"on":"",text:o[1],"aria-pressed":on?"true":"false",on:{click:function(){setup.prizes=o[0];save("bt-setup",setup);sfx.tap();render();}}}));
    });
    list2.appendChild(el("div",{class:"srow"},[el("b",{text:"Prize bag"}),pseg]));
    var tseg=el("div",{class:"seg"}), tn=teamCount();
    [[0,"Off"],[2,"2 teams"],[3,"3 teams"]].forEach(function(o){
      var on=tn===o[0];
      var tb=el("button",{type:"button",class:on?"on":"",text:o[1],"aria-pressed":on?"true":"false",on:{click:function(){
        if(o[0]&&o[0]!==tn)setup.players.forEach(function(p,i){p.team=i%o[0];});      // a new team count deals everyone out evenly
        setup.teams=o[0];fixTeams();save("bt-setup",setup);sfx.tap();render();}}});
      if(o[0]>setup.players.length)tb.disabled=true;
      tseg.appendChild(tb);
    });
    list2.appendChild(el("div",{class:"srow"},[el("b",{text:"Teams"}),tseg]));
    list2.classList.add("four");
    root.appendChild(list2);
    root.appendChild(el("div",{class:"setfoot"},[
      el("button",{class:"btn ghost",type:"button",text:"Back",on:{click:function(){ui.page=1;sfx.tap();render();}}}),
      el("p",{class:"credit",text:"Art: Microsoft Fluent Emoji, MIT License. Lettering: Russo One, Open Font License."}),
      tn?el("button",{class:"btn big",type:"button",text:"Next: pick teams",on:{click:function(){fixTeams();ui.page=3;sfx.tap();render();}}})
        :el("button",{class:"btn big",type:"button",text:"Start the show",on:{click:startGame}})
    ]));
    app.appendChild(root);
    return;
  }
  if(ui.page===3){
    var n3=teamCount();
    if(!n3){ui.page=2;render();return;}
    fixTeams();
    root.appendChild(sheetHead("Pick teams","Tap a player to move them. Teammates take turns and share one score."));
    var cols=el("div",{class:"teamcols",style:"--n:"+n3});
    for(var t3=0;t3<n3;t3++)(function(t){
      var mem=setup.players.filter(function(p){return p.team===t;});
      var box=el("div",{class:"teambox",style:"--pc:"+TEAMS[t].col},[el("h4",{text:TEAMS[t].name})]);
      mem.forEach(function(p){
        var i=setup.players.indexOf(p);
        var b=el("button",{class:"tmember",type:"button","aria-label":"Move "+(p.name||"Player "+(i+1))+" to the next team",on:{click:function(){p.team=(p.team+1)%n3;save("bt-setup",setup);sfx.tap();render();}}},[tok({ch:p.ch,col:p.col}),el("span",{text:p.name||"Player "+(i+1)})]);
        if(mem.length<=1)b.disabled=true;                 // a team can never be left empty
        box.appendChild(b);
      });
      cols.appendChild(box);
    })(t3);
    root.appendChild(cols);
    root.appendChild(el("div",{class:"setfoot"},[
      el("button",{class:"btn ghost",type:"button",text:"Back",on:{click:function(){ui.page=2;sfx.tap();render();}}}),
      el("p",{class:"credit",text:"The last player on a team can’t be moved. Move someone else in first."}),
      el("button",{class:"btn big",type:"button",text:"Start the show",on:{click:startGame}})
    ]));
    app.appendChild(root);
    return;
  }
  root.appendChild(sheetHead("Who is playing?","Tap a name, an age or a picture to change it."));
  var list=el("div",{class:"plist"});
  setup.players.forEach(function(p,i){
    var input=el("button",{class:"name"+(p.name?"":" empty"),id:"pname"+i,type:"button",text:p.name||"Tap to name","aria-label":"Name of player "+(i+1),on:{click:function(){
      openKbd({ch:p.ch,col:p.col},function(t){
        p.name=t.toLowerCase().replace(/(^|\s)([a-z])/g,function(m,a,b){return a+b.toUpperCase();}).slice(0,12);
        save("bt-setup",setup);render();
      },{label:"Player "+(i+1)+" name",max:12,initial:p.name||"",ok:"Save",empty:true});
    }}});
    var sel=el("select",{id:"page"+i,"aria-label":"Age of player "+(i+1)},BANDS.map(function(b){var o=el("option",{value:b.id,text:b.l});if(b.id===p.band)o.selected=true;return o;}));
    sel.addEventListener("change",function(){p.band=sel.value;save("bt-setup",setup);});
    list.appendChild(el("div",{class:"prow",style:"--pc:"+p.col},[
      el("button",{class:"tokbtn",type:"button","aria-label":"Change character for player "+(i+1),on:{click:function(){ui.picker=i;ui.ptab=MORE.indexOf(p.ch)>=0?1:0;sfx.tap();render();}}},[tok({ch:p.ch,col:p.col})]),
      el("div",{class:"fields"},[input,sel]),
      setup.players.length>1?el("button",{class:"rm",type:"button","aria-label":"Remove player "+(i+1),text:"✕",on:{click:function(){setup.players.splice(i,1);ui.picker=-1;save("bt-setup",setup);render();}}}):null
    ]));
  });
  if(setup.players.length<6)list.appendChild(el("button",{class:"addp",type:"button",text:"+ Add a player",on:{click:function(){
    var free=ANIMALS.concat(CHARS).filter(function(c){return !setup.players.some(function(o){return o.ch===c;});});
    var cols=COLORS.filter(function(c){return !setup.players.some(function(o){return o.col===c;});});
    setup.players.push({ch:free[0]||CHARS[0],band:"k5",name:"",col:cols[0]||COLORS[setup.players.length%COLORS.length]});
    save("bt-setup",setup);sfx.tap();render();
  }}}));
  root.appendChild(list);
  root.appendChild(el("div",{class:"setfoot"},[
    el("p",{class:"credit",text:"Up to 6 players. One phone, held sideways, cast to the TV."}),
    el("button",{class:"btn ghost",type:"button",text:"Difficulty"+(setup.players.some(function(p){return skillOf(p)!==0;})?" ✓":""),on:{click:function(){ui.picker=-1;openSkill();}}}),
    el("button",{class:"btn big",type:"button",text:"Next",on:{click:function(){ui.page=2;ui.picker=-1;sfx.tap();render();}}})
  ]));
  app.appendChild(root);
  if(ui.picker>=0){
    var pi=ui.picker, pp=setup.players[pi];
    var mk=function(c){
      var taken=setup.players.some(function(o,j){return j!==pi&&o.ch===c;});
      var b=el("button",{type:"button",class:pp.ch===c?"sel":"","aria-label":"Pick "+(CH[c]?CH[c].n:IC[c]?c.slice(2):"character"),on:{click:function(){pp.ch=c;sfx.coin();save("bt-setup",setup);render();}}},[CH[c]?chr(c):IC[c]?icon(c):pic(c)]);
      if(taken)b.disabled=true;
      return b;
    };
    app.appendChild(el("div",{class:"sheet picker",style:"--pc:"+pp.col,role:"dialog","aria-label":"Pick a color and a character"},[
      el("h3",{text:(pp.name||"Player "+(pi+1))+": pick a color and a character"}),
      el("h4",{text:"Color"}),
      el("div",{class:"row"},COLORS.map(function(c){return el("button",{type:"button",class:"sw"+(pp.col===c?" sel":""),style:"--sw:"+c,"aria-label":"Color "+c,on:{click:function(){pp.col=c;sfx.tap();save("bt-setup",setup);render();}}});})),
      el("div",{class:"seg ptabs"},[["Characters",0],["Sports and more",1]].map(function(t){
        return el("button",{type:"button",class:(ui.ptab?1:0)===t[1]?"on":"","aria-pressed":(ui.ptab?1:0)===t[1]?"true":"false",text:t[0],on:{click:function(){ui.ptab=t[1];sfx.tap();render();}}});})),
      el("div",{class:"row chars"},(ui.ptab?MORE:ANIMALS).map(mk)),
      el("div",{class:"foot"},[el("button",{class:"btn",type:"button",text:"Done",on:{click:function(){ui.picker=-1;sfx.tap();render();}}})])
    ]));
  }
}

function spaceInfo(sp){return sp.t==="cat"?CATS[sp.c]:TYPES[sp.t];}
function ranks(){
  var R=rows(), s=R.map(function(p){return p.score;});
  return R.map(function(p){return 1+s.filter(function(x){return x>p.score;}).length;});
}
function nextUp(){
  var n=G.players.length;
  if(G.extra)return nm(cur())+" again";
  if(lastTurnOfRound()&&G.round>=G.rounds)return setup.final!==false?"the final wager":"the winner";
  if(!G.half&&lastTurnOfRound()&&G.round===halfRound())return "halftime";
  if(G.teams)return nm(teamUp(G.teams[(G.slot+1)%G.teams.length]));
  return nm(G.players[(G.turn+1)%n]);
}
function pipsEl(x){var n=(x.badges||[]).length;return el("span",{class:"pips","aria-label":n+" of 4 badges"},[0,1,2,3].map(function(k){return el("i",{class:k<n?"on":""});}));}
/* under each name: badges and power-ups, or the bet once the final wager is on */
function underEl(x,i){
  var b=G.final&&!G.tie&&G.final.bids&&G.final.bids[i];
  if(b)return el("span",{class:"under"},[el("span",{class:"bidchip",text:"Bet "+b.bid})]);
  return el("span",{class:"under"},[pipsEl(x),powsEl(x)]);
}
function scoresEl(){
  var P=cur(), rk=ranks(), any=rows().some(function(p){return p.score>0;}), box=el("div",{class:"scores"});
  var t=G.event&&G.event.type, nobody=t==="half"||t==="tiebreak"||t==="bidsin"||t==="finalintro";
  box.appendChild(el("div",{class:"rd"},[el("span",{text:G.tie?"Tiebreaker":G.final?"Final wager":t==="half"?"Halftime":"Round "+G.round+" of "+G.rounds}),el("span",{text:"Score"})]));
  var sb=el("div",{class:"sb"});
  if(G.teams)G.teams.forEach(function(T,i){
    sb.appendChild(el("div",{class:"sbrow team"+(side(P)===T&&!nobody?" cur":""),style:"--pc:"+T.col,"data-row":String(i)},[
      el("span",{class:"rk","data-rk":String(i),text:any?String(rk[i]):""}),
      el("span",{class:"nmcol"},[el("span",{class:"ag",text:T.name}),
        el("span",{class:"mem"},T.members.map(function(m){var k=tok(G.players[m]);if(G.players[m]===P&&!nobody)k.classList.add("up");return k;})),underEl(T,i)]),
      el("span",{class:"sc","data-sc":String(i),text:String(T.shown)})
    ]));
  });
  else G.players.forEach(function(p,i){
    sb.appendChild(el("div",{class:"sbrow"+(p===P&&!nobody?" cur":""),style:"--pc:"+p.col,"data-row":String(i)},[
      el("span",{class:"rk","data-rk":String(i),text:any?String(rk[i]):""}),tok(p),el("span",{class:"nmcol"},[el("span",{class:"ag",text:nm(p)}),underEl(p,i)]),
      p.streak>=2?el("span",{class:"chip","aria-label":p.streak+" right in a row"},[pic("🔥")]):null,
      p.dbl?el("span",{class:"chip",text:"2X"}):null,
      el("span",{class:"sc","data-sc":String(i),text:String(p.shown)})
    ]));
  });
  box.appendChild(sb);
  box.appendChild(el("button",{class:"menub",type:"button",on:{click:function(){openMenu();}}},[icon("menu"),document.createTextNode("Menu")]));
  return box;
}
/* shrink one line of text until it fits its box */
function shrink(node,min){
  var fs=parseFloat(getComputedStyle(node).fontSize), g=0;
  while(node.scrollWidth>node.clientWidth+1&&fs>min&&g++<30){fs-=1;node.style.fontSize=fs+"px";}
}
function renderPlay(){
  var P=cur(), root=el("div",{class:"play"});
  root.appendChild(scoresEl());
  var main=el("div",{class:"main"});
  if(!G.event&&G.deal){
    var ready=G.step==="ready";
    main.appendChild(el("div",{class:"headline"},ready?[document.createTextNode("Pass the phone to "),tok(P),el("em",{text:nm(P)})]:[tok(P),el("em",{text:nm(P)}),document.createTextNode(", pick A or B")]));
    var deal=el("div",{class:"deal"});
    G.deal.forEach(function(sp,k){
      var L="AB".charAt(k);
      if(ready){
        deal.appendChild(el("button",{class:"dcard back "+L.toLowerCase(),type:"button","aria-label":"Card "+L+", face down",on:{click:flipCards}},[el("span",{class:"bigl",text:L}),el("span",{class:"tap",text:"Tap to flip"})]));
        return;
      }
      var info=spaceInfo(sp);
      deal.appendChild(el("button",{class:"dcard "+L.toLowerCase(),type:"button","aria-label":"Card "+L+": "+info.n,on:{click:function(){chooseCard(k);}}},[
        el("span",{class:"top"},[el("span",{class:"ltr",text:L}),el("span",{class:"kcol"},[el("span",{class:"kind",text:sp.t==="cat"?((side(P).badges||[]).indexOf(sp.c)<0?"Trivia · new badge":"Trivia"):"Game"}),el("span",{class:"worth",text:worthOf(sp,P)})]),el("span",{class:"ico"},[pic(info.e)])]),
        el("span",{class:"ttl",text:info.n}),el("span",{class:"dsc",text:blurb(sp,P)})
      ]));
    });
    main.appendChild(deal);
    main.appendChild(el("div",{class:"strip"},[
      el("p",{class:"nextup"},[document.createTextNode("Next up: "),el("b",{text:nextUp()})]),
      ready?el("button",{class:"btn big",type:"button","data-focus":true,text:"Flip the cards",on:{click:flipCards}}):null
    ].concat(ready?[]:powerBar(P))));
  }
  root.appendChild(main);
  app.appendChild(root);
  [].forEach.call(root.querySelectorAll(".dcard .ttl,.headline"),function(t){shrink(t,18);});
}
/* scores roll up to their new value as the points land */
var tweening=false;
function tweenScores(){
  if(tweening)return;
  tweening=true;
  var n=0;
  (function step(){
    var busy=false;
    if(G.phase==="play")rows().forEach(function(p,i){
      if(p.shown===p.score)return;
      busy=true;
      var d=p.score-p.shown, s=Math.max(1,Math.ceil(Math.abs(d)/9));
      p.shown+=d>0?Math.min(s,d):-Math.min(s,-d);
      var e=ST.querySelector('.scores [data-sc="'+i+'"]');if(e)e.textContent=String(p.shown);
    });
    if(busy){if(n++%3===0)sfx.tick(true);setTimeout(step,45);}
    else{
      tweening=false;
      if(G.phase==="play"){var rk=ranks();rk.forEach(function(r,i){var e=ST.querySelector('.scores [data-rk="'+i+'"]');if(e)e.textContent=String(r);});}
    }
  })();
}
/* points fly from the card to the player's row */
var flyN=0;
function flyPoints(p,d){
  var i=rowOf(p), row=ST.querySelector('.scores [data-row="'+i+'"]'), from=ST.querySelector(".veil")||ST.querySelector(".main");
  if(G.phase!=="play"||!row||!from||REDUCED||!row.animate){setTimeout(tweenScores,60);return;}
  var sr=ST.getBoundingClientRect(), rr=row.getBoundingClientRect(), hr=from.getBoundingClientRect();
  var x0=(hr.left+hr.width/2-sr.left)/SCALE, y0=(hr.top+hr.height/2-sr.top)/SCALE, x1=(rr.right-sr.left)/SCALE-34, y1=(rr.top+rr.height/2-sr.top)/SCALE;
  var f=el("div",{class:"fly"+(d<0?" neg":""),text:(d>0?"+":"−")+Math.abs(d)}), wait=(flyN++)*150;
  f.style.left=x0+"px";f.style.top=y0+"px";f.style.transform="translate(-50%,-50%)";f.style.visibility="hidden";
  ST.appendChild(f);
  setTimeout(function(){
    flyN=Math.max(0,flyN-1);
    f.style.visibility="visible";sfx.fly(d<0);
    var a=f.animate([{transform:"translate(-50%,-50%) scale(1.5)"},{transform:"translate(-50%,-50%) scale(1.5)",offset:.35},{transform:"translate(calc(-50% + "+(x1-x0)+"px),calc(-50% + "+(y1-y0)+"px)) scale(1)"}],{duration:950,easing:"cubic-bezier(.3,.1,.2,1)",fill:"forwards"});
    a.onfinish=function(){f.remove();tweenScores();};
  },wait);
}

/* ---------- menu ---------- */
var menuHost=null;
function closeMenu(){if(menuHost){menuHost.remove();menuHost=null;}}
function stopTimers(){
  hush();clearInterval(revealTimer);clearInterval(gameTimer);clearInterval(clockTimer);clearTimeout(padTimer);clearTimeout(wheelTimer);cancelAnimationFrame(plinkoRaf);clearInterval(readyTimer);
}
function openMenu(confirmEnd){
  closeMenu();closeHelp();sfx.tap();
  var item=function(label,note,fn,cls){return el("button",{type:"button",class:cls||"",on:{click:fn}},[document.createTextNode(label),note?el("small",{text:note}):null]);};
  if(confirmEnd){
    menuHost=el("div",{class:"sheet menu",role:"dialog","aria-label":"End the game"},[
      el("div",{class:"mhead"},[logoEl(),el("h3",{text:"End the game now?"})]),
      el("p",{class:"status",text:"The scores as they stand decide the winner."}),
      el("div",{class:"mgrid two"},[
        item("Keep playing","",function(){openMenu();}),
        item("Yes, end it","Go to the winner screen",function(){closeMenu();closeHelp();closeKbd();stopTimers();G.phase="over";G.event=null;render();},"danger")
      ])
    ]);
    ST.appendChild(menuHost);
    return;
  }
  var g=el("div",{class:"mgrid"});
  g.appendChild(item("Sound effects",opts.sound?"On":"Off",function(){opts.sound=!opts.sound;save("bt-opts",opts);openMenu();},opts.sound?"on":""));
  g.appendChild(item("Music",["Off","Quiet","Loud"][opts.music]||"Off",function(){
    opts.music=opts.music===1?2:opts.music===2?0:1;save("bt-opts",opts);
    if(opts.music)musicStart();else musicStop();
    openMenu();
  },opts.music?"on":""));
  g.appendChild(item("Read aloud",opts.read?"On":"Off",function(){opts.read=!opts.read;if(!opts.read)hush();save("bt-opts",opts);openMenu();},opts.read?"on":""));
  if(window.speechSynthesis)g.appendChild(item("Change voice","Try another",nextVoice));
  g.appendChild(item("Full screen",isFull()?"On":"Off",function(){goFull();setTimeout(function(){if(menuHost)openMenu();},400);},isFull()?"on":""));
  g.appendChild(item("Games and trivia",switchCount()?switchCount()+" switched off":"All on",function(){openGames();}));
  g.appendChild(item("How to play","Read the rules",function(){closeMenu();openGuide(0);}));
  g.appendChild(item("Hall of fame","Past winners",openFame));
  if(G.phase==="play")g.appendChild(item("Fix a score","Add or take off",openFix));
  if(G.phase==="play")g.appendChild(item("End game","",function(){openMenu(true);},"danger"));
  menuHost=el("div",{class:"sheet menu",role:"dialog","aria-label":"Menu"},[
    el("div",{class:"mhead"},[logoEl(),el("h3",{text:"Menu"})]),
    g,
    el("p",{class:"status","data-status":"1",text:statusText()}),
    el("div",{class:"foot"},[el("button",{class:"btn",type:"button",text:G.phase==="play"?"Back to the game":"Close",on:{click:function(){closeMenu();sfx.tap();}}})])
  ]);
  ST.appendChild(menuHost);
}

/* ---------- typing a guess with keys on the screen, so the phone keyboard never covers the game ---------- */
var kbdHost=null, kbdKey=null;
function closeKbd(){
  if(kbdHost){kbdHost.remove();kbdHost=null;}
  if(kbdKey){document.removeEventListener("keydown",kbdKey);kbdKey=null;}
}
function openKbd(who,onDone,o){
  closeKbd();sfx.tap();
  o=o||{};
  var text=String(o.initial||"").toUpperCase(), max=o.max||22, out=el("div",{class:"kbd-text","aria-live":"polite",text:text});
  function add(ch){if(text.length>=max||(ch===" "&&!text.trim()))return;text+=ch;sfx.tap();out.textContent=text;}
  function del(){text=text.slice(0,-1);sfx.tap();out.textContent=text;}
  function send(){var t=text.trim().replace(/\s+/g," ");if(!t&&!o.empty)return;closeKbd();onDone(t);}
  var rows=["QWERTYUIOP","ASDFGHJKL","ZXCVBNM"].map(function(r){
    return el("div",{class:"kbd-row"},r.split("").map(function(c){return el("button",{type:"button",text:c,on:{click:function(){add(c);}}});}));
  });
  rows[2].appendChild(el("button",{type:"button",class:"wide",text:"Delete",on:{click:del}}));
  var bottom=el("div",{class:"kbd-row"},[
    el("button",{class:"btn ghost",type:"button",text:"Cancel",on:{click:function(){closeKbd();sfx.tap();}}}),
    el("button",{type:"button",class:"space",text:"Space",on:{click:function(){add(" ");}}}),
    el("button",{class:"btn",type:"button",text:o.ok||"Guess",on:{click:send}})
  ]);
  kbdHost=el("div",{class:"sheet kbd",role:"dialog","aria-label":"Type a guess"},[
    el("div",{class:"kbd-top"},[tok(who),el("b",{text:o.label||nm(who)+" guesses"}),out]),rows[0],rows[1],rows[2],bottom]);
  kbdKey=function(e){
    if(e.key==="Enter"){e.preventDefault();send();}
    else if(e.key==="Backspace"){e.preventDefault();del();}
    else if(e.key==="Escape"){closeKbd();}
    else if(/^[a-zA-Z ]$/.test(e.key)){e.preventDefault();add(e.key.toUpperCase());}
  };
  document.addEventListener("keydown",kbdKey);
  ST.appendChild(kbdHost);
}

