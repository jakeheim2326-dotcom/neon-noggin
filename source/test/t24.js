// step 12: Under 10 age group, trivia category switches, Undo in Draw it
const {open,setName,startShow,audit,S,ALLRULES}=require('./lib');const path=require('path');
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++;};
const NAMES=['Drew','Mom','Benny','Hattie','Grandpa Joe','Theo'];
(async()=>{
  const {browser,page,errs}=await open({dsf:2});
  const shot=n=>page.screenshot({path:path.join(S,'test/shots','s12-'+n+'.png')});
  const fits=async m=>{const a=await audit(page);ok(a.issues.length===0&&a.minfs>=14,m+' fits, smallest text '+a.minfs+' '+a.issues.join(' | '));};
  // ---------- age groups ----------
  const labels=await page.evaluate(()=>[...document.querySelector('#page0').options].map(o=>o.textContent));
  ok(JSON.stringify(labels)===JSON.stringify(['10 and under','11 to 17','18 to 29','30 and older']),'age choices: '+labels.join(' / '));
  ok(!/under 8|8 to 12|under 10 never|13 to 17|30 and up/i.test(await page.evaluate(()=>document.documentElement.outerHTML.replace(/var BANK=[\s\S]*?var XTRA=/,''))),'the old labels are gone from the page');
  for(let i=0;i<6;i++)await setName(page,i,NAMES[i]);
  await page.selectOption('#page5',{index:0});
  await fits('setup');await shot('setup');
  await page.getByRole('button',{name:'Next'}).click();await page.getByRole('button',{name:/Quick/}).click();
  await startShow(page);await page.waitForTimeout(300);
  await page.evaluate(r=>{window.__bt.fast();window.__bt.rules(r);},ALLRULES);
  let R=await page.evaluate(()=>{const B=window.__bt.bank(),h=window.__bt,q=(k,c,d)=>B[k][c][d].map(r=>r[0]).join('|'),same=(a,b)=>a.join('|')===b;const out=[];
    Object.keys(B.k1).forEach(c=>{if(!same(h.bankRows('k1',c,'easy'),q('k1',c,'medium'))||!same(h.bankRows('k1',c,'medium'),q('k1',c,'hard'))||!same(h.bankRows('k1',c,'hard'),q('k2',c,'easy')))out.push(c);
      ['k4','k5'].forEach(k=>['easy','medium','hard'].forEach(d=>{if(!same(h.bankRows(k,c,d),q(k,c,d)))out.push(k+c+d);}));});
    return {bad:out,cats:Object.keys(B.k1).length};});
  ok(R.bad.length===0,'10 and under questions sit one notch up in all '+R.cats+' categories; the adult groups are unchanged '+R.bad.join(','));
  R=await page.evaluate(()=>{const B=window.__bt.bank(),h=window.__bt,o={e:0,m:0,hd:0,n:0};for(const c of Object.keys(B.k1)){for(let i=0;i<4;i++){o.n++;
      let x=h.take('k1',c,'easy');if(x&&B.k1[c].medium.some(r=>r[0]===x.q))o.e++;x=h.take('k1',c,'medium');if(x&&B.k1[c].hard.some(r=>r[0]===x.q))o.m++;x=h.take('k1',c,'hard');if(x&&B.k2[c].easy.some(r=>r[0]===x.q))o.hd++;}}return o;});
  ok(R.e===R.n&&R.m===R.n&&R.hd===R.n,'what an Under 10 player is actually asked comes from the harder sets ('+R.e+', '+R.m+', '+R.hd+' of '+R.n+')');
  R=await page.evaluate(()=>{const g=window.__bt.G(),P=g.players[5];P.score=400;window.__bt.make('cat',5,'animals');return {age:P.age,status:window.__bt.status()};});
  ok(R.age===8,'the youngest player is treated as about 8 ('+R.age+')');
  ok(/Built-in questions: \d+ you have not seen yet/.test(R.status),'question count still shows: '+R.status);
  const txt=await page.locator('.stage').textContent();
  ok(!/costs half/i.test(txt),'an Under 10 player is still not told a miss costs half');
  // ---------- category switches ----------
  await page.evaluate(()=>{const g=window.__bt.G();g.event=null;g.step='ready';window.__bt.dealNow();});
  await page.locator('.menub').click();await page.waitForTimeout(250);
  ok(await page.locator('.sheet.menu .mgrid button',{hasText:'Games and trivia'}).locator('small').textContent()==='All on','menu button: Games and trivia, All on');
  await fits('menu');
  await page.locator('.sheet.menu .mgrid button',{hasText:'Games and trivia'}).click();await page.waitForTimeout(200);
  await fits('games tab');await shot('games-tab');
  await page.locator('.sheet.games .seg.tabs button',{hasText:'Trivia categories'}).click();await page.waitForTimeout(200);
  ok(await page.locator('.ggrid.cats button').count()===16&&await page.locator('.ggrid.cats button.on').count()===16,'16 categories, all on');
  await fits('categories tab');
  for(const c of ['Sports','Riddles','Superheroes'])await page.locator('.ggrid.cats button',{hasText:c}).click();
  await page.waitForTimeout(150);
  ok(await page.locator('.ggrid.cats button.on').count()===13&&/13 of 16 on/.test(await page.locator('.sheet.games .status').textContent()),'three switched off, count says 13 of 16');
  ok(JSON.stringify(Object.keys(JSON.parse(await page.evaluate(()=>localStorage.getItem('bt-opts'))).catOff).sort())==='["heroes","riddles","sports"]','kept on the phone');
  await fits('categories with some off');await shot('cats-some-off');
  R=await page.evaluate(()=>{const g=window.__bt.G(),seen={};let other=0;
    for(let i=0;i<3000;i++){g.turn=i%6;window.__bt.dealNow();g.deal.forEach(x=>{if(x.t==='cat')seen[x.c]=1;});}
    for(let i=0;i<300;i++){window.__bt.make(i%2?'bet':'nobrainer',0);seen[g.event.cat]=(seen[g.event.cat]||0);if(['sports','riddles','heroes'].includes(g.event.cat))other++;}
    const go=()=>{window.__bt.finalNow();const bt=[...document.querySelectorAll('.stage .btn')].find(x=>/betting|let|go/i.test(x.textContent));if(bt)bt.click();return g.event&&g.event.cats?g.event.cats:[];};const bid=go();let fb=0;for(let i=0;i<60;i++){if(go().some(c=>['sports','riddles','heroes'].includes(c)))fb++;}
    return {kinds:Object.keys(seen).length,bad:['sports','riddles','heroes'].filter(c=>c in seen),other,bid:bid.length,fb};});
  ok(R.kinds===13&&R.bad.length===0,'3,000 deals: only the 13 categories that are on ('+R.kinds+' seen)');
  ok(R.other===0,'Big bet and No-brainer never use a category that is off');
  ok(R.bid===3&&R.fb===0,'the final wager never offers a category that is off (offered '+R.bid+', bad '+R.fb+')');
  await page.evaluate(()=>{const g=window.__bt.G();g.final=null;g.event=null;g.step='ready';g.phase='play';window.__bt.make('free',0);});await page.waitForTimeout(250);
  const pickN=await page.locator('.stage .grid4 .pick').count();
  ok(pickN===13||pickN===0,'the Your pick card lists only categories that are on ('+pickN+')');
  if(pickN){await fits('your pick with 13');}
  // minimum
  await page.evaluate(()=>{const o=window.__bt.opts();o.catOff={};['music','movies','toons','heroes','vgames','space','usa','history','sports','animals','games','sci'].forEach(c=>o.catOff[c]=1);window.__bt.openGames('cats');});await page.waitForTimeout(150);
  ok(await page.locator('.ggrid.cats button.on').count()===4,'four left on');
  await page.locator('.ggrid.cats button.on').first().click();await page.waitForTimeout(200);
  ok(await page.locator('.ggrid.cats button.on').count()===4,'cannot go below four');
  R=await page.evaluate(()=>{const g=window.__bt.G();g.event=null;g.step='ready';let rep=0,n=0;for(let i=0;i<400;i++){g.turn=0;const before=g.players[0].lastCat;window.__bt.dealNow();const c=g.deal.find(x=>x.t==='cat');if(c){n++;if(c.c===before)rep++;}}return {rep,n};});
  ok(R.rep===0,'with four categories a player still never gets the same one twice running ('+R.rep+' of '+R.n+')');
  await page.locator('.sheet.games .btn',{hasText:'All on'}).click();await page.waitForTimeout(150);
  ok(await page.locator('.ggrid.cats button.on').count()===16,'All on puts every category back');
  await page.locator('.sheet.games .seg.tabs button',{hasText:/^Games$/}).click();await page.waitForTimeout(150);
  ok(await page.locator('.ggrid button').count()===23,'Games tab still lists 23 games');
  await page.evaluate(()=>{const o=window.__bt.opts();o.off={wheel:1};o.catOff={riddles:1,life:1};});
  await page.locator('.sheet.games .btn',{hasText:'Done'}).click();await page.waitForTimeout(200);
  ok(await page.locator('.sheet.menu .mgrid button',{hasText:'Games and trivia'}).locator('small').textContent()==='3 switched off','menu button counts games and categories together: 3 switched off');
  await fits('menu with switched off count');
  await page.evaluate(()=>{const o=window.__bt.opts();o.off={};o.catOff={};});
  await page.locator('.sheet.menu .btn',{hasText:/Back to the game/}).click();
  // ---------- undo in draw it ----------
  await page.evaluate(()=>window.__bt.make('draw',1));await page.waitForTimeout(200);
  await page.locator('.stage .btn',{hasText:'Show me'}).click();
  await page.waitForFunction(()=>window.__bt.G().event.phase==='run',null,{timeout:20000});await page.waitForTimeout(200);
  const b=await page.locator('canvas.pad').boundingBox();
  const line=async(y)=>{await page.mouse.move(b.x+30,b.y+y);await page.mouse.down();for(let k=0;k<30;k++)await page.mouse.move(b.x+30+k*8,b.y+y+(k%2)*6);await page.mouse.up();};
  const ink=()=>page.evaluate(()=>{const c=document.querySelector('canvas.pad'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>0)n++;return n;});
  await line(40);const one=await ink();await line(120);const two=await ink();
  ok(await page.evaluate(()=>window.__bt.G().event.strokes.length)===2&&two>one,'two lines drawn');
  await fits('draw it with Undo');await shot('draw-undo');
  ok(await page.locator('.stage .foot.stack .btn').allTextContents().then(t=>t.join(','))==='Undo,Clear,Give up,Got it!','buttons: Undo, Clear, Give up, Got it!');
  await page.locator('.stage .btn',{hasText:'Undo'}).click();await page.waitForTimeout(100);
  const after=await ink();
  ok(await page.evaluate(()=>window.__bt.G().event.strokes.length)===1&&Math.abs(after-one)<one*.02,'Undo removes only the last line');
  await page.locator('.stage .btn',{hasText:'Undo'}).click();await page.locator('.stage .btn',{hasText:'Undo'}).click();await page.waitForTimeout(100);
  ok(await page.evaluate(()=>window.__bt.G().event.strokes.length)===0&&await ink()===0,'Undo on an empty drawing does nothing bad');
  await line(80);
  ok(await page.evaluate(()=>window.__bt.G().event.strokes.length)===1,'can draw again after Undo');
  console.log('FAILS',fails,'ERRS',errs.join(' | ')||'none');await browser.close();
})();
