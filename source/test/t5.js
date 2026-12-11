// stress: longest allowed question, final wager, 2 players, touch drawing
const {open,audit,S,setName}=require('./lib');const path=require('path');
(async()=>{
  const {browser,page,errs}=await open({dsf:1,touch:true});
  const shot=async n=>{await page.waitForTimeout(300);await page.screenshot({path:path.join(S,'test/shots',n+'.png')});const a=await audit(page);console.log(n,'minfs',a.minfs,a.issues.join(' | '));};
  for(let i=0;i<6;i++)await setName(page,i,['Drew','Mom','Benny','Hattie','Grandpa Joe','Christopher12'.slice(0,12)][i]);
  await page.getByRole('button',{name:'Next'}).click();
  await require('./lib').startShow(page);
  await page.evaluate(()=>window.__bt.fast());
  const longQ={q:"Which planet in our solar system has the most confirmed moons orbiting it, according to astronomers today?",answer:"Saturn, the ringed gas giant",choices:["Saturn, the ringed gas giant","Jupiter, the largest of them all","Neptune, the far blue ice giant","Uranus, the one tipped on its side"],fact:"Saturn passed Jupiter in 2023 and now has well over one hundred confirmed moons, with more being found by telescope surveys every year.",e:""};
  await page.evaluate(q=>{window.__bt.make('cat',0,'sci');const e=window.__bt.G().event;e.phase='q';e.q=q;e.worth=300;e.diff='hard';e.locked=null;e.picked=null;e.spoken=true;window.__bt.render();},longQ);
  await shot('40-long-q');
  await page.locator('.stage .opt').nth(1).click();await page.waitForTimeout(400);await shot('41-long-result');
  // 3 in a row bonus line
  await page.evaluate(q=>{window.__bt.make('cat',0,'sci');const g=window.__bt.G();g.players[0].streak=2;const e=g.event;e.phase='q';e.q=q;e.worth=300;e.diff='hard';e.locked=null;e.picked=null;e.spoken=true;window.__bt.render();},longQ);
  await page.locator('.stage .opt').nth(0).click();await page.waitForTimeout(500);await shot('42-long-right-streak');
  // final wager
  await page.evaluate(()=>{const g=window.__bt.G();g.round=g.rounds;g.turn=g.players.length-1;g.event=null;window.__bt.render();});
  await page.evaluate(()=>{const b=[...document.querySelectorAll('.btn')].find(x=>/flip/i.test(x.textContent));});
  await page.evaluate(()=>window.__bt.finalNow());
  await shot('43-final-intro');
  await page.locator('.stage .btn',{hasText:'Let’s go'}).click();await shot('44-final-bet');
  await page.locator('.stage .pick').last().click();await page.waitForTimeout(300);await shot('45-final-q');
  // touch drawing
  await page.evaluate(()=>{const g=window.__bt.G();g.final=null;window.__bt.make('draw',0);});
  await page.locator('.stage .btn',{hasText:'Show me'}).click();
  await page.waitForFunction(()=>window.__bt.G().event.phase==='run');
  await page.waitForTimeout(200);
  const b=await page.locator('canvas.pad').boundingBox();
  const cdp=await page.context().newCDPSession(page);
  const pts=[];for(let k=0;k<24;k++)pts.push([b.x+40+k*11,b.y+120+Math.sin(k/3)*60]);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:pts[0][0],y:pts[0][1]}]});
  for(const p of pts)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:p[0],y:p[1]}]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  console.log('touch strokes recorded:',await page.evaluate(()=>{const s=window.__bt.G().event.strokes;return s.length+' stroke(s), '+(s[0]?s[0].length:0)+' points';}));
  await shot('46-draw-touch');
  // 2 players
  await page.evaluate(()=>{window.__bt.end();});
  await page.getByRole('button',{name:/change players/i}).click();
  for(let i=0;i<4;i++)await page.locator('.prow .rm').last().click();
  await shot('47-setup-2');
  await page.getByRole('button',{name:'Next'}).click();
  await require('./lib').startShow(page);
  await page.evaluate(()=>window.__bt.fast());
  for(const t of ['closest','vote','know','duel']){await page.evaluate(t=>window.__bt.make(t,0),t);await page.waitForTimeout(150);
    const p=page.locator('.stage .foot .btn:not(.ghost)');if(await p.count())await p.last().click();await shot('48-two-'+t);}
  await page.evaluate(()=>window.__bt.end());await shot('49-winner-2');
  console.log('ERRS',errs.join('\n')||'none');
  await browser.close();
})();
