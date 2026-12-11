// step 3: steals, badges, auto difficulty, showdown, team mode
const {open,audit,S,setName,startShow,ALLRULES}=require('./lib');const path=require('path');
(async()=>{
  const {browser,page,errs}=await open({});
  const out=[];let fails=0;process.on('exit',()=>{if(!out.done)console.log(out.join('\n'));});
  const ok=(name,got,want)=>{const pass=JSON.stringify(got)===JSON.stringify(want);if(!pass)fails++;out.push((pass?'ok   ':'FAIL ')+name+'  got '+JSON.stringify(got)+(pass?'':'  want '+JSON.stringify(want)));};
  const shot=async n=>{await page.waitForTimeout(250);await page.screenshot({path:path.join(S,'test/shots','s3-'+n+'.png')});const a=await audit(page);if(a.issues.length||a.minfs<14){fails++;out.push('LAYOUT '+n+' minfs '+a.minfs+' '+a.issues.join(' | '));}};
  const names=['Drew','Mom','Benny','Hattie','Grandpa Joe','Theo'];
  for(let i=0;i<6;i++)await setName(page,i,names[i]);
  await page.selectOption('#page5',{index:0});           // Theo is under 8
  await page.selectOption('#page4',{index:1});           // Grandpa Joe set to 8-12, so he is the next-youngest
  await page.getByRole('button',{name:'Next'}).click();
  await page.evaluate(r=>window.__bt.rules(r),ALLRULES);
  await startShow(page);
  const G=fn=>page.evaluate(fn);
  const setScores=arr=>page.evaluate(arr=>{window.__bt.G().players.forEach((p,i)=>{p.score=arr[i];p.shown=arr[i];p.streak=0;p.cold=0;p.lvl=0;p.dbl=false;p.badges=[];});window.__bt.render();},arr);
  const scores=()=>page.evaluate(()=>window.__bt.G().players.map(p=>p.score));
  const make=async(t,turn,c)=>{await page.evaluate(([t,turn,c])=>{window.__bt.make(t,turn,c);},[t,turn,c]);await page.waitForTimeout(200);};
  const ev=()=>page.evaluate(()=>{const e=window.__bt.G().event;if(!e)return null;return {phase:e.phase,stealer:e.stealer?e.stealer.name:null,stealWorth:e.stealWorth,asked:e.asked,diff:e.diff,badge:e.badge,badgeSet:e.badgeSet,harder:e.harder,eased:e.eased,hot:e.hot,stole:e.stole,cat:e.cat,delta:e.delta,opp:e.opp?e.opp.name:null,hasQ:!!e.q};});
  const btn=re=>page.locator('.stage button',{hasText:re}).first();
  const banner=()=>page.locator('.stage .banner').innerText().then(t=>t.replace(/\s+/g,' ').trim()).catch(()=>'');
  const answer=async right=>{
    for(let k=0;k<40;k++){if((await ev()).hasQ)break;await page.waitForTimeout(100);}
    await page.evaluate(right=>{const e=window.__bt.G().event,a=e.q.answer;const b=[...document.querySelectorAll('.stage .opt:not([disabled])')].find(x=>(x.lastChild.textContent===a)===right);b.click();},right);
    await page.waitForTimeout(1700);
  };
  const trivia=async(turn,pts,right,cat)=>{await make('cat',turn,cat);await btn(new RegExp('^'+pts)).click();await answer(right);};

  // ---------- steals ----------
  await setScores([500,300,200,400,600,100]);
  await trivia(0,200,false);
  let e=await ev();
  ok('adult miss: steal goes to last place (Theo, 100)',[e.phase,e.stealer,e.stealWorth],['steal','Theo',100]);
  ok('the miss still cost half',(await scores())[0],400);
  out.push('       msg: '+await banner());
  ok('header shows the stealer',(await page.locator('.stage .shead .pname').innerText()).toUpperCase(),'FINN');
  ok('answer is not revealed during the steal',await page.locator('.stage .opt.right').count(),0);
  ok('the wrong pick is locked out',await page.locator('.stage .opt.wrong[disabled]').count(),1);
  await shot('steal');
  await answer(true);e=await ev();
  ok('steal right: Theo +100, nobody else changes',await scores(),[400,300,200,400,600,200]);out.push('       msg: '+await banner());
  await shot('steal-won');
  await setScores([500,300,200,400,600,100]);await trivia(0,300,false);await answer(false);
  ok('steal wrong costs the stealer nothing',await scores(),[350,300,200,400,600,100]);out.push('       msg: '+await banner());
  ok('answer shown after a failed steal',await page.locator('.stage .opt.right').count(),1);
  await setScores([500,300,200,400,600,100]);await trivia(0,100,false);await btn(/No steal/).click();
  ok('No steal button skips it',[(await ev()).phase,await scores()],['result',[450,300,200,400,600,100]]);
  await setScores([100,300,200,400,600,500]);await trivia(0,200,false);
  ok('last place misses: steal goes to the lowest OTHER player (Benny)',(await ev()).stealer,'Benny');
  await setScores([500,300,200,400,600,100]);await trivia(5,200,false);
  e=await ev();ok('under-8 miss: only the next-youngest can steal (Grandpa Joe, set to 8-12)',[e.stealer,e.stealWorth,(await scores())[5]],['Grandpa Joe',100,100]);
  await setScores([500,300,200,400,600,100]);await trivia(1,200,true);
  ok('right answer: no steal',(await ev()).phase,'result');
  for(const t of ['nobrainer','bet']){await setScores([500,300,200,400,600,100]);await make(t,0);if(t==='bet')await btn(/^100/).click();await answer(false);ok(t+' miss: no steal',(await ev()).phase,'result');}

  // ---------- badges ----------
  await setScores([0,0,0,0,0,0]);
  const cats=['animals','food','music','world','sci'];
  for(let k=0;k<3;k++){await trivia(0,100,true,cats[k]);if(k===0){ok('first badge noted',(await ev()).badge,1);out.push('       msg: '+await banner());await shot('badge');}}
  // three right in a row also paid the 100 streak bonus on the third
  ok('three right: 300 + 100 streak bonus, 3 badges',[(await scores())[0],await G(()=>window.__bt.G().players[0].badges.length)],[400,3]);
  e=await ev();ok('three in a row makes the questions harder',[e.hot,e.harder,await G(()=>window.__bt.G().players[0].lvl)],[true,true,1]);out.push('       msg: '+await banner());await shot('badge-streak');
  await trivia(0,100,true,'animals');ok('same category again: no new badge',await G(()=>window.__bt.G().players[0].badges.length),3);
  await trivia(0,100,true,cats[3]);e=await ev();
  ok('fourth badge pays 300 and starts a new set',[e.badgeSet,(await scores())[0],await G(()=>window.__bt.G().players[0].badges.length)],[true,400+100+100+300,0]);out.push('       msg: '+await banner());await shot('badge-set');
  await page.evaluate(()=>{const g=window.__bt.G();g.event=null;g.step='choose';g.players[0].badges=['animals','food'];g.deal=[{t:'cat',c:'animals'},{t:'cat',c:'music'}];g.turn=0;window.__bt.render();});
  ok('dealt card flags a new badge only for a new category',await page.locator('.dcard .kind').allInnerTexts(),['TRIVIA','TRIVIA · NEW BADGE']);
  ok('score list shows 2 of 4 pips for Drew',await page.locator('.sbrow').first().locator('.pips i.on').count(),2);
  await shot('pips');

  // ---------- auto difficulty ----------
  await setScores([500,500,500,500,500,500]);
  await page.evaluate(()=>{window.__bt.G().players[1].lvl=1;});
  await make('cat',1);await shot('level-up-pick');await btn(/^100/).click();await page.waitForTimeout(200);e=await ev();ok('on a roll: picks 100 (easy), gets a medium question',[e.diff,e.asked],['easy','medium']);
  await make('cat',1);await btn(/^300/).click();await page.waitForTimeout(200);e=await ev();ok('on a roll: 300 stays hard',[e.diff,e.asked],['hard','hard']);
  await page.evaluate(()=>{window.__bt.G().players[1].lvl=0;window.__bt.G().players[1].cold=0;});
  for(let k=0;k<3;k++){await trivia(1,100,false);if(await btn(/No steal/).count())await btn(/No steal/).click();}
  e=await ev();ok('three misses in a row eases the questions',[e.eased,await G(()=>window.__bt.G().players[1].lvl)],[true,-1]);out.push('       msg: '+await banner());
  await make('cat',1);await btn(/^300/).click();await page.waitForTimeout(200);e=await ev();ok('eased: picks 300 (hard), gets a medium question, still worth 300',[e.diff,e.asked],['hard','medium']);
  await make('cat',1);await btn(/^100/).click();await page.waitForTimeout(200);e=await ev();ok('eased: 100 stays easy',[e.diff,e.asked],['easy','easy']);

  // ---------- showdown ----------
  await setScores([500,500,500,500,500,500]);
  await make('duel',0);e=await ev();ok('showdown starts by picking an opponent',[e.phase,await page.locator('.stage .pick').count()],['pick',5]);await shot('showdown-pick');
  await page.locator('.stage .pick',{hasText:'Hattie'}).click();await page.waitForTimeout(200);
  ok('chosen opponent',(await ev()).opp,'Hattie');await shot('showdown-vs');
  await page.locator('.stage .vs .pick').nth(1).click();await page.waitForTimeout(200);
  ok('winner takes 150',await scores(),[500,500,500,650,500,500]);
  ok('card is called Showdown',(await page.locator('.stage .shead').innerText()).toUpperCase().includes('SHOWDOWN'),true);

  // ---------- save and reload keeps badges and level ----------
  await page.evaluate(()=>{const g=window.__bt.G();g.event=null;g.step='ready';g.players[0].badges=['animals','food','music'];g.players[0].lvl=1;g.players[2].lvl=-1;window.__bt.save();});
  await page.reload();await page.waitForTimeout(600);
  ok('reload keeps badges and levels',await G(()=>{const g=window.__bt.G();return [g.players[0].badges.length,g.players[0].lvl,g.players[2].lvl];}),[3,1,-1]);
  console.log(out.join('\n'));out.done=true;
  console.log('FAILS',fails,'ERRS',errs.join('\n')||'none');
  await browser.close();
})().catch(e=>{console.log('CRASH',e.message.slice(0,700));process.exit(1);});
