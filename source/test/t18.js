// the app version: served over plain local HTTP from a sub-folder (like its real home), no Claude around it
const {chromium}=require('playwright');const {spawn}=require('child_process');const fs=require('fs');const path=require('path');const os=require('os');
const {audit}=require('./lib');
const S=path.resolve(__dirname,'..');
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++;};
(async()=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'nnapp-'));
  fs.symlinkSync(path.join(S,'app'),path.join(root,'neon-noggin'));
  const port=8200+Math.floor(Math.random()*500);
  const srv=spawn('python3',['-m','http.server',String(port),'--bind','127.0.0.1','--directory',root],{stdio:'ignore'});
  await new Promise(r=>setTimeout(r,900));
  const base='http://localhost:'+port+'/neon-noggin/';
  const browser=await chromium.launch();
  const ctx=await browser.newContext({viewport:{width:800,height:360},hasTouch:true});
  const page=await ctx.newPage();
  const errs=[],reqs=[];
  page.on('pageerror',e=>errs.push('PAGEERR '+e.message));
  page.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE '+m.text());});
  page.on('request',r=>reqs.push(r.url()));
  await page.goto(base);
  await page.waitForFunction(()=>document.fonts&&document.fonts.status==='loaded');
  await page.waitForTimeout(400);
  ok(await page.title()==='Couch Clash','title');
  ok(await page.evaluate(()=>typeof window.claude==='undefined'),'no Claude on the page');
  ok(reqs.every(u=>u.startsWith('http://localhost:')),'nothing is fetched from another site: '+reqs.filter(u=>!u.startsWith('http://localhost:')).slice(0,3).join(' '));
  ok(await page.evaluate(()=>document.fonts.check('16px "Russo One"')&&document.fonts.check('600 16px Inter')),'both fonts load from the app folder');
  const fam=await page.evaluate(()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family.replace(/"/g,'')).sort().join(','));
  ok(/Inter/.test(fam)&&/Russo One/.test(fam),'loaded faces: '+fam);
  // manifest
  const man=await page.evaluate(async()=>{const l=document.querySelector('link[rel=manifest]');const r=await fetch(l.href);const m=await r.json();const ic=[];for(const i of m.icons){const x=await fetch(new URL(i.src,l.href));ic.push(x.status+' '+x.headers.get('content-type')+' '+i.sizes+' '+i.purpose);}return {m,ic};});
  ok(man.m.display==='fullscreen'&&man.m.orientation==='landscape','manifest: full screen, sideways');
  ok(man.m.name==='Couch Clash'&&man.m.start_url==='./'&&man.m.scope==='./','manifest: name and start');
  ok(man.ic.length===3&&man.ic.every(x=>/^200 image\/png/.test(x)),'icons: '+man.ic.join(' | '));
  ok(man.ic.some(x=>/512x512 any/.test(x))&&man.ic.some(x=>/maskable/.test(x))&&man.ic.some(x=>/192x192/.test(x)),'icons cover 192, 512 and maskable');
  // service worker
  const sw=await page.evaluate(async()=>{const r=await navigator.serviceWorker.ready;return {scope:r.scope,active:!!r.active};});
  ok(sw.active&&sw.scope===base,'service worker active for '+sw.scope);
  await page.waitForTimeout(600);
  const cached=await page.evaluate(async()=>{const ks=await caches.keys();const c=await caches.open(ks[0]);return {ks,urls:(await c.keys()).map(r=>r.url)};});
  ok(cached.ks.length===1&&cached.urls.length>=8,'saved for offline: '+cached.urls.length+' files in '+cached.ks[0]);
  await page.reload();await page.waitForTimeout(500);
  ok(await page.evaluate(()=>!!navigator.serviceWorker.controller),'the saved copy is in charge after a reload');
  // installability
  const cdp=await ctx.newCDPSession(page);
  try{const r=await cdp.send('Page.getInstallabilityErrors');ok(r.installabilityErrors.length===0,'browser says it can be installed '+JSON.stringify(r.installabilityErrors).slice(0,200));}catch(e){console.log('note installability check not available: '+e.message.slice(0,80));}
  // offline
  await ctx.setOffline(true);
  await page.reload();
  await page.waitForFunction(()=>document.fonts&&document.fonts.status==='loaded');
  await page.waitForTimeout(500);
  ok(await page.locator('#st .setup, #st .logo').count()>0,'opens with no connection');
  ok(await page.evaluate(()=>document.fonts.check('16px "Russo One"')&&document.fonts.check('600 16px Inter')),'fonts still there with no connection');
  let a=await audit(page);ok(a.issues.length===0&&a.minfs>=14,'setup layout clean offline, smallest text '+a.minfs+' '+a.issues.join('; '));
  // play offline
  for(let i=0;i<6;i++){await page.locator('#pname'+i).click();await page.keyboard.type(['Ann','Bo','Cy','Di','Ed','Flo'][i]);await page.keyboard.press('Enter');}
  for(let i=0;i<5;i++)await page.selectOption('#page'+i,{index:Math.min(i,3)});
  await page.getByRole('button',{name:'Next'}).click();
  await page.waitForTimeout(200);
  const status=await page.evaluate(()=>window.__bt.status());
  ok(/^Built-in questions: \d+ you have not seen yet$/.test(status),'status line: '+status);
  ok(await page.evaluate(()=>window.__bt.aiOff()),'live writer is off outside Claude');
  await page.evaluate(()=>window.__bt.rules({walk:9,trivia:9,nobrainer:9,bet:9,tod:9,wheel:9,challenge:9,duel:9,draw:9,speed:9,plinko:9,know:9,vote:9,hilo:9,wordp:9,simon:9,stopc:9,wyr:9,closest:9,survey:9,picture:9,pairs:9,don:9,ttt:9}));
  await page.getByRole('button',{name:/start the show/i}).click();await page.waitForTimeout(200);
  const sk=page.locator('.sheet.guide .btn',{hasText:'Skip'});if(await sk.count())await sk.click();
  await page.evaluate(()=>window.__bt.fast());
  // one trivia question for every age group, offline, from the built-in set
  const cats=["movies","toons","heroes","music","vgames","games","sports","animals","sci","space","world","usa","history","food","riddles","life"];
  let got=0,withFact=0,bad=[];
  for(let pi=0;pi<5;pi++)for(const c of cats){
    await page.evaluate(([pi,c])=>{window.__bt.make('cat',pi,c);},[pi,c]);
    await page.locator('.stage .pick').nth(1).click();
    await page.waitForTimeout(40);
    const q=await page.evaluate(()=>{const e=window.__bt.G().event;return e&&e.q?{q:e.q.q,n:e.q.choices.length,has:e.q.choices.indexOf(e.q.answer)>=0,f:e.q.fact}:null;});
    if(q&&q.n===4&&q.has){got++;if(q.f)withFact++;}else bad.push(pi+':'+c+':'+JSON.stringify(q));
    if(pi===2&&c==='sci'){a=await audit(page);ok(a.issues.length===0&&a.minfs>=14,'question card clean offline '+a.issues.join('; '));await page.screenshot({path:path.join(__dirname,'shots','app-question.png')});}
  }
  ok(got===80,'a question for all 5 age groups x 16 categories offline: '+got+'/80 '+bad.slice(0,3).join(' '));
  console.log('note questions with a fun fact: '+withFact+'/60');
  // saved game survives a reload offline
  await page.evaluate(()=>{window.__bt.next();});await page.waitForTimeout(200);
  await page.evaluate(()=>window.__bt.save());
  await page.reload();await page.waitForTimeout(600);
  ok(await page.evaluate(()=>window.__bt.G().phase==='play'),'the game in progress comes back after closing and reopening offline');
  // portrait shows the turn-sideways screen
  await page.setViewportSize({width:360,height:800});await page.waitForTimeout(300);
  ok(await page.evaluate(()=>!document.getElementById('rot').hidden),'held upright it asks to turn sideways');
  await page.setViewportSize({width:915,height:412});await page.waitForTimeout(300);
  a=await audit(page);ok(a.issues.length===0,'clean on a Galaxy-size screen (915x412) '+a.issues.join('; '));
  await page.screenshot({path:path.join(__dirname,'shots','app-915.png')});
  ok(errs.length===0,'no page errors '+errs.slice(0,3).join(' | '));
  await ctx.setOffline(false);
  await browser.close();srv.kill();
  console.log('FAILS '+fails);
})().catch(e=>{console.log('CRASH '+e.stack);process.exit(1);});
