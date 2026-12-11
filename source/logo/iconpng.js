const { chromium } = require('playwright'); const fs=require('fs');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:192,height:192},deviceScaleFactor:1});
 await p.setContent('<body style="margin:0;background:#0A0A12">'+fs.readFileSync('icon.svg','utf8')+'</body>'); await p.screenshot({path:'icon192.png'}); await b.close();
 console.log(fs.statSync('icon192.png').size); })();
