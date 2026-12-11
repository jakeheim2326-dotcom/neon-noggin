function stageSurvey(ev,body,head,next){
  var st=el("span",{class:"strikes","aria-label":ev.strikes+" of 3 strikes"});
  for(var s=0;s<3;s++)st.appendChild(el("span",{class:s<ev.strikes?"":"off",text:"✕"}));
  head.insertBefore(st,head.querySelector(".pname"));
  body.appendChild(el("p",{class:"qtext",text:ev.q}));
  var tiles=el("div",{class:"tiles",style:"grid-template-rows:repeat("+Math.ceil(ev.answers.length/2)+",38px)"});
  ev.answers.forEach(function(a,i){
    var show=a.open||ev.over;
    tiles.appendChild(el("div",{class:"tile"+(a.open?" open":"")+(ev.over&&!a.open?" late":"")},[
      el("span",{class:"n",text:String(i+1)}),el("span",{class:"a",text:show?a.a:""}),
      a.by?tok(a.by):null,el("span",{class:"pts",text:show?String(a.pts):""})
    ]));
  });
  body.appendChild(tiles);
  var who=G.players[ev.guesser];
  if(ev.over){
    var total=ev.answers.filter(function(a){return a.open;}).length;
    body.appendChild(ban(total===ev.answers.length?"good":"note",total===ev.answers.length?"happy":"idle",total===ev.answers.length?"Clean sweep! Every answer found.":"Three strikes. Round over.",ev.msg).box);
    body.appendChild(next());
    return;
  }
  body.appendChild(ban("note",ev.justStrike?"sad":ev.justOpen>=0?"happy":"idle",nm(who)+", your guess",ev.msg||"Everybody takes turns. Three strikes ends it.").box);
  body.appendChild(el("div",{class:"foot"},[
    el("button",{class:"btn ghost",type:"button",text:"Pass",on:{click:function(){guessSurvey("");}}}),
    el("button",{class:"btn",type:"button","data-focus":true,text:"Type a guess",on:{click:function(){openKbd(who,function(t){guessSurvey(t);});}}})
  ]));
}

