const {open,setName,startShow,ALLRULES}=require('./lib');
(async()=>{
  const {browser,page,errs}=await open({});
  for(let i=0;i<2;i++)await setName(page,i,['Drew','Mom'][i]);
  await page.getByRole('button',{name:'Next'}).click();
  await page.evaluate(r=>window.__bt.rules(r),ALLRULES);
  await startShow(page);
  const r=await page.evaluate(()=>{const g=window.__bt.G();const n=g.players.length;window.__bt.make('ttt',0);const two=g.event.type+'/'+document.querySelectorAll('.stage .pick').length;g.players.length=1;window.__bt.make('ttt',0);const one=window.__bt.G().event.type;return {n,two,one};});
  console.log(JSON.stringify(r),'ERRS',errs.join('|')||'none');
  await browser.close();
})().catch(e=>{console.log('CRASH',e.message.split('\n').slice(0,4).join('\n'));process.exit(1);});
