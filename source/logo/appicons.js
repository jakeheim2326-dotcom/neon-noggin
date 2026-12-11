const { chromium } = require('playwright'); const fs=require('fs');
(async()=>{ const b=await chromium.launch(); const svg=fs.readFileSync('icon.svg','utf8'); const out=process.argv[2];
 async function shot(size,scale,file){ const p=await b.newPage({viewport:{width:size,height:size},deviceScaleFactor:1});
  const inner=Math.round(size*scale), off=Math.round((size-inner)/2);
  await p.setContent('<body style="margin:0;background:#0A0A12;width:'+size+'px;height:'+size+'px;overflow:hidden"><div style="position:absolute;left:'+off+'px;top:'+off+'px;width:'+inner+'px;height:'+inner+'px">'+svg.replace('width="192" height="192"','width="'+inner+'" height="'+inner+'"')+'</div></body>');
  await p.screenshot({path:out+'/'+file}); await p.close(); console.log(file,fs.statSync(out+'/'+file).size); }
 await shot(192,1,'icon-192.png'); await shot(512,1,'icon-512.png'); await shot(512,.74,'maskable-512.png'); await b.close(); })();
