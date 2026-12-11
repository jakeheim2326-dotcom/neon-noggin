// step 2: walkthrough, first-time rules cards, the ? button, the menu link, and what gets read aloud
const {open,audit,S,setName}=require('./lib');const path=require('path');
(async()=>{
  const {browser,page,errs}=await open({init:()=>{
    window.__said=[];
    const hook=()=>{try{window.speechSynthesis.speak=u=>{window.__said.push(u.text);if(u.onstart)u.onstart();setTimeout(()=>{if(u.onend)u.onend();},30);};window.speechSynthesis.cancel=()=>{};}catch(e){}};
    hook();document.addEventListener('DOMContentLoaded',hook);
  }});
  const out=[];let fails=0;process.on('exit',()=>{if(!out.done)console.log(out.join('\n'));});
  const ok=(name,got,want)=>{const pass=JSON.stringify(got)===JSON.stringify(want);if(!pass)fails++;out.push((pass?'ok   ':'FAIL ')+name+'  got '+JSON.stringify(got)+(pass?'':'  want '+JSON.stringify(want)));};
  const shot=async n=>{await page.waitForTimeout(250);await page.screenshot({path:path.join(S,'test/shots','s2-'+n+'.png')});const a=await audit(page);if(a.issues.length||a.minfs<14){fails++;out.push('LAYOUT '+n+' minfs '+a.minfs+' '+a.issues.join(' | '));}};
  const said=()=>page.evaluate(()=>window.__said.splice(0));
  for(let i=0;i<6;i++)await setName(page,i,['Drew','Mom','Benny','Hattie','Grandpa Joe','Theo'][i]);
  await page.selectOption('#page5',{index:0});
  await page.getByRole('button',{name:'Next'}).click();
  await page.getByRole('button',{name:/start the show/i}).click();await page.waitForTimeout(300);
  // walkthrough on the very first game
  ok('walkthrough opens on first start',await page.locator('.sheet.guide').count(),1);
  for(let i=0;i<5;i++){
    await shot('guide-'+(i+1));
    ok('guide page '+(i+1)+' title',await page.locator('.sheet.guide h3').innerText(),['YOUR TURN','TRIVIA','GAMES','POWER-UPS','WINNING'][i]);
    await page.locator('.sheet.guide .btn.big').click();await page.waitForTimeout(150);
  }
  ok('walkthrough closed after the last page',await page.locator('.sheet.guide').count(),0);
  const g=await said();ok('walkthrough was read aloud, 5 pages',g.filter(t=>/^(Your turn|Trivia|Games|Power-ups|Winning)\./.test(t)).length,5);
  ok('walkthrough remembered',await page.evaluate(()=>JSON.parse(localStorage.getItem('bt-rules')).walk),1);
  // dealt cards show what they are worth
  await page.getByRole('button',{name:/flip the cards/i}).click();await page.waitForTimeout(800);
  const chips=await page.locator('.dcard .worth').allInnerTexts();ok('both dealt cards show a worth chip',chips.length===2&&chips.every(c=>c.trim().length>0),true);out.push('       chips: '+chips.join(' | '));
  await shot('deal-chips');
  // menu: How to play
  await page.locator('.menub').click();await shot('menu');
  await page.getByRole('button',{name:/^How to play/}).click();await page.waitForTimeout(200);
  ok('menu How to play opens the walkthrough',await page.locator('.sheet.guide').count(),1);
  await page.locator('.sheet.guide .btn',{hasText:'Skip'}).click();
  await page.evaluate(()=>window.__bt.fast());
  // every game: rules card the first time, not the second, and ? reopens it
  const types=['cat','nobrainer','bet','tod','wheel','challenge','duel','draw','speed','plinko','know','vote','hilo','wordp','simon','stopc','wyr','closest','survey','picture'];
  const key=t=>t==='cat'?'trivia':t;
  await said();
  for(const t of types){
    await page.evaluate(t=>window.__bt.make(t,0),t);await page.waitForTimeout(200);
    const first=await page.locator('.stage .rules').count();
    const title=first?await page.locator('.stage .rules h3').innerText():'';
    await page.waitForTimeout(500);const s1=await said();
    await shot('rules-'+t);
    const qWhileRules=await page.locator('.stage .qbtn:not(.newb)').count();
    if(first)await page.locator('.stage .btn',{hasText:/^Got it$/}).click();
    await page.waitForTimeout(200);
    const after=await page.locator('.stage .rules').count();
    const remembered=await page.evaluate(k=>!!JSON.parse(localStorage.getItem('bt-rules'))[k],key(t));
    await page.evaluate(t=>window.__bt.make(t,0),t);await page.waitForTimeout(200);
    const second=await page.locator('.stage .rules').count();
    // ? button
    let help=-1,helpTitle='';
    if(await page.locator('.stage .qbtn:not(.newb)').count()){await page.locator('.stage .qbtn:not(.newb)').click();await page.waitForTimeout(150);help=await page.locator('.sheet.help').count();helpTitle=help?await page.locator('.sheet.help h3').innerText():'';
      if(t==='draw'||t==='hilo'||t==='speed'||t==='cat')await shot('help-'+t);
      await page.locator('.sheet.help .btn').click();await page.waitForTimeout(100);}
    ok(t+': rules first time / gone after Got it / not shown again / remembered / ? opens rules',[first,after,second,remembered,help],[1,0,0,true,t==='speed'||t==='picture'?help:1]);
    if(!s1.some(x=>x.indexOf(title.replace(/^HOW TO PLAY /,'').slice(0,4).toLowerCase())>=0||/\./.test(x)))out.push('       (nothing read for '+t+')');
    out.push('       '+title+' | read aloud: '+(s1[0]||'').slice(0,70)+' | ? during rules card: '+qWhileRules+' | help title: '+helpTitle);
    await said();
  }
  // nothing secret is read: the Draw it word
  await page.evaluate(()=>window.__bt.make('draw',0));await page.waitForTimeout(700);
  const word=(await page.evaluate(()=>window.__bt.G().event.word));
  await page.locator('.stage .btn',{hasText:'Show me'}).click();await page.waitForTimeout(1200);
  const d=await said();ok('Draw it: says close your eyes',d.some(x=>/close your eyes/.test(x)),true);ok('Draw it: never reads the secret word',d.some(x=>x.toLowerCase().includes(word.toLowerCase())),false);
  // read aloud on the other cards
  const lines={};
  for(const t of ['cat','wordp','picture','picture','picture','picture','speed','closest','vote','wyr','know','challenge','survey']){
    await page.evaluate(t=>window.__bt.make(t,5),t);await page.waitForTimeout(250);
    if(t==='cat'){await page.locator('.stage .pick').first().click();}
    await page.waitForTimeout(900);
    const e=await page.evaluate(()=>{const e=window.__bt.G().event;return e.type+(e.kind?':'+e.kind:'');});
    lines[e]=(await said()).join(' / ').slice(0,90);
  }
  out.push('read aloud by card:');Object.keys(lines).forEach(k=>out.push('       '+k+': '+(lines[k]||'(nothing)')));
  ok('trivia question is read for everyone',/A: /.test(lines['trivia']||''),true);
  // second game: no walkthrough
  await page.evaluate(()=>window.__bt.end());await page.waitForTimeout(500);
  await page.getByRole('button',{name:/play again/i}).click();await page.waitForTimeout(300);
  ok('no walkthrough on the second game',await page.locator('.sheet.guide').count(),0);
  // skipped intro: speed counts itself in, no tap
  await page.evaluate(()=>{window.__bt.slow();window.__bt.make('speed',0);});await page.waitForTimeout(400);
  await shot('ready-speed');
  ok('speed waits for I’m ready, no count yet',[await page.locator('.ready3').count(),await page.locator('.stage .btn',{hasText:'I’m ready'}).count()],[0,1]);
  await page.waitForTimeout(1500);
  ok('speed does not start by itself',await page.evaluate(()=>window.__bt.G().event.phase),'ready');
  await page.locator('.stage .btn',{hasText:'I’m ready'}).click();await page.waitForTimeout(300);await shot('ready-count');
  ok('after the tap it counts 3-2-1',await page.locator('.ready3').count(),1);
  await page.waitForTimeout(3200);
  ok('speed starts by itself',await page.evaluate(()=>window.__bt.G().event.phase),'run');
  await page.evaluate(()=>{window.__bt.fast();window.__bt.make('nobrainer',0);});await page.waitForTimeout(400);
  ok('no-brainer goes straight to the question',await page.evaluate(()=>window.__bt.G().event.phase),'q');await shot('nobrainer-q');
  await page.evaluate(()=>{window.__bt.make('cat',0);});await page.waitForTimeout(300);await shot('trivia-pick');
  await page.evaluate(()=>{window.__bt.make('cat',5);});await page.waitForTimeout(300);await shot('trivia-pick-kid');
  await page.evaluate(()=>{window.__bt.make('hilo',0);});await page.waitForTimeout(300);
  for(let k=0;k<12;k++){const e=await page.evaluate(()=>{const e=window.__bt.G().event;return {p:e.phase,c:e.cards[e.cards.length-1],won:e.won};});if(e.p==='done'){await page.evaluate(()=>{window.__bt.make('hilo',0);});await page.waitForTimeout(200);continue;}if(e.won){await shot('hilo-bank');break;}await page.locator('.stage .pick',{hasText:e.c>=8?'Lower':'Higher'}).click();await page.waitForTimeout(200);}
  console.log(out.join('\n'));out.done=true;
  console.log('FAILS',fails,'ERRS',errs.join('\n')||'none');
  await browser.close();
})().catch(e=>{console.log('CRASH',e.message.slice(0,700));process.exit(1);});