/* what gets read aloud on a picture card */
function pictureLine(ev){
  var k=ev.kind, p=ev.phase;
  if(p==="done"||p==="judge")return null;
  if(k==="flag")return "Which country flies this flag?";
  if(k==="state")return "Which state is this?";
  if(k==="shadow")return "Whose shadow is this?";
  if(k==="emoji")return "What do these pictures spell out? It’s "+ev.hint+".";
  if(k==="memory")return p==="ready"?"Memory flash. Study the pictures.":p==="ask"?"Which one was not there?":null;
  if(k==="count")return p==="ready"?"Quick count. Look closely.":p==="ask"?"How many of these "+(ev.hide?"were":"are")+" there?":null;
  if(k==="odd")return p==="ready"?"Spot the odd one. One picture is different.":null;
  return null;
}
function stagePicture(ev,P,body,head,next){
  var done=ev.phase==="done", kid=tier(P.age)==="kid";
  head.insertBefore(el("span",{class:"worth",text:(ev.kind==="odd"&&!done?"Up to 300":ev.pts)+" points"}),head.querySelector(".pname"));
  function bars(into){
    var g=el("div",{class:"grid2 answers"});
    ev.choices.forEach(function(c,i){
      var cls="opt";
      if(done)cls+=c===ev.answer?" right":c===ev.picked?" wrong":" dim";
      var b=el("button",{class:cls,type:"button",style:"--i:"+i+";--lc:"+LCOL[i%4],on:{click:function(){if(ev.phase==="done")return;ev.picked=c;judgePicture(c===ev.answer);}}},[el("span",{class:"ltr",text:"ABCD".charAt(i)}),el("span",{text:c})]);
      if(done)b.disabled=true;
      g.appendChild(b);
    });
    (into||body).appendChild(g);
  }
  function picks(asPics,into){
    var g=el("div",{class:ev.choices.length===4?"grid4":"grid3"});
    ev.choices.forEach(function(c,i){
      var cls="pick"+(asPics?" imgpick":"");
      if(done)cls+=c===ev.answer?" right":c===ev.picked?" wrong":"";
      var b=el("button",{class:cls,type:"button",style:"--i:"+i,on:{click:function(){if(ev.phase==="done")return;ev.picked=c;judgePicture(c===ev.answer);}}},[asPics?pic(c):el("b",{text:c})]);
      if(done)b.disabled=true;
      g.appendChild(b);
    });
    (into||body).appendChild(g);
  }
  function title(t){body.appendChild(el("p",{class:"qtext",text:t}));}
  /* the picture on the left, the answers stacked on the right */
  function beside(box){
    var side=el("div",{class:"side"});
    bars(side);
    body.appendChild(el("div",{class:"split"},[box,side]));
  }

  if(ev.kind==="flag"){title("Which country flies this flag?");beside(el("div",{class:"picbox"},[flagSvg(ev.spec)]));}
  else if(ev.kind==="state"){
    title("Which state is this?");
    var box=el("div",{class:"picbox statebox"});
    box.innerHTML='<svg viewBox="-3 -3 106 106" role="img" aria-label="Outline of a U.S. state"><path d="'+STATES[ev.answer]+'"/></svg>';
    beside(box);
  }
  else if(ev.kind==="shadow"){
    title(done?"It was the "+ev.answer.toLowerCase()+".":"Whose shadow is this?");
    beside(el("div",{class:"picbox shadow"+(done?" lit":"")},[el("img",{src:IMG[ev.em],alt:""})]));
  }
  else if(ev.kind==="emoji"){
    title("What do these pictures spell out? It’s "+ev.hint+".");
    body.appendChild(el("div",{class:"picbox"},[el("div",{class:"puz",text:ev.em})]));
    if(ev.phase==="guess")body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn",type:"button","data-focus":true,text:"Show the answer",on:{click:function(){ev.phase="judge";sfx.sting();renderStage();}}})]));
    if(ev.phase==="judge"){
      body.appendChild(ban("note","wow","Answer: "+ev.answer).box);
      body.appendChild(el("div",{class:"foot"},[
        el("button",{class:"btn ghost",type:"button",text:"Missed it",on:{click:function(){judgePicture(false);}}}),
        el("button",{class:"btn",type:"button",text:"Got it! +"+ev.pts,on:{click:function(){judgePicture(true);}}})
      ]));
    }
  }
  else if(ev.kind==="memory"){
    if(ev.phase==="ready"){
      getReady(ev,body,"🖼️","Memory flash","You get "+ev.secs+" seconds to study the pictures. Then one question.",function(){ev.phase="show";startCount(ev,ev.secs,function(){ev.phase="ask";sfx.sting();renderStage();});renderStage();});
    }else if(ev.phase==="show"){
      title("Remember these.");
      body.appendChild(el("div",{class:"picbox"},[el("div",{class:"picrow"+(ev.items.length>4?" small":"")},ev.items.map(function(x){return pic(x[0]);}))]));
      body.appendChild(timerBar(ev));
    }else{title("Which one was NOT there?");picks(true);}
  }
  else if(ev.kind==="count"){
    var field=function(){return el("div",{class:"picbox"},[el("div",{class:"scatter"},ev.spots.map(function(sp){var p=pic(sp.em);p.style.left=sp.x+"%";p.style.top=sp.y+"%";p.style.transform="rotate("+sp.r+"deg)";return p;}))]);};
    if(ev.phase==="ready"){
      getReady(ev,body,"🖼️","Quick count","A pile of pictures shows for "+ev.secs+" seconds. Then you say how many of one kind you saw.",function(){ev.phase="show";startCount(ev,ev.secs,function(){ev.phase="ask";sfx.sting();renderStage();});renderStage();});
    }else if(ev.phase==="show"){title("Look closely.");body.appendChild(field());body.appendChild(timerBar(ev));}
    else{
      body.appendChild(el("div",{class:"qrow"},[el("span",{class:"art"},[pic(ev.target[0])]),el("p",{class:"qtext",text:"How many of these "+(ev.hide?"were":"are")+" there?"})]));
      if(!ev.hide||done){
        var sideC=el("div",{class:"side"});
        picks(false,sideC);
        body.appendChild(el("div",{class:"split wide"},[field(),sideC]));
      }else picks(false);
    }
  }
  else if(ev.kind==="odd"){
    if(ev.phase==="ready"){
      getReady(ev,body,"🖼️","Spot the odd one","One picture is different. Tap it fast. The prize starts at 300 and drops to 150.",function(){ev.phase="run";startCount(ev,ev.secs,function(){ev.pts=0;judgePicture(false);});renderStage();});
    }else{
      var grid=el("div",{class:"oddgrid"+(ev.size>=5?" s5":""),style:"grid-template-columns:repeat("+ev.size+",auto)"});
      for(var i=0;i<ev.size*ev.size;i++)(function(i){
        var b=el("button",{type:"button",class:done&&i===ev.idx?"hit":"",text:i===ev.idx?ev.b:ev.a,"aria-label":"Picture "+(i+1),on:{click:function(){
          if(ev.phase!=="run")return;
          if(i===ev.idx){var el2=(Date.now()-ev.t0)/1000/TS;ev.pts=Math.max(150,Math.round((300-150*Math.min(1,el2/15))/10)*10);judgePicture(true);}
          else{sfx.bad();shake(ST.querySelector(".stage"));}
        }}});
        if(done)b.disabled=true;
        grid.appendChild(b);
      })(i);
      var side=el("div",{class:"side"});
      if(!done){
        side.appendChild(el("p",{class:"prompt left",text:"Find the one that is different."}));
        side.appendChild(el("p",{class:"count",text:countNow(ev)}));
        side.appendChild(timerBar(ev));
      }else{
        side.appendChild(ban(ev.right?"good":"bad",ev.right?"happy":"sad",ev.right?"Correct! +"+ev.pts+" points":"Out of time.",ev.quip).box);
        side.appendChild(next());
      }
      body.appendChild(el("div",{class:"split"},[grid,side]));
      return;
    }
  }
  if(done){
    var msg=ev.right?"Correct! +"+ev.pts+" points":ev.kind==="memory"?"Not this time.":"Not this time. It’s "+ev.answer+".";
    body.appendChild(ban(ev.right?"good":"bad",ev.right?"happy":"sad",msg,ev.quip).box);
    body.appendChild(next());
  }
}

