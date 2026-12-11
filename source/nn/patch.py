import re,io,sys
src=open('orig/game.js',encoding='utf8').read()
def rd(n): return open('new/'+n,encoding='utf8').read()
def rep(old,new,count=1):
    global src
    n=src.count(old)
    assert n==count, (n,old[:90])
    src=src.replace(old,new)
def region(a,b,new,keep_b=True):
    global src
    i=src.index(a); assert src.count(a)==1,(src.count(a),a)
    j=src.index(b,i+len(a)) if b else len(src)
    src=src[:i]+new+(src[j:] if b else '')

# board is gone
region('var BOARD=[','var CHARS=','')
# helpers: new data + stage right after the helpers
rep('var TS=1;                                           // timer scale, shortened only by the test hook',
    'var TS=1;                                           // timer scale, shortened only by the test hook\n'+rd('a_data.js')+'\n'+rd('a_stage.js'))
rep('var CONF=["#F6DE9C","#E3C16F","#FFFFFF","#2F80ED","#E0408F","#10B981","#8257F0","#F08A00"];','var CONF=["#FF3DBD","#22E3FF","#FFE94A","#4BE39A","#FFFFFF","#B99CFF","#FF9A3D"];')
region('function flash(color){','/* ================= questions from Claude ================= */','''function flash(color){
  if(REDUCED)return;
  var f=el("div",{class:"flashfx",style:"--fc:"+color});
  ST.appendChild(f);setTimeout(function(){f.remove();},650);
}
function shake(node){
  if(REDUCED||!node||!node.animate)return;
  node.animate([{transform:"translateX(0)"},{transform:"translateX(-7px)"},{transform:"translateX(7px)"},{transform:"translateX(-4px)"},{transform:"translateX(4px)"},{transform:"translateX(0)"}],{duration:360,easing:"ease-out"});
}
''')
# 1B: new sound engine and music
region('/* ================= sound ================= */','var voiceList=[];',rd('s_sound.js'))
rep("""    u.rate=1;u.pitch=1;
    window.speechSynthesis.speak(u);""","""    u.rate=1;u.pitch=1;
    u.onstart=function(){duck(true);};u.onend=u.onerror=function(){duck(false);};
    window.speechSynthesis.speak(u);""")
rep('function hush(){try{if(window.speechSynthesis)window.speechSynthesis.cancel();}catch(e){}}','function hush(){try{if(window.speechSynthesis)window.speechSynthesis.cancel();}catch(e){}duck(false);}')
# flash colors: solid neon instead of soft washes
src=re.sub(r'flash\("rgba\(59,224,143,[.\d]+\)"\)','flash("#4BE39A")',src)
src=re.sub(r'flash\("rgba\(240,96,122,[.\d]+\)"\)','flash("#FF5C5C")',src)
src=re.sub(r'flash\("rgba\(246,222,156,[.\d]+\)"\)','flash("#FFE94A")',src)
assert 'flash("rgba' not in src
src=src.replace('document.querySelector(".stage")','ST.querySelector(".stage")')
# question writer: keep questions short enough for the TV card
rep('"You write questions for a family trivia board game played on a TV.",','"You write questions for a family trivia game played on a TV. Keep every question under 110 characters and every answer choice under 32 characters.",')
# party prompts: draw replaces act
rep('"vote","act"];','"vote","draw"];')
rep('"8 lines {\\"k\\":\\"act\\",\\"t\\":\\"something to act out silently, one to four words, in lowercase\\"}."','"8 lines {\\"k\\":\\"draw\\",\\"t\\":\\"something a teen or adult could draw with a finger in under a minute for others to guess, one to three words, in lowercase\\"}."')
# setup + state
rep('players:[{ch:"e_crown",band:"k5",name:""},{ch:"e_shield",band:"k5",name:""},{ch:"e_diamond",band:"k4",name:""},{ch:"e_bolt",band:"k4",name:""},{ch:"e_rocket",band:"k3",name:""},{ch:"e_star",band:"k1",name:""}]};',
    'players:[{ch:"🦊",band:"k5",name:""},{ch:"🦖",band:"k5",name:""},{ch:"🐙",band:"k4",name:""},{ch:"🦄",band:"k4",name:""},{ch:"🤖",band:"k3",name:""},{ch:"🐸",band:"k1",name:""}]};')
region('var G={phase:"setup"','function startGame(){','''if(setup.players.length>6)setup.players.length=6;
setup.players.forEach(function(p){var o=OLDCOLS.indexOf(p.col);if(o>=0)p.col=COLORS[o];});   // older saves used the darker colors
var G={phase:"setup",players:[],turn:0,round:1,rounds:8,step:"ready",event:null,extra:false};
var ui={picker:-1,page:1,flipping:false};
var app=document.getElementById("app");
function cur(){return G.players[G.turn];}
function give(p,n){
  var b=p.score;p.score=Math.max(0,p.score+n);
  if(p.score!==b&&G.phase==="play")flyPoints(p,p.score-b);
}

''')
region('function startGame(){','/* ---------- turn flow ---------- */','''function startGame(){
  save("bt-setup",setup);
  G={phase:"play",prizes:typeof setup.prizes==="number"?setup.prizes:2,turn:0,round:1,rounds:setup.rounds,step:"ready",event:null,space:null,extra:false,deck:null,lastGame:null,deal:null,final:null,
     players:setup.players.map(function(p,i){return {ch:p.ch,age:bandById(p.band).age,name:(p.name||"").trim()||"Player "+(i+1),col:p.col||PCOL[i%PCOL.length],score:0,shown:0,dbl:false,streak:0,cats:[],lastCat:null};})};
  ui.page=1;ui.picker=-1;
  sfx.sting();
  if(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches&&!isFull())goFull(true);
  musicRestart(.9);
  beginTurn(true);
}

''')
region('/* ---------- turn flow ---------- */','function makeEvent(t,c){',rd('b_turn.js'))
rep('  if((t==="know"||t==="vote")&&G.players.length<2)t="challenge";','  if((t==="know"||t==="vote"||t==="draw")&&G.players.length<2)t="challenge";')
region('  if(t==="act"){','  if(t==="duel"&&G.players.length>1){','''  if(t==="draw"){
    pp=kid?null:partyTake("draw");
    return {type:"draw",phase:"eyes",strokes:[],word:pp?pp.t:fresh("draw-"+(kid?"k":"b"),DRAWS[kid?"kid":"big"],function(x){return x;})};
  }
''')
rep('["wheel","plinko","challenge","duel","act","speed",','["wheel","plinko","challenge","duel","draw","speed",')
region('function land(){','function startFinal(){','')
rep('G.final={order:order,i:-1};G.turn=order[0];G.step="event";G.event={type:"finalintro"};','G.final={order:order,i:-1};G.turn=order[0];G.step="event";G.space=null;G.deal=null;G.event={type:"finalintro"};saveGame();')
rep('''  G.turn=F.order[F.i];G.step="event";
  G.event={type:"trivia",mode:"final",cat:rnd(CAT_IDS),phase:"pick"};''','''  G.turn=F.order[F.i];G.step="event";G.space=null;
  G.event={type:"trivia",mode:"final",cat:rnd(CAT_IDS),phase:"pick"};
  saveGame();''')
