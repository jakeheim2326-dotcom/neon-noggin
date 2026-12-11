// step 11: prize bag on Plinko, drawing gallery, game switches, two-game dial
const {open,setName,startShow,audit,S,ALLRULES}=require('./lib');const path=require('path');
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++;};
const NAMES=['Drew','Mom','Benny','Hattie','Grandpa Joe','Theo'];
async function begin(page){
  for(let i=0;i<6;i++)await setName(page,i,NAMES[i]);
  await page.getByRole('button',{name:'Next'}).click();await page.getByRole('button',{name:/Quick/}).click();
  await startShow(page);await page.waitForTimeout(300);
}
(async()=>{
  const {browser,page,errs}=await open({dsf:2});
  const shot=n=>page.screenshot({path:path.join(S,'test/shots','s11-'+n+'.png')});
  const fits=async m=>{const a=await audit(page);ok(a.issues.length===0&&a.minfs>=14,m+' fits, smallest text '+a.minfs+' '+a.issues.join(' | '));};
  const tiles=async m=>{const bad=await page.evaluate(()=>{const out=[];document.querySelectorAll('.gtile').forEach(t=>{const r=t.getBoundingClientRect();t.querySelectorAll('*').forEach(e=>{const q=e.getBoundingClientRect();if(q.width&&(q.left<r.left-1||q.right>r.right+1||q.top<r.top-1||q.bottom>r.bottom+1))out.push(e.tagName+' spills in '+t.textContent.slice(0,20));});
    const b=t.querySelector('.gtx b'),w=b.textContent.split(' ').length,lines=Math.round(b.getBoundingClientRect().height/parseFloat(getComputedStyle(b).lineHeight));if(lines>w)out.push('word broken: '+b.textContent);});return [...new Set(out)];});ok(bad.length===0,m+': nothing spills out of a tile, no word broken in half '+bad.join(' | '));};

  // ---------- game switches, from the menu before a game ----------
  await page.locator('.sethead .iconbtn').click();await page.waitForTimeout(200);
  ok(await page.locator('.sheet.menu .mgrid button',{hasText:'Games'}).locator('small').textContent()==='All on','menu shows Games: All on');
  await fits('menu with Games');
  await page.locator('.sheet.menu .mgrid button',{hasText:'Games'}).click();await page.waitForTimeout(200);
  ok(await page.locator('.sheet.games .ggrid button').count()===23,'23 games listed');
  ok(await page.locator('.sheet.games .ggrid button.on').count()===23,'all on at first');
  await fits('games sheet');await shot('games-all');
  const clip=await page.evaluate(()=>[...document.querySelectorAll('.ggrid button')].filter(b=>b.scrollWidth>b.clientWidth+1||b.scrollHeight>b.clientHeight+1).map(b=>b.textContent));
  ok(clip.length===0,'no game name is cut off '+clip.join(','));
  for(const g of ['Prize wheel','Truth or dare','Plinko'])await page.locator('.ggrid button',{hasText:g}).click();
  await page.waitForTimeout(150);
  ok(await page.locator('.ggrid button.on').count()===20,'three switched off');
  ok(/20 of 23 on/.test(await page.locator('.sheet.games .status').textContent()),'count line says 20 of 23');
  await fits('games sheet with some off');await shot('games-some-off');
  let D=await page.evaluate(()=>{const o=[];for(let i=0;i<200;i++)o.push(...window.__bt.games().deck);return {bad:o.filter(x=>['wheel','tod','plinko'].includes(x)).length,n:o.length,per:window.__bt.games().deck.length};});
  ok(D.bad===0&&D.per===23,'new decks leave the off games out ('+D.per+' cards)');
  // minimum
  await page.evaluate(()=>{const o=window.__bt.opts();o.off={};window.__bt.games().all.slice(6).forEach(g=>o.off[g]=1);window.__bt.openGames();});
  ok(await page.locator('.ggrid button.on').count()===6,'six left on');
  await page.locator('.ggrid button.on').first().click();await page.waitForTimeout(200);
  ok(await page.locator('.ggrid button.on').count()===6,'cannot go below six');
  ok(await page.locator('.toast').count()>0||/at least 6/i.test(await page.evaluate(()=>document.body.textContent)),'says to keep six on');
  D=await page.evaluate(()=>{let adj=0,n=0;for(let i=0;i<300;i++){const d=window.__bt.games().deck;n++;if(d.some((x,k)=>k>0&&x===d[k-1]))adj++;}return {adj,n,len:window.__bt.games().deck.length};});
  ok(D.adj===0,'six-game decks still never put a game next to itself ('+D.len+' cards, '+D.adj+' of '+D.n+')');
  await page.locator('.sheet.games .btn',{hasText:'All on'}).click();await page.waitForTimeout(150);
  ok(await page.locator('.ggrid button.on').count()===23,'All on puts everything back');
  ok(await page.locator('.sheet.games .btn',{hasText:'All on'}).count()===0,'All on button hides when everything is on');
  // dial
  ok(await page.locator('.sheet.games .seg.dial button.on').textContent()==='Sometimes','dial starts on Sometimes');
  await page.locator('.sheet.games .seg button',{hasText:'Often'}).click();await page.waitForTimeout(150);
  ok(await page.evaluate(()=>window.__bt.opts().two)===2,'Often is saved');
  ok(JSON.parse(await page.evaluate(()=>localStorage.getItem('bt-opts'))).two===2,'and kept on the phone');
  await page.locator('.sheet.games .btn',{hasText:'Done'}).click();await page.waitForTimeout(200);
  ok(await page.locator('.sheet.menu').count()===1&&await page.locator('.sheet.games').count()===0,'Done goes back to the menu');
  await page.locator('.sheet.menu .btn',{hasText:'Close'}).click();

  // ---------- in a game ----------
  await begin(page);
  await page.evaluate(()=>window.__bt.fast());
  await page.evaluate(r=>window.__bt.rules(r),ALLRULES);
  const deals=mode=>page.evaluate(mode=>{const g=window.__bt.G();window.__bt.opts().two=mode;g.event=null;g.step='ready';const o={n:0,two:0,twoTrivia:0,same:0,back:0};let last=false;
    for(let i=0;i<6000;i++){g.turn=0;window.__bt.dealNow();const d=g.deal,c=d.filter(x=>x.t==='cat').length;o.n++;if(c===0){o.two++;if(d[0].t===d[1].t)o.same++;if(last)o.back++;}if(c===2)o.twoTrivia++;last=c===0;}return o;},mode);
  let R=await deals(0);ok(R.two===0&&R.twoTrivia===0,'dial Off: never two games ('+R.two+' of '+R.n+')');
  R=await deals(1);ok(R.two/R.n>.18&&R.two/R.n<.28&&R.back===0&&R.twoTrivia===0&&R.same===0,'dial Sometimes: '+(R.two/R.n*100).toFixed(1)+'% two-game turns, never back to back');
  R=await deals(2);ok(R.two/R.n>.45&&R.two/R.n<.55&&R.back>0&&R.twoTrivia===0&&R.same===0,'dial Often: '+(R.two/R.n*100).toFixed(1)+'% two-game turns, never two trivia, never the same game twice');
  R=await page.evaluate(()=>{const g=window.__bt.G();window.__bt.opts().two=2;g.players[0].dbl=true;let bad=0;for(let i=0;i<300;i++){g.turn=0;window.__bt.dealNow();if(g.deal.filter(x=>x.t==='cat').length!==1)bad++;}g.players[0].dbl=false;window.__bt.opts().two=1;return bad;});
  ok(R===0,'a player holding a double still always gets a trivia card');
  // switching a game off mid-game
  R=await page.evaluate(()=>{const g=window.__bt.G(),o=window.__bt.opts();o.off={draw:1,wheel:1,plinko:1};const seen={};for(let i=0;i<3000;i++){g.turn=0;window.__bt.dealNow();g.deal.forEach(x=>seen[x.t]=1);}
    let myst=0;for(let i=0;i<400;i++){window.__bt.make('mystery',0);if(['draw','plinko','wheel'].includes(g.event.next))myst++;}
    window.__bt.make('wheel',0);const segs=g.event.segs.map(s=>s.k);o.off={};window.__bt.make('wheel',0);const segs2=g.event.segs.map(s=>s.k);g.event=null;g.step='ready';window.__bt.dealNow();
    return {draw:!!seen.draw,wheel:!!seen.wheel,plinko:!!seen.plinko,kinds:Object.keys(seen).length,myst,segs:segs.includes('plinko'),segs2:segs2.includes('plinko')};});
  ok(!R.draw&&!R.wheel&&!R.plinko&&R.kinds===21,'games switched off mid-game stop being dealt ('+R.kinds+' kinds of card left)');
  ok(R.myst===0,'Mystery card never turns into a game that is off');
  ok(!R.segs&&R.segs2,'wheel drops its Plinko slice when Plinko is off, has it when on');
  // menu in a game
  await page.locator('.menub').click();await page.waitForTimeout(250);
  await fits('in-game menu with 10 buttons');await shot('menu-play');
  ok(await page.locator('.sheet.menu .mgrid button').count()===10,'in-game menu has 10 buttons');
  await page.locator('.sheet.menu .btn',{hasText:/Back to the game/}).click();

  // ---------- prize bag on Plinko ----------
  await page.evaluate(()=>{const g=window.__bt.G();g.prizes=2;window.__bt.make('plinko',0);});await page.waitForTimeout(300);
  let E=await page.evaluate(()=>{const e=window.__bt.G().event;return {bag:e.bag,phase:e.phase,slot:window.__bt.PK().bag};});
  ok(E.bag===true&&E.phase==='aim'&&E.slot===2,'Plinko has a BAG slot while the bag has picks');
  ok(/BAG wins a pick from the prize bag/.test(await page.locator('.stage').textContent()),'the card says what BAG does');
  await fits('plinko with bag');await shot('plinko-bag');
  const land=async slot=>{
    await page.locator('canvas.plinko').click({position:{x:20,y:20}});
    await page.evaluate(slot=>{const e=window.__bt.G().event,K=window.__bt.PK();e.ball.x=slot*80+40;e.ball.y=K.floor+2;e.ball.vx=0;e.ball.vy=1;},slot);
    await page.waitForFunction(()=>window.__bt.G().event.phase==='done',null,{timeout:15000});await page.waitForTimeout(200);
  };
  const before=await page.evaluate(()=>window.__bt.G().players[0].score);
  await land(2);
  E=await page.evaluate(()=>{const g=window.__bt.G(),e=g.event;return {prize:e.prize,pts:e.pts,left:g.prizes,score:g.players[0].score};});
  ok(E.prize===true&&E.pts===0&&E.left===1&&E.score===before,'landing on BAG wins a pick, no points, bag goes from 2 to 1');
  ok(/Drew picks a prize from the prize bag/.test(await page.locator('.stage').textContent()),'it says Drew picks a prize');
  await fits('plinko prize result');await shot('plinko-prize');
  await page.evaluate(()=>{const g=window.__bt.G();g.prizes=1;window.__bt.make('plinko',0);});await land(3);
  E=await page.evaluate(()=>{const g=window.__bt.G(),e=g.event;return {prize:!!e.prize,pts:e.pts,left:g.prizes};});
  ok(!E.prize&&E.pts===500&&E.left===1,'other slots still pay points and leave the bag alone');
  await page.evaluate(()=>{const g=window.__bt.G();g.prizes=0;window.__bt.make('plinko',0);});await page.waitForTimeout(200);
  ok(await page.evaluate(()=>window.__bt.G().event.bag)===false&&!/BAG/.test(await page.locator('.stage').textContent()),'empty bag: no BAG slot');
  await land(2);
  E=await page.evaluate(()=>{const e=window.__bt.G().event;return {prize:!!e.prize,pts:e.pts};});
  ok(!E.prize&&E.pts===150,'empty bag: that slot pays 150 again');
  ok(await page.evaluate(()=>{const g=window.__bt.G();g.prizes=1;g.event=null;g.step='ready';for(let i=0;i<400;i++){g.turn=0;window.__bt.dealNow();if(g.deal.some(x=>x.t==='plinko'))break;}window.__bt.render();return g.deal.some(x=>x.t==='plinko');}),'dealt a Plinko card');
  await page.waitForTimeout(200);

  // ---------- drawing gallery ----------
  await page.evaluate(()=>{window.__bt.G().art=[];window.__bt.make('draw',1);});await page.waitForTimeout(200);
  await page.locator('.stage .btn',{hasText:'Show me'}).click();
  await page.waitForFunction(()=>window.__bt.G().event.phase==='run',null,{timeout:20000});await page.waitForTimeout(200);
  const b=await page.locator('canvas.pad').boundingBox();
  await page.mouse.move(b.x+40,b.y+40);await page.mouse.down();for(let k=0;k<120;k++)await page.mouse.move(b.x+40+k*2.5,b.y+90+Math.sin(k/6)*60);await page.mouse.up();
  await page.mouse.move(b.x+200,b.y+40);await page.mouse.down();await page.mouse.up();
  const word=await page.evaluate(()=>window.__bt.G().event.word);
  await page.locator('.stage .btn',{hasText:'Got it!'}).click();await page.waitForTimeout(200);
  await page.locator('.stage .pick').first().click();await page.waitForTimeout(300);
  let A=await page.evaluate(()=>{const g=window.__bt.G();window.__bt.render();window.__bt.render();const a=g.art;return {n:a.length,w:a[0]&&a[0].w,p:a[0]&&a[0].p,g:a[0]&&a[0].g,strokes:a[0]&&a[0].s.length,pts:a[0]&&a[0].s.reduce((t,s)=>t+s.length,0),raw:g.event.strokes.reduce((t,s)=>t+s.length,0)};});
  ok(A.n===1&&A.w===word&&A.p===1&&A.g===1&&A.strokes===2,'the finished drawing is kept once, with its word, artist and result');
  ok(A.pts<=420&&A.pts<A.raw,'kept with fewer points ('+A.raw+' drawn, '+A.pts+' kept)');
  // an empty drawing is not kept; nobody got it is kept
  await page.evaluate(()=>window.__bt.make('draw',2));await page.locator('.stage .btn',{hasText:'Show me'}).click();
  await page.waitForFunction(()=>window.__bt.G().event.phase==='run',null,{timeout:20000});
  await page.locator('.stage .btn',{hasText:'Give up'}).click();await page.waitForTimeout(200);
  ok(await page.evaluate(()=>window.__bt.G().art.length)===1,'an empty drawing is not kept');
  // saved with the game
  await page.evaluate(()=>{const g=window.__bt.G();g.event=null;g.step='ready';window.__bt.dealNow();window.__bt.save();});
  const sz=await page.evaluate(()=>localStorage.getItem('bt-game').length);
  await page.reload();await page.waitForTimeout(700);
  const res=page.locator('.btn',{hasText:/keep playing|resume|pick up/i});
  if(await res.count())await res.first().click();
  await page.waitForTimeout(400);
  A=await page.evaluate(()=>{const g=window.__bt.G();return {phase:g.phase,n:(g.art||[]).length,w:g.art&&g.art[0]&&g.art[0].w};});
  ok(A.phase==='play'&&A.n===1&&A.w===word,'drawings come back after the game is reopened (saved game is '+Math.round(sz/1024)+' KB)');
  // one drawing
  await page.evaluate(()=>window.__bt.end());await page.waitForTimeout(700);
  await page.locator('.end .btn',{hasText:'Awards'}).click();await page.waitForTimeout(300);
  ok(await page.locator('.sheet.awards .btn',{hasText:'Tonight’s drawings'}).count()===1,'awards has a Tonight’s drawings button');
  await fits('awards with the drawings button');await shot('awards');
  await page.locator('.sheet.awards .btn',{hasText:'Tonight’s drawings'}).click();await page.waitForTimeout(300);
  ok(await page.locator('.sheet.gallery .gtile').count()===1,'gallery shows the one drawing');
  ok((await page.locator('.sheet.gallery .gtile').textContent()).toLowerCase().includes(word.toLowerCase())&&/Mom/.test(await page.locator('.sheet.gallery .gtile').textContent())&&/Guessed/.test(await page.locator('.sheet.gallery .gtile').textContent()),'with the word, the artist and Guessed');
  const ink=await page.evaluate(()=>{const c=document.querySelector('.gpad'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>0)n++;return n;});
  ok(ink>2000,'the drawing is really painted ('+ink+' pixels)');
  await fits('gallery with 1');await shot('gallery-1');
  // 3, 6 and 9 drawings, longest words
  const fill=n=>page.evaluate(n=>{const g=window.__bt.G(),L=window.__bt.lists().DRAWS,words=[].concat(L.big||[],L.kid||[]).sort((a,b)=>b.length-a.length),base=g.art[0].s;g.art=[];
    for(let i=0;i<n;i++)g.art.push({p:i%6,w:words[i],g:i%2,s:base});window.__bt.openGallery(0);return words.slice(0,n);},n);
  const lists=await page.evaluate(()=>typeof window.__bt.lists().DRAWS);
  if(lists==='object'){
    for(const n of [2,3,6]){const w=await fill(n);await page.waitForTimeout(250);ok(await page.locator('.gtile').count()===n,n+' drawings shown');await tiles('gallery with '+n);await fits('gallery with '+n+' (longest word "'+w[0]+'")');await shot('gallery-'+n);}
    await fill(9);await page.waitForTimeout(250);
    ok(await page.locator('.gtile').count()===6&&/1 of 2/.test(await page.locator('.sheet.gallery .rtop').textContent()),'nine drawings: six on page 1 of 2');
    await page.locator('.sheet.gallery .btn',{hasText:'More drawings'}).click();await page.waitForTimeout(250);
    ok(await page.locator('.gtile').count()===3&&/2 of 2/.test(await page.locator('.sheet.gallery .rtop').textContent()),'three on page 2 of 2');
    await fits('gallery page 2');await tiles('gallery page 2');await shot('gallery-9b');
  }else ok(false,'lists hook missing: '+lists);
  await page.locator('.sheet.gallery .btn',{hasText:'Back to awards'}).click();await page.waitForTimeout(250);
  ok(await page.locator('.sheet.awards').count()===1&&await page.locator('.sheet.gallery').count()===0,'Back to awards returns to the awards');
  await page.evaluate(()=>{window.__bt.G().art=[];window.__bt.openAwards();});await page.waitForTimeout(200);
  ok(await page.locator('.sheet.awards .btn',{hasText:'Tonight’s drawings'}).count()===0,'no drawings: no button');
  await fits('awards without the button');
  // more than 12 keeps the newest 12
  ok(await page.evaluate(()=>{const g=window.__bt.G();g.art=[];for(let i=0;i<15;i++){const ev={strokes:[[[10,10],[40,40]]],word:'w'+i,got:true};window.__bt.keep(ev,g.players[0]);}return g.art.length===12&&g.art[0].w==='w3';}),'keeps the newest 12 drawings');
  console.log('FAILS',fails,'ERRS',errs.join(' | ')||'none');await browser.close();
})();
