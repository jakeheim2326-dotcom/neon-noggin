// the big built-in question set: picking order, no repeats, bad-question flag, extras
const {open,setName,startShow,ALLRULES,audit}=require('./lib');
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++;};
(async()=>{
  const {browser,page,errs}=await open({});
  for(let i=0;i<6;i++)await setName(page,i,['A','B','C','D','E','F'][i]);
  for(let i=0;i<5;i++)await page.selectOption('#page'+i,{index:Math.min(i,3)});
  await page.getByRole('button',{name:'Next'}).click();
  await page.evaluate(r=>window.__bt.rules(r),ALLRULES);
  await startShow(page);
  await page.evaluate(()=>window.__bt.fast());
  // shape of the whole set
  const shape=await page.evaluate(()=>{
    const B=window.__bt.bank(),out={n:0,thin:[],bad:[],long:[],dupe:0};const all=new Set();
    for(const k of ["k1","k2","k3","k4","k5"])for(const c of ["movies","toons","heroes","music","vgames","games","sports","animals","sci","space","world","usa","history","food","riddles","life"])for(const d of ["easy","medium","hard"]){
      const rows=(B[k]&&B[k][c]&&B[k][c][d])||[];out.n+=rows.length;if(rows.length<6)out.thin.push(k+'/'+c+'/'+d+'='+rows.length);
      rows.forEach(r=>{
        if(r.length!==6||new Set(r.slice(1,5).map(x=>x.toLowerCase())).size!==4)out.bad.push(r[0]);
        if(r[0].length>110||r.slice(1,5).some(x=>x.length>32)||r[5].length>110)out.long.push(r[0]);
        if(all.has(r[0].toLowerCase()))out.dupe++;all.add(r[0].toLowerCase());
      });
    }
    return out;
  });
  ok(shape.n>=2000,'questions in the set: '+shape.n);
  ok(shape.thin.length===0,'every age group, category and level has at least 6: '+shape.thin.slice(0,6).join(' '));
  ok(shape.bad.length===0&&shape.long.length===0&&shape.dupe===0,'rows well formed (bad '+shape.bad.length+', too long '+shape.long.length+', repeats '+shape.dupe+')');
  // strict pulls first: only this age group and level, each one new
  const r1=await page.evaluate(()=>{
    const B=window.__bt.bank(),seen=new Set(),out={strict:0,fromLevel:0,rep:0,loose:0,looseRep:0,nofact:0,again:null};
    const lvl=new Set(B.k3.sci.medium.map(r=>r[0]));
    for(let i=0;i<40;i++){const q=window.__bt.take('k3','sci','medium',false);if(!q)break;out.strict++;if(lvl.has(q.q))out.fromLevel++;if(seen.has(q.q))out.rep++;seen.add(q.q);if(!q.fact&&lvl.has(q.q))out.nofact++;}
    out.levelSize=lvl.size;
    // then loose pulls: other levels, then the age groups next door, all still new
    const mine=new Set([].concat(B.k3.sci.easy,B.k3.sci.hard,B.k2.sci.hard).map(r=>r[0]));const near=new Set([].concat(B.k4.sci.easy,B.k4.sci.medium,B.k2.sci.medium).map(r=>r[0]));
    out.mine=0;out.near=0;out.other=0;
    for(let i=0;i<200;i++){const q=window.__bt.take('k3','sci','medium',true);if(!q)break;if(seen.has(q.q)){out.again=q.q;break;}seen.add(q.q);out.loose++;if(mine.has(q.q))out.mine++;else if(near.has(q.q))out.near++;else out.other++;}
    out.mineSize=mine.size;out.nearSize=near.size;
    // when everything has been asked, the oldest one comes back, never nothing
    const all3=new Set([].concat(B.k3.sci.easy,B.k3.sci.medium,B.k3.sci.hard,B.k2.sci.hard).map(r=>r[0]));
    out.againIsMine=all3.has(out.again);
    return out;
  });
  ok(r1.fromLevel===r1.levelSize&&r1.rep===0,'strict pulls use all '+r1.levelSize+' at that level first, no repeats (got '+r1.fromLevel+', then '+(r1.strict-r1.fromLevel)+' older built-ins)');
  ok(r1.nofact===0,'every one carries a fun fact');
  ok(r1.mine>=r1.mineSize-2&&r1.near>=r1.nearSize-3&&r1.other===0,'then the other levels ('+r1.mine+'/'+r1.mineSize+'), then the age groups next door ('+r1.near+'/'+r1.nearSize+')');
  ok(!!r1.again&&r1.againIsMine,'with all of it used up, an old one from this age group comes back instead of a dead turn');
  // a child never borrows from far older groups
  const r2=await page.evaluate(()=>{
    const B=window.__bt.bank();const allow=new Set([].concat(B.k1.animals.easy,B.k1.animals.medium,B.k1.animals.hard,B.k2.animals.easy,B.k2.animals.medium).map(r=>r[0]));const inBank=new Set();
    for(const k of ["k1","k2","k3","k4","k5"])for(const d of ["easy","medium","hard"])B[k].animals[d].forEach(r=>inBank.add(r[0]));
    let stray=0,n=0,seen=new Set();for(let i=0;i<120;i++){const q=window.__bt.take('k1','animals','easy',true);if(!q||seen.has(q.q))break;seen.add(q.q);n++;if(inBank.has(q.q)&&!allow.has(q.q))stray++;}
    return {stray,n};
  });
  ok(r2.stray===0&&r2.n>=40,'10-and-under pulls '+r2.n+' new animal questions, none from teen or adult sets');
  // through the real card: pick a level, answer, fact shows, layout holds
  await page.evaluate(()=>{window.__bt.make('cat',4,'history');});
  await page.locator('.stage .pick').nth(2).click();await page.waitForTimeout(60);
  const q=await page.evaluate(()=>{const e=window.__bt.G().event;return {q:e.q.q,a:e.q.answer,f:e.q.fact,n:e.q.choices.length};});
  const inHard=await page.evaluate(t=>window.__bt.bank().k5.history.hard.some(r=>r[0]===t),q.q);
  ok(inHard&&q.n===4,'a hard history card for the 30-and-up player comes from that exact group: '+q.q);
  let a=await audit(page);ok(a.issues.length===0&&a.minfs>=14,'question card layout '+a.issues.join('; '));
  await page.locator('.stage .opt',{hasText:q.a}).first().click();
  await page.waitForFunction(()=>{const e=window.__bt.G().event;return e&&e.phase==='result';},null,{timeout:8000});
  await page.waitForTimeout(300);
  const txt=await page.locator('.stage').innerText();
  ok(txt.indexOf(q.f.slice(0,25))>=0,'the fun fact shows after the answer: '+q.f);
  a=await audit(page);ok(a.issues.length===0&&a.minfs>=14,'result card layout '+a.issues.join('; '));
  await page.screenshot({path:__dirname+'/shots/bank-fact.png'});
  // bad question: flagged wrong, it never returns, even when everything else is used up
  await page.evaluate(()=>{window.__bt.next();window.__bt.make('cat',2,'food');});
  await page.locator('.stage .pick').nth(0).click();await page.waitForTimeout(60);
  const fq=await page.evaluate(()=>window.__bt.G().event.q.q);
  await page.locator('.stage .flagb').click();await page.waitForTimeout(150);
  await page.locator('.sheet.bad .mgrid button',{hasText:'Wrong answer'}).click();await page.waitForTimeout(300);
  const after=await page.evaluate(()=>window.__bt.G().event.q.q);
  ok(after&&after!==fq,'flagging deals a different question');
  const back=await page.evaluate(t=>{let hit=false;for(let i=0;i<400;i++){const q=window.__bt.take('k4','food','easy',true);if(!q)break;if(q.q===t)hit=true;}return hit;},fq);
  ok(!back,'a question flagged as wrong never comes back, even after 400 more pulls');
  // longest question and longest answers fit the card
  const worst=await page.evaluate(()=>{const B=window.__bt.bank();let best=null,score=-1;for(const k in B)for(const c in B[k])for(const d in B[k][c])B[k][c][d].forEach(r=>{const s=r[0].length+r.slice(1,5).reduce((x,y)=>x+y.length,0);if(s>score){score=s;best={k,c,d,q:r[0]};}});return best;});
  const fit=await page.evaluate(w=>{
    const g=window.__bt.G(),B=window.__bt.bank();let pi=g.players.findIndex(p=>({8:'k1',14:'k3',24:'k4',40:'k5'})[p.age]===w.k);if(pi<0)pi=1;
    window.__bt.next();window.__bt.make('cat',pi,w.c);return pi;
  },worst);
  await page.locator('.stage .pick').nth(["easy","medium","hard"].indexOf(worst.d)).click();await page.waitForTimeout(60);
  await page.evaluate(w=>{const e=window.__bt.G().event,r=window.__bt.bank()[w.k][w.c][w.d].find(x=>x[0]===w.q);e.q={q:r[0],answer:r[1],choices:r.slice(1,5),fact:r[5],e:""};window.__bt.render();},worst);
  await page.waitForTimeout(100);
  a=await audit(page);ok(a.issues.length===0&&a.minfs>=14,'the longest question in the set fits its card '+a.issues.join('; '));
  await page.screenshot({path:__dirname+'/shots/bank-longest.png'});
  // extras landed in the party lists
  const L=await page.evaluate(()=>{const l=window.__bt.lists();return {s:l.SURVEYS.length,k:l.KNOWS.length,v:l.VOTES.length,w:l.WYRS.length,c:l.CLOSEST.length,d:l.DUELS.length,tk:l.TRUTHS.kid.length,tb:l.TRUTHS.big.length,dk:l.DARES.kid.length,db:l.DARES.big.length,ck:l.CHALLENGES.kid.length,cb:l.CHALLENGES.big.length,rk:l.DRAWS.kid.length,rb:l.DRAWS.big.length,wk:l.WORDS.kid.length,wb:l.WORDS.big.length};});
  console.log('note party lists now: '+JSON.stringify(L));
  ok(L.s>=40&&L.k>=50&&L.v>=50&&L.w>=50&&L.c>=50&&L.d>=30,'party lists are bigger');
  ok(errs.length===0,'no page errors '+errs.slice(0,3).join(' | '));
  await browser.close();
  console.log('FAILS '+fails);
})().catch(e=>{console.log('CRASH '+e.stack);process.exit(1);});
