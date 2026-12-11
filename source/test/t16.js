// step 6: memory match, double or nothing, tic-tac-toe
const {open,audit,S,setName,startShow,ALLRULES}=require('./lib');const path=require('path');
(async()=>{
  const {browser,page,errs}=await open({});
  const out=[];let fails=0;process.on('exit',()=>{if(!out.done)console.log(out.join('\n'));});
  const ok=(name,got,want)=>{const pass=JSON.stringify(got)===JSON.stringify(want);if(!pass)fails++;out.push((pass?'ok   ':'FAIL ')+name+'  got '+JSON.stringify(got)+(pass?'':'  want '+JSON.stringify(want)));};
  const shot=async n=>{await page.waitForTimeout(250);await page.screenshot({path:path.join(S,'test/shots','s6-'+n+'.png')});const a=await audit(page);if(a.issues.length||a.minfs<14){fails++;out.push('LAYOUT '+n+' minfs '+a.minfs+' '+a.issues.join(' | '));}};
  const names=['Drew','Mom','Benny','Hattie','Grandpa Joe','Theo'];
  for(let i=0;i<6;i++)await setName(page,i,names[i]);
  await page.selectOption('#page5',{index:0});           // Theo is under 8
  await page.getByRole('button',{name:'Next'}).click();
  const old=Object.assign({},ALLRULES);delete old.pairs;delete old.don;delete old.ttt;
  await page.evaluate(r=>window.__bt.rules(r),old);
  await startShow(page);
  await page.evaluate(()=>window.__bt.fast());
  const setScores=arr=>page.evaluate(arr=>{window.__bt.G().players.forEach((p,i)=>{p.score=arr[i];p.shown=arr[i];p.st={};});window.__bt.render();},arr);
  const scores=()=>page.evaluate(()=>window.__bt.G().players.map(p=>p.score));
  const make=async(t,turn)=>{await page.evaluate(([t,turn])=>{window.__bt.make(t,turn);},[t,turn]);await page.waitForTimeout(200);};
  const ev=()=>page.evaluate(()=>{const e=window.__bt.G().event;return e?JSON.parse(JSON.stringify(e,(k,v)=>k==='opp'||k==='winner'?(v&&v.name):v)):null;});
  const btn=re=>page.locator('.stage button',{hasText:re}).first();
  const banner=()=>page.locator('.stage .banner').innerText().then(t=>t.replace(/\s+/g,' ').trim()).catch(()=>'');
  const head=()=>page.locator('.stage .shead').innerText().then(t=>t.replace(/\s+/g,' ').trim());
  let e;

  // ---------- they are in the deck, and the dealt cards explain themselves ----------
  const deck=await page.evaluate(()=>{const g=window.__bt.G();return (g.deck||[]).concat(g.deal.map(d=>d.t),[g.lastGame]);});
  ok('all three new games are in the deck',['pairs','don','ttt'].map(t=>deck.includes(t)),[true,true,true]);
  await page.evaluate(()=>{const g=window.__bt.G();g.deal=[{t:'pairs'},{t:'don'}];g.step='choose';window.__bt.render();});
  await shot('deal-1');
  ok('dealt card names',(await page.locator('.dcard').allInnerTexts()).join('|').toUpperCase().includes('MEMORY MATCH'),true);
  await page.evaluate(()=>{const g=window.__bt.G();g.deal=[{t:'ttt'},{t:'cat',c:'sci'}];g.step='choose';window.__bt.render();});
  await shot('deal-2');

  // ---------- memory match ----------
  await setScores([500,300,200,400,600,100]);
  await make('pairs',0);
  ok('first time: a rules card',[await page.locator('.stage .rules h3').innerText().then(t=>t.toUpperCase()),await page.locator('.stage .rlines p').count()],['HOW TO PLAY MEMORY MATCH',3]);
  await shot('pairs-rules');
  await btn(/^Got it$/).click();await page.waitForTimeout(200);
  e=await ev();
  ok('big kid board: 12 cards, 6 pairs at 50, 5 misses',[await page.locator('.pc').count(),e.n,e.each,e.misses,await page.locator('.pc .q').count()],[12,6,50,5,12]);
  await shot('pairs-start');
  // a miss: two different cards
  const posOf=(deck,f)=>deck.map((x,i)=>x===f?i:-1).filter(i=>i>=0);
  const a0=posOf(e.deck,0), a1=posOf(e.deck,1);
  await page.locator('.pc').nth(a0[0]).click();await page.waitForTimeout(60);
  ok('one card up',[await page.locator('.pc.up').count(),(await ev()).misses],[1,5]);
  await page.locator('.pc').nth(a1[0]).click();await page.waitForTimeout(30);
  ok('a miss shows both and costs a miss',[await page.locator('.pc.up').count(),(await ev()).misses,await page.locator('.pc:not([disabled])').count()],[2,4,0]);
  await page.evaluate(()=>window.__bt.slow());
  await shot('pairs-miss');
  await page.evaluate(()=>window.__bt.fast());
  await page.waitForTimeout(1300);
  ok('then they flip back, score untouched',[await page.locator('.pc.up').count(),await page.locator('.pc .q').count(),(await scores())[0]],[0,12,500]);
  // now find them all
  for(let f=0;f<6;f++){const p=posOf(e.deck,f);await page.locator('.pc').nth(p[0]).click();await page.waitForTimeout(40);await page.locator('.pc').nth(p[1]).click();await page.waitForTimeout(60);if(f===2)await shot('pairs-mid');}
  await page.waitForTimeout(300);
  ok('every pair pays 300',[(await ev()).phase,(await scores())[0],await banner()],['done',800,'EVERY PAIR! +300 POINTS']);
  await shot('pairs-win');
  // run out of misses with two pairs found
  await setScores([500,300,200,400,600,100]);
  await make('pairs',1);e=await ev();
  for(let f=0;f<2;f++){const p=posOf(e.deck,f);await page.locator('.pc').nth(p[0]).click();await page.waitForTimeout(40);await page.locator('.pc').nth(p[1]).click();await page.waitForTimeout(60);}
  for(let k=0;k<5;k++){await page.locator('.pc').nth(posOf(e.deck,2)[0]).click();await page.waitForTimeout(40);await page.locator('.pc').nth(posOf(e.deck,3)[0]).click();await page.waitForTimeout(350);}
  ok('out of misses: keep the pairs you found',[(await ev()).phase,(await scores())[1],await banner()],['done',400,'OUT OF MISSES. 2 PAIRS: +100 POINTS.']);
  await shot('pairs-out');
  // none found
  await make('pairs',2);e=await ev();
  for(let k=0;k<5;k++){await page.locator('.pc').nth(posOf(e.deck,2)[0]).click();await page.waitForTimeout(40);await page.locator('.pc').nth(posOf(e.deck,3)[0]).click();await page.waitForTimeout(350);}
  ok('no pairs: nothing won, nothing lost',[(await scores())[2],await banner()],[200,'OUT OF MISSES. NO PAIRS THIS TIME.']);
  // under 10: smaller board
  await make('pairs',5);e=await ev();
  ok('little kid board: 8 cards, 4 pairs at 75, 4 misses',[await page.locator('.pc').count(),e.n,e.each,e.misses],[8,4,75,4]);
  await shot('pairs-kid');
  for(let f=0;f<4;f++){const p=posOf(e.deck,f);await page.locator('.pc').nth(p[0]).click();await page.waitForTimeout(40);await page.locator('.pc').nth(p[1]).click();await page.waitForTimeout(60);}
  ok('little kid: every pair pays 300 too',(await scores())[5],400);

  // ---------- double or nothing ----------
  await setScores([500,300,200,400,600,100]);
  await make('don',0);
  ok('rules card',await page.locator('.stage .rules h3').innerText().then(t=>t.toUpperCase()),'HOW TO PLAY DOUBLE OR NOTHING');
  await shot('don-rules');
  await btn(/^Got it$/).click();await page.waitForTimeout(200);
  ok('starts with 50 in the pot and three cards',[(await ev()).pot,await page.locator('.donc').count(),await page.locator('.pot').innerText().then(t=>t.replace(/\s+/g,' '))],[50,3,'POT 50']);
  await shot('don-start');
  await btn(/^Bank 50$/).click();await page.waitForTimeout(200);
  ok('bank right away: +50',[(await scores())[0],await banner()],[550,'BANKED. +50 POINTS']);
  // play many hands and check every ending
  const seen={};let x2total=0,hands=0;
  for(let k=0;k<150&&!(seen.top&&seen.bust&&seen.bank&&seen.kid);k++){
    const turn=k%3===2?5:0;
    await setScores([500,300,200,400,600,100]);
    await make('don',turn);
    for(let step=0;step<3;step++){
      await page.locator('.donc').nth(k%3).click();await page.waitForTimeout(50);
      e=await ev();hands++;x2total+=e.cards.filter(c=>c==='x2').length;
      if(e.phase==='hit'){
        if(!seen.hit){seen.hit=1;ok('a double: pot doubles, bank or go on',[e.pot,await page.locator('.donc.mine.x2').count(),await page.locator('.stage .foot .btn').allInnerTexts().then(a=>a.map(t=>t.toUpperCase()))],[100,1,['BANK 100','GO FOR 200']]);await shot('don-hit');}
        if(step===0&&k%4===1){await btn(/^Bank /).click();await page.waitForTimeout(80);if(!seen.bank){seen.bank=1;ok('bank after one double: +100',[(await scores())[turn],await banner()],[(turn===5?100:500)+100,'BANKED. +100 POINTS']);}break;}
        await btn(/^Go for /).click();await page.waitForTimeout(60);
        continue;
      }
      if(e.top){if(!seen.top){seen.top=1;ok('three doubles pays 400',[(await scores())[turn],await banner()],[(turn===5?100:500)+400,'THREE DOUBLES! +400 POINTS']);await shot('don-top');}}
      else if(e.bust&&turn===0){if(!seen.bust){seen.bust=1;ok('bust: the pot is gone, the score is not touched',[(await scores())[0],e.pot,(await banner()).slice(0,5),await page.locator('.donc.mine.bust').count()],[500,0,'BUST!',1]);await shot('don-bust');}}
      else if(e.bust&&turn===5){if(!seen.kid){seen.kid=1;ok('under 8 busts and keeps half',[(await scores())[5],e.pot,await banner()],[100+e.had/2,e.had/2,'BUST! YOU KEEP HALF: +'+(e.had/2)+' POINTS.']);await shot('don-kid');}}
      break;
    }
  }
  ok('saw every ending',[!!seen.top,!!seen.bust,!!seen.bank,!!seen.kid],[true,true,true,true]);
  ok('every hand has exactly two doubles and one bust',x2total,hands*2);

  // ---------- tic-tac-toe ----------
  await setScores([500,300,200,400,600,100]);
  await make('ttt',0);
  ok('rules card',await page.locator('.stage .rules h3').innerText().then(t=>t.toUpperCase()),'HOW TO PLAY TIC-TAC-TOE');
  await shot('ttt-rules');
  await btn(/^Got it$/).click();await page.waitForTimeout(200);
  ok('pick anyone but yourself',[(await ev()).phase,(await page.locator('.stage .pick .pname').allInnerTexts()).map(x=>x.toUpperCase())],['pick',['MOM','SULLY','MADDIE','GRANDPA JOE','FINN']]);
  await shot('ttt-pick');
  await page.locator('.stage .pick',{hasText:/mom/i}).click();await page.waitForTimeout(200);
  e=await ev();
  ok('the called-out player is X and goes first',[e.phase,e.turn,e.opp,(await head()).toUpperCase().includes('MOM'),await page.locator('.tttrow.on .ag').innerText()],['play','X','Mom',true,'Mom']);
  await shot('ttt-start');
  const tap=async i=>{await page.locator('.tc').nth(i).click();await page.waitForTimeout(60);};
  await tap(0);
  e=await ev();ok('a tap marks the square and passes the turn',[e.b[0],e.turn,await page.locator('.tc[disabled]').count(),await page.locator('.tttrow.on .ag').innerText(),(await head()).toUpperCase().includes('JAKE')],['X','O',1,'Drew',true]);
  await page.evaluate(()=>document.querySelectorAll('.tc')[0].click());ok('a taken square cannot be taken again',(await ev()).b.filter(Boolean).length,1);
  await tap(3);await tap(1);await shot('ttt-mid');await tap(4);await tap(2);
  e=await ev();ok('three in a row: X wins 150',[e.phase,e.winner,e.line,await scores(),await banner(),await page.locator('.tc.win').count()],['done','Mom',[0,1,2],[500,450,200,400,600,100],'MOM WINS! +150 POINTS',3]);
  await shot('ttt-win');
  // O wins on a diagonal
  await setScores([500,300,200,400,600,100]);
  await make('ttt',0);await page.locator('.stage .pick',{hasText:/finn/i}).click();await page.waitForTimeout(150);
  for(const i of [1,0,2,4,3,8])await tap(i);
  e=await ev();ok('O can win too',[e.winner,e.line,await scores()],['Drew',[0,4,8],[650,300,200,400,600,100]]);
  // a tie
  await setScores([500,300,200,400,600,100]);
  await make('ttt',3);await page.locator('.stage .pick',{hasText:/sully/i}).click();await page.waitForTimeout(150);
  for(const i of [0,1,2,4,3,5,7,6,8])await tap(i);
  e=await ev();ok('a full board with no line is a tie: 50 each',[e.phase,!!e.tie,await scores(),await banner()],['done',true,[500,300,250,450,600,100],'A TIE! +50 POINTS EACH.']);
  await shot('ttt-tie');
  await btn(/next player|go again|halftime/i).click();await page.waitForTimeout(200);
  ok('the turn moves on',(await ev()),null);

  // ---------- teams: you can only call out the other team ----------
  await page.evaluate(()=>window.__bt.end());await page.waitForTimeout(400);
  await page.getByRole('button',{name:/change players/i}).click();await page.waitForTimeout(200);
  await page.getByRole('button',{name:'Next'}).click();await page.waitForTimeout(150);
  await page.getByRole('button',{name:'2 teams'}).click();await page.getByRole('button',{name:/pick teams/i}).click();
  await page.getByRole('button',{name:/start the show/i}).click();await page.waitForTimeout(300);
  await page.evaluate(()=>window.__bt.fast());
  await make('ttt',0);
  const mates=await page.evaluate(()=>{const g=window.__bt.G();return g.players.filter(p=>p.team!==g.players[0].team).map(p=>p.name.toUpperCase());});
  ok('team game: only the other team can be called out',(await page.locator('.stage .pick .pname').allInnerTexts()).map(x=>x.toUpperCase()),mates);
  await page.locator('.stage .pick').first().click();await page.waitForTimeout(150);
  for(const i of [0,3,1,4,2])await tap(i);
  ok('the win goes to the winner’s team',await page.evaluate(()=>window.__bt.G().teams.map(t=>t.score)),[0,150]);
  await shot('ttt-teams');

  out.push('FAILS '+fails+' ERRS '+(errs.join(' | ')||'none'));
  console.log(out.join('\n'));out.done=true;
  await browser.close();
})().catch(e=>{console.log('CRASH',e.message.split('\n').slice(0,6).join('\n'));process.exit(1);});
