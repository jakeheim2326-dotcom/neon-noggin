/* ================= step 3: sides (a player, or a team that shares one score), steals, badges, levels ================= */
var TEAMS=[{name:"Red team",col:"#FF5C5C",ch:"e_flame"},{name:"Blue team",col:"#5CA8FF",ch:"e_bolt"},{name:"Green team",col:"#4BE39A",ch:"e_leaf"}];
function teamCount(){var n=setup.teams===3?3:setup.teams===2?2:0;return n&&setup.players.length>=n?n:0;}
/* every player on a real team, and no team left empty */
function fixTeams(){
  var n=teamCount();if(!n)return;
  setup.players.forEach(function(p,i){if(!(p.team>=0&&p.team<n))p.team=i%n;});
  for(var t=0;t<n;t++){
    if(setup.players.some(function(p){return p.team===t;}))continue;
    var counts=[];for(var k=0;k<n;k++)counts.push(setup.players.filter(function(p){return p.team===k;}).length);
    var big=counts.indexOf(Math.max.apply(null,counts));
    setup.players.filter(function(p){return p.team===big;}).pop().team=t;
  }
}
/* in team mode a player's score IS the team's score, so the rest of the game needs no special cases */
function linkTeams(){
  if(!G.teams)return;
  G.players.forEach(function(p){
    var T=G.teams[p.team];
    Object.defineProperty(p,"score",{get:function(){return T.score;},set:function(v){T.score=v;},enumerable:true,configurable:true});
    Object.defineProperty(p,"shown",{get:function(){return T.shown;},set:function(v){T.shown=v;},enumerable:true,configurable:true});
  });
}
function makeTeams(){
  var n=teamCount();G.teams=null;G.slot=0;
  if(!n)return;
  fixTeams();
  G.teams=[];
  for(var t=0;t<n;t++)G.teams.push({name:TEAMS[t].name,col:TEAMS[t].col,ch:TEAMS[t].ch,score:0,shown:0,badges:[],pows:[],ptr:0,members:[]});
  G.players.forEach(function(p,i){p.team=setup.players[i].team;G.teams[p.team].members.push(i);});
  linkTeams();
  G.turn=G.teams[0].members[0];
}
function rows(){return G.teams||G.players;}                       // what the score list shows
function side(p){return G.teams&&!p.members?G.teams[p.team]:p;}   // who a player scores for
function rowOf(x){return G.teams?(x.members?G.teams.indexOf(x):x.team):G.players.indexOf(x);}
function teamUp(T){return G.players[T.members[T.ptr%T.members.length]];}   // whose turn it is next on a team
function turnsPerRound(){
  if(!G.teams)return G.players.length;
  var m=0;G.teams.forEach(function(T){m=Math.max(m,T.members.length);});
  return m*G.teams.length;
}
function lastTurnOfRound(){return G.teams?G.slot===turnsPerRound()-1:G.turn===G.players.length-1;}
/* teams take turns, and teammates take turns inside the team */
function stepTurn(){
  if(!G.teams){G.turn++;if(G.turn>=G.players.length){G.turn=0;G.round++;}return;}
  var k=G.teams.length;
  G.teams[G.slot%k].ptr++;G.slot++;
  if(G.slot>=turnsPerRound()){G.slot=0;G.round++;}
  G.turn=G.players.indexOf(teamUp(G.teams[G.slot%k]));
}
function foes(P){return G.players.filter(function(x){return x!==P&&side(x)!==side(P);});}
/* who gets the steal after a miss: last place, or for a question from the youngest group only the next-youngest player */
function stealerFor(P){
  var mine=side(P), R=rows(), n=R.length, cand=R.filter(function(x){return x!==mine;});
  if(!cand.length)return null;
  if(small(P)){
    var young=foes(P).sort(function(a,b){return a.age-b.age||a.score-b.score;});
    return young.length?side(young[0]):null;
  }
  var me=rowOf(mine);
  cand.sort(function(a,b){return a.score-b.score||((rowOf(a)-me+n)%n)-((rowOf(b)-me+n)%n);});
  return cand[0];
}
/* a right answer in a new category earns its badge; four badges pay 300 and a power-up */
function earnBadge(ev,P){
  var S=side(P);
  if(!Array.isArray(S.badges))S.badges=[];
  if(!ev.cat||S.badges.indexOf(ev.cat)>=0)return;
  S.badges.push(ev.cat);ev.badge=S.badges.length;bump(P,"badges");
  if(S.badges.length>=4){S.badges=[];ev.badgeSet=true;give(P,300);ev.pow=grantPower(P);}
}
/* three right in a row makes questions a notch harder, three misses a notch easier. The points stay the same. */
function shiftDiff(d,lvl){
  var D=["easy","medium","hard"], i=D.indexOf(d);
  return D[Math.max(0,Math.min(2,i+(lvl>0?1:lvl<0?-1:0)))];
}
function answerSteal(choice){
  var ev=G.event;
  if(!ev||ev.phase!=="steal"||ev.slock!==null||choice===ev.picked)return;
  ev.slock=choice;hush();
  var wait=REDUCED?150:1000;
  sfx.drum(wait/1000);
  renderStage();
  setTimeout(function(){
    if(G.event!==ev||ev.phase!=="steal")return;
    ev.spick=choice;ev.stole=choice===ev.q.answer;ev.phase="result";
    if(ev.stole){give(ev.stealer,ev.stealWorth);bump(ev.stealer,"steals");sfx.good();flash("#4BE39A");cheer("medium");}
    else{sfx.bad();flash("#FF5C5C");}
    renderStage();
  },wait);
}
function skipSteal(){var ev=G.event;if(!ev||ev.phase!=="steal"||ev.slock!==null)return;ev.phase="result";ev.noSteal=true;sfx.tap();renderStage();}
/* ---------- showdown: call out any player, the family taps the winner ---------- */
function stageDuel(ev,P,body,next){
  if(ev.phase==="pick"){
    body.appendChild(el("p",{class:"kicker",text:"Showdown! Winner takes 150 points."}));
    body.appendChild(el("p",{class:"prompt",text:nm(P)+", who do you want to take on?"}));
    var g=el("div",{class:"grid4"});
    foes(P).forEach(function(w,i){
      g.appendChild(el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.opp=w;ev.phase="show";sfx.sting();renderStage();}}},[tok(w),el("span",{class:"pname",text:nm(w)})]));
    });
    body.appendChild(g);
    return;
  }
  body.appendChild(el("p",{class:"kicker",text:nm(P)+" versus "+nm(ev.opp)+". Winner takes 150 points."}));
  body.appendChild(el("p",{class:"prompt",text:ev.text}));
  if(ev.phase==="show"){
    body.appendChild(el("p",{class:"kicker",style:"text-align:center",text:"Tap the winner"}));
    var mk=function(who,i){return el("button",{class:"pick",type:"button",style:"--i:"+i,on:{click:function(){ev.winner=who;ev.phase="done";give(who,150);sfx.good();flash("#FFE94A");cheer("medium");renderStage();}}},[tok(who),el("span",{class:"pname",text:nm(who)})]);};
    body.appendChild(el("div",{class:"vs"},[mk(P,0),el("b",{text:"VS"}),mk(ev.opp,1)]));
  }else{
    body.appendChild(ban("good","happy",nm(ev.winner)+" wins the showdown. +150 points").box);
    body.appendChild(next());
  }
}

