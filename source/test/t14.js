// step 4: power-ups, halftime, the new final wager, the tiebreaker
const {open,audit,S,setName,startShow,ALLRULES}=require('./lib');const path=require('path');
(async()=>{
  const {browser,page,errs}=await open({});
  const out=[];let fails=0;process.on('exit',()=>{if(!out.done)console.log(out.join('\n'));});
  const ok=(name,got,want)=>{const pass=JSON.stringify(got)===JSON.stringify(want);if(!pass)fails++;out.push((pass?'ok   ':'FAIL ')+name+'  got '+JSON.stringify(got)+(pass?'':'  want '+JSON.stringify(want)));};
  const shot=async n=>{await page.waitForTimeout(250);await page.screenshot({path:path.join(S,'test/shots','s4-'+n+'.png')});const a=await audit(page);if(/wheel/.test(n))a.issues=a.issues.filter(x=>!/OFFSTAGE (DIV\.wheel|SPAN\.)$/.test(x));if(a.issues.length||a.minfs<14){fails++;out.push('LAYOUT '+n+' minfs '+a.minfs+' '+a.issues.join(' | '));}};
  const names=['Drew','Mom','Benny','Hattie','Grandpa Joe','Theo'];
  for(let i=0;i<6;i++)await setName(page,i,names[i]);
  await page.selectOption('#page5',{index:0});           // Theo is under 8
  await page.getByRole('button',{name:'Next'}).click();
  await page.evaluate(r=>window.__bt.rules(r),ALLRULES);
  await startShow(page);
  const setScores=arr=>page.evaluate(arr=>{window.__bt.G().players.forEach((p,i)=>{p.score=arr[i];p.shown=arr[i];p.streak=0;p.cold=0;p.lvl=0;p.dbl=false;p.badges=[];p.pows=[];});window.__bt.render();},arr);
  const scores=()=>page.evaluate(()=>window.__bt.G().players.map(p=>p.score));
  const pows=i=>page.evaluate(i=>(window.__bt.G().players[i].pows||[]).slice(),i);
  const give=async(i,id)=>{await page.evaluate(([i,id])=>window.__bt.power(i,id),[i,id]);await page.waitForTimeout(80);};
  const make=async(t,turn,c)=>{await page.evaluate(([t,turn,c])=>{window.__bt.make(t,turn,c);},[t,turn,c]);await page.waitForTimeout(200);};
  const st=()=>page.evaluate(()=>{const g=window.__bt.G(),e=g.event;return {phase:g.phase,step:g.step,turn:g.players[g.turn].name,round:g.round,half:g.half,extra:!!g.extra,deal:JSON.stringify(g.deal),final:g.final?{stage:g.final.stage,i:g.final.i,bids:g.final.bids}:null,tie:g.tie?g.tie.rows:null,champ:g.champ,
    ev:e?{type:e.type,phase:e.phase,mode:e.mode,id:e.id,spy:e.spy?e.spy.length:0,shielded:!!e.shielded,stealer:e.stealer?e.stealer.name:null,pow:e.pow,badgeSet:!!e.badgeSet,hasQ:!!e.q,asked:e.asked,worth:e.worth,cat:e.cat,cats:e.cats,text:e.text,gifts:e.gifts?e.gifts.map(x=>[x.who.name,!!x.id]):null}:null};});
  const btn=re=>page.locator('.stage button',{hasText:re}).first();
  const banner=()=>page.locator('.stage .banner').innerText().then(t=>t.replace(/\s+/g,' ').trim()).catch(()=>'');
  const answer=async right=>{
    for(let k=0;k<40;k++){if((await st()).ev.hasQ)break;await page.waitForTimeout(100);}
    await page.evaluate(right=>{const e=window.__bt.G().event,a=e.q.answer;const b=[...document.querySelectorAll('.stage .opt:not([disabled])')].find(x=>(x.lastChild.textContent===a)===right);b.click();},right);
    await page.waitForTimeout(1700);
  };
  const trivia=async(turn,pts,right,cat)=>{await make('cat',turn,cat);await btn(new RegExp('^'+pts)).click();await answer(right);};
  let s;

  // ---------- redeal and extra turn, played from the table ----------
  await give(0,'redeal');
  ok('power-up shows under the name',await page.locator('.scores .sbrow').first().locator('.pw').count(),1);
  ok('no power button before the cards flip',await page.locator('.strip .btn.pow').count(),0);
  await page.getByRole('button',{name:/flip the cards/i}).click();await page.waitForTimeout(800);
  ok('Redeal button after the flip',await page.locator('.strip .btn.pow').count(),1);
  await shot('table-redeal');
  const d0=(await st()).deal;
  await page.locator('.strip .btn.pow').click();await page.waitForTimeout(1000);
  s=await st();
  ok('redeal: two new cards, face up, power-up spent',[s.deal!==d0,s.step,await pows(0)],[true,'choose',[]]);
  await give(0,'extra');await give(0,'spy');
  ok('only table power-ups get a button (extra turn yes, spy no)',await page.locator('.strip .btn.pow').count(),1);
  await page.locator('.strip .btn.pow').click();await page.waitForTimeout(200);
  s=await st();
  ok('extra turn: armed, spent, next up is the same player',[s.extra,await pows(0),(await page.locator('.nextup b').innerText()).toUpperCase()],[true,['spy'],'JAKE AGAIN']);
  await page.evaluate(()=>window.__bt.next());await page.waitForTimeout(150);
  s=await st();ok('after the turn the same player goes again, once',[s.turn,s.extra],['Drew',false]);
  await page.reload();await page.waitForTimeout(600);
  ok('reload keeps the power-ups',await pows(0),['spy']);

  // ---------- spy ----------
  await setScores([500,300,200,400,600,100]);await give(0,'spy');
  await make('cat',0,'animals');await btn(/^200/).click();
  for(let k=0;k<40;k++){if((await st()).ev.hasQ)break;await page.waitForTimeout(100);}
  ok('Spy button on the question',await page.locator('.stage .btn.pow').count(),1);
  await shot('spy-offer');
  await page.locator('.stage .btn.pow').click();await page.waitForTimeout(250);
  ok('spy removes two wrong answers',[await page.locator('.stage .opt.gone[disabled]').count(),await page.locator('.stage .opt:not([disabled])').count(),await pows(0)],[2,2,[]]);
  ok('the right answer is never removed',await page.evaluate(()=>{const e=window.__bt.G().event;return e.spy.indexOf(e.q.answer);}),-1);
  await shot('spy-used');
  await answer(false);s=await st();
  ok('a miss after Spy cannot be stolen',[s.ev.phase,s.ev.stealer,(await scores())[0]],['result',null,400]);

  // ---------- shield ----------
  await setScores([500,300,200,400,600,100]);await give(0,'shield');
  await trivia(0,200,false);s=await st();
  ok('shield blocks the steal on a missed question',[s.ev.phase,s.ev.shielded,s.ev.stealer,await pows(0)],['result',true,null,[]]);
  out.push('       msg: '+await banner());
  await shot('shield-trivia');
  await setScores([500,300,200,400,600,100]);await give(4,'shield');
  await make('wheel',0);
  await page.evaluate(()=>{const e=window.__bt.G().event;e.segs=e.segs.map(x=>({l:"Steal 100",k:"steal",c:x.c}));});
  await btn(/^Spin$/).click();await page.waitForTimeout(5200);
  ok('shield blocks a wheel steal: leader keeps points, bank pays the spinner',[await scores(),await pows(4)],[[600,300,200,400,600,100],[]]);
  out.push('       msg: '+await banner());
  await shot('shield-wheel');

  // ---------- winning power-ups ----------
  await setScores([500,300,200,400,600,100]);
  await make('wheel',1);
  await page.evaluate(()=>{const e=window.__bt.G().event;e.segs=e.segs.map(x=>({l:"Power-up",k:"power",c:x.c}));});
  await btn(/^Spin$/).click();await page.waitForTimeout(5200);
  ok('wheel power-up slice hands one out',[(await pows(1)).length,await page.locator('.scores .sbrow').nth(1).locator('.pw').count()],[1,1]);
  out.push('       msg: '+await banner());
  await shot('wheel-power');
  ok('the wheel has two power-up slices',await page.evaluate(()=>{window.__bt.make('wheel',1);return window.__bt.G().event.segs.filter(x=>x.k==='power').length;}),2);
  await make('power',2);s=await st();
  ok('mystery power-up card',[s.ev.type,!!s.ev.id,(await pows(2)).length],['power',true,1]);
  await shot('power-card');
  await give(2,'spy');await page.evaluate(()=>{const p=window.__bt.G().players[2];p.pows=['spy','shield'];});
  await make('power',2);s=await st();
  ok('holding two already: 100 points instead',[s.ev.id,await pows(2),(await scores())[2]],[null,['spy','shield'],300]);
  await shot('power-full');
  await setScores([500,300,200,400,600,100]);
  await page.evaluate(()=>{window.__bt.G().players[3].badges=['music','movies','toons'];});
  await trivia(3,100,true,'animals');s=await st();
  ok('four badges: +300 and a power-up',[s.ev.badgeSet,(await scores())[3],(await pows(3)).length],[true,800,1]);
  out.push('       msg: '+await banner());
  await shot('badge-power');
  const pool=await page.evaluate(()=>{const g=window.__bt.G(),seen={};for(let k=0;k<200;k++){g.players[5].pows=[];window.__bt.make('power',5);seen[g.event.id]=1;}g.players[5].pows=[];return Object.keys(seen).sort();});
  ok('all four power-ups can come up',pool,['extra','redeal','shield','spy']);

  // ---------- halftime ----------
  await setScores([500,300,200,400,600,100]);
  await page.evaluate(()=>{const g=window.__bt.G();g.round=4;g.turn=5;g.half=0;g.extra=false;window.__bt.make('plinko',5);});
  await page.evaluate(()=>{const g=window.__bt.G();g.event={type:'closest',phase:'done',q:'x',ans:1,who:g.players[0]};window.__bt.render();});await page.waitForTimeout(200);
  ok('last card before halftime says so',await page.locator('.stage .foot .btn').innerText().then(t=>t.toUpperCase()),'HALFTIME');
  await page.evaluate(()=>window.__bt.next());await page.waitForTimeout(400);
  s=await st();ok('halftime starts after the middle round (4 of 8)',[s.ev.type,s.ev.phase,s.half],['half','show',1]);
  ok('nobody is marked as up during halftime',await page.locator('.scores .sbrow.cur').count(),0);
  await shot('half-show');
  await page.reload();await page.waitForTimeout(600);
  s=await st();ok('reload during halftime comes back to halftime',[s.ev&&s.ev.type,s.half],['half',1]);
  await btn(/let’s go/i).click();await page.waitForTimeout(200);await shot('half-ask');
  await btn(/show the answer/i).click();await page.waitForTimeout(200);await shot('half-reveal');
  ok('everybody can win the halftime question',await page.locator('.stage .pick').count(),6);
  await page.locator('.stage .pick',{hasText:'Hattie'}).click();await page.waitForTimeout(300);
  ok('closest guess pays 150',(await scores())[3],550);await shot('half-won');
  await btn(/free power-up/i).click();await page.waitForTimeout(300);
  s=await st();ok('last place gets a free power-up',[s.ev.gifts,(await pows(5)).length,(await pows(0)).length],[[['Theo',true]],1,0]);
  await shot('half-gift');
  await btn(/back to the game/i).click();await page.waitForTimeout(300);
  s=await st();ok('then the game goes on with round 5',[s.ev,s.round,s.turn,s.half],[null,5,'Drew',2]);
  await page.evaluate(()=>{const g=window.__bt.G();g.turn=5;window.__bt.next();});await page.waitForTimeout(200);
  s=await st();ok('halftime happens only once',[s.ev,s.round],[null,6]);
  await setScores([500,100,200,400,600,100]);
  await page.evaluate(()=>window.__bt.halfNow());await page.waitForTimeout(300);
  await btn(/let’s go/i).click();await btn(/show the answer/i).click();await page.locator('.stage .pick',{hasText:'Drew'}).click();await btn(/free power-up/i).click();await page.waitForTimeout(300);
  s=await st();ok('tied for last: both get one',s.ev.gifts,[['Mom',true],['Theo',true]]);
  await shot('half-gift-tied');
  await btn(/back to the game/i).click();await page.waitForTimeout(200);

  // ---------- the final wager ----------
  await setScores([500,300,200,400,600,0]);
  await page.evaluate(()=>window.__bt.finalNow());await page.waitForTimeout(300);
  await shot('final-intro');
  await btn(/start the betting/i).click();await page.waitForTimeout(300);
  s=await st();ok('the leader bets first',[s.ev.type,s.ev.phase,s.turn,s.ev.cats.length,new Set(s.ev.cats).size],['bid','cat','Grandpa Joe',3,3]);
  await shot('bid-cat');
  const bid=async(keys,expect)=>{
    await page.locator('.stage .pick').first().click();await page.waitForTimeout(150);
    for(const k of keys)await page.locator('.keypad button',{hasText:new RegExp('^'+k+'$')}).click();
    const shown=await page.locator('.bidnum').innerText();
    if(expect!==undefined)ok('keypad shows '+expect+' after '+keys.join(' '),shown,String(expect));
    return shown;
  };
  await bid(['9','9','9','9'],600);                       // cannot bet more than you have
  for(let k=0;k<3;k++)await page.locator('.keypad button',{hasText:/^Delete$/}).click();
  ok('delete clears it',await page.locator('.bidnum').innerText(),'0');
  for(const k of ['2','5','0'])await page.locator('.keypad button',{hasText:new RegExp('^'+k+'$')}).click();
  await shot('bid-amount');
  await btn(/lock it in/i).click();await page.waitForTimeout(300);
  s=await st();ok('bet locks and shows in the score list',[s.final.bids['4'].bid,await page.locator('.scores .bidchip').allInnerTexts(),s.turn],[250,['Bet 250'],'Drew']);
  await bid(['All in'],500);await btn(/lock it in/i).click();await page.waitForTimeout(250);
  await bid([],0);await btn(/lock it in/i).click();await page.waitForTimeout(250);          // Hattie bets nothing
  await bid(['1','0','0'],100);await btn(/lock it in/i).click();await page.waitForTimeout(250);
  s=await st();ok('fifth to bet is Benny',s.turn,'Benny');
  await page.reload();await page.waitForTimeout(600);
  s=await st();ok('reload mid-betting keeps the bets and the bettor',[s.ev.type,s.turn,Object.keys(s.final.bids).length],['bid','Benny',4]);
  await bid(['2','0','0'],200);await btn(/lock it in/i).click();await page.waitForTimeout(250);
  s=await st();ok('last place bets last',s.turn,'Theo');
  await bid(['All in'],100);                               // at zero you can still bet 100
  await shot('bid-last');
  await btn(/lock it in/i).click();await page.waitForTimeout(300);
  s=await st();ok('all bets in',[s.ev.type,s.final.stage,Object.keys(s.final.bids).length],['bidsin','ask',6]);
  await shot('bids-locked');
  await btn(/first question/i).click();await page.waitForTimeout(300);
  const fq=async(who,right,want,label)=>{
    for(let k=0;k<40;k++){if((await st()).ev.hasQ)break;await page.waitForTimeout(100);}
    s=await st();
    ok('final question for '+who,[s.turn,s.ev.mode,s.ev.asked],[who,'final','medium']);
    await answer(right);
    ok(who+(right?' right':' wrong')+' → '+want,(await scores())[names.indexOf(who)],want);
    if(label)ok('button after '+who,await page.locator('.stage .foot .btn').innerText().then(t=>t.toUpperCase()),label);
    await page.locator('.stage .foot .btn').click();await page.waitForTimeout(300);
  };
  await fq('Theo',true,100);
  await fq('Benny',false,0);
  await fq('Mom',true,400);
  await fq('Hattie',true,400);
  await page.evaluate(()=>{});
  await fq('Drew',false,0);
  s=await st();
  ok('category on the final question is the one they picked',s.ev.cat,s.final.bids['4'].cat);
  await fq('Grandpa Joe',true,850,'SEE THE WINNER');
  s=await st();ok('game over, no tie',[s.phase,s.tie],['over',null]);
  ok('winner',(await page.locator('.end h1').innerText()).toUpperCase(),'GRANDPA JOE WINS!');
  await shot('final-winner');

  // ---------- final wager into a tiebreaker ----------
  await page.getByRole('button',{name:/play again/i}).click();await page.waitForTimeout(400);
  await setScores([300,300,0,0,0,0]);
  await page.evaluate(()=>window.__bt.finalNow());await page.waitForTimeout(200);
  await btn(/start the betting/i).click();await page.waitForTimeout(200);
  for(let k=0;k<6;k++){await bid([]);await btn(/lock it in/i).click();await page.waitForTimeout(200);}
  await btn(/first question/i).click();await page.waitForTimeout(300);
  for(let k=0;k<6;k++){
    await answer(true);
    if(k===5)ok('last final question leads to the tiebreaker',await page.locator('.stage .foot .btn').innerText().then(t=>t.toUpperCase()),'TIEBREAKER');
    await page.locator('.stage .foot .btn').click();await page.waitForTimeout(300);
  }
  s=await st();ok('tie at the top starts the tiebreaker',[s.ev.type,s.tie,s.phase],['tiebreak',[0,1],'play']);
  await shot('tie-ask');
  await page.reload();await page.waitForTimeout(600);
  s=await st();ok('reload during the tiebreaker comes back to it',[s.ev&&s.ev.type,s.tie],['tiebreak',[0,1]]);
  await btn(/show the answer/i).click();await page.waitForTimeout(200);
  ok('only the tied players can win it',(await page.locator('.stage .pick .pname').allInnerTexts()).map(x=>x.toUpperCase()),['JAKE','MOM']);
  await shot('tie-reveal');
  await page.locator('.stage .pick',{hasText:'Mom'}).click();await page.waitForTimeout(300);
  out.push('       msg: '+await banner());await shot('tie-done');
  await btn(/see the winner/i).click();await page.waitForTimeout(400);
  s=await st();ok('tiebreaker picks one winner',[s.phase,s.champ],['over',1]);
  ok('winner screen names her',[(await page.locator('.end h1').innerText()).toUpperCase(),/tiebreaker/i.test(await page.locator('.end .hint').innerText()),await page.locator('.end .sbrow .rk').allInnerTexts().then(a=>a.slice(0,3)),await page.locator('.end .sbrow.cur').count()],['MOM WINS!',true,['1','2','3'],1]);
  await shot('tie-winner');

  // ---------- final wager off: a tie still goes to the tiebreaker, no tie goes straight to the winner ----------
  await page.getByRole('button',{name:/play again/i}).click();await page.waitForTimeout(400);
  await setScores([700,100,700,400,700,100]);
  await page.evaluate(()=>window.__bt.finish());await page.waitForTimeout(300);
  s=await st();ok('three-way tie',[s.ev.type,s.tie],['tiebreak',[0,2,4]]);
  await shot('tie-three');
  await btn(/show the answer/i).click();await page.locator('.stage .pick',{hasText:'Benny'}).click();await btn(/see the winner/i).click();await page.waitForTimeout(300);
  ok('Benny wins it',(await page.locator('.end h1').innerText()).toUpperCase(),'SULLY WINS!');
  await page.getByRole('button',{name:/play again/i}).click();await page.waitForTimeout(400);
  await setScores([700,100,650,400,300,100]);
  await page.evaluate(()=>window.__bt.finish());await page.waitForTimeout(300);
  s=await st();ok('no tie: straight to the winner',[s.phase,(await page.locator('.end h1').innerText()).toUpperCase()],['over','JAKE WINS!']);

  // ---------- how to play has a power-ups page ----------
  await page.getByRole('button',{name:/play again/i}).click();await page.waitForTimeout(400);
  await page.locator('.menub').click();await page.getByRole('button',{name:/how to play/i}).click();await page.waitForTimeout(200);
  for(let k=0;k<3;k++){await page.locator('.sheet.guide .btn',{hasText:/^Next$/}).click();await page.waitForTimeout(120);}
  ok('guide page 4 is power-ups',(await page.locator('.sheet.guide h3').innerText()).toUpperCase(),'POWER-UPS');
  await shot('guide-powers');
  await page.locator('.sheet.guide .btn',{hasText:/^Next$/}).click();await page.waitForTimeout(150);await shot('guide-winning');

  out.push('FAILS '+fails+' ERRS '+(errs.join(' | ')||'none'));
  console.log(out.join('\n'));out.done=true;
  await browser.close();
})().catch(e=>{console.log('CRASH',e.message.split('\n').slice(0,6).join('\n'));process.exit(1);});
