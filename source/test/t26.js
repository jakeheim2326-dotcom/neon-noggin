// step 14A: sports-and-more avatars, New one button
const {open,setName,startShow,audit,S,ALLRULES}=require('./lib');const path=require('path');
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++;};
(async()=>{
  const {browser,page,errs}=await open({dsf:2});
  const shot=n=>page.screenshot({path:path.join(S,'test/shots','s14-'+n+'.png')});
  const fits=async m=>{const a=await audit(page);ok(a.issues.length===0&&a.minfs>=14,m+' fits, smallest text '+a.minfs+' '+a.issues.join(' | '));};
  const N=['Grandpa Jose','Mom','Benny','Hattie','Christopher','Theo'];
  for(let i=0;i<6;i++)await setName(page,i,N[i]);
  await page.selectOption('#page5',{index:0});
  // ---------- avatars ----------
  await page.locator('.tokbtn').first().click();await page.waitForTimeout(200);
  ok(await page.locator('.sheet.picker .seg.ptabs button').count()===2,'picker has two tabs');
  ok(await page.locator('.sheet.picker .row.chars button').count()===24,'first tab still shows the 24 characters');
  await fits('picker, characters tab');
  await page.locator('.sheet.picker .seg.ptabs button',{hasText:'Sports'}).click();await page.waitForTimeout(200);
  ok(await page.locator('.sheet.picker .row.chars button').count()===16,'second tab shows 16 new ones');
  const drawn=await page.evaluate(()=>[...document.querySelectorAll('.sheet.picker .row.chars button')].filter(b=>b.querySelector('svg.chr')&&b.querySelector('svg.chr').children.length>2).length);
  ok(drawn===16,'all 16 are drawn pictures ('+drawn+')');
  const three=await page.evaluate(()=>window.__bt.more().every(id=>{const a=window.__bt.chr(id,'idle'),b=window.__bt.chr(id,'happy'),c=window.__bt.chr(id,'sad');return a!==b&&b!==c&&a!==c;}));
  ok(three,'each has three different faces');
  await fits('picker, sports tab');await shot('picker');
  await page.locator('.sheet.picker .row.chars button[aria-label="Pick Football"]').click();await page.waitForTimeout(150);
  ok(await page.evaluate(()=>window.__bt.setup().players[0].ch)==='🏈','picking one saves it');
  await page.locator('.sheet.picker .btn',{hasText:'Done'}).click();
  await page.locator('.tokbtn').nth(1).click();await page.waitForTimeout(150);
  ok(await page.locator('.sheet.picker .row.chars button[aria-label="Pick Football"]').count()===0,'another player opens on the characters tab');
  await page.locator('.sheet.picker .seg.ptabs button',{hasText:'Sports'}).click();await page.waitForTimeout(150);
  ok(await page.locator('.sheet.picker .row.chars button[aria-label="Pick Football"]').isDisabled(),'a taken picture cannot be picked twice');
  await page.locator('.sheet.picker .row.chars button[aria-label="Pick Cheese"]').click();
  await page.locator('.sheet.picker .btn',{hasText:'Done'}).click();
  await page.locator('.tokbtn').first().click();await page.waitForTimeout(150);
  ok(await page.locator('.sheet.picker .row.chars button[aria-label="Pick Football"]').count()===1,'a player with a sports picture opens on that tab');
  await page.locator('.sheet.picker .btn',{hasText:'Done'}).click();
  await fits('setup with new pictures');
  await page.getByRole('button',{name:'Next'}).click();await page.getByRole('button',{name:/Quick/}).click();
  await startShow(page);await page.waitForTimeout(300);
  await page.evaluate(r=>window.__bt.rules(r),ALLRULES);
  ok((await page.evaluate(()=>window.__bt.G().players.map(p=>p.ch).slice(0,2).join(''))==='🏈🧀'),'the game starts with them');
  await page.evaluate(()=>{window.__bt.save();});await page.reload();await page.waitForFunction(()=>!!window.__bt,null,{timeout:8000}).catch(()=>console.log('NO __bt after reload; errs '+errs.join(' | ')));await page.waitForTimeout(700);
  ok((await page.evaluate(()=>window.__bt.G().players.map(p=>p.ch).slice(0,2).join(''))==='🏈🧀'),'they survive closing and reopening');
  await page.evaluate(r=>window.__bt.rules(r),ALLRULES);
  { // every new picture must survive a saved setup being read back at start-up
    const all=await page.evaluate(()=>window.__bt.more());let kept=0;
    const got=new Set();for(const g of [0,6,10]){
      const six=all.slice(g,g+6);
      await page.evaluate(six=>{const s=JSON.parse(localStorage.getItem('bt-setup'));s.players=s.players.slice(0,six.length);s.players.forEach((p,i)=>{p.ch=six[i];});localStorage.setItem('bt-setup',JSON.stringify(s));localStorage.removeItem('bt-game');},six);
      await page.reload();await page.waitForFunction(()=>!!window.__bt,null,{timeout:8000}).catch(()=>{});
      (await page.evaluate(six=>{const p=window.__bt&&window.__bt.setup().players;return p?six.filter((c,i)=>p[i]&&p[i].ch===c):[];},six)).forEach(c=>got.add(c));kept=got.size;
    }
    ok(kept===16,'all 16 are still there after a restart ('+kept+')');
    for(let i=0;i<6;i++)await setName(page,i,N[i]);
    await page.selectOption('#page5',{index:0});
    await page.getByRole('button',{name:'Next'}).click();await page.getByRole('button',{name:/Quick/}).click();
    await startShow(page);await page.waitForTimeout(300);
    await page.evaluate(r=>window.__bt.rules(r),ALLRULES);
  }
  // ---------- New one ----------
  const sig=()=>page.evaluate(()=>{const e=window.__bt.G().event;return JSON.stringify([e.type,e.text,e.word,e.q&&(e.q.q||e.q),e.a,e.b,e.phrase,e.answer,e.kind,e.choices,e.items,e.ans]);});
  const scores=()=>page.evaluate(()=>window.__bt.G().players.map(p=>p.score).join());
  const has=()=>page.locator('.shead .newb').count();
  const headOk=()=>page.evaluate(()=>{const h=document.querySelector('.shead');const n=h.querySelector('span:not([class])');const kids=[...h.children];const over=kids.some(k=>k.getBoundingClientRect().right>h.getBoundingClientRect().right+1);return !over&&n.scrollWidth<=n.clientWidth+1;});
  const prep={
    know:async()=>{},vote:async()=>{},wyr:async()=>{},closest:async()=>{},challenge:async()=>{},wordp:async()=>{},survey:async()=>{},picture:async()=>{},
    duel:async()=>{await page.locator('.stage .pick').first().click();},
    tod:async()=>{await page.locator('.stage .pick').first().click();},
    cat:async()=>{await page.locator('.stage .pick').nth(1).click();await page.waitForFunction(()=>{const e=window.__bt.G().event;return e&&e.phase==='q'&&e.q;},null,{timeout:8000});}
  };
  for(const turn of [0,5]){
    for(const t of Object.keys(prep)){
      await page.evaluate(([t,turn])=>{window.__bt.G().players.forEach(p=>{p.score=500;p.shown=500;});window.__bt.make(t,turn,'animals');},[t,turn]);
      await page.waitForTimeout(150);await prep[t]();await page.waitForTimeout(250);
      const type=await page.evaluate(()=>window.__bt.G().event.type);
      const n=await has();
      if(t==='picture'){ // only the guessable picture rounds can be swapped; a swap may land on a random round, where the button is rightly gone
        let made=0,bad=0,tries=0;
        while(made<4&&tries++<40){
          if(!await has()){await page.evaluate(turn=>window.__bt.make('picture',turn),turn);await page.waitForTimeout(200);continue;}
          const a=await sig(),k=await page.evaluate(()=>window.__bt.G().event.kind);if(['memory','count','odd'].includes(k))bad++;
          const s0=await scores();await page.locator('.shead .newb').click();await page.waitForTimeout(200);
          if(await sig()===a||await scores()!==s0)bad++;made++;
        }
        const au=await audit(page);
        ok(made===4&&bad===0&&au.issues.length===0&&await headOk(),'picture (player '+turn+'): 4 swaps on guessable rounds, each new, no points moved, header fits '+(bad?'BAD '+bad:'')+au.issues.join(' | '));
        continue;
      }
      if(!n){ok(false,t+' (player '+turn+'): New one button missing, event '+type+'/'+await page.evaluate(()=>window.__bt.G().event.phase));continue;}
      const a=await sig(),s0=await scores(),hk=await headOk();
      const au=await audit(page);
      let diff=0;const seen=new Set([a]);
      for(let k=0;k<4;k++){await page.locator('.shead .newb').waitFor({timeout:15000});await page.locator('.shead .newb').click();await page.waitForTimeout(t==='cat'?500:200);const b=await sig();if(!seen.has(b))diff++;seen.add(b);}
      await page.locator('.shead .newb').waitFor({timeout:15000}).catch(()=>{});const s1=await scores(),still=await has(),au2=await audit(page);
      ok(diff===4&&s0===s1&&still===1&&hk&&au.issues.length===0&&au2.issues.length===0&&au.minfs>=14,
        type+' (player '+turn+'): 4 taps gave 4 new ones, no points moved, header fits'+(diff!==4?' DIFF '+diff:'')+(s0!==s1?' SCORES '+s0+'>'+s1:'')+(hk?'':' HEAD')+' '+au.issues.concat(au2.issues).join(' | '));
      if(turn===0&&(t==='cat'||t==='wyr'||t==='tod'))await shot('new-'+t);
    }
  }
  // the button goes away once someone has answered
  await page.evaluate(()=>window.__bt.make('cat',0,'animals'));await prep.cat();
  await page.locator('.stage .opt').first().click();await page.waitForTimeout(300);
  ok(await has()===0,'trivia: gone once an answer is locked in');
  await page.evaluate(()=>window.__bt.make('wordp',0));await page.waitForTimeout(200);
  await page.locator('.stage .kb button, .stage .keys button, .stage .key').first().click().catch(()=>{});await page.waitForTimeout(200);
  ok(await page.evaluate(()=>{const e=window.__bt.G().event;return Object.keys(e.got).length+Object.keys(e.tried).length;})>0&&await has()===0,'word puzzle: gone after the first letter');
  await page.evaluate(()=>window.__bt.make('challenge',0));await page.waitForTimeout(200);
  await page.locator('.stage .btn',{hasText:'Start the clock'}).click();await page.waitForTimeout(200);
  ok(await has()===0,'challenge: gone once the clock starts');
  await page.evaluate(()=>window.__bt.make('hilo',0));await page.waitForTimeout(200);
  ok(await has()===0,'no button on games with nothing written to swap (Higher or lower)');
  // draw it: the secret word, during the peek and before the first line
  await page.evaluate(()=>window.__bt.make('draw',0));await page.waitForTimeout(200);
  ok(await has()===0,'draw it: no button while eyes are closed and no word is showing');
  await page.locator('.stage .btn',{hasText:'Show me'}).click();await page.waitForTimeout(300);
  let w0=await page.evaluate(()=>window.__bt.G().event.word);
  ok(await has()===1,'draw it: button shows with the secret word');await fits('draw it word');await shot('new-draw');
  await page.locator('.shead .newb').click();await page.waitForTimeout(300);
  let w1=await page.evaluate(()=>({w:window.__bt.G().event.word,p:window.__bt.G().event.phase}));
  ok(w1.w!==w0&&w1.p==='word','draw it: a new word, and the peek starts over ('+w0+' > '+w1.w+')');
  await page.waitForFunction(()=>window.__bt.G().event.phase==='run',null,{timeout:9000});await page.waitForTimeout(200);
  ok(await has()===1,'draw it: still there before the first line');
  await page.locator('.shead .newb').click();await page.waitForTimeout(300);
  let w2=await page.evaluate(()=>({w:window.__bt.G().event.word,p:window.__bt.G().event.phase}));
  ok(w2.w!==w1.w&&w2.p==='word','draw it: swapping then goes back to the peek');
  await page.waitForFunction(()=>window.__bt.G().event.phase==='run',null,{timeout:9000});await page.waitForTimeout(200);
  const box=await page.locator('.stage canvas').first().boundingBox();
  await page.mouse.move(box.x+30,box.y+30);await page.mouse.down();await page.mouse.move(box.x+90,box.y+70,{steps:5});await page.mouse.up();await page.waitForTimeout(200);
  await page.evaluate(()=>window.__bt.render());await page.waitForTimeout(150);
  ok(await page.evaluate(()=>window.__bt.G().event.strokes.length)>0&&await has()===0,'draw it: gone once drawing has started');
  // the old flag still works for a wrong answer
  await page.evaluate(()=>window.__bt.make('cat',1,'food'));await prep.cat();
  ok(await page.locator('.stage .flagb').count()===1,'the flag for a wrong answer is still there on trivia');
  console.log('FAILS',fails,'ERRS',errs.join(' | ')||'none');await browser.close();
})().catch(e=>{console.log('CRASH '+e.stack);process.exit(1);});
