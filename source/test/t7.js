const {open,audit,S,setName}=require('./lib');const path=require('path');
(async()=>{
  const {browser,page,errs}=await open({dsf:2});
  const shot=async n=>{await page.waitForTimeout(300);await page.screenshot({path:path.join(S,'test/shots',n+'.png')});const a=await audit(page);console.log(n,'minfs',a.minfs,a.issues.join(' | '));};
  await shot('60-setup');
  await page.locator('#pname0').click();
  for(const ch of 'GRANDPA')await page.locator('.kbd-row button',{hasText:new RegExp('^'+ch+'$')}).click();
  await page.locator('.kbd-row .space').click();
  for(const ch of 'JOEY')await page.locator('.kbd-row button',{hasText:new RegExp('^'+ch+'$')}).click();
  await shot('61-name-kbd');
  await page.locator('.kbd .btn',{hasText:'Save'}).click();
  await setName(page,1,'mom');
  await shot('62-setup-named');
  console.log('names',await page.evaluate(()=>JSON.parse(localStorage.getItem('bt-setup')).players.map(p=>p.name).join('|')));
  console.log('ERRS',errs.join('\n')||'none');
  await browser.close();
})();
