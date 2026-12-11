
/* ================= the big built-in question set =================
   BANK[band][category][difficulty] = rows of [question, right, wrong, wrong, wrong, fun fact].
   It works with no connection. Live questions, when there are any, are still used first. */
var NEAR={k1:["k2"],k2:["k3","k1"],k3:["k2","k4"],k4:["k5","k3"],k5:["k4","k3"]};
/* Which written sets each age group draws on, for Easier, Normal and Harder.
   The sets were written for five ages (k1 youngest to k5 oldest); the game now has four groups.
   10 and under sits one notch above the youngest set. 11 to 17 blends the two middle sets.
   The two adult groups have nothing above their own hard set, so Harder only lifts the 100 and 200 questions. */
function ladder(a,b,c){return {easy:a,medium:b,hard:c};}
var LADDER={
  k1:[ladder([["k1","easy"]],[["k1","medium"]],[["k1","hard"]]),
      ladder([["k1","medium"]],[["k1","hard"]],[["k2","easy"]]),
      ladder([["k1","hard"]],[["k2","easy"]],[["k2","medium"]])],
  k3:[ladder([["k2","medium"]],[["k2","hard"],["k3","easy"]],[["k3","medium"]]),
      ladder([["k2","hard"],["k3","easy"]],[["k3","medium"]],[["k3","hard"]]),
      ladder([["k3","medium"]],[["k3","hard"]],[["k3","hard"]])],
  k4:[ladder([["k4","easy"]],[["k4","easy"]],[["k4","medium"]]),
      ladder([["k4","easy"]],[["k4","medium"]],[["k4","hard"]]),
      ladder([["k4","medium"]],[["k4","hard"]],[["k4","hard"]])],
  k5:[ladder([["k5","easy"]],[["k5","easy"]],[["k5","medium"]]),
      ladder([["k5","easy"]],[["k5","medium"]],[["k5","hard"]]),
      ladder([["k5","medium"]],[["k5","hard"]],[["k5","hard"]])]
};
function skillOf(p){return p&&p.skill>0?1:p&&p.skill<0?-1:0;}
/* the setting of whoever is up, when the question is for their own age group */
function skillFor(k){
  var P=G&&G.players&&G.players.length?G.players[G.turn]:null;
  return P&&pk(P.age)===k?skillOf(P):0;
}
function rawRows(k,cat,d){var b=BANK[k];if(cat==="tv")cat="movies";return (b&&b[cat]&&b[cat][d])||[];}
function rowsFor(k,cat,d,skill){
  var L=LADDER[k], src=L&&L[skill+1]&&L[skill+1][d], out=[];
  if(!src)return rawRows(k,cat,d);
  src.forEach(function(s){out=out.concat(rawRows(s[0],cat,s[1]));});
  return out;
}
function bankRows(k,cat,d){return rowsFor(k,cat,d,skillFor(k));}
function bankOk(r){return !flagged[r[0]]&&!wasSeen("bad",r[0]);}
function bankQ(r){return {q:r[0],answer:r[1],choices:shuffle(r.slice(1,5)),fact:r[5]||"",e:""};}
function bankFresh(rows,cat){
  var f=rows.filter(function(r){return bankOk(r)&&!wasSeen("q",r[0]);});
  if(!f.length)return null;
  var g=f.filter(function(r){return !wasSeen("a-"+cat,norm(r[1]));});      // skip an answer that just came up
  return rnd(g.length?g:f);
}
/* step 0: this age group, this difficulty. 1: this age group, any difficulty. 2: the age groups next door.
   3: everything has been asked, so bring back the one seen longest ago. */
function bankTake(k,cat,diff,step){
  var r=null, D=["easy","medium","hard"], i=D.indexOf(diff);
  if(step===0)r=bankFresh(bankRows(k,cat,diff),cat);
  else if(step===1){
    [D[i-1],D[i+1],D[i-2],D[i+2]].forEach(function(d){if(!r&&d)r=bankFresh(bankRows(k,cat,d),cat);});
    if(!r&&k==="k1")r=bankFresh(rawRows("k1",cat,"easy"),cat);          // the gentlest set is the last thing to fall back on
  }else if(step===2){
    (NEAR[k]||[]).forEach(function(n){
      var older=SETS.indexOf(n)>SETS.indexOf(k);
      var grown=(k==="k4"||k==="k5")&&(n==="k4"||n==="k5");
      (grown?[diff].concat(D):older?["easy","medium"]:["hard","medium"]).forEach(function(d){if(!r)r=bankFresh(bankRows(n,cat,d),cat);});
    });
  }else{
    var all=[], l=seen.q||[];
    D.forEach(function(d){bankRows(k,cat,d).forEach(function(x){if(bankOk(x))all.push(x);});});
    all.sort(function(a,b){return l.indexOf(a[0])-l.indexOf(b[0]);});
    r=all[0]||null;
  }
  return r?bankQ(r):null;
}
function bankLeft(){
  var got={}, n=0;
  G.players.forEach(function(p){CAT_IDS.forEach(function(c){["easy","medium","hard"].forEach(function(d){
    rowsFor(pk(p.age),c,d,skillOf(p)).forEach(function(r){if(!got[r[0]]&&bankOk(r)&&!wasSeen("q",r[0])){got[r[0]]=1;n++;}});});});});
  return n;
}
sampleP.then(function(s){if(!s){aiOff=true;refreshStatus();}});        // outside Claude there is no live writer; say so up front
