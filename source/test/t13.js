// step 3: team mode
const {open,audit,S,setName,startShow,ALLRULES}=require('./lib');const path=require('path');
(async()=>{
  const {browser,page,errs}=await open({});
  const out=[];let fails=0;process.on('exit',()=>{if(!out.done)console.log(out.join('\n'));});
  const ok=(name,got,want)=>{const pass=JSON.stringify(got)===JSON.stringify(want);if(!pass)fails++;out.push((pass?'ok   ':'FAIL ')+name+'  got '+JSON.stringify(got)+(pass?'':'  want '+JSON.stringify(want)));};
  const shot=async n=>{await page.waitForTimeout(250);await page.screenshot({path:path.join(S,'test/shots','s3t-'+n+'.png')});const a=await audit(page);if(a.issues.length||a.minfs<14){fails++;out.push('LAYOUT '+n+' minfs '+a.minfs+' '+a.issues.join(' | '));}};
  const names=['Drew','Mom','Benny','Hattie','Grandpa Joe','Theo'];
  for(let i=0;i<6;i++)await setName(page,i,names[i]);
  await page.selectOption('#page5',{index:0});
  await page.getByRole('button',{name:'Next'}).click();
  await shot('options');
  ok('options page: Start the show when teams are off',await page.getByRole('button',{name:/start the show/i}).count(),1);
  await page.getByRole('button',{name:'2 teams'}).click();await shot('options-teams');
  await page.getByRole('button',{name:/pick teams/i}).click();await shot('pick-2');
  const teamsNow=()=>page.evaluate(()=>[...document.querySelectorAll('.teambox')].map(b=>[...b.querySelectorAll('.tmember span:last-child')].map(x=>x.textContent)));
  ok('default split alternates',await teamsNow(),[['Drew','Benny','Grandpa Joe'],['Mom','Hattie','Theo']]);
  await page.locator('.tmember',{hasText:'Mom'}).click();await page.locator('.tmember',{hasText:'Benny'}).click();await page.waitForTimeout(150);
  ok('tap moves a player to the other team',await teamsNow(),[['Drew','Mom','Grandpa Joe'],['Benny','Hattie','Theo']]);
  await page.evaluate(r=>window.__bt.rules(r),ALLRULES);
  await page.getByRole('button',{name:/start the show/i}).click();await page.waitForTimeout(300);
  await shot('turn');
  const st=()=>page.evaluate(()=>{const g=window.__bt.G();return {turn:g.players[g.turn].name,team:g.teams?g.teams[g.players[g.turn].team].name:null,round:g.round,slot:g.slot,scores:g.players.map(p=>p.score),tscores:g.teams?g.teams.map(t=>t.score):null,final:!!g.final,phase:g.phase};});
  ok('score list has one row per team',await page.locator('.scores .sbrow').count(),2);
  // turn order over two rounds
  const seq=[];for(let k=0;k<12;k++){const s=await st();seq.push(s.turn+'/R'+s.round);await page.evaluate(()=>window.__bt.next());await page.waitForTimeout(60);}
  ok('teams alternate and teammates rotate',seq,['Drew/R1','Benny/R1','Mom/R1','Hattie/R1','Grandpa Joe/R1','Theo/R1','Drew/R2','Benny/R2','Mom/R2','Hattie/R2','Grandpa Joe/R2','Theo/R2']);
  const nextUp=await page.locator('.nextup b').innerText();ok('Next up names the other team’s next player',nextUp.toUpperCase(),'SULLY');
  // shared score
  const setT=arr=>page.evaluate(arr=>{const g=window.__bt.G();g.teams.forEach((t,i)=>{t.score=arr[i];t.shown=arr[i];t.badges=[];});g.players.forEach(p=>{p.streak=0;p.cold=0;p.lvl=0;p.dbl=false;});window.__bt.render();},arr);
  const make=async(t,turn,c)=>{await page.evaluate(([t,turn,c])=>{window.__bt.make(t,turn,c);},[t,turn,c]);await page.waitForTimeout(200);};
  const ev=()=>page.evaluate(()=>{const e=window.__bt.G().event;if(!e)return null;return {phase:e.phase,stealer:e.stealer?e.stealer.name:null,stealWorth:e.stealWorth,hasQ:!!e.q,badge:e.badge};});
  const btn=re=>page.locator('.stage button',{hasText:re}).first();
  const banner=()=>page.locator('.stage .banner').innerText().then(t=>t.replace(/\s+/g,' ').trim()).catch(()=>'');
  const answer=async right=>{for(let k=0;k<40;k++){if((await ev()).hasQ)break;await page.waitForTimeout(100);}
    await page.evaluate(right=>{const e=window.__bt.G().event,a=e.q.answer;const b=[...document.querySelectorAll('.stage .opt:not([disabled])')].find(x=>(x.lastChild.textContent===a)===right);b.click();},right);await page.waitForTimeout(1700);};
  await setT([500,300]);
  await make('cat',0,'animals');await btn(/^200/).click();await answer(true);
  let s=await st();ok('a right answer scores for the whole team',[s.tscores,s.scores],[[700,300],[700,700,300,300,700,300]]);
  ok('badge goes to the team',await page.evaluate(()=>window.__bt.G().teams[0].badges),['animals']);
  await shot('team-right');
  await setT([500,300]);await make('cat',1,'food');await btn(/^200/).click();await answer(false);
  let e=await ev();ok('a miss: the other team can steal',[e.phase,e.stealer,e.stealWorth],['steal','Blue team',100]);out.push('       msg: '+await banner());await shot('team-steal');
  await answer(true);s=await st();ok('team steal: Red −100, Blue +100',s.tscores,[400,400]);out.push('       msg: '+await banner());
  // under 8 on a team: no penalty for the team, and the steal goes to the other team
  await setT([500,300]);await make('cat',5,'food');await btn(/^300/).click();await answer(false);
  e=await ev();s=await st();ok('under-8 teammate misses: team loses nothing, other team steals',[s.tscores,e.stealer],[[500,300],'Red team']);
  // showdown: only the other team
  await make('duel',0);ok('showdown offers only the other team',(await page.locator('.stage .pick .pname').allInnerTexts()).map(x=>x.toUpperCase()),['SULLY','MADDIE','FINN']);
  await shot('team-showdown');
  // wheel "All +50" pays each team once
  await setT([500,300]);await make('wheel',0);
  await page.evaluate(()=>{const e=window.__bt.G().event;const p=e.segs.find(s=>s.k==='party');e.segs=e.segs.map(()=>p);});
  await btn(/^Spin/).click();await page.waitForTimeout(5200);
  s=await st();ok('wheel All +50 pays each team once',s.tscores,[550,350]);
  await setT([500,300]);await make('wheel',0);
  await page.evaluate(()=>{const e=window.__bt.G().event;const p=e.segs.find(s=>s.k==='steal');e.segs=e.segs.map(()=>p);});
  await btn(/^Spin/).click();await page.waitForTimeout(5200);
  s=await st();ok('wheel Steal 100 takes from the other team, not a teammate',s.tscores,[600,200]);out.push('       msg: '+await banner());
  // reload keeps teams
  await page.evaluate(()=>{const g=window.__bt.G();g.event=null;g.step='ready';g.teams[0].score=650;g.teams[1].score=420;g.teams[1].badges=['food','music'];window.__bt.save();});
  const before=await st();
  await page.reload();await page.waitForTimeout(600);
  const after=await st();ok('reload keeps teams, scores, turn and slot',[after.tscores,after.turn,after.slot,after.team],[[650,420],before.turn,before.slot,before.team]);
  ok('reload keeps team badges',await page.evaluate(()=>window.__bt.G().teams[1].badges.length),2);
  await shot('resumed');
  // final wager: one question per team, lowest team first
  await page.evaluate(()=>window.__bt.finalNow());await page.waitForTimeout(300);await shot('final-intro');
  const order=await page.evaluate(()=>{const g=window.__bt.G();return g.final.order.map(i=>g.teams[g.players[i].team].name);});
  ok('final wager: one bet per team, leader first',order,['Red team','Blue team']);
  await page.locator('.stage .btn',{hasText:/start the betting/i}).click();await page.waitForTimeout(250);
  ok('the leading team bets first',(await st()).team,'Red team');
  await page.locator('.stage .pick').first().click();await page.waitForTimeout(150);
  for(const k of ['1','5','0'])await page.locator('.keypad button',{hasText:new RegExp('^'+k+'$')}).click();
  await shot('final-bid');
  await page.locator('.stage .btn',{hasText:/lock it in/i}).click();await page.waitForTimeout(250);
  ok('then the other team',(await st()).team,'Blue team');
  await page.locator('.stage .pick').first().click();await page.waitForTimeout(150);
  await page.locator('.keypad button',{hasText:/^All in$/}).click();
  await page.locator('.stage .btn',{hasText:/lock it in/i}).click();await page.waitForTimeout(250);
  ok('team bets show on the team rows',await page.locator('.scores .bidchip').allInnerTexts(),['Bet 150','Bet 420']);
  await shot('final-locked');
  await page.locator('.stage .btn',{hasText:/first question/i}).click();await page.waitForTimeout(300);
  ok('questions start with the trailing team',(await st()).team,'Blue team');
  const fans=async right=>{for(let k=0;k<40;k++){if(await page.evaluate(()=>!!(window.__bt.G().event&&window.__bt.G().event.q)))break;await page.waitForTimeout(100);}
    await page.evaluate(right=>{const e=window.__bt.G().event,a=e.q.answer;[...document.querySelectorAll('.stage .opt:not([disabled])')].find(x=>(x.lastChild.textContent===a)===right).click();},right);await page.waitForTimeout(1700);};
  await page.evaluate(()=>window.__bt.G().players.forEach(p=>{p.streak=0;}));
  await fans(true);ok('Blue all in and right: doubled',(await st()).tscores,[650,840]);
  await page.locator('.stage .foot .btn').click();await page.waitForTimeout(300);
  await fans(false);ok('Red wrong: loses its bet',(await st()).tscores,[500,840]);
  await page.locator('.stage .foot .btn').click();await page.waitForTimeout(700);await shot('winner');
  ok('power-ups belong to the team',await page.evaluate(()=>{const g=window.__bt.G();window.__bt.power(0,'redeal');return [g.teams[g.players[0].team].pows.length,(g.players[0].pows||[]).length];}),[1,0]);
  ok('winner screen names the team',(await page.locator('.end h1').innerText()).toUpperCase(),'BLUE TEAM WINS!');
  ok('winner rows',await page.locator('.end .sbrow').count(),2);
  // uneven teams and three teams
  await page.getByRole('button',{name:/change players/i}).click();await page.waitForTimeout(200);
  await page.getByRole('button',{name:'Next'}).click();await page.getByRole('button',{name:/pick teams/i}).click();
  await page.locator('.tmember',{hasText:'Mom'}).click();await page.waitForTimeout(100);await shot('pick-uneven');
  ok('uneven split 2 v 4',(await teamsNow()).map(t=>t.length),[2,4]);
  await page.getByRole('button',{name:/start the show/i}).click();await page.waitForTimeout(300);
  const seq2=[];for(let k=0;k<8;k++){const s=await st();seq2.push(s.turn+'/R'+s.round);await page.evaluate(()=>window.__bt.next());await page.waitForTimeout(60);}
  ok('uneven teams: each team gets the same number of turns per round (8 turns = round 1)',seq2.filter(x=>/R1/.test(x)).length,8);out.push('       order: '+seq2.join(', '));
  ok('small team members alternate',[seq2[0],seq2[2],seq2[4],seq2[6]].map(x=>x.split('/')[0]),['Drew','Grandpa Joe','Drew','Grandpa Joe']);
  await page.evaluate(()=>window.__bt.end());await page.waitForTimeout(400);
  await page.getByRole('button',{name:/change players/i}).click();await page.getByRole('button',{name:'Next'}).click();
  await page.getByRole('button',{name:'3 teams'}).click();await page.getByRole('button',{name:/pick teams/i}).click();await shot('pick-3');
  ok('three teams of two',(await teamsNow()).map(t=>t.length),[2,2,2]);
  await page.getByRole('button',{name:/start the show/i}).click();await page.waitForTimeout(300);await shot('turn-3teams');
  ok('three team rows',await page.locator('.scores .sbrow').count(),3);
  // teams off again
  await page.evaluate(()=>window.__bt.end());await page.waitForTimeout(400);
  await page.getByRole('button',{name:/change players/i}).click();await page.getByRole('button',{name:'Next'}).click();
  await page.getByRole('button',{name:'Off',exact:true}).last().click();await page.waitForTimeout(100);
  await page.getByRole('button',{name:/start the show/i}).click();await page.waitForTimeout(300);
  ok('teams off: back to six rows',await page.locator('.scores .sbrow').count(),6);
  console.log(out.join('\n'));out.done=true;
  console.log('FAILS',fails,'ERRS',errs.join('\n')||'none');
  await browser.close();
})().catch(e=>{console.log('CRASH',e.message.slice(0,700));process.exit(1);});