region('function endTurn(){','/* ---------- trivia ---------- */','''function endTurn(){
  stopTimers();closeKbd();
  G.event=null;G.space=null;
  if(G.final){nextFinal();return;}
  if(G.extra){G.extra=false;}
  else{
    G.turn++;
    if(G.turn>=G.players.length){G.turn=0;G.round++;}
    if(G.round>G.rounds){
      G.round=G.rounds;
      if(setup.final!==false){startFinal();return;}
      G.phase="over";render();return;
    }
  }
  beginTurn();
}

''')
rep('  if(G.final)tweenScores();\n','')
# wheel wording
rep('ev.text="Roll again! You get another turn.";','ev.text="Extra turn! You go again.";')
region('function stageWheel(ev,P,body,next){','/* ---------- challenge: beat the clock ---------- */','')
region('/* ---------- act it out: charades, describe it, or hum it ---------- */','/* ---------- speed round','')
region('function stageSimon(ev,P,body,next){','/* ---------- stop the clock at exactly 5 seconds ---------- */','')
region('function drawPlinko(ev,cv){','function dropPlinko(ev,fx0){','')
region('function stagePlinko(ev,P,body,next){','/* ---------- survey ---------- */','')
# screens
region('/* ================= screens ================= */','/* ---------- stage ---------- */',rd('r_rules.js')+rd('t_teams.js')+rd('p_power.js')+rd('h_house.js')+rd('c_screens.js')+rd('e_games.js')+rd('g_more.js')+rd('k_chars.js')+rd('q_big.js')+rd('q_bank.js')+rd('x_extras.js'))
region('/* ---------- stage ---------- */','var LCOL=',rd('d_cards.js'))
rep('var LCOL=["#FFC83D","#4DABF7","#FF8AC2","#51CF66"];','var LCOL=["#FF3DBD","#22E3FF","#FFE94A","#4BE39A"];')
rep('''  var g3=el("div",{class:"grid2"});
  q.choices.forEach''','''  var g3=el("div",{class:"grid2 answers"});
  q.choices.forEach''')
rep('var bn=ban(ev.right?"good":"bad",ev.right?"happy":"sad",msg,ev.quip);','var bn=ban(ev.right?"good":"bad",ev.right?"happy":"sad",msg,q.fact?null:ev.quip);')
rep('''  head.appendChild(el("span",{class:"worth",text:(ev.mode==="nobrainer"''','''  head.insertBefore(el("span",{class:"worth",text:(ev.mode==="nobrainer"''')
rep('''"Bet "+ev.worth:ev.worth+" points")}));
  if(!ev.q){''','''"Bet "+ev.worth:ev.worth+" points")}),head.querySelector(".pname"));
  if(!ev.q){''')
region('function stageSurvey(ev,body,next){',None,rd('f_survey.js'))

# ================= step 2: points, penalties, rules cards, read aloud =================
rep('sports:{n:"Pro sports"','sports:{n:"Sports"')
rep("""  musicRestart(.9);
  beginTurn(true);""","""  musicRestart(.9);
  beginTurn(true);
  if(!seenRules.walk)openGuide(0);""")
rep("""function endTurn(){
  stopTimers();closeKbd();""","""function endTurn(){
  stopTimers();closeKbd();closeHelp();""")
# trivia: wrong costs half; under 8 never loses points
rep("""  if(ev.mode==="nobrainer")ev.delta=ev.right?50:-Math.min(100,P.score);
  else if(ev.mode==="bet"||ev.mode==="final")ev.delta=ev.right?ev.worth:-Math.min(ev.worth,P.score);
  else ev.delta=ev.right?ev.worth:0;""","""  if(ev.right)ev.delta=ev.worth;
  else{
    var cost=ev.mode==="nobrainer"?100:(ev.mode==="bet"||ev.mode==="final")?ev.worth:Math.round((ev.doubled?ev.worth/2:ev.worth)/2);
    ev.delta=-((ev.mode!=="final"&&small(P))?0:Math.min(cost,P.score));
  }""")
