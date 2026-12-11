// step 13: four age groups, difficulty per player
const {open,setName,startShow,audit,S,ALLRULES}=require('./lib');const path=require('path');
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++;};
const NAMES=['Drew','Mom','Benny','Hattie','Grandpa Joe','Theo'];
(async()=>{
  // a phone that still has the old five groups saved, with one player in the old 10 to 12 group and a game in progress
  const old={rounds:8,final:true,prizes:2,players:[{ch:'e_crown',band:'k5',name:'Drew'},{ch:'e_bolt',band:'k4',name:'Mom'},{ch:'e_star',band:'k3',name:'Benny'},{ch:'e_diamond',band:'k2',name:'Hattie'},{ch:'e_heart',band:'k1',name:'Theo'}]};
  const {browser,page,errs}=await open({dsf:2,init:`try{if(!sessionStorage.getItem('once')){sessionStorage.setItem('once','1');localStorage.setItem('bt-setup',${JSON.stringify(JSON.stringify(old))});}}catch(e){}`});
  const shot=n=>page.screenshot({path:path.join(S,'test/shots','s13-'+n+'.png')});
  const fits=async m=>{const a=await audit(page);ok(a.issues.length===0&&a.minfs>=14,m+' fits, smallest text '+a.minfs+' '+a.issues.join(' | '));};
  let R=await page.evaluate(()=>({labels:[...document.querySelector('#page0').options].map(o=>o.textContent),picked:[0,1,2,3,4].map(i=>document.querySelector('#page'+i).selectedOptions[0].textContent),bands:window.__bt.setup().players.map(p=>p.band)}));
  ok(JSON.stringify(R.labels)===JSON.stringify(['10 and under','11 to 17','18 to 29','30 and older']),'four age choices: '+R.labels.join(' / '));
  ok(JSON.stringify(R.picked)===JSON.stringify(['30 and older','18 to 29','11 to 17','11 to 17','10 and under']),'saved players land in the right new groups: '+R.picked.join(', '));
  ok(R.bands.join()==='k5,k4,k3,k3,k1','the old 10 to 12 player moved into 11 to 17');
  // ---------- difficulty screen ----------
  ok(await page.locator('.setfoot .btn',{hasText:'Difficulty'}).count()===1,'setup has a Difficulty button');
  await fits('setup with the Difficulty button');await shot('setup');
  await page.locator('.setfoot .btn',{hasText:'Difficulty'}).click();await page.waitForTimeout(250);
  ok(await page.locator('.sheet.skill .skrow').count()===5,'one row per player');
  ok((await page.locator('.sheet.skill .seg button.on').allTextContents()).join()==='Normal,Normal,Normal,Normal,Normal','everyone starts on Normal');
  ok(/Theo/.test(await page.locator('.skrow').nth(4).textContent())&&/10 and under/.test(await page.locator('.skrow').nth(4).textContent()),'rows show the name and age group');
  await fits('difficulty screen, 5 players');
  await page.locator('.skrow').nth(4).locator('.seg button',{hasText:'Harder'}).click();
  await page.locator('.skrow').nth(0).locator('.seg button',{hasText:'Easier'}).click();await page.waitForTimeout(150);
  ok((await page.locator('.sheet.skill .seg button.on').allTextContents()).join()==='Easier,Normal,Normal,Normal,Harder','taps change it');
  ok(JSON.parse(await page.evaluate(()=>localStorage.getItem('bt-setup'))).players.map(p=>p.skill||0).join()==='-1,0,0,0,1','kept on the phone');
  await shot('difficulty');
  await page.locator('.sheet.skill .btn',{hasText:'Done'}).click();await page.waitForTimeout(200);
  ok(await page.locator('.sheet.skill').count()===0&&/Difficulty ✓/.test(await page.locator('.setfoot').textContent()),'Done closes it; the button shows a check when someone is not on Normal');
  // six players, longest name
  await page.locator('.padd, .prow.add, button[aria-label*="Add"]').first().click().catch(()=>{});
  await page.waitForTimeout(200);
  const n6=await page.evaluate(()=>window.__bt.setup().players.length);
  if(n6===6){await setName(page,5,'Grandpa Joseph');}
  await page.locator('.setfoot .btn',{hasText:'Difficulty'}).click();await page.waitForTimeout(250);
  ok(await page.locator('.skrow').count()===n6,n6+' rows with '+n6+' players');
  await fits('difficulty screen, '+n6+' players');await shot('difficulty-6');
  const cut=await page.evaluate(()=>[...document.querySelectorAll('.skrow .seg button')].filter(b=>b.scrollWidth>b.clientWidth+1).length);
  ok(cut===0,'no button label is cut off');
  await page.locator('.sheet.skill .btn',{hasText:'Done'}).click();
  // ---------- the ladder ----------
  await page.getByRole('button',{name:'Next'}).click();await page.getByRole('button',{name:/Quick/}).click();
  await startShow(page);await page.waitForTimeout(300);
  await page.evaluate(r=>{window.__bt.fast();window.__bt.rules(r);},ALLRULES);
  R=await page.evaluate(()=>{const g=window.__bt.G();return g.players.map(p=>p.age+':'+(p.skill||0)).join(' ');});
  ok(/^40:-1 24:0 14:0 14:0 8:1/.test(R),'players start the game with their age and setting: '+R);
  R=await page.evaluate(()=>{const B=window.__bt.bank(),h=window.__bt,bad=[];
    const q=(list,c)=>[].concat(...list.map(x=>B[x[0]][c][x[1]].map(r=>r[0]))).join('|');
    const want={
      k1:{'-1':{easy:[['k1','easy']],medium:[['k1','medium']],hard:[['k1','hard']]},'0':{easy:[['k1','medium']],medium:[['k1','hard']],hard:[['k2','easy']]},'1':{easy:[['k1','hard']],medium:[['k2','easy']],hard:[['k2','medium']]}},
      k3:{'-1':{easy:[['k2','medium']],medium:[['k2','hard'],['k3','easy']],hard:[['k3','medium']]},'0':{easy:[['k2','hard'],['k3','easy']],medium:[['k3','medium']],hard:[['k3','hard']]},'1':{easy:[['k3','medium']],medium:[['k3','hard']],hard:[['k3','hard']]}},
      k4:{'-1':{easy:[['k4','easy']],medium:[['k4','easy']],hard:[['k4','medium']]},'0':{easy:[['k4','easy']],medium:[['k4','medium']],hard:[['k4','hard']]},'1':{easy:[['k4','medium']],medium:[['k4','hard']],hard:[['k4','hard']]}},
      k5:{'-1':{easy:[['k5','easy']],medium:[['k5','easy']],hard:[['k5','medium']]},'0':{easy:[['k5','easy']],medium:[['k5','medium']],hard:[['k5','hard']]},'1':{easy:[['k5','medium']],medium:[['k5','hard']],hard:[['k5','hard']]}}};
    let n=0;for(const k in want)for(const s in want[k])for(const d in want[k][s])for(const c of Object.keys(B.k1)){n++;if(h.bankRows(k,c,d,Number(s)).join('|')!==q(want[k][s][d],c))bad.push(k+s+d+c);}
    return {n,bad:bad.slice(0,6)};});
  ok(R.bad.length===0,'every group, setting, level and category draws from the planned sets ('+R.n+' combinations) '+R.bad.join(','));
  // what is really asked follows whoever is up
  R=await page.evaluate(()=>{const B=window.__bt.bank(),h=window.__bt,g=h.G(),o={};
    const from=(q,k,d,c)=>!!q&&B[k][c][d].some(r=>r[0]===q.q);
    const run=(turn,key,tests)=>{g.turn=turn;let okN=0,n=0;for(const c of ['sci','world','history','animals','food','music'])for(const t of tests){n++;const q=h.take(key,c,t[0]);if(t[1].some(s=>from(q,s[0],s[1],c)))okN++;}return okN+'/'+n;};
    o.finnHarder=run(4,'k1',[['easy',[['k1','hard']]],['medium',[['k2','easy']]],['hard',[['k2','medium']]]]);
    o.jakeEasier=run(0,'k5',[['easy',[['k5','easy']]],['medium',[['k5','easy']]],['hard',[['k5','medium']]]]);
    o.momNormal=run(1,'k4',[['easy',[['k4','easy']]],['medium',[['k4','medium']]],['hard',[['k4','hard']]]]);
    o.sullyNormal=run(2,'k3',[['easy',[['k2','hard'],['k3','easy']]],['medium',[['k3','medium']]],['hard',[['k3','hard']]]]);
    g.players[4].skill=-1;o.finnEasier=run(4,'k1',[['easy',[['k1','easy']]],['medium',[['k1','medium']]],['hard',[['k1','hard']]]]);
    g.players[4].skill=0;o.finnNormal=run(4,'k1',[['easy',[['k1','medium']]],['medium',[['k1','hard']]],['hard',[['k2','easy']]]]);
    g.players[4].skill=1;return o;});
  for(const k in R)ok(R[k]==='18/18','questions asked match the setting: '+k+' '+R[k]);
  // a real trivia turn for the Harder kid, and the count line
  R=await page.evaluate(()=>{const g=window.__bt.G();g.players[4].score=300;window.__bt.make('cat',4,'animals');return window.__bt.status();});
  ok(/Built-in questions: \d+ you have not seen yet/.test(R),'question count still shows: '+R);
  ok(!/costs half/i.test(await page.locator('.stage').textContent()),'10 and under still never loses points');
  await page.locator('.stage .btn, .stage .pick',{hasText:'300'}).first().click();await page.waitForTimeout(400);
  R=await page.evaluate(()=>{const g=window.__bt.G(),B=window.__bt.bank(),e=g.event;return {q:e.q&&e.q.q,from:e.q?B.k2.animals.medium.some(r=>r[0]===e.q.q):false,asked:e.asked};});
  ok(R.from,'Theo on Harder picks 300 and gets a question from the 10 to 12 medium set: '+R.q);
  await fits('the question on screen');
  // resume keeps the setting
  await page.evaluate(()=>{const g=window.__bt.G();g.event=null;g.step='ready';window.__bt.dealNow();window.__bt.save();});
  await page.reload();await page.waitForTimeout(700);
  R=await page.evaluate(()=>window.__bt.G().players.map(p=>p.age+':'+(p.skill||0)).join(' '));
  ok(/^40:-1 24:0 14:0 14:0 8:1/.test(R),'age and setting survive closing and reopening: '+R);
  // a saved game from before the change: the old 10 to 12 player (age 10) lands in 11 to 17
  R=await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('bt-game'));s.G.players[3].age=10;s.G.players[2].age=15;s.G.players[4].age=6;delete s.G.players[4].skill;localStorage.setItem('bt-game',JSON.stringify(s));return true;});
  await page.reload();await page.waitForTimeout(700);
  R=await page.evaluate(()=>window.__bt.G().players.map(p=>p.age+':'+(p.skill||0)).join(' '));
  ok(/^40:-1 24:0 15:0 14:0 6:0/.test(R),'an older saved game opens with the 10 to 12 player moved up: '+R);
  console.log('FAILS',fails,'ERRS',errs.join(' | ')||'none');await browser.close();
})();
