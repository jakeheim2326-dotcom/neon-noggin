const {open,audit,S,setName}=require('./lib');const path=require('path');
(async()=>{
  const {browser,page,errs}=await open({dsf:2});
  const shot=async n=>{await page.waitForTimeout(300);await page.screenshot({path:path.join(S,'test/shots',n+'.png')});const a=await audit(page);console.log(n,'minfs',a.minfs,a.issues.join(' | '));};
  for(let i=0;i<6;i++)await setName(page,i,['Drew','Mom','Benny','Hattie','Grandpa Joe','Theo'][i]);
  await page.getByRole('button',{name:'Next'}).click();
  await require('./lib').startShow(page);
  const longQ={q:"Which planet in our solar system has the most confirmed moons orbiting it, according to astronomers today?",answer:"Saturn, the ringed gas giant",choices:["Saturn, the ringed gas giant","Jupiter, the largest of them all","Neptune, the far blue ice giant","Uranus, the one tipped on its side"],fact:"Saturn passed Jupiter in 2023 and now has well over one hundred confirmed moons, with more being found by telescope surveys every year.",e:""};
  for(const [n,pick,streak] of [['50-long-wrong',1,0],['51-long-right-streak',0,2]]){
    await page.evaluate(([q,streak])=>{window.__bt.make('cat',0,'sci');const g=window.__bt.G();g.players[0].streak=streak;const e=g.event;e.phase='q';e.q=q;e.worth=300;e.diff='hard';e.locked=null;e.picked=null;e.spoken=true;window.__bt.render();},[longQ,streak]);
    await page.locator('.stage .opt').nth(pick).click();
    await page.waitForFunction(()=>window.__bt.G().event.phase==='result');
    await page.waitForTimeout(1500);await shot(n);
  }
  console.log('ERRS',errs.join('\n')||'none');
  await browser.close();
})();