rep("""[el("b",{text:String(WORTH[d]*(P.dbl?2:1))}),el("span",{text:LABEL[d]})]));""","""[el("b",{text:String(WORTH[d]*(P.dbl?2:1))}),el("span",{text:LABEL[d]}),el("small",{text:small(P)?"No penalty":"Miss −"+WORTH[d]/2})]));""")
rep("""text:P.dbl?"Double up is on! Pick your points.":"How many points do you want to play for?"}));""","""text:(P.dbl?"Double up is on! Pick your points.":"How many points do you want to play for?")+(small(P)?"":" Right wins it. Wrong costs half.")}));""")
rep("""text:"Big bet on "+CATS[ev.cat].n+". Right, you win your bet. Wrong, you lose it. You have "+P.score+" points."}));""","""text:"Big bet on "+CATS[ev.cat].n+". Right, you win your bet. "+(small(P)?"Under 8, so a miss costs nothing.":"Wrong, you lose it.")+" You have "+P.score+" points."}));""")
rep("""text:(ev.mode==="nobrainer"?"+50 / −100":ev.mode==="bet"||ev.mode==="final"?"Bet "+ev.worth:ev.worth+" points")}),head.querySelector(".pname"));""","""text:(ev.mode==="bet"||ev.mode==="final"?"Bet "+ev.worth:small(P)?ev.worth+" points":"+"+ev.worth+" / −"+(ev.mode==="nobrainer"?100:Math.round((ev.doubled?ev.worth/2:ev.worth)/2)))}),head.querySelector(".pname"));""")
rep("""    var msg=ev.right?"Correct! +"+ev.delta+" points":(ev.delta<0?"Ouch. It’s "+q.answer+". "+ev.delta+" points.":"Not this time. It’s "+q.answer+".");""","""    var msg=ev.right?"Correct! +"+ev.delta+" points":"It’s "+q.answer+". "+(ev.mode==="final"?(ev.delta<0?"−"+(-ev.delta)+" points.":"Nothing to lose at zero."):lossLine(P,-ev.delta));""")
# truth or dare
rep("""[["truth","🗣️","Truth",100],["dare","🔥","Dare",200]]""","""[["truth","🗣️","Truth",150],["dare","🔥","Dare",250]]""")
rep("""text:"Truth or dare? Finish it and score."}));""","""text:"Truth or dare? Finish it and score."+(small(P)?"":" Passing costs 50.")}));""")
rep("""text:"Passed on it",on:{click:function(){ev.phase="done";ev.did=false;sfx.bad();renderStage();}}}),""","""text:small(P)?"Passed on it":"Passed on it −50",on:{click:function(){ev.phase="done";ev.did=false;ev.took=lose(P,50);sfx.bad();renderStage();}}}),""")
rep("""ev.did?"Nicely done. +"+ev.pts+" points":"No points this time.",ev.did?"Bravo!":"Maybe next time.").box);""","""ev.did?"Nicely done. +"+ev.pts+" points":"Passed. "+lossLine(P,ev.took),ev.did?"Bravo!":"Maybe next time.").box);""")
# challenge
rep("""text:ev.phase==="show"?"Beat the clock for 150 points. You get "+ev.secs+" seconds.":"Challenge"}));""","""text:ev.phase==="show"?"Beat the clock for 150 points. You get "+ev.secs+" seconds."+(small(P)?"":" Miss it and lose 50."):"Challenge"}));""")
rep("""text:"Missed it",on:{click:function(){ev.phase="done";ev.did=false;sfx.bad();renderStage();}}}),
      el("button",{class:"btn",type:"button",text:"Nailed it! +150\"""","""text:small(P)?"Missed it":"Missed it −50",on:{click:function(){ev.phase="done";ev.did=false;ev.took=lose(P,50);sfx.bad();renderStage();}}}),
      el("button",{class:"btn",type:"button",text:"Nailed it! +150\"""")
rep("""ev.did?"Challenge beaten. +150 points":"Out of time. No points.",""","""ev.did?"Challenge beaten. +150 points":"Missed it. "+lossLine(P,ev.took),""")
# speed round
rep("""    body.appendChild(el("div",{class:"cardface"},[pic("bolt"),el("h3",{text:"Speed round: "+S[0]}),el("p",{text:S[1]+" 30 seconds, 25 points for each one right. No penalty for a miss."})]));
    body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn",type:"button",text:"Go!",on:{click:function(){
      ev.phase="run";ev.q=speedQ(ev,P);
      startCount(ev,30,function(){ev.phase="done";give(P,ev.score);if(ev.score>=100){sfx.good();flash("#4BE39A");cheer(ev.score>=200?"big":"medium");}else sfx.sting();renderStage();});
      renderStage();
    }}})]));""","""    getReady(ev,body,"bolt","Speed round: "+S[0],S[1]+" 30 seconds. +25 for each one right"+(small(P)?".":", −25 for each one wrong."),function(){
      ev.phase="run";ev.q=speedQ(ev,P);
      startCount(ev,30,function(){ev.phase="done";give(P,ev.score);if(ev.score>=100){sfx.good();flash("#4BE39A");cheer(ev.score>=200?"big":"medium");}else sfx.sting();renderStage();});
      renderStage();
    });""")
rep("""        if(c===q.ans){ev.n++;ev.score+=25;sfx.coin();}else{sfx.bad();shake(ST.querySelector(".stage"));}""","""        if(c===q.ans){ev.n++;ev.score=Math.min(300,ev.score+25);sfx.coin();}else{ev.miss=(ev.miss||0)+1;if(!small(P))ev.score=Math.max(0,ev.score-25);sfx.bad();shake(ST.querySelector(".stage"));}""")
rep("""ev.n+" right. +"+ev.score+" points",ev.score>=175?"Lightning fast!":"").box);""","""ev.n+" right"+(ev.miss&&!small(P)?", "+ev.miss+" wrong":"")+". +"+ev.score+" points",ev.score>=300?"Maxed out!":ev.score>=175?"Lightning fast!":"").box);""")
# word puzzle
rep("""  var letters=ev.phrase.replace(/[^A-Z]/g,"").split(""), over=ev.phase==="done";
  body.appendChild(el("p",{class:"kicker",text:"Clue: "+ev.hint+". Pick letters to solve it for 250 points. "+(ev.max-ev.miss)+" misses left."}));""","""  var letters=ev.phrase.replace(/[^A-Z]/g,"").split(""), over=ev.phase==="done", prize=small(P)?250:Math.max(25,250-25*ev.miss);
  body.appendChild(el("p",{class:"kicker",text:"Clue: "+ev.hint+". Solve it for "+prize+" points. "+(small(P)?"":"Each wrong letter takes 25 off. ")+(ev.max-ev.miss)+" misses left."}));""")
