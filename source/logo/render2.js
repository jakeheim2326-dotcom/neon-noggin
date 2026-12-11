const { chromium } = require('playwright'); const fs=require('fs');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1340,height:760},deviceScaleFactor:2});
 const f=n=>fs.readFileSync(n,'utf8'); const small=(n,w)=>`<div style="width:${w}px">${f(n)}</div>`;
 const ic=f('ccicon.svg');
 const html=`<body style="margin:0;background:#333;font:16px sans-serif;color:#fff;padding:10px;display:grid;grid-template-columns:640px 640px;gap:10px 20px">
 <div>1 · Marquee ${f('cc1.svg')}</div><div>2 · The crack ${f('cc2.svg')}</div><div>3 · Badge ${f('cc3.svg')}</div>
 <div>App icon, and each logo at the size it shows in the game<div style="background:#0A0A12;padding:16px;display:flex;gap:22px;align-items:center;flex-wrap:wrap;height:268px;box-sizing:border-box">
 <div style="width:150px">${ic.replace('width="192" height="192"','width="150" height="150"')}</div><div style="width:56px">${ic.replace('width="192" height="192"','width="56" height="56"')}</div>
 ${small('cc1-tight.svg',166)}${small('cc2-tight.svg',166)}${small('cc3-tight.svg',166)}</div></div></body>`;
 await p.setContent(html); await p.waitForTimeout(200); await p.screenshot({path:process.argv[2]||'ccsheet.png',fullPage:true}); await b.close(); })();
