// step 14B: sixteen trivia categories
const {open,setName,startShow,audit,S,ALLRULES}=require('./lib');const path=require('path');
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++;};
const NAMES=['Drew','Mom','Benny','Hattie','Grandpa Joe','Theo'];
const IDS=["movies","toons","heroes","music","vgames","games","sports","animals","sci","space","world","usa","history","food","riddles","life"];
(async()=>{
  const {browser,page,errs}=await open({dsf:2});
  const shot=n=>page.screenshot({path:path.join(S,'test/shots','s14b-'+n+'.png')});
  const fits=async m=>{const a=await audit(page);ok(a.issues.length===0&&a.minfs>=14,m+' fits, smallest text '+a.minfs+' '+a.issues.join(' | '));};
  for(let i=0;i<6;i++)await setName(page,i,NAMES[i]);
  await page.selectOption('#page5',{index:0});await page.selectOption('#page2',{index:1});await page.selectOption('#page3',{index:2});
  await page.getByRole('button',{name:'Next'}).click();await page.getByRole('button',{name:/Quick/}).click();
  await startShow(page);await page.waitForTimeout(300);
  await page.evaluate(r=>{window.__bt.fast();window.__bt.rules(r);},ALLRULES);
  // ---------- the list ----------
  const I=await page.evaluate(()=>window.__bt.catInfo());
  ok(JSON.stringify(I.ids)===JSON.stringify(IDS),'16 categories in order: '+I.ids.length);
  ok(I.cats.every(c=>c.n&&c.icon&&/^#[0-9A-F]{6}$/i.test(c.c)&&c.d.length>20),'each has a name, a picture, a color and a writer note '+I.cats.filter(c=>!c.icon).map(c=>c.id).join(','));
  ok(new Set(I.cats.map(c=>c.n)).size===16&&new Set(I.cats.map(c=>c.e)).size===16,'names and pictures are all different');
  ok(I.cats.every(c=>c.subs>=6),'every category has topics for the live writer: '+I.cats.map(c=>c.subs).join(' '));
  ok(I.tv&&I.subKeys.indexOf('tv')<0&&!('tv' in I.index),'the old TV category only lives on as a pointer to Movies & TV');
  ok(Object.keys(I.index).every(c=>IDS.includes(c)),'starter questions all sit in a real category: '+Object.keys(I.index).filter(c=>!IDS.includes(c)).join(','));
  const names=I.cats.map(c=>c.n);console.log('     '+names.join(' | '));
  // ---------- the bank ----------
  let R=await page.evaluate(ids=>{const B=window.__bt.bank(),o={n:0,thin:[],extra:[],per:{}};
    for(const k of Object.keys(B)){Object.keys(B[k]).forEach(c=>{if(!ids.includes(c))o.extra.push(k+'/'+c);});
      for(const c of ids)for(const d of ['easy','medium','hard']){const r=(B[k][c]&&B[k][c][d])||[];o.n+=r.length;o.per[c]=(o.per[c]||0)+r.length;if(r.length<6)o.thin.push(k+'/'+c+'/'+d+'='+r.length);}}
    return o;},IDS);
  ok(R.n>=2400&&R.thin.length===0&&R.extra.length===0,'question set: '+R.n+', every age group, category and level has 6 or more '+R.thin.join(' ')+R.extra.join(' '));
  console.log('     per category: '+IDS.map(c=>c+' '+R.per[c]).join(', '));
  // every category gives a question to every age group at every level, and the topic picker works
  R=await page.evaluate(ids=>{const h=window.__bt,bad=[];for(const k of ['k1','k2','k3','k4','k5'])for(const c of ids)for(const d of ['easy','medium','hard']){const x=h.take(k,c,d);if(!x||!x.q||x.choices.length!==4||x.choices.indexOf(x.answer)<0)bad.push(k+c+d);}
    const t=[];for(const c of ids)for(const a of [6,10,15,24,40]){const s=h.topic(c,a);if(!s||typeof s!=='string')t.push(c+a);}
    const tvRows=h.bankRows('k3','tv','easy').length,mv=h.bankRows('k3','movies','easy').length;
    return {bad,t,tvRows,mv};},IDS);
  ok(R.bad.length===0,'a question comes back for all 5 sets x 16 categories x 3 levels '+R.bad.slice(0,5).join(' '));
  ok(R.t.length===0,'a live-writer topic exists for every category and age '+R.t.join(' '));
  ok(R.tvRows===R.mv&&R.mv>0,'asking for the old TV category gives Movies & TV questions ('+R.tvRows+')');
  // ---------- each category card ----------
  const longName='Grandpa Joe';
  for(const c of IDS){
    await page.evaluate(c=>{window.__bt.make('cat',4,c);},c);await page.waitForTimeout(60);
    const a=await audit(page);const head=await page.locator('.stage .shead').textContent();
    const nm=I.cats.find(x=>x.id===c).n;
    if(!(a.issues.length===0&&a.minfs>=14&&head.includes(nm)))ok(false,'points card for '+nm+': '+a.issues.join(' | ')+' head '+head);
    if(c==='toons')await shot('points-toons');
    await page.locator('.stage .pick').nth(1).click();await page.waitForTimeout(80);
    const b=await audit(page);const h2=await page.evaluate(()=>{const s=document.querySelector('.stage .shead');const r=s.getBoundingClientRect();return {w:s.scrollWidth-s.clientWidth,kids:[...s.children].filter(e=>getComputedStyle(e).display!=='none').map(e=>{const q=e.getBoundingClientRect();return [e.className||e.tagName,Math.round(q.left-r.left),Math.round(q.right-r.left)];}),newb:!!s.querySelector('.newb'),flag:!!document.querySelector('.stage .flagb')};});
    let lap=false;for(let i=1;i<h2.kids.length;i++)if(h2.kids[i][1]<h2.kids[i-1][2]-1)lap=true;
    ok(b.issues.length===0&&b.minfs>=14&&h2.w<=1&&!lap&&h2.newb&&h2.flag,'question card for '+nm+' fits with New one and the flag '+b.issues.join(' | ')+(lap?' OVERLAP '+JSON.stringify(h2.kids):''));
    if(['toons','usa','games','heroes','space','vgames'].includes(c))await shot('q-'+c);
  }
  // New one stays in the same category
  await page.evaluate(()=>{window.__bt.make('cat',1,'heroes');});await page.locator('.stage .pick').nth(0).click();await page.waitForTimeout(80);
  const q1=await page.evaluate(()=>window.__bt.G().event.q.q);
  await page.locator('.stage .newb').click();await page.waitForTimeout(400);
  R=await page.evaluate(()=>{const e=window.__bt.G().event;return {q:e.q&&e.q.q,cat:e.cat};});
  ok(R.cat==='heroes'&&R.q&&R.q!==q1,'New one on a Superheroes question deals another Superheroes question');
  // ---------- Your pick with all 16 ----------
  await page.evaluate(()=>{const g=window.__bt.G();g.event=null;g.step='ready';window.__bt.make('free',4);});await page.waitForTimeout(300);
  const pn=await page.locator('.stage .catpick .pick').count();
  ok(pn===16,'Your pick shows all 16 ('+pn+')');
  await fits('Your pick with 16');await shot('yourpick-16');
  R=await page.evaluate(()=>[...document.querySelectorAll('.stage .catpick .pick')].map(b=>{const r=b.getBoundingClientRect(),s=document.querySelector('#stage,.stagewrap,.app')||document.body;return [Math.round(r.width),Math.round(r.height),b.scrollWidth>b.clientWidth+1||b.scrollHeight>b.clientHeight+1];}));
  ok(R.every(x=>!x[2]),'no category name is cut off on Your pick');
  await page.locator('.stage .catpick .pick',{hasText:/^USA$/}).click();await page.waitForTimeout(150);
  ok(/USA/.test(await page.locator('.stage .shead').textContent()),'picking USA opens that category');
  await fits('points card after Your pick');
  // big bet and final wager
  await page.evaluate(()=>{const g=window.__bt.G();g.players[0].score=600;window.__bt.make('bet',0);});await page.waitForTimeout(200);
  await fits('Big bet card');await shot('bet');
  // ---------- switches ----------
  await page.evaluate(()=>{const g=window.__bt.G();g.event=null;g.step='ready';window.__bt.dealNow();window.__bt.openGames('cats');});await page.waitForTimeout(250);
  ok(await page.locator('.ggrid.cats button').count()===16,'switch screen lists 16');
  await fits('switch screen');await shot('switches');
  R=await page.evaluate(()=>[...document.querySelectorAll('.ggrid.cats button')].map(b=>({t:b.textContent,h:Math.round(b.getBoundingClientRect().height),w:Math.round(b.getBoundingClientRect().width),cut:b.scrollWidth>b.clientWidth+1||[...b.children].some(c=>c.scrollWidth>c.clientWidth+1)})));
  ok(R.every(x=>!x.cut&&x.h>=40),'every switch is at least 40 tall and no name is cut ('+Math.min(...R.map(x=>x.h))+' tall, '+R.filter(x=>x.cut).map(x=>x.t).join(',')+')');
  await page.locator('.sheet.games .btn',{hasText:'Done'}).click();await page.waitForTimeout(150);
  const bk=page.locator('.sheet.menu .btn',{hasText:/Back to the game/});if(await bk.count())await bk.click();
  // ---------- old saves ----------
  await page.evaluate(()=>{const g=window.__bt.G();g.event=null;g.step='ready';window.__bt.dealNow();});await page.waitForTimeout(700);
  R=await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('bt-game'));if(!s)return null;s.G.players[0].badges=['tv','movies','music'];s.G.players[1].cats=['tv','sports','tv'];s.G.players[1].lastCat='tv';localStorage.setItem('bt-game',JSON.stringify(s));
    const o=JSON.parse(localStorage.getItem('bt-opts')||'{}');o.catOff={tv:1};localStorage.setItem('bt-opts',JSON.stringify(o));return true;});
  ok(R,'a game in progress is saved');
  await page.reload();await page.waitForFunction(()=>!!window.__bt);await page.waitForTimeout(400);
  const res=page.getByRole('button',{name:/resume|keep playing|pick up/i});
  if(await res.count())await res.first().click();else await page.evaluate(()=>window.__bt.resume());
  await page.waitForTimeout(400);
  R=await page.evaluate(()=>{const g=window.__bt.G();return {ph:g.phase,b:g.players[0].badges,c:g.players[1].cats,l:g.players[1].lastCat,on:window.__bt.cats().length};});
  ok(R.ph==='play'&&JSON.stringify(R.b)==='["movies","music"]'&&JSON.stringify(R.c)==='["movies","sports"]'&&R.l==='movies','a game saved with the old TV category picks up clean: '+JSON.stringify(R));
  ok(R.on===16,'an old "TV off" switch does not hide anything ('+R.on+' on)');
  await page.evaluate(()=>window.__bt.fast());
  R=await page.evaluate(ids=>{const g=window.__bt.G(),seen={};for(let i=0;i<4000;i++){g.turn=i%6;window.__bt.dealNow();g.deal.forEach(x=>{if(x.t==='cat')seen[x.c]=(seen[x.c]||0)+1;});}return {n:Object.keys(seen).length,bad:Object.keys(seen).filter(c=>!ids.includes(c)),min:Math.min(...Object.values(seen)),max:Math.max(...Object.values(seen))};},IDS);
  ok(R.n===16&&R.bad.length===0,'4,000 deals use all 16 and nothing else (fewest '+R.min+', most '+R.max+')');
  // ---------- when a category runs dry, the oldest question comes back first ----------
  R=await page.evaluate(()=>{const h=window.__bt,seq=[];for(let i=0;i<260;i++){const q=h.take('k5','heroes','hard',true);seq.push(q?q.q:null);}
    const first=seq.findIndex((q,i)=>seq.indexOf(q)<i);const tail=seq.slice(-60);let gap=99;tail.forEach((q,i)=>{const j=tail.indexOf(q,i+1);if(j>0)gap=Math.min(gap,j-i);});
    return {nulls:seq.filter(x=>!x).length,first,distinctTail:new Set(tail).size,gap,total:new Set(seq).size};});
  ok(R.nulls===0&&R.first>=30,'Superheroes for the oldest group: '+R.first+' different questions before the first repeat ('+R.total+' in reach)');
  ok(R.distinctTail>=25&&R.gap>=25,'after that, repeats come back oldest first: '+R.distinctTail+' different in the last 60, never the same one within '+R.gap+' turns');
  ok(errs.length===0,'no script errors '+errs.slice(0,3).join(' | '));
  console.log('FAILS '+fails);await browser.close();process.exit(fails?1:0);
})();