rep("""{ev.phase="done";ev.won=true;give(P,250);sfx.good();flash("#4BE39A");cheer("big");}}""","""{ev.phase="done";ev.won=true;ev.pts=prize;give(P,prize);sfx.good();flash("#4BE39A");cheer("big");}}""")
rep("""ev.won?"Solved! +250 points":"Out of guesses. No points.").box);""","""ev.won?"Solved! +"+ev.pts+" points":"Out of guesses. No points.").box);""")
# stop the clock
rep("""The numbers disappear after 2 seconds. Dead on is 300 points."}));""","""The numbers disappear after 2 seconds. Dead on is 300 points."+(small(P)?"":" More than a second off costs 50.")}));""")
rep("""        if(t>12){clearInterval(clockTimer);ev.got=t;ev.pts=0;ev.phase="done";renderStage();}""","""        if(t>12){clearInterval(clockTimer);ev.got=t;ev.pts=0;ev.took=lose(P,50);ev.phase="done";sfx.bad();renderStage();}""")
rep("""      ev.got=t;ev.pts=d<=.1?300:d<=.25?200:d<=.5?150:d<=1?75:25;ev.phase="done";give(P,ev.pts);
      if(ev.pts>=150){sfx.good();flash("#4BE39A");cheer(ev.pts>=300?"big":"medium");}else sfx.sting();""","""      ev.got=t;ev.pts=d<=.1?300:d<=.25?250:d<=.5?200:d<=1?150:0;ev.phase="done";
      if(ev.pts)give(P,ev.pts);else ev.took=lose(P,50);
      if(ev.pts){sfx.good();flash("#4BE39A");cheer(ev.pts>=300?"big":"medium");}else sfx.bad();""")
rep("""    body.appendChild(ban(ev.pts>=150?"good":"note",ev.pts>=150?"happy":"idle",(ev.pts?"Off by "+Math.abs(ev.got-5).toFixed(2)+" seconds. +"+ev.pts+" points":"Too slow. No points."),ev.pts>=300?"Bullseye!":"").box);""","""    body.appendChild(ban(ev.pts?"good":"bad",ev.pts?"happy":"sad","Off by "+Math.abs(ev.got-5).toFixed(2)+" seconds. "+(ev.pts?"+"+ev.pts+" points":lossLine(P,ev.took)),ev.pts>=300?"Bullseye!":"").box);""")
# most likely to
rep("""They earn 100 points for the honor."}));""","""They earn 150 points for the honor."}));""")
rep("""ev.who=w;ev.phase="done";give(w,100);sfx.good();cheer("medium");renderStage();""","""ev.who=w;ev.phase="done";give(w,150);sfx.good();cheer("medium");renderStage();""")
rep(""""The family has spoken: "+nm(ev.who)+". +100 points\"""",""""The family has spoken: "+nm(ev.who)+". +150 points\"""")
# high or low: bank it, or a miss keeps half
rep("""100 points for each right call, up to three. One miss ends it, and you keep what you won."}));""","""100 points for each right call, up to three. Bank it any time. A miss ends it"+(small(P)?", and you keep what you won.":" and you keep only half.")}));""")
rep("""      else{ev.missed=true;ev.phase="done";give(P,ev.won);sfx.bad();}
      renderStage();
      if(ev.missed)shake""","""      else{ev.missed=true;ev.phase="done";ev.had=ev.won;if(!small(P))ev.won=Math.round(ev.won/2);give(P,ev.won);sfx.bad();}
      renderStage();
      if(ev.missed)shake""")
rep("""    body.appendChild(el("p",{class:"tally",style:"text-align:center;margin-top:.6em",text:"Won so far: "+ev.won}));""","""    body.appendChild(el("div",{class:"foot"},[el("p",{class:"tally",style:"margin-right:auto;align-self:center",text:"Won so far: "+ev.won}),
      ev.won?el("button",{class:"btn",type:"button",text:"Bank "+ev.won,on:{click:function(){ev.banked=true;ev.phase="done";give(P,ev.won);sfx.good();flash("#4BE39A");cheer("medium");renderStage();}}}):null]));""")
rep("""ev.won>=300?"Three for three! +300 points":ev.won?"You keep "+ev.won+" points.":"No luck this time.").box);""","""ev.won>=300?"Three for three! +300 points":ev.banked?"Banked. +"+ev.won+" points":ev.won?(ev.won<ev.had?"A miss. You keep half: +"+ev.won+" points.":"A miss. You keep "+ev.won+" points."):"No luck this time.").box);""")
# plinko, survey, wheel
rep("""slots:[100,300,50,500,50,300,100]""","""slots:[200,300,150,500,150,300,200]""")
rep("""pts:a[1],alt:[a[0]].concat(a[2]||[])""","""pts:Math.max(50,Math.round(a[1]*5/25)*25),alt:[a[0]].concat(a[2]||[])""")
rep("""      var top=others.slice().sort(function(a,b){return b.score-a.score;})[0];
      if(top&&top.score>0){var amt=Math.min(100,top.score);give(top,-amt);give(P,amt);ev.text="You steal "+amt+" points from "+nm(top)+".";}""","""      var top=others.filter(function(x){return !small(x);}).sort(function(a,b){return b.score-a.score;})[0];
      if(top&&top.score>0){var amt=Math.min(100,top.score);give(top,-amt);give(P,amt);ev.text="You steal "+amt+" points from "+nm(top)+".";}""")

# ================= step 3: steals, badges, auto difficulty, showdown, teams =================
rep("""streak:0,cats:[],lastCat:null};})};
  ui.page=1;ui.picker=-1;""","""streak:0,cats:[],lastCat:null,badges:[],lvl:0,cold:0};})};
  makeTeams();
  ui.page=1;ui.picker=-1;""")
rep("""    G.turn++;
    if(G.turn>=G.players.length){G.turn=0;G.round++;}
    if(G.round>G.rounds){""","""    stepTurn();
    if(G.round>G.rounds){""")
rep("""  var order=G.players.map(function(p,i){return i;}).sort(function(a,b){return G.players[a].score-G.players[b].score||a-b;});""","""  var order=G.teams?G.teams.slice().sort(function(a,b){return a.score-b.score;}).map(function(T){return G.players.indexOf(teamUp(T));})
    :G.players.map(function(p,i){return i;}).sort(function(a,b){return G.players[a].score-G.players[b].score||a-b;});""")
