// full random game, reload/resume, portrait, phone sizes, winner screen
const {open,audit,S,setName}=require('./lib');const path=require('path');
(async()=>{
  const {browser,page,errs,ctx}=await open({dsf:1});
  const shot=async n=>{await page.waitForTimeout(250);await page.screenshot({path:path.join(S,'test/shots',n+'.png')});const a=await audit(page);if(a.issues.length||a.minfs<14)console.log(n,'minfs',a.minfs,a.issues.join(' | '));};
  for(let i=0;i<6;i++)await setName(page,i,['Drew','Mom','Benny','Hattie','Grandpa Joe','Theo'][i]);
  await page.selectOption('#page5',{index:0});
  await page.getByRole('button',{name:'Next'}).click();
  await page.getByRole('button',{name:/Quick/}).click();
  if(process.env.TEAMS){await page.getByRole('button',{name:process.env.TEAMS+' teams'}).click();await page.getByRole('button',{name:/pick teams/i}).click();await shot('19-teams-'+process.env.TEAMS);}
  await require('./lib').startShow(page);
  await page.evaluate(()=>window.__bt.fast());
  let turns=0, powUsed=0,flags=0, seen={}, stuck=0, issues=new Set(), reloaded=false, lastKey='';
  for(let step=0;step<4000;step++){
    const st=await page.evaluate(()=>{const g=window.__bt.G();const e=g.event;return {phase:g.phase,step:g.step,turn:g.turn,round:g.round,final:!!g.final,scores:g.players.map(p=>p.score),deal:g.deal&&g.deal.map(d=>d.t+(d.c||'')),ev:e?{type:e.type,phase:e.phase,kind:e.kind,seq:e.seq,idx:e.idx,input:(e.input||[]).length}:null};});
    if(st.phase==='over')break;
    const key=JSON.stringify(st);
    if(key===lastKey){stuck++;if(stuck>150){console.log('STUCK',key);await shot('stuck');break;}}else stuck=0;
    lastKey=key;
    if(st.ev)seen[st.ev.type+(st.ev.kind?':'+st.ev.kind:'')]=1;
    if(step%7===0){const a=await audit(page);a.issues.forEach(i=>issues.add((st.ev?st.ev.type+'/'+st.ev.phase:st.step)+' '+i));if(a.minfs<14)issues.add('minfs '+a.minfs);}
    if(!st.ev){
      if(st.step==='ready'){
        if(!reloaded&&st.round===2&&st.turn===2){
          reloaded=true;const before=JSON.stringify([st.scores,st.deal,st.round,st.turn]);
          await page.reload();await page.waitForTimeout(600);await shot('20-resumed');
          const s2=await page.evaluate(()=>{const g=window.__bt.G();return JSON.stringify([g.players.map(p=>p.score),g.deal.map(d=>d.t+(d.c||'')),g.round,g.turn]);});
          console.log('RESUME same state:',before===s2, before, s2);
          await page.evaluate(()=>window.__bt.fast());
          continue;
        }
        await page.getByRole('button',{name:/flip the cards/i}).click();await page.waitForTimeout(500);continue;}
      if(st.step==='choose'){if(await page.locator('.strip .btn.pow:not([disabled])').count()&&Math.random()<.6){powUsed++;await page.locator('.strip .btn.pow:not([disabled])').first().click();await page.waitForTimeout(900);continue;}turns++;await page.locator('.dcard').nth(Math.random()<.35?0:1).click();await page.waitForTimeout(150);continue;}
      await page.waitForTimeout(100);continue;
    }
    await page.waitForTimeout(90);
    if(await page.locator('.kbd').count()){for(const ch of (Math.random()<.5?'MILK':'DOG'))await page.locator('.kbd-row button',{hasText:new RegExp('^'+ch+'$')}).click();await page.locator('.kbd .btn',{hasText:'Guess'}).click();continue;}
    if(await page.locator('.sheet.bad').count()){const b=page.locator('.sheet.bad .mgrid button');await b.nth(Math.random()<.5?0:1).click();flags++;await page.waitForTimeout(150);continue;}
    const nextBtn=page.locator('.stage .btn',{hasText:/^(Next player|Go again|See the winner|Halftime|Final wager|Tiebreaker|Back to the game|First question|Start the betting|Let’s go)$/});
    if(await nextBtn.count()){await nextBtn.first().click();await page.waitForTimeout(120);continue;}
    const e=st.ev;
    if(await page.locator('.stage .rules').count()){await page.locator('.stage .btn',{hasText:/^Got it$/}).click();continue;}
    if(e.type==='simon'&&e.phase==='input'){await page.locator('.pads button').nth(e.seq[e.input]).click();continue;}
    if(e.type==='picture'&&e.kind==='odd'&&e.phase==='run'){await page.locator('.oddgrid button').nth(e.idx).click();continue;}
    if(e.type==='draw'&&e.phase==='run'){await page.locator('.stage .btn',{hasText:Math.random()<.5?'Got it!':'Give up'}).click();continue;}
    if(e.type==='plinko'&&e.phase==='aim'){const b=await page.locator('canvas.plinko').boundingBox();await page.mouse.click(b.x+b.width*Math.random(),b.y+20);continue;}
    if(e.type==='trivia'&&Math.random()<.12&&await page.locator('.stage .flagb').count()){await page.locator('.stage .flagb').click();await page.waitForTimeout(120);continue;}
    const all=page.locator('.stage .sbody button:not([disabled]):not(.iconbtn)');
    const n=await all.count();
    if(n){await all.nth(Math.floor(Math.random()*n)).click({timeout:2000}).catch(()=>{});continue;}
  }
  await page.waitForTimeout(600);
  await shot('21-winner');
  console.log('bad-question flags used',flags);console.log('table power-ups used',powUsed);console.log('turns',turns,'types seen',Object.keys(seen).sort().join(' '));
  console.log('ISSUES',[...issues].join('\n')||'none');
  console.log('saved game cleared after end:',await page.evaluate(()=>localStorage.getItem('bt-game')));
  await page.getByRole('button',{name:/play again/i}).click();await page.waitForTimeout(400);await shot('22-again');
  // sizes
  for(const [w,h,n] of [[915,412,'s24'],[780,360,'small'],[1280,720,'tv'],[412,915,'portrait']]){await page.setViewportSize({width:w,height:h});await page.waitForTimeout(400);await page.screenshot({path:path.join(S,'test/shots','30-'+n+'.png')});const a=await audit(page);console.log(n,'minfs',a.minfs,a.issues.join(' | '));}
  console.log('ERRS',errs.join('\n')||'none');
  await browser.close();
})();
