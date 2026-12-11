// the longest new party items must still fit their cards
const {open,setName,startShow,ALLRULES,audit}=require('./lib');
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++;};
(async()=>{
  const {browser,page,errs}=await open({});
  for(let i=0;i<6;i++)await setName(page,i,['Grandpa Joe','Hattie','Sullivan','Christopher','Mom','Theo'][i]);
  await page.selectOption('#page5',{index:0});
  await page.getByRole('button',{name:'Next'}).click();
  await page.evaluate(r=>window.__bt.rules(r),ALLRULES);
  await startShow(page);
  await page.evaluate(()=>window.__bt.fast());
  const plan=[['know','KNOWS',null,0],['vote','VOTES',null,0],['wyr','WYRS',null,0],['closest','CLOSEST',null,0],['duel','DUELS',null,0],
    ['challenge','CHALLENGES','big',0],['challenge','CHALLENGES','kid',5],['draw','DRAWS','big',0],['draw','DRAWS','kid',5],['wordp','WORDS','big',0],['wordp','WORDS','kid',5],['survey','SURVEYS',null,0]];
  for(const [type,list,sub,turn] of plan){
    const n=await page.evaluate(([list,sub])=>{const l=window.__bt.lists()[list];const a=sub?l[sub]:l;const len=x=>typeof x==='string'?x.length:x.q?x.q.length+x.answers.reduce((s,y)=>s+y[0].length,0):String(x[0]).length;
      window.__all=a.slice();window.__top=a.slice().sort((x,y)=>len(y)-len(x)).slice(0,4);return window.__top.length;},[list,sub]);
    let bad=[];
    for(let i=0;i<n;i++){
      const label=await page.evaluate(([list,sub,type,turn,i])=>{const l=window.__bt.lists()[list];const a=sub?l[sub]:l;const it=window.__top[i];a.length=0;a.push(it);
        try{localStorage.removeItem('bt-party');}catch(e){}
        window.__bt.G().phase="play";window.__bt.make(type,turn);a.length=0;window.__all.forEach(x=>a.push(x));
        return typeof it==='string'?it:it.q||it[0];},[list,sub,type,turn,i]);
      await page.waitForTimeout(120);
      // step through the opening screens of the card so the content itself is on show
      for(let k=0;k<3;k++){
        const a=await audit(page);if(a.issues.length||a.minfs<14)bad.push(label.slice(0,40)+' ['+k+'] '+a.issues.join('; ')+' min '+a.minfs);
        const got=await page.evaluate(()=>{const e=window.__bt.G().event;return e?e.type+':'+e.phase:'';});
        if(type==='wordp'){await page.evaluate(()=>{const e=window.__bt.G().event;e.phrase.replace(/ /g,'').split('').forEach(c=>e.got[c]=1);window.__bt.render();});await page.waitForTimeout(60);}
        else if(type==='survey'){await page.evaluate(()=>{const e=window.__bt.G().event;if(e.answers){e.answers.forEach(a=>a.open=true);window.__bt.render();}});await page.waitForTimeout(60);}
        else{const b=page.locator('.stage .btn:visible').first();if(await b.count()){await b.click().catch(()=>{});await page.waitForTimeout(150);}}
      }
      if(i===0)await page.screenshot({path:__dirname+'/shots/x-'+type+(sub||'')+'.png'});
    }
    ok(bad.length===0,type+(sub?' '+sub:'')+': longest '+n+' fit'+(bad.length?' -> '+bad.slice(0,3).join(' || '):''));
  }
  // truth or dare: longest of each
  for(const [list,sub,turn] of [['TRUTHS','big',0],['DARES','big',0],['TRUTHS','kid',5],['DARES','kid',5]]){
    const bad=[];
    for(let i=0;i<3;i++){
      await page.evaluate(([list,sub,turn,i])=>{const L=window.__bt.lists();const a=L[list][sub];const all=a.slice();const it=a.slice().sort((x,y)=>y.length-x.length)[i];a.length=0;a.push(it);
        try{localStorage.removeItem('bt-party');}catch(e){}window.__bt.G().phase="play";window.__bt.make('tod',turn);window.__keep=()=>{a.length=0;all.forEach(x=>a.push(x));};},[list,sub,turn,i]);
      await page.waitForTimeout(100);
      await page.locator('.stage .pick, .stage .btn',{hasText:list==='TRUTHS'?/truth/i:/dare/i}).first().click();await page.waitForTimeout(150);
      await page.evaluate(()=>window.__keep());
      const a=await audit(page);if(a.issues.length||a.minfs<14)bad.push(a.issues.join('; '));
      if(i===0)await page.screenshot({path:__dirname+'/shots/x-'+list+sub+'.png'});
    }
    ok(bad.length===0,list+' '+sub+': longest 3 fit '+bad.slice(0,2).join(' || '));
  }
  ok(errs.length===0,'no page errors '+errs.slice(0,3).join(' | '));
  await browser.close();console.log('FAILS '+fails);
})().catch(e=>{console.log('CRASH '+e.stack);process.exit(1);});