# the old duel card is replaced by the showdown in t_teams.js
region('/* ---------- duel: two players, winner takes the points ---------- */','/* ---------- speed round: quick math',"")
rep("""  if(t==="duel"&&G.players.length>1){
    var others=G.players.filter(function(x){return x!==P;});
    pp=partyTake("duel");
    return {type:"duel",phase:"show",opp:rnd(others),text:""","""  if(t==="duel"&&foes(P).length){
    pp=partyTake("duel");
    return {type:"duel",phase:"pick",opp:null,text:""")
# auto difficulty
rep("""  ev.q=takeTrivia(t,ev.cat,diff,false);
  ensureTrivia(t,!ev.q);
  if(!ev.q&&!fetching[t]){ev.q=takeTrivia(t,ev.cat,diff,true);""","""  var ask=ev.mode==="normal"?shiftDiff(diff,P.lvl||0):diff;
  ev.asked=ask;
  ev.q=takeTrivia(t,ev.cat,ask,false);
  ensureTrivia(t,!ev.q);
  if(!ev.q&&!fetching[t]){ev.q=takeTrivia(t,ev.cat,ask,true);""")
rep("""    P.streak++;
    if(P.streak>=3){P.streak=0;ev.hot=true;give(P,100);}
    sfx.good();flash("#4BE39A");cheer(ev.hot||ev.worth>=300?"big":"medium");if(ev.hot)sfx.applause(1.5);
  }else{P.streak=0;sfx.bad();flash("#FF5C5C");}""","""    P.streak++;P.cold=0;
    if(P.streak>=3){P.streak=0;ev.hot=true;give(P,100);if(ev.mode!=="final"&&(P.lvl||0)<1){P.lvl=(P.lvl||0)+1;ev.harder=true;}}
    if(ev.mode==="normal")earnBadge(ev,P);
    sfx.good();flash("#4BE39A");cheer(ev.hot||ev.badgeSet||ev.worth>=300?"big":"medium");if(ev.hot||ev.badgeSet)sfx.applause(1.5);
  }else{
    P.streak=0;P.cold=(P.cold||0)+1;
    if(P.cold>=3){P.cold=0;if(ev.mode!=="final"&&(P.lvl||0)>-1){P.lvl=(P.lvl||0)-1;ev.eased=true;}}
    if(ev.mode==="normal"&&ev.q.choices.length>2&&!ev.spy){
      var st=stealerFor(P);
      if(st&&usePower(P,"shield"))ev.shielded=true;          // a shield blocks the steal
      else if(st){ev.stealer=st;ev.stealWorth=Math.round(WORTH[ev.diff]/2);ev.slock=null;ev.spick=null;ev.phase="steal";}
    }
    sfx.bad();flash("#FF5C5C");
  }""")
# the trivia card: steal step, badges, level notes
rep("""  var q=ev.q, done=ev.phase==="result", locked=ev.locked!==null;""","""  var q=ev.q, done=ev.phase==="result", steal=ev.phase==="steal", locked=ev.locked!==null;""")
rep("""    if(done)cls+=c===q.answer?" right":c===ev.picked?" wrong":" dim";
    else if(locked)cls+=c===ev.locked?" lock":" dim";
    var b=el("button",{class:cls,type:"button",style:"--i:"+i+";--lc:"+LCOL[i%4],on:{click:function(){answerTrivia(c);}}},[el("span",{class:"ltr",text:"ABCDEF".charAt(i)}),el("span",{text:c})]);
    if(done||locked)b.disabled=true;""","""    if(done)cls+=c===q.answer?" right":(c===ev.picked||c===ev.spick)?" wrong":" dim";
    else if(steal)cls+=c===ev.picked?" wrong":ev.slock!==null?(c===ev.slock?" lock":" dim"):"";
    else if(locked)cls+=c===ev.locked?" lock":" dim";
    var gone=!!ev.spy&&ev.spy.indexOf(c)>=0;
    if(gone&&!done)cls+=" gone";
    var b=el("button",{class:cls,type:"button",style:"--i:"+i+";--lc:"+LCOL[i%4],on:{click:function(){if(ev.phase==="steal")answerSteal(c);else answerTrivia(c);}}},[el("span",{class:"ltr",text:"ABCDEF".charAt(i)}),el("span",{text:c})]);
    if(done||gone||(steal?(c===ev.picked||ev.slock!==null):locked))b.disabled=true;""")
rep("""  if(locked&&!done)body.appendChild(ban("note","wow","Locked in…").box);""","""  if(steal){
    if(ev.slock!==null)body.appendChild(ban("note","wow","Locked in…").box);
    else{
      body.appendChild(ban("note","wow",nm(ev.stealer)+" can steal it for "+ev.stealWorth+"!",nm(P)+" missed. "+lossLine(P,-ev.delta)+" A wrong steal costs nothing.").box);
      body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn ghost",type:"button",text:"No steal",on:{click:skipSteal}})]));
    }
  }
  else if(locked&&!done)body.appendChild(ban("note","wow","Locked in…").box);
  else if(!done&&!ev.spy&&q.choices.length>=4&&hasPower(P,"spy"))body.appendChild(el("div",{class:"foot"},[powBtn("spy",useSpy,false,"Spy: remove two")]));""")
rep("""    var bn=ban(ev.right?"good":"bad",ev.right?"happy":"sad",msg,q.fact?null:ev.quip);
    if(ev.hot)bn.text.appendChild(el("p",{class:"big",text:"Three in a row! +100 hot streak bonus"}));""","""    if(ev.stealer)msg=ev.stole?nm(ev.stealer)+" steals it! +"+ev.stealWorth+" points":(ev.spick!==null?"No steal. ":"")+"It’s "+q.answer+".";
    var bn=ban(ev.right||ev.stole?"good":"bad",ev.right||ev.stole?"happy":"sad",msg,q.fact||ev.stealer||ev.hot||ev.badge||ev.badgeSet||ev.harder||ev.eased||ev.shielded?null:ev.quip);
    if(ev.hot)bn.text.appendChild(el("p",{class:"big",text:"Three in a row! +100 bonus"}));
    if(ev.badgeSet){bn.text.appendChild(el("p",{class:"big",text:"Four badges! +300 bonus"}));bn.text.appendChild(el("p",{class:"bline",text:powLine(ev.pow)}));}
    else if(ev.badge)bn.text.appendChild(el("p",{class:"bline",text:CATS[ev.cat].n+" badge earned. "+ev.badge+" of 4."}));
    if(ev.harder)bn.text.appendChild(el("p",{class:"bline",text:nm(P)+"’s questions get harder."}));
    if(ev.eased)bn.text.appendChild(el("p",{class:"bline",text:nm(P)+"’s questions get easier."}));
    if(ev.shielded)bn.text.appendChild(el("p",{class:"bline",text:"Shield used. Nobody can steal this one."}));""")
