// 1B: sound and music checks. Nobody can hear this browser, so it measures instead.
const {open,audit,S,setName}=require('./lib');const path=require('path');
const peakFor=(page,ms)=>page.evaluate(ms=>new Promise(res=>{
  const a=window.__bt.audio();const an=a.ac.createAnalyser();an.fftSize=2048;a.out.connect(an);
  const buf=new Float32Array(2048);let peak=0,sum=0,n=0;const t0=performance.now();
  const iv=setInterval(()=>{an.getFloatTimeDomainData(buf);for(let i=0;i<buf.length;i++){const v=Math.abs(buf[i]);if(v>peak)peak=v;sum+=v*v;n++;}
    if(performance.now()-t0>ms){clearInterval(iv);a.out.disconnect(an);res({peak:+peak.toFixed(3),rms:+Math.sqrt(sum/n).toFixed(4)});}},15);
}),ms);
(async()=>{
  const {browser,page,errs}=await open({});
  const A=()=>page.evaluate(()=>{const a=window.__bt.audio();return {ac:!!a.ac,state:a.ac&&a.ac.state,timer:!!a.mus.timer,mode:a.mus.mode,count:a.mus.count,gain:a.musbus&&+a.musbus.gain.value.toFixed(3),opts:JSON.stringify(a.opts)};});
  console.log('before any tap     ',JSON.stringify(await A()));
  await page.locator('.sethead .iconbtn').click();
  await page.waitForTimeout(1200);
  console.log('after first tap    ',JSON.stringify(await A()));
  await page.screenshot({path:path.join(S,'test/shots/80-menu.png')});
  const a0=await audit(page);console.log('menu audit',a0.minfs,a0.issues.join(' | '));
  // music switch: Quiet -> Loud -> Off -> Quiet
  for(let i=0;i<3;i++){
    await page.getByRole('button',{name:/^Music/}).click();await page.waitForTimeout(700);
    const a=await A();console.log('music tap',i+1,(await page.getByRole('button',{name:/^Music/}).innerText()).replace(/\n/g,' '),JSON.stringify(a),'saved',await page.evaluate(()=>localStorage.getItem('bt-opts')));
    if(i===0){console.log('  LOUD lobby level  ',JSON.stringify(await peakFor(page,5000)));
      await page.evaluate(()=>{const s=window.__bt.audio().sfx;s.win();});
      console.log('  LOUD + winner fanfare + clapping',JSON.stringify(await peakFor(page,3500)));
      await page.evaluate(()=>{const s=window.__bt.audio().sfx;s.good();s.coin();s.sting();});
      console.log('  LOUD + 3 effects at once',JSON.stringify(await peakFor(page,1500)));}
    if(i===1){const c1=(await A()).count;await page.waitForTimeout(600);console.log('  OFF: still writing notes?',(await A()).count!==c1,JSON.stringify(await peakFor(page,1200)));}
  }
  console.log('QUIET lobby level  ',JSON.stringify(await peakFor(page,4000)));
  // sound effects switch
  await page.getByRole('button',{name:/^Sound effects/}).click();await page.waitForTimeout(300);
  console.log('effects off, music still on:',JSON.stringify(await A()));
  await page.getByRole('button',{name:/^Music/}).click();await page.getByRole('button',{name:/^Music/}).click();await page.waitForTimeout(600);
  await page.evaluate(()=>{const s=window.__bt.audio().sfx;s.win();s.good();s.bad();});
  console.log('both off, effects fired -> level',JSON.stringify(await peakFor(page,1500)));
  await page.getByRole('button',{name:/^Sound effects/}).click();await page.getByRole('button',{name:/^Music/}).click();
  await page.getByRole('button',{name:'Close'}).click();
  // settings survive a reload
  await page.reload();await page.waitForTimeout(500);
  console.log('after reload       ',JSON.stringify(await A()));
  // modes through a game
  await page.getByRole('button',{name:'Next'}).click();
  await require('./lib').startShow(page);await page.waitForTimeout(400);
  console.log('pass screen        ',JSON.stringify(await A()));
  const modes={};
  for(const t of ['trivia','simon','stopc','challenge','draw','speed','wheel','survey']){
    await page.evaluate(t=>{window.__bt.fast();window.__bt.make(t);},t);await page.waitForTimeout(250);
    const seen=new Set();
    for(let k=0;k<40;k++){
      const s=await page.evaluate(()=>{const g=window.__bt.G();return (g.event?g.event.phase:'-')+'>'+window.__bt.audio().mus.mode;});seen.add(s);
      const b=page.locator('.stage .btn').first();
      if(await b.count()&&await b.isEnabled().catch(()=>false))await b.click({timeout:500}).catch(()=>{});
      await page.waitForTimeout(120);
    }
    modes[t]=[...seen].join(' ');
  }
  console.log(JSON.stringify(modes,null,1));
  await page.evaluate(()=>window.__bt.end());await page.waitForTimeout(600);
  console.log('winner screen      ',JSON.stringify(await A()));
  // page hidden -> audio paused
  await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'));});await page.waitForTimeout(300);
  console.log('page hidden        ',JSON.stringify(await A()));
  await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>false});document.dispatchEvent(new Event('visibilitychange'));});await page.waitForTimeout(300);
  console.log('page back          ',JSON.stringify(await A()));
  console.log('ERRORS',errs.length,errs.slice(0,5).join('\n'));
  await browser.close();
})().catch(e=>{console.log('FAIL',e.message);process.exit(1);});
