// step 7: custom characters, their happy and sad faces
const {open,audit,S,setName,startShow,ALLRULES}=require('./lib');const path=require('path');
(async()=>{
  const {browser,page,errs}=await open({});
  const out=[];let fails=0;process.on('exit',()=>{if(!out.done)console.log(out.join('\n'));});
  const ok=(name,got,want)=>{const pass=JSON.stringify(got)===JSON.stringify(want);if(!pass)fails++;out.push((pass?'ok   ':'FAIL ')+name+'  got '+JSON.stringify(got)+(pass?'':'  want '+JSON.stringify(want)));};
  const shot=async n=>{await page.waitForTimeout(250);await page.screenshot({path:path.join(S,'test/shots','s7-'+n+'.png')});const a=await audit(page);if(a.issues.length||a.minfs<14){fails++;out.push('LAYOUT '+n+' minfs '+a.minfs+' '+a.issues.join(' | '));}};
  const names=['Drew','Mom','Benny','Hattie','Grandpa Joe','Theo'];
  for(let i=0;i<6;i++)await setName(page,i,names[i]);
  await page.selectOption('#page5',{index:0});
  // ---------- setup page ----------
  ok('every player row shows a drawn character',[await page.locator('.prow .tok').count(),await page.locator('.prow .tok svg.chr').count(),await page.locator('.prow .tok img').count()],[6,6,0]);
  await shot('setup');
  await page.locator('.prow .tokbtn').nth(0).click();await page.waitForTimeout(200);
  ok('the picker offers 24 characters, 5 taken by the others',[await page.locator('.picker .row.chars button').count(),await page.locator('.picker .row.chars button svg.chr').count(),await page.locator('.picker .row.chars button[disabled]').count(),await page.locator('.picker .row.chars button.sel').count()],[24,24,5,1]);
  ok('every character has a name for screen readers',(await page.locator('.picker .row.chars button').evaluateAll(b=>b.map(x=>x.getAttribute('aria-label')))).slice(0,6),['Pick Fox','Pick Panda','Pick Dino','Pick Unicorn','Pick Octopus','Pick Robot']);
  await shot('picker');
  await page.locator('.picker .row.chars button[aria-label="Pick Shark"]').click();await page.waitForTimeout(150);
  await shot('picker-shark');
  await page.locator('.picker .btn',{hasText:'Done'}).click();await page.waitForTimeout(150);
  ok('picked the shark',await page.locator('.prow .tok').nth(0).getAttribute('data-ch'),'🦈');
  await page.locator('.prow .tokbtn').nth(0).click();await page.locator('.picker .row.chars button[aria-label="Pick Fox"]').click();await page.locator('.picker .btn',{hasText:'Done'}).click();
  await page.getByRole('button',{name:'Next'}).click();
  await page.evaluate(r=>window.__bt.rules(r),ALLRULES);
  await startShow(page);
  const setScores=arr=>page.evaluate(arr=>{window.__bt.G().players.forEach((p,i)=>{p.score=arr[i];p.shown=arr[i];p.streak=0;p.cold=0;p.lvl=0;p.dbl=false;p.badges=[];p.pows=[];p.st={};p.mood=null;p.moodUntil=0;});window.__bt.render();},arr);
  const make=async(t,turn,c)=>{await page.evaluate(([t,turn,c])=>{window.__bt.make(t,turn,c);},[t,turn,c]);await page.waitForTimeout(200);};
  const btn=re=>page.locator('.stage button',{hasText:re}).first();
  const rowTok=i=>page.locator('.scores .sbrow').nth(i).locator('.tok');
  const face=async loc=>{const h=await loc.locator('svg').evaluate(s=>s.innerHTML);const id=await loc.getAttribute('data-ch');return page.evaluate(([id,h])=>{const f=m=>{const d=document.createElement('div');d.innerHTML=window.__bt.chr(id,m);return d.firstChild.innerHTML;};return h===f('happy')?'happy':h===f('sad')?'sad':h===f('idle')?'idle':'?';},[id,h]);};
  const banFace=async()=>{const t=page.locator('.stage .banner .host.face .tok');if(!(await t.count()))return null;return [await t.getAttribute('data-ch'),await face(t)];};
  const waitQ=async()=>{for(let k=0;k<40;k++){if(await page.evaluate(()=>!!(window.__bt.G().event&&window.__bt.G().event.q)))break;await page.waitForTimeout(100);}};
  const answer=async right=>{await waitQ();await page.evaluate(right=>{const e=window.__bt.G().event,a=e.q.answer;[...document.querySelectorAll('.stage .opt:not([disabled])')].find(x=>(x.lastChild.textContent===a)===right).click();},right);await page.waitForTimeout(1750);};

  // ---------- in the game ----------
  const CHS=await page.evaluate(()=>window.__bt.G().players.map(p=>p.ch));
  ok('six different characters',new Set(CHS).size,6);
  await setScores([500,300,200,400,600,100]);
  ok('score list shows the characters, all calm',[await page.locator('.scores .sbrow .tok svg.chr').count(),await face(rowTok(0)),await face(rowTok(5))],[6,'idle','idle']);
  ok('the turn headline carries the character',await page.locator('.headline .tok svg.chr').count(),1);
  await shot('turn');
  // a right answer: happy in the score list and on the banner
  await make('cat',0,'sci');await btn(/^200/).click();await answer(true);
  ok('right answer: Drew smiles in the list and on the banner',[await face(rowTok(0)),await banFace(),await face(rowTok(1))],['happy',[CHS[0],'happy'],'idle']);
  await shot('right');
  await page.waitForTimeout(3000);
  ok('the smile fades back after a moment in the list, the banner keeps it',[await face(rowTok(0)),await banFace()],['idle',[CHS[0],'happy']]);
  await btn(/next player|go again|halftime/i).click();await page.waitForTimeout(200);
  // a wrong answer, then a steal
  await setScores([500,300,200,400,600,100]);
  await make('cat',1,'world');await btn(/^200/).click();await answer(false);
  ok('wrong answer: Mom frowns',[await face(rowTok(1)),await page.evaluate(()=>window.__bt.G().event.phase)],['sad','steal']);
  await shot('wrong');
  await answer(true);
  ok('steal: Theo smiles on the banner, Mom still frowns in the list',[await banFace(),await face(rowTok(5)),await face(rowTok(1))],[[CHS[5],'happy'],'happy','sad']);
  await shot('steal');
  // a solo game with nothing won still shows the right face
  await page.waitForTimeout(2800);
  await make('don',2);
  for(let k=0;k<40;k++){
    await make('don',2);await page.locator('.donc').nth(0).click();await page.waitForTimeout(60);
    if(await page.evaluate(()=>!!window.__bt.G().event.bust))break;
  }
  ok('a bust with no points moved: Benny frowns on the banner',await banFace(),[await page.evaluate(()=>window.__bt.G().players[2].ch),'sad']);
  await shot('bust');
  // a tie pays two players: no single face
  await page.waitForTimeout(2800);
  await setScores([500,300,200,400,600,100]);
  await make('don',3);await btn(/^Bank 50$/).click();await page.waitForTimeout(150);
  ok('banking the pot: Hattie smiles on the banner',await banFace(),[await page.evaluate(()=>window.__bt.G().players[3].ch),'happy']);
  await shot('bank');
  // plinko chip is the character
  await make('plinko',4);
  const bb=await page.locator('canvas.plinko').boundingBox();await page.mouse.click(bb.x+bb.width*.4,bb.y+20);await page.waitForTimeout(500);
  ok('plinko chip uses the drawn character',await page.evaluate(()=>{const e=window.__bt.G().event;return !!(e.img&&e.img.complete&&e.img.naturalWidth>0&&/^data:image\/svg/.test(e.img.src));}),true);
  await shot('plinko');
  await page.waitForTimeout(2500);
  // pick grids
  await make('ttt',0);await shot('pickgrid');
  ok('pick grid shows five drawn characters',await page.locator('.stage .pick .tok svg.chr').count(),5);
  // winner
  await setScores([900,300,200,400,600,100]);
  await page.evaluate(()=>window.__bt.finish());await page.waitForTimeout(900);
  ok('the champion is happy on the winner screen',[await page.locator('.end .champ .tok').getAttribute('data-ch'),await face(page.locator('.end .champ .tok'))],[CHS[0],'happy']);
  await page.waitForTimeout(5500);
  await shot('winner');
  await page.locator('.end .foot .btn',{hasText:'Awards'}).click();await page.waitForTimeout(300);await shot('awards');
  await page.locator('.sheet.awards .btn',{hasText:'Back'}).click();
  // an old saved setup with a line icon still works
  await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('bt-setup'));s.players[1].ch='e_crown';localStorage.setItem('bt-setup',JSON.stringify(s));localStorage.removeItem('bt-game');});
  await page.reload();await page.waitForTimeout(600);
  ok('an old icon character still shows',[await page.locator('.prow .tok').count(),await page.locator('.prow .tok svg.chr').count()],[6,5]);
  // teams
  await page.getByRole('button',{name:'Next'}).click();await page.waitForTimeout(150);
  await page.getByRole('button',{name:'2 teams'}).click();await page.getByRole('button',{name:/pick teams/i}).click();await page.waitForTimeout(200);
  await shot('teams-pick');
  await page.getByRole('button',{name:/start the show/i}).click();await page.waitForTimeout(300);
  await make('cat',0,'sci');await btn(/^100/).click();await answer(true);
  ok('team game: the player who scored smiles',[await banFace().then(x=>x&&x[1]),await page.locator('.scores .mem .tok.mood').count()],['happy',1]);
  await shot('teams');

  out.push('FAILS '+fails+' ERRS '+(errs.join(' | ')||'none'));
  console.log(out.join('\n'));out.done=true;
  await browser.close();
})().catch(e=>{console.log('CRASH',e.message.split('\n').slice(0,6).join('\n'));process.exit(1);});