var endShown=false;
function renderEnd(){
  var E=endInfo(), ranked=E.ranked, champs=E.champs, prizes=setup.prizes>0;
  var root=el("div",{class:"end"});
  var h=el("h1",{text:champs.length>1?"It’s a tie!":nm(champs[0])+" wins!"});
  var hint=((E.broke?"Won the tiebreaker. ":"")+(prizes&&E.tied?"Tied players pick youngest first.":"")).trim();
  root.appendChild(el("div",{class:"win"},[
    el("div",{class:"trophy"},[pic("🏆")]),
    (function(){var who=(G.teams?[].concat.apply([],champs.map(function(T){return T.members.map(function(m){return G.players[m];});})):champs).slice(0,6);
      return el("div",{class:"champ"+(who.length>5?" many":"")},who.map(function(p){return tok(p,"","happy");}));})(),
    h,
    hint?el("p",{class:"hint",text:hint}):null
  ]));
  var sb=el("div",{class:"sb"});
  ranked.forEach(function(p,i){
    sb.appendChild(el("div",{class:"sbrow"+(champs.indexOf(p)>=0?" cur":""),style:"--pc:"+p.col},[
      el("span",{class:"rk",text:String(prizes?i+1:E.place[i])}),
      tok(p),el("span",{class:"ag",text:nm(p)+(p.members?": "+p.members.map(function(m){return nm(G.players[m]);}).join(", "):"")}),el("span",{class:"sc",text:String(p.score)})
    ]));
  });
  root.appendChild(el("div",{class:"endlist"},[prizes?el("div",{class:"rd"},[el("span",{text:"Prize bag: pick in this order"})]):null,sb]));
  root.appendChild(el("div",{class:"foot"},[
    logoEl(),
    el("button",{class:"btn ghost",type:"button",text:"Hall of fame",on:{click:openFame}}),
    el("button",{class:"btn ghost",type:"button",text:"Awards",on:{click:openAwards}}),
    el("button",{class:"btn ghost",type:"button",text:"Change players",on:{click:function(){endShown=false;closeHelp();G.phase="setup";ui.page=1;render();}}}),
    el("button",{class:"btn big",type:"button","data-focus":true,text:"Play again",on:{click:function(){endShown=false;closeHelp();startGame();}}})
  ]));
  app.appendChild(root);
  shrink(h,22);
  if(!endShown){
    endShown=true;recordFame();sfx.win();musicRestart(2.1);
    [0,700,1500,2400,3400].forEach(function(t){setTimeout(function(){if(G.phase==="over"&&!helpHost&&!menuHost)cheer("big");},t);});
  }
}

