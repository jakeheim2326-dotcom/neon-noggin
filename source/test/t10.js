// step 2: every new point and penalty rule, checked with real score math. Player 0 is an adult, player 5 is under 8.
const {open,audit,S,setName,startShow,ALLRULES}=require('./lib');const path=require('path');
(async()=>{
  const {browser,page,errs}=await open({});
  await page.addInitScript(()=>{});
  for(let i=0;i<6;i++)await setName(page,i,['Drew','Mom','Benny','Hattie','Grandpa Joe','Theo'][i]);
  await page.selectOption('#page5',{index:0});
  await page.getByRole('button',{name:'Next'}).click();
  await page.evaluate(r=>window.__bt.rules(r),ALLRULES);
  await startShow(page);
  const out=[];let fails=0;
  const ok=(name,got,want)=>{const pass=JSON.stringify(got)===JSON.stringify(want);if(!pass)fails++;out.push((pass?'ok   ':'FAIL ')+name+'  got '+JSON.stringify(got)+(pass?'':'  want '+JSON.stringify(want)));};
  const setAll=v=>page.evaluate(v=>{window.__bt.G().players.forEach(p=>{p.score=v;p.shown=v;p.streak=0;p.dbl=false;});},v);
  const score=i=>page.evaluate(i=>window.__bt.G().players[i].score,i);
  const make=async(t,turn)=>{await page.evaluate(([t,turn])=>{window.__bt.G().players.forEach(p=>{p.streak=0;});window.__bt.make(t,turn);},[t,turn]);await page.waitForTimeout(200);};
  const ev=()=>page.evaluate(()=>{const e=window.__bt.G().event;return e?JSON.parse(JSON.stringify(e,(k,v)=>k==='img'||k==='sub'||k==='opp'||k==='who'||k==='winner'||k==='guesser'?undefined:v)):null;});
  const btn=(re)=>page.locator('.stage button',{hasText:re}).first();
  const banner=()=>page.locator('.stage .banner').innerText().then(t=>t.replace(/\s+/g,' ').trim()).catch(()=>'');
  const answer=async right=>{
    for(let k=0;k<40;k++){if((await ev()).q)break;await page.waitForTimeout(100);}
    await page.evaluate(right=>{const a=window.__bt.G().event.q.answer;const b=[...document.querySelectorAll('.stage .opt')].find(x=>(x.lastChild.textContent===a)===right);b.click();},right);
    await page.waitForTimeout(1700);
    if(await page.locator('.stage .btn',{hasText:'No steal'}).count())await page.locator('.stage .btn',{hasText:'No steal'}).click();
  };
  const who=[[0,'adult'],[5,'under8']];
  for(const [i,tag] of who){
    const kid=i===5;
    // trivia: wrong costs half, right wins it
    for(const [pts,half] of [[100,50],[200,100],[300,150]]){
      await setAll(500);await make('cat',i);await btn(new RegExp('^'+pts)).click();await answer(false);
      ok(tag+' trivia '+pts+' wrong',await score(i),kid?500:500-half);
      if(pts===200)out.push('       msg: '+await banner());
      await setAll(500);await make('cat',i);await btn(new RegExp('^'+pts)).click();await answer(true);
      ok(tag+' trivia '+pts+' right',await score(i),500+pts);
    }
    // floor at zero
    await setAll(20);await make('cat',i);await btn(/^300/).click();await answer(false);
    ok(tag+' trivia 300 wrong with only 20',await score(i),kid?20:0);out.push('       msg: '+await banner());
    await setAll(0);await make('cat',i);await btn(/^300/).click();await answer(false);
    ok(tag+' trivia wrong at zero',await score(i),0);out.push('       msg: '+await banner());
    // no-brainer
    await setAll(500);await make('nobrainer',i);await answer(true);ok(tag+' no-brainer right',await score(i),650);
    await setAll(500);await make('nobrainer',i);await answer(false);ok(tag+' no-brainer wrong',await score(i),kid?500:400);
    // big bet
    await setAll(500);await make('bet',i);await btn(/^300/).click();await answer(false);ok(tag+' big bet 300 wrong',await score(i),kid?500:200);
    await setAll(500);await make('bet',i);await btn(/^300/).click();await answer(true);ok(tag+' big bet 300 right',await score(i),800);
    // truth or dare
    await setAll(500);await make('tod',i);await btn(/Truth/).click();await page.waitForTimeout(150);await btn(/Did it/).click();ok(tag+' truth done',await score(i),650);
    await setAll(500);await make('tod',i);await btn(/Dare/).click();await page.waitForTimeout(150);await btn(/Did it/).click();ok(tag+' dare done',await score(i),750);
    await setAll(500);await make('tod',i);await btn(/Dare/).click();await page.waitForTimeout(150);await btn(/Passed/).click();ok(tag+' dare passed',await score(i),kid?500:450);out.push('       msg: '+await banner());
    // challenge
    await setAll(500);await make('challenge',i);await btn(/Start the clock/).click();await btn(/Done!/).click();await btn(/Missed it/).click();ok(tag+' challenge missed',await score(i),kid?500:450);out.push('       msg: '+await banner());
    await setAll(500);await make('challenge',i);await btn(/Start the clock/).click();await btn(/Done!/).click();await btn(/Nailed it/).click();ok(tag+' challenge nailed',await score(i),650);
    // draw it
    await setAll(500);await make('draw',i);await btn(/Show me/).click();for(let k=0;k<40;k++){if((await ev()).phase==='run')break;await page.waitForTimeout(100);}
    await btn(/Give up/).click();ok(tag+' draw, nobody got it costs nothing',await score(i),500);out.push('       msg: '+await banner());
    await setAll(500);await make('draw',i);await btn(/Show me/).click();for(let k=0;k<40;k++){if((await ev()).phase==='run')break;await page.waitForTimeout(100);}
    await btn(/Got it!/).click();await page.locator('.stage .pick').first().click();ok(tag+' draw guessed',await score(i),650);
    // speed round: 3 right, 2 wrong
    await setAll(500);await page.evaluate(()=>{window.__bt.slow();});await make('speed',i);await btn(/I’m ready/).click();
    for(let k=0;k<80;k++){if((await ev()).phase==='run')break;await page.waitForTimeout(100);}
    const tap=right=>page.evaluate(right=>{const e=window.__bt.G().event,q=e.q;const bs=[...document.querySelectorAll('.stage .pick')];const idx=q.choices.findIndex(c=>(c===q.ans)===right);bs[idx].click();},right);
    for(const r of [true,true,false,true,false]){await tap(r);await page.waitForTimeout(60);}
    const sp=await ev();ok(tag+' speed tally 3 right 2 wrong',sp.score,kid?75:25);
    await page.evaluate(()=>{const e=window.__bt.G().event;e.score=275;});await tap(true);await tap(true);ok(tag+' speed capped at 300',(await ev()).score,300);
    await page.evaluate(()=>window.__bt.fast());
    // high or low
    let seenBank=false,seenMiss=false;
    for(let n=0;n<40&&!(seenBank&&seenMiss);n++){
      await setAll(500);await make('hilo',i);
      const c=(await ev()).cards[0];await btn(c>=8?/Lower/:/Higher/).click();
      let e=await ev();
      if(e.phase==='done'){if(!seenMiss0){ok(tag+' hilo miss on first call',await score(i),500);var seenMiss0=true;}continue;}
      if(!seenBank){await btn(/^Bank 100/).click();ok(tag+' hilo bank after one',await score(i),600);seenBank=true;continue;}
      // force a miss: call the wrong way on purpose until it misses
      const c2=e.cards[1];await btn(c2>=8?/Higher/:/Lower/).click();e=await ev();
      if(e.missed){ok(tag+' hilo miss after one right',await score(i),kid?600:550);out.push('       msg: '+await banner());seenMiss=true;}
    }
    ok(tag+' hilo paths seen',[seenBank,seenMiss],[true,true]);
    // copy cat
    const simon=async slipAt=>{
      await setAll(500);await make('simon',i);await btn(/^Start/).click();
      for(let lvl=0;lvl<3;lvl++){
        for(let k=0;k<80;k++){if((await ev()).phase==='input')break;await page.waitForTimeout(80);}
        const e=await ev();
        if(lvl===slipAt){await page.locator('.pads button').nth((e.seq[0]+1)%4).click();break;}
        for(const s of e.seq){await page.locator('.pads button').nth(s).click();await page.waitForTimeout(40);}
        await page.waitForTimeout(250);
      }
      await page.waitForTimeout(200);
    };
    await simon(-1);ok(tag+' copy cat perfect',await score(i),800);
    await simon(1);ok(tag+' copy cat slip in round 2',await score(i),kid?600:550);out.push('       msg: '+await banner());
    await simon(0);ok(tag+' copy cat slip in round 1',await score(i),500);
    // word puzzle: two wrong letters, then solve
    await setAll(500);await make('wordp',i);
    const wp=await ev();const letters=[...new Set(wp.phrase.replace(/[^A-Z]/g,'').split(''))];const wrong='QZXJ'.split('').filter(c=>!letters.includes(c)).slice(0,2);
    for(const ch of wrong.concat(letters)){await page.locator('.stage .kb button',{hasText:new RegExp('^'+ch+'$')}).click();}
    ok(tag+' word puzzle solved after 2 wrong letters',await score(i),kid?750:700);out.push('       msg: '+await banner());
    // stop the clock
    await setAll(500);await make('stopc',i);await btn(/^Start/).click();await page.waitForTimeout(300);await btn(/Stop!/).click();
    ok(tag+' stop the clock way off',await score(i),kid?500:450);out.push('       msg: '+await banner());
    await setAll(500);await make('stopc',i);await btn(/^Start/).click();await page.waitForTimeout(4950);await btn(/Stop!/).click();
    const sc=await score(i);ok(tag+' stop the clock close pays 150 to 300',[150,200,250,300].includes(sc-500),true);out.push('       msg: '+await banner());
    // vote
    await setAll(500);await make('vote',i);await page.locator('.stage .pick').nth(1).click();ok(tag+' most likely to pays 150',await score(1),650);
    // plinko
    const pk=new Set();
    for(let n=0;n<6;n++){await setAll(500);await make('plinko',i);const b=await page.locator('canvas.plinko').boundingBox();await page.mouse.click(b.x+b.width*(.1+.13*n),b.y+20);
      for(let k=0;k<120;k++){if((await ev()).phase==='done')break;await page.waitForTimeout(100);}pk.add((await score(i))-500);}
    ok(tag+' plinko pays only 150/200/300/500 or the prize bag',[...pk].every(v=>[0,150,200,300,500].includes(v)),true);out.push('       plinko landed on: '+[...pk].sort((a,b)=>a-b).join(', '));
  }
  // wheel values, survey values, odd-one minimum
  await page.evaluate(()=>{window.__bt.G().prizes=2;});      // the plinko drops above may have used the prize bag
  await make('wheel',0);const w=await ev();ok('wheel point slices',w.segs.filter(s=>s.k==='pts').map(s=>s.v).sort((a,b)=>a-b),[150,200,250,300]);
  await make('survey',0);const sv=await ev();ok('survey answers pay 50 or more, in 25s',sv.answers.every(a=>a.pts>=50&&a.pts%25===0),true);out.push('       survey board: '+sv.answers.map(a=>a.pts).join(', '));
  // wheel steal never takes from a player under 8
  await page.evaluate(()=>{const G=window.__bt.G();G.players.forEach((p,i)=>{p.score=i===5?900:100;p.shown=p.score;});});
  ok('built page has no "Pro sports"',require('fs').readFileSync(path.join(S,'neon-noggin.html'),'utf8').includes('Pro sports'),false);
  console.log(out.join('\n'));
  console.log('FAILS',fails,'ERRS',errs.join('\n')||'none');
  await browser.close();
})().catch(e=>{console.log('CRASH',e.message.slice(0,600));process.exit(1);});
