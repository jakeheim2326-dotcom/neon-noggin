// step 5: bad question, fix a score, awards, hall of fame, prize order
const {open,audit,S,setName,startShow,ALLRULES}=require('./lib');const path=require('path');
(async()=>{
  const {browser,page,errs}=await open({});
  const out=[];let fails=0;process.on('exit',()=>{if(!out.done)console.log(out.join('\n'));});
  const ok=(name,got,want)=>{const pass=JSON.stringify(got)===JSON.stringify(want);if(!pass)fails++;out.push((pass?'ok   ':'FAIL ')+name+'  got '+JSON.stringify(got)+(pass?'':'  want '+JSON.stringify(want)));};
  const shot=async n=>{await page.waitForTimeout(250);await page.screenshot({path:path.join(S,'test/shots','s5-'+n+'.png')});const a=await audit(page);if(a.issues.length||a.minfs<14){fails++;out.push('LAYOUT '+n+' minfs '+a.minfs+' '+a.issues.join(' | '));}};
  const names=['Drew','Mom','Benny','Hattie','Grandpa Joe','Theo'];
  for(let i=0;i<6;i++)await setName(page,i,names[i]);
  await page.selectOption('#page5',{index:0});           // Theo is under 8
  await page.getByRole('button',{name:'Next'}).click();
  await page.evaluate(r=>window.__bt.rules(r),ALLRULES);

  // ---------- hall of fame starts empty ----------
  await page.locator('button[aria-label="Menu"]').click();
  await page.waitForTimeout(150);
  ok('menu opens on the setup page',await page.locator('.sheet.menu').count(),1);
  await shot('menu-setup');
  ok('no Fix a score before a game starts',await page.locator('.sheet.menu button',{hasText:'Fix a score'}).count(),0);
  await page.locator('.sheet.menu button',{hasText:'Hall of fame'}).click();await page.waitForTimeout(200);
  ok('empty hall of fame',(await page.locator('.sheet.fame h3').allInnerTexts()).map(x=>x.toUpperCase()),['HALL OF FAME','NOBODY YET']);
  await shot('fame-empty');
  await page.locator('.sheet.fame .btn',{hasText:'Close'}).click();

  await startShow(page);
  const setScores=arr=>page.evaluate(arr=>{window.__bt.G().players.forEach((p,i)=>{p.score=arr[i];p.shown=arr[i];p.streak=0;p.cold=0;p.lvl=0;p.dbl=false;p.badges=[];p.pows=[];p.st={};});window.__bt.render();},arr);
  const scores=()=>page.evaluate(()=>window.__bt.G().players.map(p=>p.score));
  const P=i=>page.evaluate(i=>{const p=window.__bt.G().players[i];return {streak:p.streak,dbl:p.dbl,badges:p.badges.slice(),pows:(p.pows||[]).slice(),st:p.st||{}};},i);
  const make=async(t,turn,c)=>{await page.evaluate(([t,turn,c])=>{window.__bt.make(t,turn,c);},[t,turn,c]);await page.waitForTimeout(200);};
  const ev=()=>page.evaluate(()=>{const e=window.__bt.G().event;if(!e)return null;return {type:e.type,phase:e.phase,mode:e.mode,q:e.q?e.q.q:null,worth:e.worth,doubled:!!e.doubled,stealer:e.stealer?e.stealer.name:null,spy:e.spy?e.spy.length:0,hasQ:!!e.q};});
  const btn=re=>page.locator('.stage button',{hasText:re}).first();
  const waitQ=async()=>{for(let k=0;k<40;k++){if((await ev()).hasQ)break;await page.waitForTimeout(100);}};
  const answer=async right=>{
    await waitQ();
    await page.evaluate(right=>{const e=window.__bt.G().event,a=e.q.answer;const b=[...document.querySelectorAll('.stage .opt:not([disabled])')].find(x=>(x.lastChild.textContent===a)===right);b.click();},right);
    await page.waitForTimeout(1700);
  };
  const trivia=async(turn,pts,right,cat)=>{await make('cat',turn,cat);await btn(new RegExp('^'+pts)).click();await answer(right);};
  const flag=async kind=>{await page.locator('.stage .flagb').click();await page.waitForTimeout(150);if(kind)await page.locator('.sheet.bad .mgrid button',{hasText:kind}).click();await page.waitForTimeout(300);};
  let e,q0;

  // ---------- bad question ----------
  await setScores([500,300,200,400,600,100]);
  await make('cat',0,'sci');await btn(/^200/).click();await waitQ();
  ok('flag button on the question',await page.locator('.stage .flagb').count(),1);
  await shot('bad-button');
  q0=(await ev()).q;
  await flag();await shot('bad-sheet');
  await page.locator('.sheet.bad .btn',{hasText:'Never mind'}).click();await page.waitForTimeout(150);
  ok('never mind changes nothing',(await ev()).q,q0);
  await flag('Seen it before');e=await ev();
  ok('seen it before: a different question, same card, no points moved',[e.q!==q0&&!!e.q,e.phase,e.worth,await scores()],[true,'q',200,[500,300,200,400,600,100]]);
  ok('the old one is not marked as a wrong answer',await page.evaluate(q=>((JSON.parse(localStorage.getItem('bt-seen'))||{}).bad||[]).indexOf(q)>=0,q0),false);
  await shot('bad-new');
  // while the answer is locked in, no flag
  await page.evaluate(()=>{const e=window.__bt.G().event;[...document.querySelectorAll('.stage .opt')].find(x=>x.lastChild.textContent!==e.q.answer).click();});
  await page.waitForTimeout(300);
  ok('no flag during the drum roll',await page.locator('.stage .flagb').count(),0);
  await page.waitForTimeout(1500);
  e=await ev();ok('missed: steal is on, points came off',[e.phase,e.stealer,(await scores())[0]],['steal','Theo',400]);
  q0=e.q;
  await flag('Wrong answer');e=await ev();
  ok('flag during a steal: miss undone, new question, no steal',[e.phase,e.stealer,e.q!==q0,await scores()],['q',null,true,[500,300,200,400,600,100]]);
  ok('wrong answer is remembered so it never comes back',await page.evaluate(q=>((JSON.parse(localStorage.getItem('bt-seen'))||{}).bad||[]).indexOf(q)>=0,q0),true);
  // after a completed steal
  await answer(false);await answer(true);
  ok('steal landed',await scores(),[400,300,200,400,600,200]);
  await flag('Wrong answer');
  ok('flag after the steal: both scores go back',await scores(),[500,300,200,400,600,100]);
  // after a right answer with a badge and stats
  await answer(true);
  let p=await P(0);ok('right answer: points, badge, streak, stats',[(await scores())[0],p.badges,p.streak,p.st.right,p.st.asked],[700,['sci'],1,1,1]);
  await flag('Seen it before');
  p=await P(0);ok('flag after a right answer: all of it goes back',[(await scores())[0],p.badges,p.streak,p.st.right||0,p.st.asked||0],[500,[],0,0,0]);
  await answer(true);await btn(/next player/i).click();await page.waitForTimeout(200);
  // double points and spy survive a redeal
  await setScores([500,300,200,400,600,100]);
  await page.evaluate(()=>{const g=window.__bt.G();g.players[1].dbl=true;window.__bt.power(1,'spy');});
  await make('cat',1,'world');await btn(/^400/).click();await waitQ();
  await page.locator('.stage .btn.pow').click();await page.waitForTimeout(200);
  e=await ev();ok('doubled question with Spy used',[e.worth,e.doubled,e.spy,(await P(1)).pows],[400,true,2,[]]);
  await flag('Seen it before');e=await ev();p=await P(1);
  ok('redeal keeps the double and hands the Spy back',[e.worth,e.doubled,e.spy,p.pows,p.dbl],[400,true,0,['spy'],false]);
  await answer(true);ok('and it still pays double',(await scores())[1],700);
  // final wager question
  await setScores([500,300,200,400,600,100]);
  await page.evaluate(()=>window.__bt.finalNow());await page.waitForTimeout(200);
  await btn(/start the betting/i).click();await page.waitForTimeout(200);
  for(let k=0;k<6;k++){await page.locator('.stage .pick').first().click();await page.waitForTimeout(100);await page.locator('.keypad button',{hasText:/^All in$/}).click();await btn(/lock it in/i).click();await page.waitForTimeout(200);}
  await btn(/first question/i).click();await page.waitForTimeout(300);await waitQ();
  q0=(await ev()).q;await flag('Seen it before');e=await ev();
  ok('final wager: new question, the bet stays',[e.q!==q0,e.mode,e.worth],[true,'final',100]);
  await answer(false);ok('Theo all in and wrong',(await scores())[5],0);
  await flag('Wrong answer');ok('flag gives the bet back',(await scores())[5],100);

  // ---------- fix a score ----------
  await page.evaluate(()=>window.__bt.next&&0);
  await page.getByRole('button',{name:/play again/i}).count();
  await page.evaluate(()=>{const g=window.__bt.G();g.final=null;g.event=null;g.step='ready';window.__bt.save();window.__bt.render();});
  await page.reload();await page.waitForTimeout(600);
  await setScores([500,300,200,400,600,100]);await page.evaluate(()=>window.__bt.save());
  await page.locator('.menub').click();await page.waitForTimeout(150);await shot('menu-play');
  await page.locator('.sheet.menu button',{hasText:'Fix a score'}).click();await page.waitForTimeout(200);
  await shot('fix');
  const fix=async(name,label,n)=>{for(let k=0;k<n;k++)await page.locator('.fixrow',{hasText:name}).locator('button',{hasText:new RegExp('^'+label.replace('+','\\+')+'$')}).click();};
  await fix('Mom','+100',2);await fix('Drew','−25',1);await fix('Theo','−100',3);await page.waitForTimeout(100);
  ok('fix a score: Mom +200, Drew −25, Theo stops at zero',await scores(),[475,500,200,400,600,0]);
  ok('the sheet and the score list both show it',[await page.locator('.fixrow',{hasText:'Mom'}).locator('.fixnum').innerText(),await page.locator('.scores [data-sc="1"]').innerText()],['500','500']);
  await page.locator('.sheet.fix .btn',{hasText:'Done'}).click();await page.waitForTimeout(150);
  await page.reload();await page.waitForTimeout(600);
  ok('a reload keeps the fix',await scores(),[475,500,200,400,600,0]);

  // ---------- stats feed the awards ----------
  await setScores([0,0,0,0,0,0]);
  await trivia(0,100,true,'music');await trivia(0,100,true,'movies');await trivia(0,100,true,'toons');
  p=await P(0);ok('stats: three right, a streak of three, three badges',[p.st.right,p.st.asked,p.st.streak,p.st.badges],[3,3,3,3]);
  await setScores([500,300,200,400,600,100]);
  await trivia(4,300,false,'food');await answer(true);       // Grandpa misses, Theo steals
  ok('stats: a steal and a loss',[(await P(5)).st.steals,(await P(4)).st.lost],[1,150]);
  await page.evaluate(()=>{const g=window.__bt.G();
    const st=[{right:6,asked:8,streak:2},{right:1,asked:4,streak:1,steals:2},{right:2,asked:5,games:650},{right:2,asked:4,bet:400,half:5},{right:1,asked:3,lost:300},{asked:2}];
    g.players.forEach((p,i)=>{p.st=st[i];});
    [900,700,650,800,300,150].forEach((v,i)=>{g.players[i].score=v;g.players[i].shown=v;});
    g.half=2;window.__bt.end();});
  await page.waitForTimeout(700);

  // ---------- winner screen: prize order ----------
  ok('prize bag header',(await page.locator('.endlist .rd').innerText()).toUpperCase(),'PRIZE BAG: PICK IN THIS ORDER');
  ok('pick order is the finishing order',[await page.locator('.end .sbrow .ag').allInnerTexts(),await page.locator('.end .sbrow .rk').allInnerTexts()],[['Drew','Hattie','Mom','Benny','Grandpa Joe','Theo'],['1','2','3','4','5','6']]);
  ok('four buttons on the winner screen',(await page.locator('.end .foot .btn').allInnerTexts()).map(x=>x.toUpperCase()),['HALL OF FAME','AWARDS','CHANGE PLAYERS','PLAY AGAIN']);
  await shot('winner');
  // ---------- awards ----------
  await page.locator('.end .foot .btn',{hasText:'Awards'}).click();await page.waitForTimeout(300);
  const aw=await page.evaluate(()=>[...document.querySelectorAll('.award')].map(a=>[a.querySelector('.awwho span:last-child').textContent,a.querySelector('b').textContent,a.querySelector('small').textContent]));
  ok('one award each, picked from the numbers',aw,[['Drew','Brainiac','6 right answers'],['Mom','Sticky fingers','2 steals'],['Benny','Game champ','650 points from games'],['Hattie','Comeback kid','Up 3 places since halftime'],['Grandpa Joe','Daredevil','Lost 300 and kept swinging'],['Theo','Good sport','Kept the game fun']]);
  await shot('awards');
  await page.locator('.sheet.awards .btn',{hasText:'Back'}).click();await page.waitForTimeout(150);
  // ---------- hall of fame ----------
  const fame=()=>page.evaluate(()=>{const f=JSON.parse(localStorage.getItem('bt-fame'));return f?{games:f.games,top:f.top&&[f.top.n,f.top.score],names:Object.keys(f.names).sort().map(k=>[f.names[k].n,f.names[k].w,f.names[k].g,f.names[k].best])}:null;});
  ok('game one is in the hall of fame',await fame(),{games:1,top:['Drew',900],names:[['Theo',0,1,150],['Grandpa Joe',0,1,300],['Drew',1,1,900],['Hattie',0,1,800],['Mom',0,1,700],['Benny',0,1,650]]});
  await page.evaluate(()=>window.__bt.render());await page.waitForTimeout(200);
  ok('showing the winner screen again does not count twice',(await fame()).games,1);
  // game two: ended in round 1 from the menu, so it does not count
  await page.getByRole('button',{name:/play again/i}).click();await page.waitForTimeout(400);
  await setScores([100,0,0,0,0,0]);
  await page.locator('.menub').click();await page.locator('.sheet.menu button',{hasText:'End game'}).click();await page.locator('.sheet.menu button',{hasText:'Yes, end it'}).click();await page.waitForTimeout(500);
  ok('a game ended before halftime is not counted',(await fame()).games,1);
  // game three: finished, tie at the top goes to a tiebreaker, Mom wins it
  await page.getByRole('button',{name:/play again/i}).click();await page.waitForTimeout(400);
  await setScores([1200,1200,300,300,100,300]);
  await page.evaluate(()=>window.__bt.finish());await page.waitForTimeout(300);
  await btn(/show the answer/i).click();await page.locator('.stage .pick',{hasText:'Mom'}).click();await btn(/see the winner/i).click();await page.waitForTimeout(600);
  let f=await fame();
  ok('game three counted, tiebreak winner gets the win, record score moves',[f.games,f.top,f.names.find(x=>x[0]==='Mom'),f.names.find(x=>x[0]==='Drew')],[2,['Drew',1200],['Mom',1,2,1200],['Drew',1,2,1200]]);
  ok('ties below the winner: youngest picks first',[await page.locator('.end .sbrow .ag').allInnerTexts(),(await page.locator('.end .hint').innerText())],[['Mom','Drew','Theo','Benny','Hattie','Grandpa Joe'],'Won the tiebreaker. Tied players pick youngest first.']);
  await shot('winner-ties');
  await page.locator('.end .foot .btn',{hasText:'Hall of fame'}).click();await page.waitForTimeout(250);
  ok('hall of fame lists six names, most wins on top',[await page.locator('.famerow').count(),await page.locator('.famerow.top').count(),(await page.locator('.famerow .ag').allInnerTexts()).slice(0,2).sort()],[6,1,['Drew','Mom']]);
  ok('record line',await page.locator('.sheet.fame .status').innerText(),'Record score: 1200 by Drew.');
  await shot('fame');
  await page.locator('.sheet.fame .btn',{hasText:'Erase'}).click();await page.waitForTimeout(120);
  ok('erase asks twice',[(await page.locator('.sheet.fame .btn.ghost').innerText()).toUpperCase(),(await fame()).games],['TAP AGAIN TO ERASE',2]);
  await page.locator('.sheet.fame .btn.ghost').click();await page.waitForTimeout(200);
  ok('then it is gone',[await fame(),await page.locator('.famerow').count()],[null,0]);
  await page.locator('.sheet.fame .btn',{hasText:'Close'}).click();

  // ---------- prize bag off: no pick order, plain places ----------
  await page.getByRole('button',{name:/change players/i}).click();await page.waitForTimeout(200);
  await page.getByRole('button',{name:'Next'}).click();await page.waitForTimeout(150);
  await page.locator('.srow',{hasText:'Prize bag'}).locator('button',{hasText:/^Off$/}).click();
  await page.getByRole('button',{name:/start the show/i}).click();await page.waitForTimeout(300);
  await setScores([500,300,300,400,600,100]);
  await page.evaluate(()=>window.__bt.finish());await page.waitForTimeout(600);
  ok('prize bag off: no header, tied players share a place',[await page.locator('.endlist .rd').count(),await page.locator('.end .sbrow .rk').allInnerTexts(),await page.locator('.end .hint').count()],[0,['1','2','3','4','4','6'],0]);
  await shot('winner-noprize');

  // ---------- team game: awards still go to players, wins go to every teammate ----------
  await page.getByRole('button',{name:/change players/i}).click();await page.waitForTimeout(200);
  await page.getByRole('button',{name:'Next'}).click();await page.waitForTimeout(150);
  await page.evaluate(()=>localStorage.removeItem('bt-fame'));
  await page.getByRole('button',{name:'2 teams'}).click();await page.getByRole('button',{name:/pick teams/i}).click();
  await page.getByRole('button',{name:/start the show/i}).click();await page.waitForTimeout(300);
  await page.evaluate(()=>{const g=window.__bt.G();g.teams[0].score=g.teams[0].shown=900;g.teams[1].score=g.teams[1].shown=400;window.__bt.render();});
  await page.locator('.menub').click();await page.locator('.sheet.menu button',{hasText:'Fix a score'}).click();await page.waitForTimeout(200);
  ok('fix a score lists teams in a team game',await page.locator('.fixrow').count(),2);await shot('fix-teams');
  await page.locator('.fixrow').nth(1).locator('button',{hasText:/^\+25$/}).click();
  await page.locator('.sheet.fix .btn',{hasText:'Done'}).click();
  await page.evaluate(()=>window.__bt.finish());await page.waitForTimeout(600);
  f=await fame();
  const mates=await page.evaluate(()=>{const g=window.__bt.G();return g.players.filter(p=>p.team===0).map(p=>p.name).sort();});
  ok('team win: every teammate gets it, no solo record from a team game',[f.games,f.names.filter(x=>x[1]===1).map(x=>x[0]).sort(),f.top,mates.length],[1,mates,null,3]);
  await page.locator('.end .foot .btn',{hasText:'Awards'}).click();await page.waitForTimeout(300);
  ok('six awards in a team game',await page.locator('.award').count(),6);await shot('awards-teams');

  out.push('FAILS '+fails+' ERRS '+(errs.join(' | ')||'none'));
  console.log(out.join('\n'));out.done=true;
  await browser.close();
})().catch(e=>{console.log('CRASH',e.message.split('\n').slice(0,6).join('\n'));process.exit(1);});
