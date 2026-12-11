// step 10: new name and logo. Photographs every place the logo shows and checks nothing spills.
const {open,audit,setName,startShow,S}=require('./lib.js');const path=require('path');
let fails=0;const ok=(n,c)=>{console.log((c?'ok   ':'FAIL ')+n);if(!c)fails++;};
(async()=>{
  const {browser,page,errs}=await open({dsf:2});
  const shot=n=>page.screenshot({path:path.join(S,'test/shots','cc-'+n+'.png')});
  const logo=async(sel)=>page.evaluate(s=>{const e=document.querySelector(s+' .logo');if(!e)return null;const r=e.getBoundingClientRect(),p=e.parentElement.getBoundingClientRect(),sc=document.getElementById('st').getBoundingClientRect().width/800;return {w:Math.round(r.width/sc),h:Math.round(r.height/sc),inside:r.top>=p.top-1&&r.bottom<=p.bottom+1,label:e.getAttribute('aria-label'),paths:e.querySelectorAll('path').length};},sel);
  ok('page title',await page.title()==='Couch Clash');
  let L=await logo('.sethead');console.log(JSON.stringify(L));
  ok('setup logo shows, named Couch Clash',L&&L.label==='Couch Clash'&&L.paths>5&&L.w>100&&L.inside);
  let a=await audit(page);ok('setup fits '+a.issues.join(' | '),a.issues.length===0);await shot('setup');
  await page.locator('.sethead .iconbtn').click();await page.waitForTimeout(200);
  L=await logo('.sheet.menu .mhead');ok('menu logo fits',L&&L.inside&&L.w>90);a=await audit(page);ok('menu fits '+a.issues.join(' | '),a.issues.length===0);await shot('menu');
  await page.locator('.sheet.menu button',{hasText:'Hall of fame'}).click();await page.waitForTimeout(200);
  L=await logo('.sheet .rtop');ok('hall of fame logo fits',L&&L.inside);a=await audit(page);ok('hall fits '+a.issues.join(' | '),a.issues.length===0);await shot('hall');
  await page.keyboard.press('Escape');
  await page.reload();await page.waitForFunction(()=>document.fonts.status==='loaded');await page.waitForTimeout(300);
  for(let i=0;i<6;i++)await setName(page,i,['Ann','Bo','Cy','Di','Ed','Flo'][i]);await page.getByRole('button',{name:'Next'}).click();await page.getByRole('button',{name:/Quick/}).click();await startShow(page);await page.waitForTimeout(300);
  await page.evaluate(()=>window.__bt.end());await page.waitForTimeout(900);
  L=await logo('.end .foot');console.log(JSON.stringify(L));ok('winner screen logo fits',L&&L.inside);a=await audit(page);ok('winner fits '+a.issues.join(' | '),a.issues.length===0);await shot('winner');
  const text=await page.evaluate(()=>document.documentElement.outerHTML);
  ok('no old name anywhere on the page',!/neon\s*noggin/i.test(text));
  await page.setViewportSize({width:360,height:740});await page.waitForTimeout(400);
  const rot=await page.evaluate(()=>{const r=document.getElementById('rot');return {shown:!r.hidden,text:r.textContent};});
  ok('turn-sideways screen says Couch Clash',rot.shown&&/Couch Clash plays wide/.test(rot.text));await shot('portrait');
  console.log('FAILS',fails,'ERRS',errs.join(' | ')||'none');await browser.close();
})();