rep("""text:(P.dbl?"Double up is on! Pick your points.":"How many points do you want to play for?")+(small(P)?"":" Right wins it. Wrong costs half.")}));""","""text:(P.dbl?"Double up is on! Pick your points.":"How many points do you want to play for?")+(small(P)?"":" Right wins it. Wrong costs half.")+((P.lvl||0)>0?" On a roll: questions are a notch harder.":(P.lvl||0)<0?" Easing up: questions are a notch easier.":"")}));""")
# wheel: everybody means every side, and a steal comes from another side
rep("""else if(s.k==="party"){G.players.forEach(function(x){give(x,50);});ev.text="Everybody gets 50 points.";ev.mood="happy";}""","""else if(s.k==="party"){rows().forEach(function(x){give(x,50);});ev.text="Everybody gets 50 points.";ev.mood="happy";}""")
rep("""    var s=W[i], others=G.players.filter(function(x){return x!==P;});""","""    var s=W[i], others=rows().filter(function(x){return x!==side(P);});""")
# ================= step 4: power-ups, halftime, final wager, tiebreaker =================
rep('lastCat:null,badges:[],lvl:0,cold:0};})};','lastCat:null,badges:[],pows:[],lvl:0,cold:0};})};')
rep('deck:null,lastGame:null,deal:null,final:null,\n     players:setup.players.map','deck:null,lastGame:null,deal:null,final:null,half:0,tie:null,champ:null,tieDone:false,\n     players:setup.players.map')
_i=src.index('function startFinal(){\n  var order=G.teams?'); _j=src.index('function endTurn(){',_i)
src=src[:_i]+src[_j:]                                               # the old final wager; the new one lives in p_power.js
region('function endTurn(){','/* ---------- trivia ---------- */','''function endTurn(){
  stopTimers();closeKbd();closeHelp();
  G.event=null;G.space=null;
  if(G.tie){G.tie=null;G.done=true;G.phase="over";render();return;}
  if(G.final){nextFinal();return;}
  if(G.half===1){G.half=2;beginTurn();return;}
  if(G.extra){G.extra=false;}
  else{
    stepTurn();
    if(G.round>G.rounds){
      G.round=G.rounds;
      if(setup.final!==false){startFinal();return;}
      finishGame();return;
    }
    if(!G.half&&G.round>halfRound()){startHalf();return;}
  }
  beginTurn();
}

''')
rep('if(t==="mystery")return {type:"mystery",next:fresh("mystery",[','if(t==="power")return {type:"power",id:grantPower(P)};\n  if(t==="mystery")return {type:"mystery",next:Math.random()<.4?"power":fresh("mystery",[')
# ---- step 6: three more games ----
rep('"simon","stopc","wyr","closest","free"]','"simon","stopc","wyr","closest","free","pairs","don","ttt"]')
rep('  if(t==="hilo")return {type:"hilo",phase:"play",cards:[ri(3,13)],won:0};','  if(t==="hilo")return {type:"hilo",phase:"play",cards:[ri(3,13)],won:0};\n  if(t==="pairs")return newPairs(kid);\n  if(t==="don")return {type:"don",phase:"play",pot:50,step:0,cards:null,pick:null};\n  if(t==="ttt"&&foes(P).length)return {type:"ttt",phase:"pick",opp:null,b:[null,null,null,null,null,null,null,null,null],turn:"X"};')
rep('  if(t==="challenge"||t==="duel"){','  if(t==="challenge"||t==="duel"||t==="ttt"){')

