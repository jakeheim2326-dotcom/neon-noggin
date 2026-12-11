const { chromium } = require('playwright'); const fs=require('fs');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1340,height:760},deviceScaleFactor:2});
 const f=n=>fs.readFileSync(n,'utf8');
 const html=`<body style="margin:0;background:#333;font:14px sans-serif;color:#fff;padding:10px;display:grid;grid-template-columns:640px 640px;gap:10px 20px">
 <div>1 · Marquee ${f('c1.svg')}</div><div>2 · Brain for the O ${f('c2.svg')}</div><div>3 · Badge ${f('c3.svg')}</div>
 <div>App icon and small sizes<div style="background:#0A0A12;padding:16px;display:flex;gap:20px;align-items:center;flex-wrap:wrap">
 <div style="width:192px">${f('icon.svg')}</div><div style="width:64px">${f('icon.svg').replace('width="192" height="192"','width="64" height="64"')}</div>
 <div style="width:200px">${f('c1.svg').replace('width="640" height="300"','width="200"')}</div>
 <div style="width:200px">${f('c2.svg').replace('width="640" height="300"','width="200"')}</div>
 <div style="width:200px">${f('c3.svg').replace('width="640" height="300"','width="200"')}</div></div></div></body>`;
 await p.setContent(html); await p.waitForTimeout(200); await p.screenshot({path:process.argv[2]||'sheet.png',fullPage:true}); await b.close(); })();
