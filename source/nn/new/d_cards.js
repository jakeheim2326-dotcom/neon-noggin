/* ---------- the game card ---------- */
var stageHost=null;
/* long text steps down, never below 14px, until the card stops overflowing */
function fitStage(body){
  var nodes=[].slice.call(body.querySelectorAll(".qtext,.prompt,.kicker,.cardface h3,.cardface p,.opt,.secret,.banner .big,.banner .fact,.banner .bline,.banner .quip,.pick .pname,.rlines p,.rtop h3"));
  var g=0;
  while(body.scrollHeight>body.clientHeight+1&&g++<10){
    nodes.forEach(function(n){var fs=parseFloat(getComputedStyle(n).fontSize);if(fs>14)n.style.fontSize=Math.max(14,fs-1)+"px";});
  }
  if(body.scrollHeight>body.clientHeight+1)[].forEach.call(body.querySelectorAll(".banner .quip"),function(n){n.remove();});
  if(body.scrollHeight>body.clientHeight+1)[].forEach.call(body.querySelectorAll(".endrow .banner .fact"),function(n){n.remove();});
}
/* one layout for every card: the message sits bottom left, the main button bottom right */
function tidyStage(body){
  [].forEach.call(body.querySelectorAll(".foot"),function(f){f.removeAttribute("style");});
  var last=body.lastElementChild, prev=last&&last.previousElementSibling;
  if(last&&prev&&last.classList.contains("foot")&&prev.classList.contains("banner")){
    var row=el("div",{class:"endrow"});
    body.insertBefore(row,prev);row.appendChild(prev);row.appendChild(last);
  }
  [].forEach.call(body.querySelectorAll(".grid4"),function(g){
    if(g.querySelector(".pick .tok")){g.classList.add("people");if(g.children.length>=6)g.classList.add("tight");g.style.setProperty("--n",String(Math.max(2,g.children.length)));}
  });
}
function renderStage(){
  if(stageHost){stageHost.remove();stageHost=null;}
  var ev=G.event;
  musicSync();
  if(!ev||G.phase!=="play")return;
  var P=cur(), sp=G.space||{t:ev.type}, info=spaceInfo(sp)||TYPES[ev.type]||{n:"",e:"question"}, kid=tier(P.age)==="kid";
  if(ev.type==="trivia"&&ev.cat&&ev.mode==="normal")info=CATS[ev.cat];
  if(ev.type!=="trivia"&&TYPES[ev.type])info=TYPES[ev.type];
  if(G.final)info={n:"Final wager",e:"🏆"};
  if(ev.type==="tiebreak"||ev.type==="half"||ev.type==="power")info=TYPES[ev.type];
  var nobody=ev.type==="half"||ev.type==="tiebreak"||ev.type==="bidsin"||ev.type==="finalintro";
  var who=ev.type==="survey"&&!ev.over?G.players[ev.guesser]:ev.type==="trivia"&&ev.phase==="steal"?ev.stealer:ev.type==="ttt"&&ev.phase==="play"?tttWho(ev,P,ev.turn):P;
  var body=el("div",{class:"sbody"+(kid?" kid":"")});
  var rk=ruleKey(ev), R=rk&&RULES[rk];
  var busy=ev.phase==="run"||ev.phase==="spin"||ev.phase==="drop"||ev.phase==="word"||ev.cdOn&&ev.phase==="ready"||(ev.type==="simon"&&(ev.phase==="show"||ev.phase==="input"))||(ev.type==="picture"&&ev.phase==="show");
  var gate=R&&R.gate!==false&&!seenRule(rk);
  var head=el("div",{class:"shead"},[pic(info.e),el("span",{text:info.n}),
    R&&!gate&&!busy?el("button",{class:"qbtn",type:"button","aria-label":"How to play "+R.n,text:"?",on:{click:function(){openHelp(rk);}}}):null,
    el("span",{class:"sp1"}),el("span",{class:"pname",text:nobody?"":nm(who)}),nobody?null:tok(who)]);
  var lastFinal=G.final&&G.final.stage==="ask"&&G.final.i>=G.final.order.length-1;
  var edge=!G.final&&!G.tie&&G.half!==1&&!G.extra&&lastTurnOfRound();           // the last card before something big
  var after=lastFinal||(edge&&G.round>=G.rounds&&setup.final===false)?(tiedTop().length>1?"Tiebreaker":"See the winner")
    :edge&&G.round>=G.rounds?"Final wager":edge&&!G.half&&G.round===halfRound()?"Halftime":G.extra?"Go again":"Next player";
  var next=function(label){return el("div",{class:"foot"},[el("button",{class:"btn",type:"button","data-focus":true,text:label||after,on:{click:endTurn}})]);};

  if(gate)rulesCard(ev,rk,body);
  else if(ev.type==="trivia"&&ev.phase==="intro"){askTrivia(ev,"easy",150);return;}
  else if(ev.type==="trivia"&&ev.phase==="go"){askTrivia(ev,ev.fdiff,ev.bid);return;}
  else if(ev.type==="power")stagePower(ev,P,body,next);
  else if(ev.type==="half")stageHalf(ev,body,next);
  else if(ev.type==="bid")stageBid(ev,P,body);
  else if(ev.type==="tiebreak")stageTie(ev,body,next);
  else if(ev.type==="bidsin"){
    body.appendChild(el("div",{class:"cardface"},[pic("🏆"),el("h3",{text:"The bets are locked!"}),el("p",{text:"Now the questions, last place first. "+nm(P)+" is up."})]));
    body.appendChild(next("First question"));
  }
  else if(ev.type==="trivia")stageTrivia(ev,P,body,head,next,kid);
  else if(ev.type==="plinko")stagePlinko(ev,P,body,next);
  else if(ev.type==="wheel")stageWheel(ev,P,body,next);
  else if(ev.type==="challenge")stageChallenge(ev,P,body,next);
  else if(ev.type==="duel")stageDuel(ev,P,body,next);
  else if(ev.type==="draw")stageDraw(ev,P,body,next);
  else if(ev.type==="speed")stageSpeed(ev,P,body,next);
  else if(ev.type==="know")stageKnow(ev,P,body,next);
  else if(ev.type==="vote")stageVote(ev,P,body,next);
  else if(ev.type==="hilo")stageHilo(ev,P,body,next);
  else if(ev.type==="wordp")stageWordp(ev,P,body,next);
  else if(ev.type==="simon")stageSimon(ev,P,body,next);
  else if(ev.type==="stopc")stageStopc(ev,P,body,next);
  else if(ev.type==="wyr")stageWyr(ev,P,body,next);
  else if(ev.type==="closest")stageClosest(ev,P,body,next);
  else if(ev.type==="pairs")stagePairs(ev,P,body,next);
  else if(ev.type==="don")stageDon(ev,P,body,next);
  else if(ev.type==="ttt")stageTtt(ev,P,body,next);
  else if(ev.type==="mystery"){
    body.appendChild(el("div",{class:"cardface"},[pic("question"),el("h3",{text:"Mystery card"}),el("p",{text:"It could be anything."})]));
    body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn big",type:"button","data-focus":true,text:"Reveal",on:{click:function(){G.event=makeEvent(ev.next);sfx.sting();flash("#FFE94A");render();}}})]));
  }
  else if(ev.type==="finalintro"){
    body.appendChild(el("div",{class:"rules"},[el("div",{class:"rtop"},[pic("🏆"),el("h3",{text:"Final wager!"})]),ruleLines("final")]));
    body.appendChild(next("Start the betting"));
  }
  else if(ev.type==="tod")stageTod(ev,P,body,next,kid);
  else if(ev.type==="survey")stageSurvey(ev,body,head,next);
  else if(ev.type==="picture")stagePicture(ev,P,body,head,next);
  else body.appendChild(next());

  tidyStage(body);
  var first=!ev.shown;ev.shown=true;
  var wash=G.final||G.tie||ev.type==="half"?"var(--yel)":G.pick===0?"var(--pink)":"var(--cyan)";
  stageHost=el("div",{class:"veil"},[el("div",{class:"stage"+(first?" in":""),style:"--c:"+wash,role:"dialog","aria-label":info.n},[head,body])]);
  ST.appendChild(stageHost);
  fitStage(body);
  var line=ev.phase==="show"&&(ev.type==="challenge"||ev.type==="know"||ev.type==="duel")?ev.text
    :ev.type==="vote"&&ev.phase==="show"?"Who is most likely to "+ev.text+"?"
    :ev.type==="wyr"&&ev.phase==="predict"?"Would you rather "+ev.a+", or "+ev.b+"?"
    :ev.type==="closest"&&ev.phase==="ask"?ev.q
    :ev.type==="survey"&&!ev.msg?ev.q
    :ev.type==="draw"&&ev.phase==="eyes"?"Everyone but "+nm(P)+", close your eyes."
    :ev.type==="wordp"&&ev.phase==="play"?"The clue is: "+ev.hint+"."
    :ev.type==="picture"?pictureLine(ev)
    :ev.type==="speed"&&ev.phase==="ready"?SPEEDS[ev.mode][0]+". "+SPEEDS[ev.mode][1]
    :ev.type==="finalintro"?"Final wager! "+RULES.final.r.join(" ")
    :ev.type==="bidsin"?"The bets are locked. Now the questions, last place first."
    :ev.type==="bid"&&ev.phase==="cat"?nm(P)+", pick the category for your final question."
    :ev.type==="bid"?"How much do you bet?"
    :ev.type==="half"&&ev.phase==="show"?"Halftime! "+halfLead()
    :ev.type==="half"&&ev.phase==="ask"?"Closest guess wins 150. "+ev.q
    :ev.type==="half"&&ev.phase==="gift"?ev.gifts.map(function(x){return nm(x.who)+" gets "+(x.id?"a "+POWERS[x.id].n+". "+POWERS[x.id].d:"100 points.");}).join(" ")
    :ev.type==="tiebreak"&&ev.phase==="ask"?"Tiebreaker! Closest guess wins the game. "+ev.q
    :ev.type==="power"&&ev.id?"Power-up! "+POWERS[ev.id].n+". "+POWERS[ev.id].d
    :ev.type==="trivia"&&ev.phase==="steal"&&ev.slock===null?nm(ev.stealer)+" can steal it for "+ev.stealWorth+"."
    :(ev.type==="duel"||ev.type==="ttt")&&ev.phase==="pick"?nm(P)+", who do you want to take on?"
    :ev.type==="ttt"&&ev.phase==="play"&&!ev.b.some(Boolean)?nm(ev.opp)+" is X and goes first."
    :ev.type==="pairs"&&ev.phase==="play"?"Find the "+ev.n+" pairs."
    :ev.type==="don"&&ev.phase==="play"&&!ev.step?"Double or nothing. Pick a card."
    :null;
  if(gate)line=ruleText(rk);
  if(line)speakOnce(ev,line);
  var f=stageHost.querySelector("[data-focus]");
  if(f&&!kbdHost&&!menuHost&&!helpHost)f.focus({preventScroll:true});
}