function render(){
  app.textContent="";
  if(G.phase!=="play"){
    if(stageHost){stageHost.remove();stageHost=null;}
    closeKbd();
    [].forEach.call(ST.querySelectorAll(".fly"),function(f){f.remove();});
    save("bt-game",null);
  }
  musicSync();
  if(G.phase==="setup")renderSetup();
  else if(G.phase==="over"){clearInterval(revealTimer);hush();renderEnd();}
  else{renderPlay();renderStage();}
}
/* start writing questions while the family is still setting up */
var warmed=false;
document.addEventListener("pointerdown",function(){
  if(warmed||G.phase!=="setup")return;
  warmed=true;
  var k={};setup.players.forEach(function(p){k[p.band]=1;});
  Object.keys(k).forEach(function(b){if(bandById(b).id===b)ensureTrivia(b,false);});
},true);
window.__bt={G:function(){return G;},speakable:function(t,k){return speakable(t,k);},voices:function(){loadVoices();return {n:voiceList.length,locale:voiceLocale,names:voiceList.map(voiceName),cur:voiceName(currentVoice())};},dealNow:function(){dealTurn();render();},opts:function(){return opts;},games:function(){return {on:gamesOn(),all:gameList(),deck:newDeck(null)};},openGames:function(t){openGames(true,t);},cats:function(){return catsOn();},bankRows:function(k,c,d,s){return (s===undefined?bankRows(k,c,d):rowsFor(k,c,d,s)).map(function(r){return r[0];});},setup:function(){return setup;},bands:function(){return BANDS;},openSkill:function(){openSkill(true);},openAwards:function(){openAwards(true);},openGallery:function(n){openGallery(n||0);},PK:function(){return PK;},keep:function(ev,P){artKeep(ev,P);},bank:function(){return BANK;},take:function(k,c,d,loose){return takeTrivia(k,c,d,loose);},status:function(){return statusText();},aiOff:function(){return aiOff;},lists:function(){return {SURVEYS:SURVEYS,KNOWS:KNOWS,VOTES:VOTES,WYRS:WYRS,CLOSEST:CLOSEST,DUELS:DUELS,TRUTHS:TRUTHS,DARES:DARES,CHALLENGES:CHALLENGES,DRAWS:DRAWS,WORDS:WORDS};},chr:function(id,m){return chrSvg(id,m);},fast:function(){TS=.08;},slow:function(){TS=1;},next:function(){endTurn();},
  make:function(t,turn,c){if(typeof turn==="number")G.turn=turn;closeKbd();stopTimers();G.step="event";G.space=t==="cat"?{t:"cat",c:c||"animals"}:{t:t};G.pick=G.pick===0?1:0;G.event=makeEvent(t,c||"animals");render();},
  end:function(){closeKbd();stopTimers();G.phase="over";G.event=null;render();},save:saveGame,render:render,rules:function(v){if(v===undefined)return seenRules;seenRules=v;save("bt-rules",seenRules);},audio:function(){return {ac:AC,out:OUT,musbus:MUSBUS,sfxbus:SFXBUS,mus:MUS,sfx:sfx,opts:opts};},finalNow:function(){stopTimers();G.event=null;startFinal();},halfNow:function(){stopTimers();closeKbd();G.event=null;startHalf();},finish:function(){stopTimers();closeKbd();G.event=null;finishGame();},
  power:function(i,id){var a=powsOf(G.players[i]);if(a.length<2)a.push(id);render();}};
var resumed=false;
try{resumed=resumeGame();}catch(e){resumed=false;G={phase:"setup",players:[],turn:0,round:1,rounds:8,step:"ready",event:null,extra:false};}
render();
if(resumed)toast("Picked up where you left off.");
})();
