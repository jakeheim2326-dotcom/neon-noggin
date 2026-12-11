const {open}=require('./lib');
(async()=>{
  const {browser,page,errs}=await open({});
  await page.locator('.sethead .iconbtn').click();await page.waitForTimeout(300);
  await page.getByRole('button',{name:/^Music/}).click();await page.getByRole('button',{name:/^Music/}).click();await page.waitForTimeout(500); // music off
  const m=fn=>page.evaluate(fn=>new Promise(res=>{
    const a=window.__bt.audio();const an=a.ac.createAnalyser();an.fftSize=2048;a.out.connect(an);const buf=new Float32Array(2048);let peak=0;const t0=performance.now();
    a.sfx[fn](fn==='drum'||fn==='applause'?1.5:undefined);
    const iv=setInterval(()=>{an.getFloatTimeDomainData(buf);for(let i=0;i<buf.length;i++){const v=Math.abs(buf[i]);if(v>peak)peak=v;}if(performance.now()-t0>1900){clearInterval(iv);a.out.disconnect(an);res(+peak.toFixed(3));}},12);
  }),fn);
  const out={};
  for(const k of ['tap','card','turn','drum','good','bad','tick','coin','strike','ding','sting','fly','applause','win'])out[k]=await m(k);
  console.log('effect peaks (music off):',JSON.stringify(out));
  console.log('ERRORS',errs.length,errs.join('\n'));
  await browser.close();
})();