rep('ev.quip=rnd(ev.right?QUIP.good:QUIP.bad);\n  renderStage();','ev.quip=rnd(ev.right?QUIP.good:QUIP.bad);\n  if(ev.shielded||ev.badgeSet)render();else renderStage();')
rep('.map(function(c,i){return "ABCD".charAt(i)+": "+c+".";}).join(" "));','.map(function(c,i){return ev.spy&&ev.spy.indexOf(c)>=0?"":"ABCD".charAt(i)+": "+c+".";}).filter(Boolean).join(" "));')
rep('      if(top&&top.score>0){var amt=Math.min(100,top.score);','      if(top&&top.score>0&&usePower(top,"shield")){give(P,100);ev.blocked=true;ev.text=nm(top)+"’s Shield blocks the steal!";ev.sub="The bank pays you 100 instead.";}\n      else if(top&&top.score>0){var amt=Math.min(100,top.score);')
rep('    }else if(s.k==="prize"){G.prizes--;','    }else if(s.k==="power"){ev.pow=grantPower(P);ev.text=ev.pow?"Power-up: "+POWERS[ev.pow].n+"!":"Hands full! +100 points";ev.sub=ev.pow?POWERS[ev.pow].d+" "+POWERS[ev.pow].how:"You already hold two power-ups, so take 100 points instead.";ev.mood="happy";}\n    else if(s.k==="prize"){G.prizes--;')
rep('else if(s.k==="pts"&&s.v>=200||s.k==="party"){sfx.good();','else if(s.k==="pts"&&s.v>=200||s.k==="party"||s.k==="power"){sfx.good();')
rep('    renderStage();\n  },REDUCED?250:4500);','    if(s.k==="power"||ev.blocked)render();else renderStage();\n  },REDUCED?250:4500);')
# ================= step 5: bad question, fix a score, awards, hall of fame =================
rep('  if(p.score!==b&&G.phase==="play")flyPoints(p,p.score-b);','  if(p.score!==b&&G.phase==="play")flyPoints(p,p.score-b);\n  var d=p.score-b;\n  if(G.phase==="play"&&d>0){peak(p,"big",d);if(G.event&&G.event.type!=="trivia")bump(p,"games",d);}\n  else if(G.phase==="play"&&d<0)bump(p,"lost",-d);')
rep('ev.picked=choice;ev.right=choice===ev.q.answer;ev.phase="result";','ev.picked=choice;ev.right=choice===ev.q.answer;ev.phase="result";tally(P,ev.right);')
rep('  ev.diff=diff;ev.worth=worth;ev.phase="q";ev.q=null;','  ev.snap=snapQ();ev.ask0={diff:diff,worth:worth};        // so a bad question can be taken back\n  ev.diff=diff;ev.worth=worth;ev.phase="q";ev.q=null;')
rep('if(x.cat!==cat||(!again&&wasSeen("q",x.row[0])))return false;','if(x.cat!==cat||flagged[x.row[0]]||wasSeen("bad",x.row[0])||(!again&&wasSeen("q",x.row[0])))return false;')
rep('on:{click:function(){readQuestion(ev);}}},[icon("speaker")]):null\n  ]));','on:{click:function(){readQuestion(ev);}}},[icon("speaker")]):null,\n    canFlag(ev)?el("button",{class:"iconbtn flagb",type:"button","aria-label":"Bad question",on:{click:openBad}},[icon("flag")]):null\n  ]));')
# ---- step 7: custom characters ----
rep('function tok(p,cls){return el("span",{class:"tok"+(cls?" "+cls:""),style:"--pc:"+(p.col||"#B9A8FF")},[IC[p.ch]?icon(p.ch):pic(p.ch)]);}',
"""function tok(p,cls,mood){
  var art=!!CH[p.ch], m=mood||(art&&p.moodUntil>Date.now()?p.mood:null);
  var t=el("span",{class:"tok"+(cls?" "+cls:"")+(art?" art":"")+(art&&!mood?" live":"")+(m&&!mood?" mood":""),style:"--pc:"+(p.col||"#B9A8FF")},[art?chr(p.ch,m):IC[p.ch]?icon(p.ch):pic(p.ch)]);
  if(art)t.setAttribute("data-ch",p.ch);
  return t;
}""")
rep("""  var t=el("div",null,[el("p",{class:"big",text:big})]);
  if(quip)t.appendChild(el("p",{class:"quip",text:quip}));
  return {box:el("div",{class:"banner withhost "+kind,role:"status"},[host(mood),t]),text:t};""",
"""  var t=el("div",null,[el("p",{class:"big",text:big})]), f=banFace(mood,big);
  if(quip)t.appendChild(el("p",{class:"quip",text:quip}));
  return {box:el("div",{class:"banner withhost "+kind,role:"status"},[f?el("span",{class:"host face","aria-hidden":"true"},[tok(f.p,"",f.mood)]):host(mood),t]),text:t};""")
rep("""  if(G.phase==="play"&&d>0){peak(p,"big",d);""","""  if(G.phase==="play"&&d)react(p,d);
  if(G.phase==="play"&&d>0){peak(p,"big",d);""")
rep('if(IMG[P.ch]){ev.img=new Image();ev.img.src=IMG[P.ch];}','if(CH[P.ch]){ev.img=new Image();ev.img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(chrSvg(P.ch,"happy"));}else if(IMG[P.ch]){ev.img=new Image();ev.img.src=IMG[P.ch];}')

# ---------- step 8: the big built-in question set ----------
rep("""  pull(diff);
  if(!q)q=builtin(t,cat,diff);
  if(!q&&loose)["medium","easy","hard"].forEach(pull);
  if(!q&&loose)q=builtin(t,cat,diff,true);      // with no live questions, a repeat beats a dead turn
  if(q){
    markSeen("q",q.q,2500);""","""  pull(diff);
  if(!q)q=bankTake(t,cat,diff,0);
  if(!q)q=builtin(t,cat,diff);
  if(!q&&loose)["medium","easy","hard"].forEach(pull);
  if(!q&&loose)q=bankTake(t,cat,diff,1)||bankTake(t,cat,diff,2)||bankTake(t,cat,diff,3);
  if(!q&&loose)q=builtin(t,cat,diff,true);      // a repeat beats a dead turn
  if(q){
    markSeen("q",q.q,4000);""")
rep("""  markSeen("q",ev.q.q,2500);""","""  markSeen("q",ev.q.q,4000);""")
rep("""  if(aiOff)return "Live questions: off";""","""  if(aiOff)return "Built-in questions: "+bankLeft()+" you have not seen yet";""")

# ---------- step 9: voice sheet, years read as years, more Draw it, two-game deals ----------
region('var voiceList=[];','function speakOnce(',rd('v_voice.js'))
rep("""  say(ev.q.q+" "+ev.q.choices.map(function(c,i){return ev.spy&&ev.spy.indexOf(c)>=0?"":"ABCD".charAt(i)+": "+c+".";}).filter(Boolean).join(" "));""",
"""  var count=RX_QTY.test(ev.q.q)||RX_MATH.test(ev.q.q);        // "How many..." answers are numbers, not years
  say(speakable(ev.q.q)+" "+ev.q.choices.map(function(c,i){return ev.spy&&ev.spy.indexOf(c)>=0?"":"ABCD".charAt(i)+": "+speakable(c,count)+".";}).filter(Boolean).join(" "),true);""")
rep("""  if(window.speechSynthesis)g.appendChild(item("Change voice","Try another",nextVoice));""",
"""  if(window.speechSynthesis)g.appendChild(item("Voice",voiceName(currentVoice()),function(){openVoice();}));""")
rep('fresh("mystery",["wheel","plinko",','fresh("mystery",["plinko",')

