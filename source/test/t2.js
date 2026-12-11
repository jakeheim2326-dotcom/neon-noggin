const {open,audit,S,setName}=require('./lib');const path=require('path');const fs=require('fs');
const types=(process.argv[2]||'cat,nobrainer,bet,free,tod,wheel,plinko,challenge,duel,draw,speed,know,vote,hilo,wordp,simon,stopc,wyr,closest,survey,picture,mystery,power,pairs,don,ttt').split(',');
const turnArg=process.argv[3]?Number(process.argv[3]):0, tag=process.argv[4]||'';
(async()=>{
  const {browser,page,errs}=await open({dsf:1});
  for(let i=0;i<6;i++)await setName(page,i,['Drew','Mom','Benny','Hattie','Grandpa Joe','Theo'][i]);
  await page.selectOption('#page5',{index:0});
  await page.getByRole('button',{name:'Next'}).click();
  await require('./lib').startShow(page);
  await page.evaluate(()=>window.__bt.fast());
  const log=[];
  for(const t of types){
    const reps=t==='picture'?8:t==='speed'?4:t==='mystery'?1:1;
    for(let r=0;r<reps;r++){
      await page.evaluate(([t,turn])=>window.__bt.make(t,turn),[t,turnArg]);
      let step=0, lastSig='';
      for(;step<30;step++){
        await page.waitForTimeout(260);
        const info=await page.evaluate(()=>{const e=window.__bt.G().event;return e?{type:e.type,phase:e.phase,kind:e.kind,mode:e.mode,seq:e.seq,idx:e.idx,over:e.over,input:(e.input||[]).length}:null;});
        if(!info)break;
        const sig=JSON.stringify([info.type,info.phase,info.kind,info.mode,info.over])+(await page.evaluate(()=>(document.querySelector('.stage .rules')?'R':'')+(document.querySelector('.ready3')?'C':'')))+(await page.evaluate(()=>!!document.querySelector('.kbd')))+ (await page.locator('.stage .banner').count());
        if(sig!==lastSig){
          lastSig=sig;
          const name=(tag||'')+t+(reps>1?'-'+(info.kind||info.mode||r):'')+'-'+String(step).padStart(2,'0')+'-'+(info.phase||'')+(await page.evaluate(()=>document.querySelector('.stage .rules')?'-rules':''))+'.png';
          await page.screenshot({path:path.join(S,'test/shots',name)});
          const a=await audit(page);
          log.push(name+' minfs '+a.minfs+' '+a.issues.join(' | '));
        }
        // act
        if(await page.locator('.kbd').count()){for(const ch of 'PHONE')await page.locator('.kbd-row button',{hasText:new RegExp('^'+ch+'$')}).click();await page.screenshot({path:path.join(S,'test/shots',(tag||'')+'kbd-'+step+'.png')});const a=await audit(page);log.push('kbd minfs '+a.minfs+' '+a.issues.join(' | '));await page.locator('.kbd .btn',{hasText:'Guess'}).click();continue;}
        const nextBtn=page.locator('.stage .btn',{hasText:/^(Next player|Go again|See the winner|Halftime|Final wager|Tiebreaker|Back to the game|First question|Start the betting)$/});
        if(await nextBtn.count())break;
        if(await page.locator('.stage .rules').count()){await page.locator('.stage .btn',{hasText:/^Got it$/}).click();continue;}
        if(info.type==='simon'&&info.phase==='input'){await page.locator('.pads button').nth(info.seq[info.input]).click();continue;}
        if(info.type==='picture'&&info.kind==='odd'&&info.phase==='run'){await page.locator('.oddgrid button').nth(info.idx).click();continue;}
        if(info.type==='draw'&&info.phase==='run'){const b=await page.locator('canvas.pad').boundingBox();await page.mouse.move(b.x+60,b.y+60);await page.mouse.down();for(let k=0;k<20;k++)await page.mouse.move(b.x+60+k*10,b.y+60+Math.sin(k/2)*40+k*4);await page.mouse.up();await page.screenshot({path:path.join(S,'test/shots',(tag||'')+'draw-drawn.png')});await page.locator('.stage .btn',{hasText:'Got it!'}).click();continue;}
        if(info.type==='plinko'&&info.phase==='aim'){const b=await page.locator('canvas.plinko').boundingBox();await page.mouse.click(b.x+b.width*.45,b.y+20);continue;}
        const primary=page.locator('.stage .foot .btn:not(.ghost):not([disabled])');
        if(await primary.count()){await primary.last().click();continue;}
        const pick=page.locator('.stage .pick:not([disabled])');
        if(await pick.count()){await pick.first().click();continue;}
        const opt=page.locator('.stage .opt:not([disabled])');
        if(await opt.count()){await opt.first().click();continue;}
        const kb=page.locator('.stage .kb button:not([disabled])');
        if(await kb.count()){await kb.first().click();continue;}
        const any=page.locator('.stage .sbody button:not([disabled])');
        if(await any.count()){await any.first().click();continue;}
      }
      // finish the card
      await page.evaluate(()=>{const b=[...document.querySelectorAll('.stage .btn')].find(x=>/^(Next player|Go again|See the winner|Halftime|Final wager|Tiebreaker|Back to the game|First question|Start the betting)$/.test(x.textContent));if(b)b.click();});
      await page.waitForTimeout(200);
    }
  }
  fs.writeFileSync(path.join(S,'test/log-'+(tag||'a')+'.txt'),log.join('\n')+'\nERRS '+(errs.join('\n')||'none')+'\n');
  console.log(log.filter(l=>/OVERFLOW|OFFSTAGE|SMALL/.test(l)).join('\n'));
  console.log('shots',log.length,'ERRS',errs.join('\n')||'none');
  await browser.close();
})();
