const {open,setName,audit,S}=require('./lib');const path=require('path');
(async()=>{
  const {browser,page,errs}=await open({dsf:2});
  const N=['Grandpa Joseph','Christopher W','Mom','Hattie','Benny','Theo'];
  for(let i=0;i<6;i++)await setName(page,i,N[i]);
  await page.selectOption('#page5',{index:0});await page.selectOption('#page0',{index:3});await page.selectOption('#page1',{index:3});
  await page.locator('.setfoot .btn',{hasText:'Difficulty'}).click();await page.waitForTimeout(250);
  const rows=await page.locator('.skrow').count();
  const a=await audit(page);
  const cut=await page.evaluate(()=>({btn:[...document.querySelectorAll('.skrow .seg button')].filter(b=>b.scrollWidth>b.clientWidth+1).length,
    over:[...document.querySelectorAll('.skrow')].filter(r=>{const w=r.querySelector('.skwho'),s=r.querySelector('.seg');return w&&s&&w.getBoundingClientRect().right>s.getBoundingClientRect().left+1;}).length,
    names:[...document.querySelectorAll('.skrow .skwho')].map(w=>w.textContent).join(' / ')}));
  console.log('rows',rows,'minfs',a.minfs,'issues',a.issues.join(' | ')||'none','cut buttons',cut.btn,'name over buttons',cut.over);console.log(cut.names);
  await page.locator('.skrow').nth(5).locator('.seg button',{hasText:'Easier'}).click();
  await page.screenshot({path:path.join(S,'test/shots','s13-difficulty-6.png')});
  console.log('ERRS',errs.join(' | ')||'none');await browser.close();
})();