# ---------- step 11: prize bag on Plinko, game switches ----------
rep('var PK={W:560,H:520,slots:[200,300,150,500,150,300,200],','var PK={W:560,H:520,bag:2,slots:[200,300,150,500,150,300,200],')
rep('  if(t==="plinko")return {type:"plinko",phase:"aim",pts:0};','  if(t==="plinko")return {type:"plinko",phase:"aim",pts:0,bag:G.prizes>0};')
rep("""    ev.pts=PK.slots[ev.slot];ev.phase="done";give(P,ev.pts);
    if(ev.pts>=300){""","""    if(ev.bag&&ev.slot===PK.bag&&G.prizes>0){        // the BAG slot: a pick from the prize bag, same as the wheel
      ev.prize=true;ev.pts=0;ev.phase="done";G.prizes--;
      sfx.win();flash("#FFE94A");cheer("big");setTimeout(function(){if(G.event===ev)cheer("big");},700);
      renderStage();return;
    }
    ev.pts=PK.slots[ev.slot];ev.phase="done";give(P,ev.pts);
    if(ev.pts>=300){""")
rep('function wheelSegs(){return WHEEL.map(function(s){return s.k==="prize"&&!(G.prizes>0)?{l:"300",k:"pts",v:300,c:s.c}:s;});}',
    'function wheelSegs(){return WHEEL.map(function(s){return s.k==="prize"&&!(G.prizes>0)?{l:"300",k:"pts",v:300,c:s.c}:s.k==="plinko"&&!gameOn("plinko")?{l:"250",k:"pts",v:250,c:s.c}:s;});}')
rep('"closest","free","pairs","don","ttt"],function(x){return x;})','"closest","free","pairs","don","ttt"].filter(function(x){return x==="free"||gameOn(x);}),function(x){return x;})')

# ---------- step 12: Under 10 age group, category switches ----------
rep('{id:"k1",l:"Under 8",age:6,from:0},{id:"k2",l:"8 to 12",age:10,from:8}','{id:"k1",l:"Under 10",age:8,from:0},{id:"k2",l:"10 to 12",age:10,from:10}')
PICK_OLD='    CAT_IDS.forEach(function(c,i){\n      g.appendChild(el("button",{class:"pick"'
PICK_NEW='    catsOn().forEach(function(c,i){\n      g.appendChild(el("button",{class:"pick"'
for a,b,n in [('Under 8, so','Under 10, so',None),('child under 8','child under 10',None),('rnd(CAT_IDS)','rnd(catsOn())',None),(PICK_OLD,PICK_NEW,1)]:
    assert (src.count(a)==n) if n else src.count(a)>=1,(a,src.count(a))
    src=src.replace(a,b)
assert 'Under 8' not in src and 'under 8' not in src, [l[:120] for l in src.split('\n') if 'nder 8' in l][:5]

# ---------- step 13: four age groups, difficulty per player ----------
rep('var BANDS=[{id:"k1",l:"Under 10",age:8,from:0},{id:"k2",l:"10 to 12",age:10,from:10},{id:"k3",l:"13 to 17",age:15,from:13},{id:"k4",l:"18 to 29",age:24,from:18},{id:"k5",l:"30 and up",age:40,from:30}];',
    'var BANDS=[{id:"k1",l:"10 and under",age:8,from:0},{id:"k3",l:"11 to 17",age:14,from:11},{id:"k4",l:"18 to 29",age:24,from:18},{id:"k5",l:"30 and older",age:40,from:30}];\nvar SETS=["k1","k2","k3","k4","k5"];          // the question sets underneath; 11 to 17 draws on k2 and k3')
rep('||BANDS[4];}','||BANDS[BANDS.length-1];}')
rep('  if(OLD_BANDS[p.band])p.band=OLD_BANDS[p.band];','  if(OLD_BANDS[p.band])p.band=OLD_BANDS[p.band];\n  if(p.band==="k2")p.band="k3";          // the old 10 to 12 group is part of 11 to 17 now')
rep('age:typeof p.age==="number"?p.age:40,name:String(','age:typeof p.age==="number"?(p.age===10?14:p.age):40,skill:skillOf(p),name:String(')
rep('players:setup.players.map(function(p,i){return {ch:p.ch,age:bandById(p.band).age,','players:setup.players.map(function(p,i){return {ch:p.ch,age:bandById(p.band).age,skill:skillOf(p),')
rep('players:G.players.map(function(p){return {ch:p.ch,age:p.age,name:p.name,','players:G.players.map(function(p){return {ch:p.ch,age:p.age,skill:skillOf(p),name:p.name,')
rep('  pull(diff);\n  if(!q)q=bankTake(t,cat,diff,0);','  pull(shiftDiff(diff,skillFor(t)));          // live questions follow the player\'s Easier or Harder setting too\n  if(!q)q=bankTake(t,cat,diff,0);')
for a,b in [('Under 10, so','10 and under, so'),('Players under 10 never','Players 10 and under never'),('players under 10 never','players 10 and under never'),('child under 10','child 10 or under')]:
    assert src.count(a)>=1,(a,src.count(a))
    src=src.replace(a,b)
assert 'Under 10' not in src and 'under 10 never' not in src and 'child under 10' not in src

# ---- step 14: new avatars stay valid, New one button in every card header
rep('if(IC[p.ch]||IMG[p.ch])return;','if(IC[p.ch]||IMG[p.ch]||["🏈","🏀","⚾","⚽","🏒","🎾","🎳","🧀","🍕","🌮","🍩","🎮","🎸","🥷","⛄","🏆"].indexOf(p.ch)>=0)return;   // this runs before the drawings load, so the new ones are listed by name')
rep("""text:"?",on:{click:function(){openHelp(rk);}}}):null,
    el("span",{class:"sp1"})""","""text:"?",on:{click:function(){openHelp(rk);}}}):null,
    !gate&&canSwap(ev)?el("button",{class:"qbtn newb",type:"button","aria-label":"Deal a new one",text:"New one",on:{click:swapNow}}):null,
    el("span",{class:"sp1"})""")
rep('window.__bt={G:function(){return G;},','window.__bt={G:function(){return G;},canSwap:function(){return canSwap(G.event);},swap:swapNow,more:function(){return MORE.slice();},chr:chrSvg,')
open('src/game.js','w',encoding='utf8').write(src)
print('patched',len(src))
