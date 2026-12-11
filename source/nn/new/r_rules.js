/* ================= how to play: one rules card per game, shown the first time it comes up ================= */
function small(p){return !p.members&&bandFor(p.age).id==="k1";}                      // the youngest group: never loses points
/* take points away. Returns how many really came off. */
function lose(p,n){if(small(p)||!(n>0))return 0;var t=Math.min(n,p.score);if(t)give(p,-t);return t;}
function lossLine(p,took){return small(p)?"Under 10, so no points lost.":took?"−"+took+" points.":"Nothing to lose at zero.";}
var RULES={
  trivia:{n:"Trivia",e:"question",w:"Up to 300",pen:1,v:2,r:["Pick 100, 200 or 300 points. Bigger means harder.","Right wins it. Wrong costs half, and last place gets to steal it.","Each new category you get right earns a badge. Four badges pay 300 and a power-up.","Three right in a row pays 100 and makes your questions harder."]},
  nobrainer:{n:"No-brainer",e:"🧠",w:"+150 or −100",pen:1,r:["One easy question you should know.","Right wins 150. Wrong costs 100."]},
  bet:{n:"Big bet",e:"🎰",w:"Bet up to 300",pen:1,r:["Bet 100, 200 or 300 before you see the question.","Right wins your bet. Wrong loses it."]},
  tod:{n:"Truth or dare",e:"flame",w:"Up to 250",pen:1,r:["Pick a truth for 150 or a dare for 250.","Do it and the points are yours.","Pass on it and lose 50."]},
  wheel:{n:"Prize wheel",e:"wheel",w:"Up to 300",r:["Spin once. You get whatever it lands on.","Points, a power-up, an extra turn, a steal, double points, Plinko or the prize bag."]},
  challenge:{n:"Challenge",e:"flag",w:"Win 150",pen:1,r:["Do the challenge before the clock runs out.","The family decides if you pulled it off.","Nail it for 150. Miss it and lose 50."]},
  duel:{n:"Showdown",e:"swords",w:"Win 150",v:2,r:["Call out any player you want to take on.","You both do the challenge on the card.","The family taps the winner, who takes 150."]},
  draw:{n:"Draw it",e:"pencil",w:"Win 150",v:2,r:["Everyone else closes their eyes while you see a secret word.","Draw it with your finger. No letters, no numbers, no talking.","A right guess pays you 150 and the guesser 100."]},
  speed:{n:"Speed round",e:"bolt",w:"Up to 300",pen:1,r:["30 seconds of quick questions.","Every right tap is +25. Every wrong tap is −25.","The most you can win is 300."]},
  plinko:{n:"Plinko",e:"plinko",w:"Up to 500",r:["Tap the top of the board to drop your chip.","You win whatever slot it lands in, from 150 up to 500.","When the prize bag is in play, the BAG slot wins a pick from it."]},
  know:{n:"Who knows who",e:"people",w:"Win 200",r:["Guess a fact about another player, out loud.","They tell the truth. Get it right for 200."]},
  vote:{n:"Most likely to",e:"hand",w:"Win 150",r:["On three, everybody points at one person.","Whoever gets the most fingers wins 150."]},
  hilo:{n:"High or low",e:"cardsic",w:"Up to 300",pen:1,r:["Is the next card higher or lower?","Each right call adds 100, up to 300.","Stop any time and keep it all. Miss and you keep only half."]},
  wordp:{n:"Word puzzle",e:"abc",w:"Up to 250",pen:1,r:["Pick letters to solve the phrase. It starts at 250 points.","Every wrong letter takes 25 off the prize.","Run out of misses and you win nothing."]},
  simon:{n:"Copy cat",e:"pads",w:"Up to 300",pen:1,r:["Watch the pads light up, then tap them back in the same order.","Three rounds, 100 points each.","One slip ends it and you keep half."]},
  stopc:{n:"Stop the clock",e:"clock",w:"Up to 300",pen:1,r:["Stop the clock as close to 5.00 seconds as you can.","The numbers hide after 2 seconds.","Dead on wins 300. More than a second off costs 50."]},
  wyr:{n:"Would you rather",e:"scale",w:"Win 150",r:["Guess which one most of the family will pick.","Then everyone votes with their fingers.","Call it right for 150."]},
  closest:{n:"Closest guess",e:"target",w:"Win 150",r:["Everybody says a number out loud, youngest first.","Whoever is closest to the real answer wins 150."]},
  survey:{n:"Survey",e:"📊",w:"Everybody plays",r:["Everybody plays. Take turns naming the most popular answers.","Each answer on the board pays whoever said it.","Three strikes and the round is over."]},
  picture:{n:"Pictures",e:"🖼️",w:"Up to 300",r:["A picture puzzle: a flag, a state, a shadow, a memory test or spot the odd one.","Right wins up to 300. A miss costs nothing."]},
  final:{n:"Final wager",e:"🏆",w:"",gate:false,r:["Everybody bets first. The leader goes first and last place goes last.","Pick one of three categories, then type any bet up to your score.","Then one question each. Right wins your bet, wrong loses it.","A tie at the top goes to one closest-guess question."]}
};
RULES.free={n:"Your pick",e:"⭐",w:"Up to 300",gate:false,pen:1,r:["Choose any category you like."].concat(RULES.trivia.r.slice(1))};
RULES.mystery={n:"Mystery card",e:"question",w:"Surprise",gate:false,r:["It turns into another game or a power-up. Flip it and find out."]};
var seenRules=load("bt-rules",{});
function seenRule(k){return (Number(seenRules[k])||0)>=(RULES[k].v||1);}        // a rule that changed shows itself once more
function ruleKey(ev){
  if(!ev)return null;
  if(ev.type==="finalintro")return "final";
  if(ev.type==="trivia")return ev.mode==="final"?"final":ev.mode==="bet"?"bet":ev.mode==="nobrainer"?"nobrainer":"trivia";
  return RULES[ev.type]?ev.type:null;
}
function ruleText(k){return RULES[k].n+". "+RULES[k].r.join(" ");}
function ruleLines(k){
  var R=RULES[k], box=el("div",{class:"rlines"},R.r.map(function(t,i){return el("p",{},[el("span",{class:"n",text:String(i+1)}),el("span",{text:t})]);}));
  if(R.pen&&G.players.some(small))box.appendChild(el("p",{class:"soft",text:"Players under 10 never lose points."}));
  return box;
}
/* the first time a game comes up it explains itself inside the card */
function rulesCard(ev,k,body){
  var R=RULES[k];
  body.appendChild(el("div",{class:"rules"},[
    el("div",{class:"rtop"},[pic(R.e),el("h3",{text:"How to play "+R.n}),R.w?el("span",{class:"worth",text:R.w}):null]),
    ruleLines(k)
  ]));
  body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn big",type:"button","data-focus":true,text:"Got it",on:{click:function(){
    seenRules[k]=R.v||1;save("bt-rules",seenRules);ev.shown=false;hush();sfx.tap();renderStage();
  }}})]));
}
/* the ? button on a card, and the menu, open the same words again */
var helpHost=null;
function closeHelp(){if(helpHost){helpHost.remove();helpHost=null;hush();}}
function openHelp(k){
  closeHelp();sfx.tap();
  var R=RULES[k];
  helpHost=el("div",{class:"sheet help",role:"dialog","aria-label":"How to play "+R.n},[
    el("div",{class:"rtop"},[pic(R.e),el("h3",{text:"How to play "+R.n}),R.w?el("span",{class:"worth",text:R.w}):null]),
    ruleLines(k),
    el("div",{class:"foot"},[el("button",{class:"btn big",type:"button",text:"Got it",on:{click:function(){closeHelp();sfx.tap();}}})])
  ]);
  ST.appendChild(helpHost);
  say(ruleText(k));
}
/* the walkthrough: shown before the very first game, and from the menu any time */
var GUIDE=[
  ["Your turn",["Pass the phone to whoever is up.","Flip two cards and pick A or B. Most turns it is trivia or a game. Sometimes it is two games.","Every card shows what it is worth.","Bad trivia question? Tap the flag for a new one. Wrong score? Fix it in the menu."]],
  ["Trivia",["Pick 100, 200 or 300 points. Bigger means harder.","Right wins it. Wrong costs half, and last place gets to steal it for half.","Each new category you get right earns a badge. Four badges pay 300 and a power-up.","Three right in a row pays 100 and makes your questions harder."]],
  ["Games",["Most games pay 150 to 300. Plinko can pay 500.","Some games cost points if you miss or pass. The card tells you.","A new game shows its rules the first time. Tap the ? to see them again."]],
  ["Power-ups",["Win them from the wheel, mystery cards, four badges and halftime. Hold two at most.","Redeal gets you two new cards. Extra turn lets you go again. Tap them after your cards flip.","Spy removes two wrong answers. Tap it on a trivia question.","Shield blocks the next steal against you. It works by itself."]],
  ["Winning",["Scores never drop below zero, and players under 10 never lose points.","Halftime: everybody plays one closest-guess question, and last place gets a free power-up.","The game ends with a final wager: pick a category and bet your points.","Most points wins. A tie goes to a closest-guess tiebreaker."]]
];
function openGuide(i){
  closeHelp();
  var pg=GUIDE[i], last=i===GUIDE.length-1;
  var done=function(){seenRules.walk=1;save("bt-rules",seenRules);closeHelp();sfx.tap();};
  helpHost=el("div",{class:"sheet help guide",role:"dialog","aria-label":"How to play"},[
    el("div",{class:"rtop"},[logoEl(),el("h3",{text:pg[0]}),el("span",{class:"step",text:(i+1)+" of "+GUIDE.length})]),
    el("div",{class:"rlines"},pg[1].map(function(t,n){return el("p",{},[el("span",{class:"n",text:String(n+1)}),el("span",{text:t})]);})),
    el("div",{class:"foot"},[
      last?null:el("button",{class:"btn ghost",type:"button",text:"Skip",on:{click:done}}),
      i>0?el("button",{class:"btn ghost",type:"button",text:"Back",on:{click:function(){sfx.tap();openGuide(i-1);}}}):null,
      el("button",{class:"btn big",type:"button","data-focus":true,text:last?"Let’s play":"Next",on:{click:last?done:function(){sfx.tap();openGuide(i+1);}}})
    ])
  ]);
  ST.appendChild(helpHost);
  say(pg[0]+". "+pg[1].join(" "));
}
/* timed games wait for "I'm ready", then count 3, 2, 1 */
var readyTimer=0;
function getReady(ev,body,icon,title,line,go){
  if(!ev.cdOn){
    body.appendChild(el("div",{class:"cardface"},[pic(icon),el("h3",{text:title}),el("p",{text:line})]));
    body.appendChild(el("div",{class:"foot"},[el("button",{class:"btn big",type:"button","data-focus":true,text:"I’m ready",on:{click:function(){ev.cdOn=true;ev.cd=3;hush();sfx.tick(false);renderStage();}}})]));
    return;
  }
  body.appendChild(el("div",{class:"cardface"},[pic(icon),el("h3",{text:title}),el("p",{text:line}),el("p",{class:"count ready3",text:String(ev.cd||3)})]));
  if(ev.cdGo)return;
  ev.cdGo=true;
  clearInterval(readyTimer);
  readyTimer=setInterval(function(){
    if(G.event!==ev){clearInterval(readyTimer);return;}
    if(helpHost||menuHost)return;                      // the count waits while the rules or the menu are open
    ev.cd--;
    if(ev.cd<=0){clearInterval(readyTimer);go();return;}
    sfx.tick(ev.cd===1);
    var c=document.querySelector(".ready3");if(c)c.textContent=String(ev.cd);
  },Math.max(50,900*TS));
}
